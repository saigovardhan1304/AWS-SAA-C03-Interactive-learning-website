import {D,h,btn,act,save,$} from './ui.js'
let available=false,user=null
export async function initializeAccount(){
 D.storageKey='cq-academy'
 try{const r=await fetch('./api/session',{cache:'no-store',signal:AbortSignal.timeout(4000)});if(!r.ok)return;const data=await r.json();if(!('user' in data))return;available=true;user=data.user;if(user)D.storageKey='cq-user-'+user.name}catch{}
}
export const accountButton=()=>available?btn(user?user.name:'Sign in','account','','btn alt'):''
act('account',()=>{
 if(user){D.modal('Your account','<p>Signed in as <b>'+h(user.name)+'</b>. Study progress is stored in this browser. Use Settings to export a backup.</p>'+btn('Sign out','logout'));return}
 D.modal('CloudQuest account','<p>Sign in or create a private study profile on this browser. Guest progress stays available when signed out.</p><form id="account-form"><label class="field">Username<input name="name" required pattern="[a-zA-Z0-9_\\-]{3,32}" autocomplete="username"></label><label class="field">Password<input name="password" type="password" required minlength="12" maxlength="128" autocomplete="current-password"></label><div class="row gap"><button class="btn primary" value="login">Sign in</button><button class="btn alt" value="register">Create account</button></div><p role="status" id="account-status"></p></form>')
 $('account-form').onsubmit=async e=>{e.preventDefault();const form=e.target,action=e.submitter?.value||'login';try{await submit(action,Object.fromEntries(new FormData(form)))}catch(err){$('account-status').textContent=err.message}}
})
async function submit(action,body){save();const r=await fetch('./api/'+action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});const data=await r.json();if(!r.ok)throw Error(data.error||'Account request failed.');location.replace(location.pathname+'#/dashboard');location.reload()}
act('logout',()=>submit('logout',{}))
