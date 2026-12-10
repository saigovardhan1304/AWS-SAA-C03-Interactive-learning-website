import {base,restore,day} from './core.js'
const D={s:base(),ls:[],qs:[],compare:[],forms:[],city:[],scope:[],v:{},act:{},change:{},mount:{},leave:[],r:[],render:()=>{},toast:()=>{},modal:()=>{}}
const h=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const ic=(n,z=18)=>`<svg class="ic" width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><use href="./assets/icons.svg#${n}"/></svg>`
const link=(r,t,c='btn',i='')=>`<a href="#/${h(r)}" class="${c}">${i?ic(i):''}${h(t)}</a>`
const btn=(t,k,v='',c='btn alt',i='')=>`<button type="button" data-do="${h(k)}" data-v="${h(v)}" class="${c}">${i?ic(i):''}${h(t)}</button>`
const title=(k,t,d='')=>`<header class="page"><div class="eyebrow">${h(k)}</div><h1>${h(t)}</h1>${d?`<p>${h(d)}</p>`:''}</header>`
const sec=(t,l='')=>`<div class="section"><h2>${h(t)}</h2>${l}</div>`
const label=(t,el)=>`<label class="field"><span>${h(t)}</span>${el}</label>`
const sel=(id,opts,v)=>`<select id="${h(id)}">${opts.map(x=>{const [val,t]=Array.isArray(x)?x:[x,x];return `<option value="${h(val)}" ${String(val)===String(v)?'selected':''}>${h(t)}</option>`}).join('')}</select>`
const chip=t=>`<span class="chip">${h(t)}</span>`
const bar=n=>`<div class="bar"><i style="width:${Math.min(100,Math.max(0,n||0))}%"></i></div>`
const empty=(a,b,l='')=>`<div class="panel empty">${ic('Compass',28)}<h3>${h(a)}</h3><p>${h(b)}</p>${l}</div>`
const ref=u=>/^https:\/\/(?:[\w.-]+\.)?(?:amazon\.com|aws)\//.test(u)?`<a class="txt" href="${h(u)}" target="_blank" rel="noreferrer">AWS documentation ↗</a>`:''
const go=r=>location.hash='/'+r
const $=id=>document.getElementById(id)
const act=(k,fn)=>D.act[k]=fn
const change=(k,fn)=>D.change[k]=fn
const save=(activity=false)=>{if(activity)D.s.activity[day()]??={seconds:0};try{localStorage.setItem(D.storageKey||'cq-academy',JSON.stringify(D.s))}catch{D.toast('Storage is full or unavailable. Export a backup in Settings.')}}
const win=id=>{if(!D.s.wins.includes(id)){D.s.wins.push(id);D.toast('Challenge solved · +30 XP')}save(true)}
const download=(name,txt,mime='application/json')=>{const url=URL.createObjectURL(new Blob([txt],{type:mime})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
const modIc=['Cloud','Shield','Cpu','Network','Layers','Database','Workflow','Activity','ChartNoAxesColumn','RotateCcw','Globe','Brain','Zap']
export {D,h,ic,link,btn,title,sec,label,sel,chip,bar,empty,ref,go,$,act,change,save,win,download,modIc}
