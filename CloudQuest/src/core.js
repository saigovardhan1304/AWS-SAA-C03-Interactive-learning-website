
const modules=['Cloud foundations','Identity & security','Compute','AWS networking','Storage','Databases','Application integration','Operations & governance','Analytics & data engineering','Migration & disaster recovery','Global delivery','AI & specialist services','Cost optimization']
const domains=['Secure architectures','Resilient architectures','High-performing architectures','Cost-optimized architectures']
const day=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
const base=()=>({version:2,done:[],stars:[],attempts:[],cards:{},wins:[],designs:[],exams:[],active:null,activity:{},theme:'dark',mode:'Beginner',days:30,minutes:30,target:'',limit:10,started:day(),tour:false})
const equal=(a,b)=>a.length===b.length&&new Set(a).size===a.length&&a.every(v=>b.includes(v))
const remaining=(end,now=Date.now())=>Math.max(0,Math.ceil((end-now)/1000))
function scheduleCard(old,level,now=Date.now()){const k=old?.interval||0,interval=level==='Again'?0:level==='Hard'?Math.max(1,Math.ceil(k*1.2)):level==='Easy'?Math.max(4,Math.ceil(k*2.7)):Math.max(2,Math.ceil(k*2));return {level,interval,due:now+(interval?interval*86400000:600000),at:now}}
const policy=effects=>effects.includes('Deny')?'Explicit deny':effects.includes('Allow')?'Allow':'Implicit deny'
function shuffle(input,seed){const a=[...input];for(let i=a.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function examForms(qs){const n=Math.min(6,Math.floor(qs.length/65)),p=domains.map((_,i)=>shuffle(qs.filter(q=>q.domain===i+1),117+i)),forms=[]
 for(let i=0;i<n;i++)forms.push(p.flatMap((pool,j)=>pool.splice(0,Math.min([20,17,15,13][j],Math.ceil(pool.length/(n-i))))))
 return forms.map((f,i)=>{while(f.length<65)f.push([...p].sort((a,b)=>b.length-a.length)[0].pop());return shuffle(f,i+941).map(q=>q.id)})}
function stats(s){const correct=new Set(s.attempts.filter(a=>a.ok).map(a=>a.id)).size,done=new Set(s.done).size,xp=correct*10+done*20+new Set(s.wins).size*30;let streak=0;const d=new Date();if(!s.activity[day(d)])d.setDate(d.getDate()-1);while(s.activity[day(d)]){streak++;d.setDate(d.getDate()-1)}return {correct,done,xp,streak,level:1+Math.floor(xp/250),accuracy:s.attempts.length?Math.round(s.attempts.filter(a=>a.ok).length*100/s.attempts.length):null}}
function weak(s,qs){const score=new Map(),idx=new Map(qs.map(q=>[q.id,q]));for(const a of s.attempts){const q=idx.get(a.id);if(!q)continue;const r=1/(1+Math.max(0,Date.now()-a.at)/2592000000);score.set(q.lesson,(score.get(q.lesson)||0)+((a.ok?-.5:2)+(a.conf==='Low'?.6:0)+(a.sec>120?.25:0))*r)}return [...score].filter(e=>e[1]>0).sort((a,b)=>b[1]-a[1]).map(e=>e[0])}
function restore(raw){if(!raw||![1,2].includes(raw.version))throw Error('Choose a CloudQuest backup, version 1 or 2.');const s={...base(),...raw,version:2}
 for(const k of ['done','stars','wins'])if(!Array.isArray(s[k])||s[k].some(v=>typeof v!=='string'))throw Error('Invalid '+k+' list.')
 for(const k of ['attempts','designs','exams'])if(!Array.isArray(s[k])||s[k].some(v=>!v||typeof v!=='object'))throw Error('Invalid '+k+' history.')
 if(s.attempts.some(a=>typeof a.id!=='string'||typeof a.ok!=='boolean'||!Number.isFinite(a.at)||!Array.isArray(a.choice)))throw Error('Invalid practice record.')
 if(!s.cards||typeof s.cards!=='object'||Object.values(s.cards).some(c=>!c||!Number.isFinite(c.due)||!Number.isFinite(c.interval)))throw Error('Invalid card record.')
 if(!s.activity||typeof s.activity!=='object'||Object.values(s.activity).some(v=>!v||!Number.isFinite(v.seconds)))throw Error('Invalid study history.')
 if(s.designs.some(d=>!d.graph||!Array.isArray(d.graph.nodes)||!Array.isArray(d.graph.edges)||typeof d.name!=='string'))throw Error('Invalid design.')
 const exam=m=>m&&Array.isArray(m.ids)&&m.ids.length&&m.ids.every(i=>typeof i==='string')&&m.answers&&typeof m.answers==='object'&&Object.values(m.answers).every(Array.isArray)&&Array.isArray(m.flags)&&Number.isInteger(m.index)&&m.index>=0&&m.index<m.ids.length&&Number.isFinite(m.end)&&m.times&&typeof m.times==='object'
 if(s.active&&!exam(s.active)||s.exams.some(m=>!exam(m)||!Number.isFinite(m.score)))throw Error('Invalid examination.')
 if(!['light','dark'].includes(s.theme)||!['Beginner','Exam','Architect'].includes(s.mode)||![7,14,30,60].includes(+s.days)||![s.minutes,s.limit].every(x=>Number.isInteger(+x)&&x>0)||typeof s.started!=='string'||typeof s.target!=='string')throw Error('Invalid settings.')
 return s
}
export {modules,domains,day,base,equal,remaining,scheduleCard,policy,shuffle,examForms,stats,weak,restore}
