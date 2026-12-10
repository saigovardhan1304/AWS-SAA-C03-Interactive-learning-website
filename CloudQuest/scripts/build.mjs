import {cp,rm,mkdir,readdir,readFile,writeFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'
process.chdir(fileURLToPath(new URL('../',import.meta.url)));await rm('dist',{recursive:true,force:true});await mkdir('dist')
for(const f of ['index.html','assets','src'])await cp(f,'dist/'+f,{recursive:true})
const files=[]
async function walk(dir){for(const e of await readdir(dir,{withFileTypes:true})){const p=dir+'/'+e.name;if(e.isDirectory())await walk(p);else files.push('./'+p.slice(5))}}
await walk('dist');const hash=createHash('sha256');for(const f of files)hash.update(await readFile('dist/'+f))
const key='cloudquest-'+hash.digest('hex').slice(0,12)
await writeFile('dist/sw.js',`const key=${JSON.stringify(key)};self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(${JSON.stringify(files)})).then(()=>self.skipWaiting())));self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('cloudquest-')&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));self.addEventListener('fetch',e=>{if(!new URL(e.request.url).pathname.includes('/api/')&&e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.open(key).then(async c=>(await c.match(e.request))||(e.request.mode==='navigate'?await c.match('./index.html'):null)||fetch(e.request)))})`)
console.log('Built '+files.length+' static files and an offline cache.')

