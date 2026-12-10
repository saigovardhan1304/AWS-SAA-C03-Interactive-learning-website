import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {spawn} from 'node:child_process'
import {readFile,mkdtemp,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
const require=createRequire(import.meta.url)
const {chromium}=require(process.env.CQ_PLAYWRIGHT||'playwright')
const production=!process.argv.includes('--dev')
const tmp=await mkdtemp(join(tmpdir(),"cq-browser-"))
const runner=spawn(process.execPath,['scripts/server.mjs','--port','5198',...(production?['--production']:[])],{env:{...process.env,CQ_DB:join(tmp,'qa.sqlite')},stdio:['ignore','pipe','inherit']})
let browser
try{
 await new Promise((resolve,reject)=>{runner.stdout.once('data',resolve);runner.once('error',reject);runner.once('exit',()=>reject(Error('Server startup failed')))})
 browser=await chromium.launch({executablePath:process.env.CQ_CHROME||undefined,headless:true,args:['--no-sandbox']})
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message))
 const open=async route=>{await page.goto('http://localhost:5198/#/'+route);await page.waitForSelector('main')}
 const click=async(action,v)=>page.locator('[data-do="'+action+'"]'+(v==null?'':'[data-v="'+v+'"]')).first().click()
 await open('dashboard');assert.match(await page.locator('main').innerText(),/Inside the VPC/)
 await open('lesson/net-ip');await click('done');await click('star');await page.reload();await page.getByRole('button',{name:'Completed',exact:true}).waitFor()
 await open('network');await click('send');assert.match(await page.locator('#trace').innerText(),/Dropped/);await page.selectOption('#net-target','igw');await click('applyroute');await click('send');assert.match(await page.locator('#trace').innerText(),/Delivered/)
 await open('builder');await click('addnode');await click('savedesign');await page.getByRole('button',{name:'Open',exact:true}).waitFor()
 const bank=JSON.parse(await readFile('src/data/questions.json'));const q=bank.find(x=>x.correct.length===1)
 await open('practice/q-'+q.id);await click('pick',(q.correct[0]+1)%q.options.length);await click('grade');await open('mistakes');assert.match(await page.locator('main').innerText(),/1 questions/)
 await open('exams');await click('start-exam',0);await click('exam-pick',0);await click('flag');await click('move',1);await page.reload();await page.getByText('Question 2 / 65',{exact:true}).waitFor();await click('confirm-exam');await click('finish-exam');await page.getByText('Performance by domain',{exact:true}).waitFor()
 await open('cards');await click('flip');await click('ratecard','Good')
 await click('search');await page.fill('#global-query','peering');assert.match(await page.locator('#hits').innerText(),/peering/i);await click('close')
 await open('settings');const [download]=await Promise.all([page.waitForEvent('download'),click('export')]);const backup=await readFile(await download.path());await page.locator('#import-progress').setInputFiles({name:'restore.json',mimeType:'application/json',buffer:backup});await click('restore');await click('theme');assert.equal(await page.locator('html').getAttribute('data-theme'),'light')
 await page.setViewportSize({width:390,height:844});await open('dashboard');await page.getByRole('button',{name:'Toggle navigation',exact:true}).click();await page.getByRole('link',{name:'Networking lab',exact:true}).click();await page.getByRole('heading',{name:'Packet tracer'}).waitFor();assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await open('dashboard');await click('account');await page.fill('[name=name]','test_architect');await page.fill('[name=password]','example-test-only-pass');await page.getByRole('button',{name:'Create account'}).click();await page.getByRole('button',{name:'test_architect'}).waitFor()
 await open('lesson/net-ip');await page.getByRole('button',{name:'Mark lesson complete'}).waitFor();await click('account');await click('logout');await page.getByRole('button',{name:'Sign in',exact:true}).waitFor()
 await open('lesson/net-ip');await page.getByRole('button',{name:'Completed',exact:true}).waitFor()
 await click('account');await page.fill('[name=name]','test_architect');await page.fill('[name=password]','example-test-only-pass');await page.locator('form button[value=login]').click();await page.getByRole('button',{name:'test_architect'}).waitFor();await page.reload();await page.getByRole('button',{name:'test_architect'}).waitFor()
 console.log('PASS account registration, isolated guest progress, logout, login and session reload.')
 assert.deepEqual(errors,[]);console.log('PASS '+(production?'production':'development')+': dashboard, lesson, bookmark, packet repair, design save, grading, mistake review, full mock navigation/reload/submission, flashcard, search, export/restore, theme, mobile navigation.')
}finally{await browser?.close();runner.kill();await new Promise(resolve=>runner.once('exit',resolve));await rm(tmp,{recursive:true,force:true})}
