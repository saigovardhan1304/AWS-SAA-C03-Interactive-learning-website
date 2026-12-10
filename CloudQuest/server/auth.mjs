import {DatabaseSync} from 'node:sqlite'
import {randomBytes,createHash,scrypt,timingSafeEqual} from 'node:crypto'
import {promisify} from 'node:util'
import {mkdirSync} from 'node:fs'
import {resolve,dirname} from 'node:path'

const derive=promisify(scrypt)
const digest=s=>createHash('sha256').update(s).digest('hex')
const ttl=7*86400000
export function createAuth({file=process.env.CQ_DB||'var/accounts.sqlite',origin=process.env.PUBLIC_ORIGIN}={}){
 if(process.env.NODE_ENV==='production'&&(!origin||!/^https:\/\//.test(origin)))throw Error('Set PUBLIC_ORIGIN to the external HTTPS origin in production.')
 if(origin&&new URL(origin).origin!==origin)throw Error('PUBLIC_ORIGIN must be an origin without a path.')
 mkdirSync(dirname(resolve(file)),{recursive:true,mode:0o700})
 const db=new DatabaseSync(file)
 db.exec('PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000; CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY, name TEXT UNIQUE NOT NULL, salt TEXT NOT NULL, hash TEXT NOT NULL); CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, uid INTEGER NOT NULL REFERENCES users(id), expires INTEGER NOT NULL); CREATE INDEX IF NOT EXISTS session_expiry ON sessions(expires);')
 const buckets=new Map()
 let busy=0
 return async(req,res,path)=>{
  const reply=(code,obj)=>{res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(obj))}
  const cookie=(req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith('cq_session='))?.slice(11)||''
  const token=digest(cookie),now=Date.now(),attrs='; HttpOnly; SameSite=Lax; Path=/'+(origin?.startsWith('https:')?'; Secure':'')
  if(path==='/api/session'&&req.method==='GET'){const user=db.prepare('SELECT id,name FROM users JOIN sessions ON uid=id WHERE token=? AND expires>?').get(token,now);return reply(200,{user:user||null})}
  if(!['/api/register','/api/login','/api/logout'].includes(path))return reply(404,{error:'Unknown endpoint.'})
  if(req.method!=='POST')return reply(405,{error:'Use POST.'})
  if(req.headers.origin!==(origin||'http://'+req.headers.host)||req.headers['content-type']?.split(';')[0]!=='application/json')return reply(403,{error:'Request origin or format rejected.'})
  if(path==='/api/logout'){db.prepare('DELETE FROM sessions WHERE token=?').run(token);res.setHeader('Set-Cookie','cq_session=; Max-Age=0'+attrs);return reply(200,{user:null})}
  for(const [k,v] of buckets)if(v.end<=now)buckets.delete(k)
  const key=req.socket.remoteAddress, bucket=buckets.get(key)||{count:0,end:now+60000};buckets.set(key,bucket)
  if(++bucket.count>20||busy>=4)return reply(429,{error:'Too many attempts. Try again in a minute.'})
  let bytes=0,parts=[]
  for await(const chunk of req){bytes+=chunk.length;if(bytes>2048)return reply(413,{error:'Request too large.'});parts.push(chunk)}
  let input;try{input=JSON.parse(Buffer.concat(parts))}catch{return reply(400,{error:'Invalid JSON.'})}
  const name=String(input?.name||'').trim().toLowerCase(),password=input?.password
  if(!/^[a-z0-9_-]{3,32}$/.test(name)||typeof password!=='string'||password.length<12||password.length>128)return reply(400,{error:'Use a 3–32 character username (letters, numbers, dash or underscore) and a 12–128 character password.'})
  busy++
  try{
   let user=db.prepare('SELECT * FROM users WHERE name=?').get(name)
   const salt=path==='/api/register'?randomBytes(16).toString('hex'):user?.salt||'cloudquest-dummy-salt'
   const hash=await derive(password,salt,64,{N:32768,r:8,p:3,maxmem:64*1024*1024})
   if(path==='/api/register'){const insert=db.prepare('INSERT OR IGNORE INTO users(name,salt,hash) VALUES(?,?,?)').run(name,salt,hash.toString('hex'));if(!insert.changes)return reply(409,{error:'Choose another username.'});user={id:Number(insert.lastInsertRowid),name}}
   else if(!user||!timingSafeEqual(hash,Buffer.from(user.hash,'hex')))return reply(401,{error:'Invalid username or password.'})
   const fresh=randomBytes(32).toString('hex')
   db.prepare('DELETE FROM sessions WHERE expires<=? OR token=?').run(now,token)
   db.prepare('INSERT INTO sessions VALUES(?,?,?)').run(digest(fresh),user.id,now+ttl)
   res.setHeader('Set-Cookie','cq_session='+fresh+'; Max-Age=604800'+attrs);reply(200,{user:{id:user.id,name:user.name}})
  }finally{busy--}
 }
}
