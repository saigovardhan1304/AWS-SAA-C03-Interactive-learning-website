import test from 'node:test'
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {mkdtemp,rm} from 'node:fs/promises'
import {DatabaseSync} from 'node:sqlite'

test('SQLite accounts persist, passwords and session tokens stay hashed, and logout revokes access',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'cq-account-')),file=join(dir,'auth.sqlite'),origin='http://localhost:5217'
 let proc
 async function start(){proc=spawn(process.execPath,['scripts/server.mjs','--port','5217'],{env:{...process.env,CQ_DB:file,PUBLIC_ORIGIN:origin,NODE_ENV:'test'},stdio:['ignore','pipe','inherit']});await once(proc.stdout,'data')}
 async function stop(){if(proc&&proc.exitCode===null){const end=once(proc,'exit');proc.kill();await end}proc=null}
 const body={name:'learner',password:'example-test-secret'}
 const post=(action,data=body,cookie='',source=origin)=>fetch(origin+'/api/'+action,{method:'POST',headers:{Origin:source,'Content-Type':'application/json',Cookie:cookie},body:JSON.stringify(data)})
 try{await start();assert.equal((await post('register',body,'','https://other.example')).status,403);const registered=await post('register');assert.equal(registered.status,200);const cookie=registered.headers.get('set-cookie').split(';')[0];assert.match(registered.headers.get('set-cookie'),/HttpOnly/);assert.equal((await post('register')).status,409);assert.equal((await post('login',{...body,password:'wrong-password-example'})).status,401)
 const db=new DatabaseSync(file);try{assert.notEqual(db.prepare('SELECT hash FROM users').get().hash,body.password);assert.notEqual(db.prepare('SELECT token FROM sessions').get().token,cookie.split('=')[1])}finally{db.close()}
 await stop();await start();const profile=async c=>(await (await fetch(origin+'/api/session',{headers:{Cookie:c}})).json()).user;assert.equal((await profile(cookie)).name,'learner');assert.equal((await post('logout',{},cookie)).status,200);assert.equal(await profile(cookie),null);assert.equal((await post('login')).status,200);assert.equal((await fetch(origin+'/var/accounts.sqlite')).status,404)
 }finally{await stop();await rm(dir,{recursive:true,force:true})}
})
