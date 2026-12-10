
function ip(s){const a=String(s).split('.');if(a.length!==4||a.some(x=>!/^\d{1,3}$/.test(x)||+x>255))throw Error('Enter a dotted IPv4 address.');return a.reduce((n,x)=>n*256+Number(x),0)}
const addr=n=>[24,16,8,0].map(b=>(n>>>b)&255).join('.')
function cidr(s){const [v,b,...rest]=String(s).split('/');if(rest.length||!/^\d{1,2}$/.test(b)||+b>32)throw Error('Use an IPv4 prefix from /0 to /32.');const size=2**(32-b),first=Math.floor(ip(v)/size)*size;return {first,last:first+size-1,size,bits:+b,network:addr(first)+'/'+b,mask:addr(2**32-size)}}
const contains=(c,v)=>ip(v)>=cidr(c).first&&ip(v)<=cidr(c).last
const overlaps=(c,d)=>cidr(c).first<=cidr(d).last&&cidr(d).first<=cidr(c).last
const route=(rs,ip)=>rs.filter(r=>contains(r.cidr,ip)).sort((a,b)=>cidr(b.cidr).bits-cidr(a.cidr).bits||Number(!!a.propagated)-Number(!!b.propagated))[0]
const rule=(lo=0,hi=65535,proto='all',range='0.0.0.0/0')=>({n:100,allow:true,proto,lo,hi,cidr:range})
const matches=(r,ip,port,proto)=>contains(r.cidr,ip)&&(r.proto==='all'||r.proto===proto&&port>=r.lo&&port<=r.hi)
const sg=(rules,...args)=>rules.some(r=>matches(r,...args))
const acl=(rules,...args)=>!![...rules].sort((a,b)=>a.n-b.n).find(r=>matches(r,...args))?.allow
const games=[
 ['public','Packet delivery','Restore outbound HTTPS from an EC2 instance with a public IP.','Foundation','The subnet needs a matching default route to an attached IGW.'],
 ['private','Fix the broken VPC','Let a private worker reach the internet using its own VPC.','Intermediate','A private IPv4 address needs translation. Follow the default routes in both subnets.'],
 ['reply','Security group vs NACL','The request leaves. Its reply is lost. Trace the ephemeral port.','Intermediate','The reply targets the original client port. A subnet ACL evaluates it independently.'],
 ['endpoint','Private S3 access','Reach the regional S3 prefix without adding an internet path.','Intermediate','Associate the gateway endpoint with the worker’s route table.'],
 ['longest','Routing detective','A healthy general route hides a broken path to the service.','Advanced','The most specific route wins even when its target is unavailable.'],
 ['peer','Peering boundaries','Connect the development and production VPCs using a direct path.','Advanced','A VPC cannot forward across two peering links. Check which two VPCs each link joins.'],
 ['hybrid','Hybrid failover','The dedicated circuit has failed. Restore the connection to the office.','Advanced','The backup VPN can carry the advertised office prefix.'],
 ['inbound','Inbound HTTPS','Deliver a browser request to a public web server.','Foundation','Allow incoming TCP 443 from the client and confirm the return route.']]
const rt=(cidr,target)=>({cidr,target})
const subnet=(id,vpc,cidr,routes=[])=>({id,vpc,cidr,routes,in:[rule()],out:[rule()]})
const host=(id,subnet,ip)=>({id,subnet,ip,in:[rule(443,443,'tcp')],out:[rule()]})
function preset(id='public'){const t={vpcs:[{id:'dev',cidr:'10.1.0.0/16',igw:true},{id:'prod',cidr:'10.2.0.0/16',igw:false},{id:'uat',cidr:'10.3.0.0/16',igw:false}],subnets:[subnet('app','dev','10.1.1.0/24'),subnet('edge','dev','10.1.2.0/24',[rt('0.0.0.0/0','igw')]),subnet('db','prod','10.2.1.0/24',[rt('10.1.0.0/16','direct-peer')])],hosts:[host('worker','app','10.1.1.10'),host('service','db','10.2.1.10'),{id:'internet',ip:'198.51.100.25'},{id:'s3',ip:'192.0.2.42'},{id:'office',ip:'172.16.0.25'}],links:[{id:'nat',kind:'nat',vpc:'dev',subnet:'edge',up:true},{id:'s3-endpoint',kind:'endpoint',vpc:'dev',cidr:'192.0.2.0/24',up:true},{id:'direct-peer',kind:'peer',vpcs:['dev','prod'],up:true},{id:'middle-peer',kind:'peer',vpcs:['dev','uat'],up:true},{id:'other-peer',kind:'peer',vpcs:['uat','prod'],up:true},{id:'transit',kind:'transit',vpcs:['dev','uat','prod'],up:true},{id:'circuit',kind:'dx',vpc:'dev',cidr:'172.16.0.0/16',up:false},{id:'tunnel',kind:'vpn',vpc:'dev',cidr:'172.16.0.0/16',up:true}],packet:{from:'worker',to:'internet',sport:51000,dport:443,proto:'tcp'}}
 const a=t.subnets[0],w=t.hosts[0];if(['public','reply','inbound'].includes(id))w.publicIp='203.0.113.10'
 if(['private','reply','inbound'].includes(id))a.routes=[rt('0.0.0.0/0','igw')]
 if(id==='reply')a.in=[rule(443,443,'tcp')]
 if(id==='endpoint')t.packet.to='s3'
 if(['peer','longest'].includes(id)){t.packet.to='service';a.routes=[rt('10.2.0.0/16',id==='peer'?'middle-peer':'direct-peer')];if(id==='longest')a.routes.push(rt('10.2.1.0/24','blackhole'))}
 if(id==='hybrid'){t.packet.to='office';a.routes=[rt('172.16.0.0/16','circuit')]}
 if(id==='inbound'){w.in=[];t.packet.from='internet';t.packet.to='worker'}return t}
function simulate(t){const steps=[];const test=(name,ok,detail)=>{steps.push({name,ok:!!ok,detail});if(!ok)throw Error(detail)}
 try{
 const by=(list,id)=>list.find(x=>x.id===id),sn=id=>by(t.subnets,id),v=id=>by(t.vpcs,id),p=t.packet,a=by(t.hosts,p.from),b=by(t.hosts,p.to)
 if(!a||!b||a===b||!a.subnet&&!b.subnet)throw Error('Select distinct endpoints with at least one modeled instance.')
 if(!['tcp','udp'].includes(p.proto)||[p.sport,p.dport].some(n=>!Number.isInteger(n)||n<1||n>65535))throw Error('Choose TCP or UDP and valid port numbers from 1 to 65535.')
 for(const ls of [t.vpcs,t.subnets,t.hosts,t.links])if(new Set(ls.map(x=>x.id)).size!==ls.length)throw Error('Duplicate resource ID.')
 for(const s of t.subnets){const c=cidr(s.cidr);if(!v(s.vpc)||!contains(v(s.vpc).cidr,addr(c.first))||!contains(v(s.vpc).cidr,addr(c.last)))throw Error(s.id+' is outside its VPC.');if(t.subnets.some(o=>o!==s&&o.vpc===s.vpc&&overlaps(s.cidr,o.cidr)))throw Error('Subnets overlap within '+s.vpc+'.')}
 for(const h of [a,b])if(h.subnet&&!contains(sn(h.subnet).cidr,h.ip))throw Error('Host outside assigned subnet.')
 test('Packet created',true,`${p.proto.toUpperCase()} ${a.ip}:${p.sport} → ${b.ip}:${p.dport}`)
 function leg(x,y,port,reply){const s=sn(x.subnet),d=sn(y.subnet),same=s&&d&&s.id===d.id,pre=reply?'Reply':'Request'
 if(s)test(pre+' · outbound SG',reply||sg(x.out,y.ip,port,p.proto),reply?'State tracking allows the response.':`Match ${y.ip} on destination port ${port}.`)
 if(s&&!same)test(pre+' · outbound ACL',acl(s.out,y.ip,port,p.proto),`Check numbered outbound rules at ${s.id} for ${y.ip}:${port}.`)
 if(s){const r=route([...s.routes,rt(v(s.vpc).cidr,'local')],y.ip);test(pre+' · route lookup',!!r,r?`${r.cidr} → ${r.target}`:`No route from ${s.id} to ${y.ip}.`)
 if(r.target==='local')test('Local VPC delivery',d&&d.vpc===s.vpc,'Destination must be inside the same VPC.')
 else if(r.target==='igw')test('Internet gateway',v(s.vpc).igw&&x.publicIp&&['internet','s3'].includes(y.id),'Needs an attached IGW, a public IPv4 mapping, and a public destination.')
 else{const l=by(t.links,r.target);test('Target availability',l?.up,`Target ${r.target} must exist and be available.`)
 if(['peer','transit'].includes(l.kind)){test('VPC attachments',d&&d.vpc!==s.vpc&&l.vpcs.includes(s.vpc)&&l.vpcs.includes(d.vpc)&&(l.kind!=='peer'||l.vpcs.length===2),l.kind==='peer'?'A peer delivers only between its two directly connected VPCs.':'Both VPCs need a transit attachment.');test('VPC address plan',!overlaps(v(s.vpc).cidr,v(d.vpc).cidr),'The routed VPC address spaces must be distinct.')}
 else if(l.kind==='nat'){const edge=sn(l.subnet);test('Public zonal NAT',l.vpc===s.vpc&&edge?.vpc===s.vpc&&route(edge.routes,y.ip)?.target==='igw'&&v(s.vpc).igw&&['internet','s3'].includes(y.id),'The NAT gateway needs a separate public-subnet path through the IGW.')}
 else if(l.kind==='endpoint')test('Gateway endpoint',l.vpc===s.vpc&&y.id==='s3'&&contains(l.cidr,y.ip),'Match the service prefix and the attached VPC.')
 else if(['dx','vpn'].includes(l.kind))test('Hybrid attachment',l.vpc===s.vpc&&y.id==='office'&&contains(l.cidr,y.ip),'Match the advertised office prefix.')
 else throw Error('Unsupported target type.')}}
 else if(reply)test('Remote return path',true,'The modeled service replies along the established path.')
 else if(x.id==='internet')test('Public destination mapping',v(d.vpc).igw&&y.publicIp,'A new connection from the internet requires a public instance address and attached gateway.')
 else if(x.id==='office')test('Office connection',t.links.some(l=>l.up&&['dx','vpn'].includes(l.kind)&&l.vpc===d.vpc&&contains(l.cidr,x.ip)),'The office needs a live hybrid attachment.')
 else throw Error('A simulated AWS service can reply to client requests only.')
 if(d&&!same)test(pre+' · inbound ACL',acl(d.in,x.ip,port,p.proto),`Evaluate inbound rules at ${d.id} for ${x.ip}:${port}.`)
 if(d)test(pre+' · inbound SG',reply||sg(y.in,x.ip,port,p.proto),reply?'This response belongs to the tracked connection.':`Match ${x.ip} on destination port ${port}.`)}
 leg(a,b,p.dport,false);leg(b,a,p.sport,true);return {ok:true,steps}
 }catch(e){if(!steps.length||steps.at(-1).ok)steps.push({name:'Configuration',ok:false,detail:e.message});return {ok:false,steps}}}
export {ip,addr,cidr,contains,overlaps,route,sg,acl,rule,games,rt,preset,simulate}
