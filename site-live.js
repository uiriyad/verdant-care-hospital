/* Verdant Care website · follows what the admin panel publishes.
   Where it comes from, newest first:
   1. the live website settings on the server (/api/site), saved by the admin with the website password;
   2. this browser's own admin panel (localStorage "vc_site"), used for previews and offline demos;
   3. the built-in defaults (site-defaults.js).
   It controls: doctors shown and their details, doctor specialties, home page services, the order and
   visibility of home page sections, the big headline, colours, corners and text size. */
(function(){
const API=/^https?:$/.test(location.protocol)?'/api/site':null;
const DEF=window.VC_SITE_DEFAULT||{};
const BNL=window.BN_LIVE=window.BN_LIVE||{};
const ORIG=DOCTORS.slice(),ORIGMAP=Object.fromEntries(ORIG.map(d=>[d.id,Object.assign({},d)])),ORIG_CATS=DOC_CATS.slice();
const parse=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
const clean=s=>String(s??'').replace(/[<>"`]/g,'').trim();
const safeImg=u=>{u=String(u||'').replace(/^\.\.\//,'');return /^(assets\/[\w\/.-]+|\/api\/photo\?p=[\w%.\/-]+|data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+)$/.test(u)?u:''};
const sameDay=t=>t&&new Date(t).toDateString()===new Date().toDateString();
const sig=s=>JSON.stringify(Object.assign({},s,{at:0}));

/* ---------- Bangla for things typed in the admin ---------- */
const DIG='০১২৩৪৫৬৭৮৯',bnD=s=>String(s).replace(/\d/g,d=>DIG[d]);
const DAYS={Sat:'শনি',Sun:'রবি',Mon:'সোম',Tue:'মঙ্গল',Wed:'বুধ',Thu:'বৃহস্পতি',Fri:'শুক্র'};
const bnDays=s=>bnD(s.replace(/\b(Sat|Sun|Mon|Tue|Wed|Thu|Fri)\w*/g,m=>DAYS[m.slice(0,3)]||m));
const per=(h,ap)=>ap==='AM'?(h===12||h<4?'রাত':h<6?'ভোর':'সকাল'):(h===12||h<3?'দুপুর':h<6?'বিকেল':h<8?'সন্ধ্যা':'রাত');
const bnTime=s=>s.replace(/(\d{1,2}):(\d{2})\s*(AM|PM)/gi,(m,h,mm,ap)=>{h=+h;ap=ap.toUpperCase();return `${per(h,ap)} ${bnD(h)}${mm==='00'?'টা':':'+bnD(mm)}`});
const bnRoom=s=>bnD(s.replace(/Chamber/g,'চেম্বার').replace(/Imaging/g,'ইমেজিং').replace(/\bLab\b/g,'ল্যাব').replace(/(\d+)(st|nd|rd|th) floor/g,'$1 তলা').replace(/floor/g,'তলা'));
Object.assign(BNL,{'Now':'বর্তমান','Verdant Care Diagnostic Centre':'ভার্ড্যান্ট কেয়ার ডায়াগনস্টিক সেন্টার'});

/* ---------- which copy to show ---------- */
let local=parse('vc_site'),srv=parse('vc_site_srv');
function pick(){
 const c=[srv,local].filter(x=>x&&typeof x==='object'&&x.web&&typeof x.at==='number').sort((a,b)=>b.at-a.at);
 let s=c[0]?JSON.parse(JSON.stringify(c[0])):JSON.parse(JSON.stringify(DEF));
 if(!c[0])s.packages=(s.packages||[]).map(p=>Object.assign(p,{ends:Date.now()+(p.endsIn||30)*864e5}));
 if(!sameDay(s.at))s.doctors={};
 return s}
let cur=pick();
window.VCSITE=()=>cur;

/* ---------- doctors ---------- */
function newDoc(w,id){
 const name=clean(w.name)||'Doctor',dept=clean(w.dept)||'Medicine',title=clean(w.title)||dept,deg=clean(w.deg);
 const bnName=clean(w.bn)||name;if(w.bn)BNL[name]=bnName;
 const about=clean(w.about)||`${name} is a ${title} at Verdant Care, Riverside. Book a consultation for a calm, unhurried visit with clear advice and next steps.`;
 BNL[about]=clean(w.aboutBn)||`${bnName} ভার্ড্যান্ট কেয়ার, রিভারসাইডে রোগী দেখেন। শান্ত ও সময় নিয়ে পরামর্শ এবং পরিষ্কার পরবর্তী পদক্ষেপের জন্য সিরিয়াল নিন।`;
 const days=clean(w.days),time=clean(w.time),room=clean(w.room);
 if(days)BNL[days]=bnDays(days);if(time)BNL[time]=bnTime(time);if(room)BNL[room]=bnRoom(room);
 return {id,name,dept,title,degrees:deg,exp:+w.exp||'',patients:'',rating:'',langs:['Bangla','English'],days,time,room,fee:+w.fee||0,photo:safeImg(w.photo),
  bio:about,about:[about],focus:[],education:deg?deg.split(/,\s*/).map(x=>['',x,'']):[],experience:[['Now',title,'Verdant Care Diagnostic Centre']],
  awards:[],memberships:[],gallery:[],reviews:[],custom:true}}
function applyDoctors(s){
 const W=s.webDocs;if(!Array.isArray(W)||!W.length){DOCTORS.splice(0,DOCTORS.length,...ORIG);return}
 const D0=Object.fromEntries((DEF.webDocs||[]).map(d=>[d.id,d]));const list=[];
 for(const w of W){if(!w||!w.web)continue;const id=String(w.id||'').toLowerCase().replace(/[^a-z0-9-]/g,'');if(!id)continue;
  const base=w.builtin&&ORIGMAP[id];
  if(!base){list.push(newDoc(w,id));continue}
  const d=Object.assign({},base),o=D0[id]||{},ch=k=>w[k]!=null&&String(w[k])!==String(o[k]??'');
  if(ch('name')){d.name=clean(w.name);if(w.bn)BNL[d.name]=clean(w.bn)}
  if(ch('dept'))d.dept=clean(w.dept);
  if(ch('title'))d.title=clean(w.title);
  if(ch('deg'))d.degrees=clean(w.deg);
  if(ch('days')){d.days=clean(w.days);BNL[d.days]=bnDays(d.days)}
  if(ch('time')){d.time=clean(w.time);BNL[d.time]=bnTime(d.time)}
  if(ch('room')){d.room=clean(w.room);BNL[d.room]=bnRoom(d.room)}
  if(ch('fee'))d.fee=+w.fee||0;
  if(ch('photo'))d.photo=safeImg(w.photo)||d.photo;
  if(ch('exp')&&+w.exp)d.exp=+w.exp;
  if(ch('about')&&clean(w.about)){d.about=[clean(w.about)];d.bio=clean(w.about);if(w.aboutBn)BNL[clean(w.about)]=clean(w.aboutBn)}
  list.push(d)}
 DOCTORS.splice(0,DOCTORS.length,...list)}
function applyCats(s){
 const W=s.web&&Array.isArray(s.web.docCats)?s.web.docCats:null;
 const list=W?W.map(c=>{const en=clean(c.en);if(en&&c.bn&&!BNL[en])BNL[en]=clean(c.bn);return en}).filter(Boolean):ORIG_CATS.slice();
 DOCTORS.forEach(d=>{if(d.dept&&!list.includes(d.dept))list.push(d.dept)});
 DOC_CATS.splice(0,DOC_CATS.length,...list.filter(c=>DOCTORS.some(d=>d.dept===c)))}

/* ---------- design: colours, corners, text size ---------- */
const styleEl=document.querySelector('head style'),BASE_CSS=styleEl?styleEl.textContent:'';
const hex2rgb=h=>{h=h.replace('#','');if(h.length===3)h=h.replace(/./g,'$&$&');return[0,2,4].map(i=>parseInt(h.slice(i,i+2),16))};
function rgb2hsl([r,g,b]){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s,l]}
function hsl2rgb(h,s,l){const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1));return[f(0),f(8),f(4)].map(v=>Math.round(v*255))}
const rgb2hex=c=>'#'+c.map(v=>v.toString(16).padStart(2,'0')).join('');
const cl=v=>Math.max(0,Math.min(1,v));
function shift(css,lo,hi,base,target,rgbas){
 const [,bs,bl]=rgb2hsl(hex2rgb(base)),[th,ts,tl]=rgb2hsl(hex2rgb(target));
 const map=c=>{const [h,s,l]=rgb2hsl(c);if(s<.25||h<lo||h>hi)return null;const w=1-Math.min(1,Math.abs(l-bl)*2);return hsl2rgb(th,cl(s*(ts/Math.max(bs,.01))),cl(l+(tl-bl)*w))};
 css=css.replace(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b(?![0-9a-fA-F])/g,m=>{const n=map(hex2rgb(m));return n?rgb2hex(n):m});
 for(const r of rgbas)css=css.split(`rgba(${r.join(',')},`).join(`rgba(${(map(r)||r).join(',')},`);
 return css}
const mapR=(n,mode)=>mode==='sharp'?(n>=20?8:n>=12?6:n>=6?4:n):(n>=24?16:n>=18?12:n>=12?8:n);
function corners(css,mode){
 return css.replace(/(border-radius\s*:\s*)([^;}]+)/g,(m,a,v)=>a+v.replace(/(\d+(?:\.\d+)?)px/g,(x,n)=>{n=+n;if(n>=900)return(mode==='sharp'?8:12)+'px';if(n===99)return x;return mapR(n,mode)+'px'}))
  .replace(/(--r(?:-[a-z]+)?\s*:\s*)(\d+)px/g,(m,a,n)=>a+mapR(+n,mode)+'px')}
function applyDesign(s){if(!styleEl)return;const d=(s.web&&s.web.design)||{};let css=BASE_CSS;const ok=c=>/^#[0-9a-fA-F]{6}$/.test(c||'');
 if(ok(d.primary)&&d.primary.toLowerCase()!=='#098633')css=shift(css,95,180,'#098633',d.primary,[[9,134,51]]);
 if(ok(d.accent)&&d.accent.toLowerCase()!=='#ffcc37')css=shift(css,28,62,'#ffcc37',d.accent,[[255,204,55],[240,180,0]]);
 if(d.radius==='sharp'||d.radius==='medium')css=corners(css,d.radius);
 if(styleEl.textContent!==css)styleEl.textContent=css;
 document.documentElement.classList.toggle('vcbig',d.text==='large')}
const xs=document.createElement('style');xs.textContent='html.vcbig #app,html.vcbig footer,html.vcbig #vcn{zoom:1.08}html.vcwait #app{opacity:0}#app{transition:opacity .25s}';document.head.appendChild(xs);

/* ---------- home page: headline, services, sections ---------- */
const ARROW='<svg viewBox="0 0 24 24"><path d="M5 12h13m-5-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const FIND={about:e=>e.classList.contains('ab'),services:e=>e.classList.contains('svs'),doctors:e=>!!e.querySelector('#hdocs'),why:e=>!!e.querySelector('.bento'),centres:e=>!!e.querySelector('.cg'),stories:e=>!!e.querySelector('.sg'),faq:e=>e.id==='faq',partners:e=>e.id==='partners'};
function homeX(html){const W=cur.web;if(!W)return html;
 const t=document.createElement('template');t.innerHTML=html;const root=t.content;
 const H=W.hero||{};if(H.custom){const h1=root.querySelector('.hero2 h1'),sub=root.querySelector('.hero2 .sub');
  if(h1&&clean(H.en)){h1.textContent=clean(H.en);if(H.bn)BNL[clean(H.en)]=clean(H.bn)}
  if(sub&&clean(H.sen)){sub.textContent=clean(H.sen);if(H.sbn)BNL[clean(H.sen)]=clean(H.sbn)}}
 const grid=root.querySelector('.svs .svg');
 if(grid&&Array.isArray(W.services)){const I=window.VC_ICONS||{};
  grid.innerHTML=W.services.filter(x=>x&&x.on).map(x=>{const en=clean(x.en),den=clean(x.den);if(x.bn)BNL[en]=clean(x.bn);if(x.dbn&&den)BNL[den]=clean(x.dbn);
   const link=/^#[a-z-]+$/.test(x.link||'')?x.link:'#book';
   return `<a class="sv" href="${link}"><span class="svi">${I[x.icon]||I.cross||''}</span><h3>${en}</h3>${den?`<p>${den}</p>`:''}<em class="sva" aria-hidden="true">${ARROW}</em></a>`}).join('')}
 if(Array.isArray(W.sections)){const secs=[...root.children].filter(e=>e.tagName==='SECTION');const hero=secs.find(e=>e.classList.contains('hero2'));
  if(hero){const map={};for(const x of W.sections){const f=FIND[x&&x.key];const el=f&&secs.find(f);if(el)map[x.key]=el}
   Object.values(map).forEach(el=>el.remove());let at=hero;
   for(const x of W.sections){const el=map[x.key];if(el&&x.on){at.after(el);at=el}}}}
 return t.innerHTML}
function docX(html,d){if(!d||!d.custom)return html;
 const t=document.createElement('template');t.innerHTML=html;const root=t.content;
 ['dp-awards','dp-gal','dp-rev'].forEach(id=>{root.getElementById?root.getElementById(id)?.remove():root.querySelector('#'+id)?.remove();root.querySelector(`[data-jump="${id}"]`)?.remove()});
 root.querySelectorAll('.dpstats>div').forEach(x=>{const b=x.querySelector('b');if(b&&/^(\+|undefined\+?|)$/.test(b.textContent.trim()))x.remove()});
 root.querySelectorAll('.dpstats').forEach(x=>{if(!x.children.length)x.remove()});
 const f=root.querySelector('ul.focus');if(f&&!f.children.length){const h=f.previousElementSibling;if(h&&h.tagName==='H3')h.remove();f.remove()}
 root.querySelectorAll('.tl .yr').forEach(y=>{if(!y.textContent.trim())y.remove()});
 return t.innerHTML}

/* ---------- apply, refresh ---------- */
function applyAll(){applyDoctors(cur);applyCats(cur);applyDesign(cur)}
applyAll();
let hooked=null;
function rerender(){window.drawNotice&&drawNotice();if(!hooked)return;const h=(location.hash||'#home').slice(1);
 const a=document.activeElement;if(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))return;
 if(/^(home|partners|doctors|doctor-.+|tests|centre-.+|centres|departments)$/.test(h)||!h){const y=scrollY;hooked();scrollTo(0,y)}}
function update(){const n=pick();if(sig(n)===sig(cur)){cur=n;return}cur=n;applyAll();rerender()}
function ready(){document.documentElement.classList.remove('vcwait')}
async function fetchSrv(){if(!API)return ready();
 try{const r=await fetch(API,{cache:'no-store'});const ct=r.headers.get('content-type')||'';
  if(r.ok&&ct.includes('json')){const j=await r.json();if(j&&j.site&&j.at){const s=j.site;s.at=j.at;srv=s;try{localStorage.setItem('vc_site_srv',JSON.stringify(s))}catch(e){}update()}}}
 catch(e){}
 ready()}
if(API&&!srv){document.documentElement.classList.add('vcwait');setTimeout(ready,2500)}
fetchSrv();
setInterval(()=>{if(document.visibilityState==='visible')fetchSrv()},45000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')fetchSrv()});
addEventListener('storage',e=>{if(e.key==='vc_site'){local=parse('vc_site');update()}});

window.VCLIVE={hook(V,route){
 const _h=V.home;V.home=()=>homeX(_h());
 const _d=V.doctor;V.doctor=id=>docX(_d(id),DOCTORS.find(x=>x.id===id));
 hooked=route}};
})();
