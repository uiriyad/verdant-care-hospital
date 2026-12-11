/* Verdant Care Admin · core: helpers, icons, charts, shell, router, modal, toasts, command palette */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tk=n=>'৳'+Math.round(n||0).toLocaleString('en-IN');
const tkS=n=>n>=1e5?'৳'+(n/1e5).toFixed(n>=1e6?1:2).replace(/\.0+$/,'')+' lakh':tk(n);
const tm=t=>new Date(t).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
const dt=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
const dshort=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short'});
const ago=t=>{const m=Math.round((Date.now()-t)/6e4);if(m<1)return'just now';if(m<60)return m+' min ago';const h=Math.floor(m/60);if(h<24)return h+' h '+(m%60?m%60+' m ':'')+'ago';return Math.floor(h/24)+' d ago'};
const inMin=t=>{const m=Math.round((t-Date.now())/6e4);if(m<0)return Math.abs(m)<60?Math.abs(m)+' min late':Math.floor(Math.abs(m)/60)+' h '+Math.abs(m)%60+' m late';return m<60?m+' min left':Math.floor(m/60)+' h '+m%60+' m left'};
const days=t=>Math.ceil((t-Date.now())/864e5);
const pat=id=>S.PAT.find(p=>p.id===id)||{name:'Walk-in',phone:'—',id};
const doc=id=>S.DOCTORS.find(d=>d.id===id);
const test=c=>S.TESTS.find(t=>t.code===c)||{name:c,price:0};
const usr=id=>S.STAFF.find(u=>u.id===id)||{name:'—',role:'',c:'#6b7886'};
const refr=id=>S.REFS.find(r=>r.id===id);
const ini=n=>String(n).replace(/^Dr\.\s*/,'').split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase();
const COLORS=['#098633','#2f6db5','#c98f00','#b4508a'];
const av=(name,c,photo,cls='')=>`<span class="av ${cls}" style="background:${c||'#16324f'}">${photo?`<img src="${photo}" alt="" onerror="this.remove()">`:''}${photo?'':ini(name)}</span>`;
const davc=d=>av(d.name,['#098633','#2f6db5','#b4508a','#c98f00','#16324f'][S.DOCTORS.indexOf(d)%5],d.photo);
const me=()=>S.user||{role:'Owner',id:'u1'};
const can=k=>ROLES[me().role].includes(k);
const todayInv=()=>S.INV.filter(i=>Date.now()-i.t<864e5);

/* Icons (24px, 1.8 stroke) */
const IP={
 dash:'<rect x="3" y="3" width="7" height="9" rx="2"/><rect x="14" y="3" width="7" height="5" rx="2"/><rect x="14" y="12" width="7" height="9" rx="2"/><rect x="3" y="16" width="7" height="5" rx="2"/>',
 queue:'<path d="M4 6h10M4 12h10M4 18h6"/><circle cx="18" cy="16" r="3"/><path d="M18 6v4"/>',
 bill:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
 flask:'<path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21.5h11.6a2 2 0 0 0 1.7-3L14 9V3"/><path d="M7 15h10"/>',
 file:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
 sign:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M8.5 15.5l2 2 5-5"/>',
 box:'<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8M12 13v8"/>',
 cpu:'<rect x="5" y="5" width="14" height="14" rx="3"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
 tag:'<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="8" cy="8" r="1.5"/>',
 steth:'<path d="M6 3v6a5 5 0 0 0 10 0V3"/><path d="M11 14v2a5 5 0 0 0 10 0v-2"/><circle cx="21" cy="12" r="2"/>',
 share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
 cash:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 12h.01M18 12h.01"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
 msg:'<path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z"/>',
 star:'<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
 shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
 bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 up:'<path d="M7 14l5-5 5 5"/>',dn:'<path d="M7 10l5 5 5-5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 alert:'<path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17.5v.01"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',
 phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 tv:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
 send:'<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
 next:'<path d="M5 4l10 8-10 8z"/><path d="M19 5v14"/>',
 print:'<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>',
 edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 truck:'<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
 barcode:'<path d="M4 5v14M7 5v14M11 5v14M14 5v14M17 5v14M20 5v14"/>',
 bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
 logout:'<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l-5-5 5-5M5 12h11"/>',
 refresh:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
 eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
 pill:'<rect x="3" y="9" width="18" height="6" rx="3" transform="rotate(-45 12 12)"/><path d="M8.5 8.5l7 7"/>',
 heart:'<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>',
 leaf:'<path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15z"/><path d="M5 19l8-8"/>',
 trend:'<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
 wallet:'<path d="M3 7a2 2 0 0 1 2-2h13v4"/><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M16 13.5h.01"/>',
 drop:'<path d="M12 3s7 7.5 7 12a7 7 0 0 1-14 0c0-4.5 7-12 7-12z"/>'
};
const ic=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${IP[n]||''}</svg>`;
const LOGO=`<svg width="36" height="36" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 45c0-9 .4-17 0-25" stroke="#098633" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M23 38C12 40 4 33 3 21c11-1 19 6 20 17z" fill="#098633"/><path d="M25 31c11 2 19-5 20-17-11-1-19 6-20 17z" fill="#ffcc37"/><rect x="20" y="3" width="8" height="20" rx="2" fill="#098633"/><rect x="14" y="9" width="20" height="8" rx="2" fill="#098633"/></svg>`;

/* ===== Charts (hand-built SVG; tooltips via data-tip) ===== */
function barChart(data,o={}){
 const W=o.w||640,Hh=o.h||200,pl=o.pl??40,pb=24,pt=8,n=data.length,max=o.max||Math.max(...data.map(d=>d.v))*1.15||1;
 const step=(W-pl)/n,bw=Math.min(o.bw||28,step*.62),ticks=4,fmt=o.fmt||(v=>v);
 let g='';for(let i=0;i<=ticks;i++){const y=pt+(Hh-pb-pt)*(1-i/ticks);g+=`<line class="grid-l" x1="${pl}" x2="${W}" y1="${y}" y2="${y}"/><text class="ax" x="${pl-8}" y="${y+4}" text-anchor="end">${o.axf?o.axf(max*i/ticks):Math.round(max*i/ticks)}</text>`}
 const bars=data.map((d,i)=>{const h=Math.max(2,(Hh-pb-pt)*d.v/max),x=pl+step*i+(step-bw)/2,y=Hh-pb-h,r=Math.min(4,bw/2);
  const col=d.c||(o.hl!=null&&i===o.hl?'#c98f00':o.color||'#098633');
  return `<g class="b" data-tip="<b>${esc(fmt(d.v))}</b>${esc(d.tip||d.l)}"><rect class="hit" x="${pl+step*i}" y="${pt}" width="${step}" height="${Hh-pb-pt}"/><path class="bar" d="M${x},${Hh-pb}V${y+r}Q${x},${y} ${x+r},${y}H${x+bw-r}Q${x+bw},${y} ${x+bw},${y+r}V${Hh-pb}Z" fill="${col}"/>${(o.lab&&(i%o.lab===0||i===n-1))||!o.lab?`<text class="ax" x="${x+bw/2}" y="${Hh-6}" text-anchor="middle">${esc(d.l)}</text>`:''}</g>`}).join('');
 return `<div class="chart"><svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${esc(o.label||'Bar chart')}">${g}${bars}</svg></div>`;
}
function hbars(data,o={}){const max=Math.max(...data.map(d=>d.v))||1;return `<div class="list">${data.map((d,i)=>`<div class="li" data-tip="<b>${esc((o.fmt||tk)(d.v))}</b>${esc(d.l)}"><div class="tx"><div class="row" style="justify-content:space-between"><b style="font-size:13px">${esc(d.l)}</b><span class="num sm-t" style="font-weight:600">${(o.fmt||tk)(d.v)}</span></div><div class="meter mt4" style="margin-top:6px"><i style="width:${d.v/max*100}%;background:${d.c||'#098633'}"></i></div>${d.s?`<small>${d.s}</small>`:''}</div></div>`).join('')}</div>`}
function donut(segs,o={}){const tot=segs.reduce((s,x)=>s+x.v,0)||1,R=54,C=2*Math.PI*R;let off=0;
 const arcs=segs.map(s=>{const len=C*s.v/tot,gap=segs.length>1?2:0;const a=`<circle r="${R}" cx="70" cy="70" fill="none" stroke="${s.c}" stroke-width="20" stroke-dasharray="${Math.max(0,len-gap)} ${C}" stroke-dashoffset="${-off}" transform="rotate(-90 70 70)" data-tip="<b>${esc(tk(s.v))} · ${Math.round(s.v/tot*100)}%</b>${esc(s.l)}" style="cursor:pointer"/>`;off+=len;return a}).join('');
 return `<div class="row" style="gap:var(--s6);flex-wrap:wrap"><div class="chart" style="width:140px;flex:none"><svg viewBox="0 0 140 140" role="img" aria-label="${esc(o.label||'Share')}">${arcs}<text x="70" y="66" text-anchor="middle" class="ax">${esc(o.center||'Total')}</text><text x="70" y="86" text-anchor="middle" style="font:700 16px DM Sans;fill:#11202f">${esc(o.cv||tkS(tot))}</text></svg></div><div class="list" style="flex:1;min-width:200px">${segs.map(s=>`<div class="li" style="padding:6px 0"><i style="width:10px;height:10px;border-radius:3px;background:${s.c}"></i><div class="tx"><b style="font-size:13px;font-weight:500">${esc(s.l)}</b></div><span class="num" style="font-weight:600">${tk(s.v)}</span><span class="mut num sm-t" style="width:36px;text-align:right">${Math.round(s.v/tot*100)}%</span></div>`).join('')}</div></div>`}
function spark(vals,c='#fff',w=96,h=32){const mx=Math.max(...vals),mn=Math.min(...vals),pts=vals.map((v,i)=>`${i/(vals.length-1)*w},${h-2-(v-mn)/(mx-mn||1)*(h-4)}`).join(' ');return `<svg class="spark" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`}
function lineChart(vals,labels,o={}){const W=o.w||720,Hh=o.h||220,pl=48,pb=24,pt=8,max=Math.max(...vals)*1.12,n=vals.length,x=i=>pl+(W-pl-8)*i/(n-1),y=v=>pt+(Hh-pb-pt)*(1-v/max);
 let g='';for(let i=0;i<=4;i++){const yy=pt+(Hh-pb-pt)*(1-i/4);g+=`<line class="grid-l" x1="${pl}" x2="${W}" y1="${yy}" y2="${yy}"/><text class="ax" x="${pl-8}" y="${yy+4}" text-anchor="end">${o.axf?o.axf(max*i/4):Math.round(max*i/4)}</text>`}
 const p=vals.map((v,i)=>`${x(i)},${y(v)}`).join(' ');
 const pts=vals.map((v,i)=>`<g data-tip="<b>${esc((o.fmt||tk)(v))}</b>${esc(labels[i])}"><rect class="hit" x="${x(i)-(W-pl)/n/2}" y="${pt}" width="${(W-pl)/n}" height="${Hh-pb-pt}"/><circle cx="${x(i)}" cy="${y(v)}" r="${i===n-1?5:0}" fill="#098633" stroke="#fff" stroke-width="2"/></g>`).join('');
 const lab=labels.map((l,i)=>i%Math.ceil(n/7)===0||i===n-1?`<text class="ax" x="${x(i)}" y="${Hh-6}" text-anchor="middle">${esc(l)}</text>`:'').join('');
 return `<div class="chart"><svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${esc(o.label||'Trend')}"><defs><linearGradient id="lg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#098633" stop-opacity=".18"/><stop offset="1" stop-color="#098633" stop-opacity="0"/></linearGradient></defs>${g}<polygon points="${x(0)},${Hh-pb} ${p} ${x(n-1)},${Hh-pb}" fill="url(#lg)"/><polyline points="${p}" fill="none" stroke="#098633" stroke-width="2" stroke-linejoin="round"/>${pts}${lab}</svg></div>`}

/* Tooltip */
document.addEventListener('mouseover',e=>{const t=e.target.closest('[data-tip]'),tip=$('#tip');if(!t){tip.classList.remove('on');return}tip.innerHTML=t.dataset.tip;tip.classList.add('on')});
document.addEventListener('mousemove',e=>{const tip=$('#tip');if(!tip.classList.contains('on'))return;const w=tip.offsetWidth;tip.style.left=Math.min(innerWidth-w-8,e.clientX+14)+'px';tip.style.top=(e.clientY-tip.offsetHeight-12)+'px'});

/* ===== Toasts, SMS, activity log ===== */
function toast(title,msg='',kind=''){const el=document.createElement('div');el.className='toast '+kind;el.innerHTML=`<span class="ti">${ic(kind==='sms'?'msg':'check','sm')}</span><div><b>${esc(title)}</b>${msg?`<p class="${kind==='sms'?'bn':''}">${esc(msg)}</p>`:''}</div>`;$('#toasts').append(el);while($('#toasts').children.length>3)$('#toasts').firstElementChild.remove();setTimeout(()=>{el.style.transition='opacity .3s';el.style.opacity=0;setTimeout(()=>el.remove(),300)},kind==='sms'?5200:3400)}
function fill(t,v){return t.replace(/\{(\w+)\}/g,(m,k)=>v[k]??m)}
function sms(to,kind,vars,quiet){const text=fill(S.TEMPL[kind]||kind,vars);S.SMS.unshift({t:Date.now(),to,kind,text,ok:true});if(!quiet)toast('SMS sent to '+to,text,'sms');return text}
function log(a){S.ACT.unshift({t:Date.now(),u:me().id,a});S.ACT=S.ACT.slice(0,60)}

/* ===== Modal ===== */
function modal(title,body,foot='',wide){closeModal();const ov=document.createElement('div');ov.className='ov';ov.id='ov';ov.innerHTML=`<div class="mdl ${wide?'w':''}" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="mh"><h3>${title}</h3><button class="ib" data-a="closeModal" aria-label="Close">${ic('x')}</button></div><div class="mb">${body}</div>${foot?`<div class="mf">${foot}</div>`:''}</div>`;ov.addEventListener('mousedown',e=>{if(e.target===ov)closeModal()});document.body.append(ov);setTimeout(()=>{const f=$('#ov input:not([type=hidden]),#ov select');f&&f.focus()},40);return ov}
function closeModal(){$('#ov')?.remove()}

/* ===== Actions (event delegation: data-a="name" data-x="arg") ===== */
const A={closeModal,
 nav(){document.body.classList.toggle('navopen')},
 go(x){location.hash='#/'+x},
 reset(){resetDemo();closeModal();toast('Demo numbers reset','Your website and prices are kept');render()},
 resetAll(){resetDemo(true);closeModal();toast('Everything reset','Original website, prices and doctors');render()},
 logout(){S.user=null;save();boot()},
 cmd(){openCmd()},
 menu(){modal('Account',`<div class="row" style="margin-bottom:var(--s5)">${av(usr(me().id).name,usr(me().id).c,'','lg')}<div><b style="font-size:16px">${esc(usr(me().id).name)}</b><div class="mut">${esc(me().role)} · ${esc(BRANCHES[S.branch])}</div></div></div>
  <div class="fld"><span>Switch role (to show what each person sees)</span><select class="sel" id="swr">${Object.keys(ROLES).map(r=>`<option ${r===me().role?'selected':''}>${r}</option>`).join('')}</select></div>
  <div class="fld mt5"><span>Text size</span><div class="seg"><button class="${S.BIG?'':'on'}" data-a="textSize" data-x="normal">Normal</button><button class="${S.BIG?'on':''}" data-a="textSize" data-x="big" style="font-size:16px">Large</button></div></div>
  <div class="list mt5"><a class="li" href="../index.html" target="_blank">${ic('globe')}<div class="tx"><b>Open the public website</b><small>See notice, rate list and doctor status update live</small></div>${ic('arrow','sm')}</a>
  ${window.CLOUD&&CLOUD.state!=='local'?`<button class="li" data-a="${CLOUD.key?'cloudInfo':'cloudKey'}" style="text-align:left">${ic('globe')}<div class="tx" data-noi18n><b>${ADMIN_LANG==='bn'?'লাইভ ওয়েবসাইটে প্রকাশ':'Publish to the live website'}</b><small>${CLOUD.key?(ADMIN_LANG==='bn'?'এই ডিভাইস যুক্ত আছে':'This device is connected'):(ADMIN_LANG==='bn'?'পাসওয়ার্ড দিন, তাহলে সব রোগী পরিবর্তন দেখবেন':'Enter the password so every patient sees your changes')}</small></div></button>`:''}
  <button class="li" data-a="reset" style="text-align:left">${ic('refresh')}<div class="tx"><b>Reset demo numbers</b><small>Fresh patients, bills and samples. Keeps your website and prices.</small></div></button>
  <button class="li" data-a="resetAll" style="text-align:left">${ic('trash')}<div class="tx"><b>Reset everything</b><small>Back to the original website, prices and doctors</small></div></button>
  <button class="li" data-a="logout" style="text-align:left">${ic('logout')}<div class="tx"><b>Sign out</b><small>Back to the sign-in screen</small></div></button></div>`,`<button class="btn g" data-a="swrole">Apply</button>`)},
 swrole(){const r=$('#swr').value;S.user={role:r,id:roleUser(r)};save();closeModal();if(!can(cur()))location.hash='#/dash';render();toast('Now viewing as '+r,'The menu shows only what this role can use')},
 branch(x,el){S.branch=+el.value;save();toast('Branch: '+BRANCHES[S.branch],'Demo shows the same sample data for every branch')}
};
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const f=A[t.dataset.a];if(!f)return;if(t.tagName==='A'||t.tagName==='BUTTON')e.preventDefault();f(t.dataset.x,t,e)});
document.addEventListener('change',e=>{const t=e.target.closest('[data-c]');if(t&&A[t.dataset.c])A[t.dataset.c](t.dataset.x,t,e)});
document.addEventListener('input',e=>{const t=e.target.closest('[data-i]');if(t&&A[t.dataset.i])A[t.dataset.i](t.dataset.x,t,e)});
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openCmd()}if(e.key==='Escape'){closeModal();$('.tv')?.remove()}});

/* ===== Pages registry & nav ===== */
const P={};
const NAV=[
 ['Home',[['dash','Today','dash'],['analytics','Income & trends','chart']]],
 ['Front desk',[['serials','Doctor serials','queue'],['billing','Make a bill','bill'],['patients','Patients','users'],['home','Home collection','truck']]],
 ['Lab',[['samples','Track samples','flask'],['reports','Sign reports','sign'],['inventory','Stock','box'],['machines','Machines','cpu']]],
 ['Money',[['rates','Prices & packages','tag'],['cash','Close the day','cash'],['referrals','Referrals','share']]],
 ['Website & people',[['website','My website','globe'],['doctors','Doctors','steth'],['sms','SMS','msg'],['feedback','Complaints','star'],['staff','Staff','user'],['compliance','Licences','shield']]]
];
function counts(){const n=Date.now();return{
 serials:Object.values(S.SER).flat().filter(s=>s.st==='wait').length,
 samples:[S.SAMPLES.filter(s=>s.stage<4&&s.due<n).length,'r'],
 reports:S.SAMPLES.filter(s=>s.stage===3).length,
 inventory:[S.INVEN.filter(i=>i.stock<i.min).length,'r'],
 feedback:S.TICKETS.filter(t=>t.st==='Open').length,
 home:S.HOME.filter(h=>h.st==='New').length,
 compliance:[S.COMPLY.filter(c=>days(c.exp)<30).length,'r'],
 machines:[S.MACH.filter(m=>m.status!=='Running').length,'r']}}
const roleUser=r=>({Owner:'u1',Manager:'u2','Front desk':'u3',Lab:'u6',Doctor:'u1',Accounts:'u11'})[r]||'u1';
const cur=()=>(location.hash.replace(/^#\/?/,'').split('/')[0])||'dash';

function shell(){
 const c=counts(),k=cur();
 const navh=NAV.map(([g,items])=>{const its=items.filter(i=>can(i[0]));if(!its.length)return'';return `<h6>${g}</h6>`+its.map(([id,l,i])=>{let n=c[id],r='';if(Array.isArray(n)){r=n[1];n=n[0]}return `<a href="#/${id}" class="${k===id?'on':''}">${ic(i)}<span>${l}</span>${n?`<span class="ct ${r}">${n}</span>`:''}</a>`}).join('')}).join('');
 const u=usr(me().id);const alerts=c.samples[0]+c.inventory[0]+c.compliance[0]+c.machines[0];
 return `<div class="app"><aside class="side" aria-label="Main menu">
  <div class="brand">${LOGO}<div><b>Verdant Care</b><small>Diagnostic admin</small></div></div>
  <div class="branch"><span class="dot">${BRANCHES[S.branch][0]}</span><label class="sr" for="brs">Branch</label><select id="brs" data-c="branch">${BRANCHES.map((b,i)=>`<option value="${i}" ${i===S.branch?'selected':''}>${b}</option>`).join('')}</select></div>
  <nav class="nav">${navh}</nav>
  <div class="side-foot"><div class="upsell"><b>Patients see changes instantly</b><p>Prices, notices and doctor status sync to the website.</p><a href="../index.html" target="_blank">Open website ${ic('arrow','sm')}</a></div></div>
 </aside>
 <div class="main"><header class="top" id="top">
  <button class="ib burger" data-a="nav" aria-label="Menu">${ic('menu')}</button>
  <button class="search" data-a="cmd" aria-label="Search">${ic('search','sm')}<span>Search patient, phone, invoice, test…</span><span class="kbd">Ctrl K</span></button>
  <div class="sp"></div>
  ${window.cloudChip?cloudChip():''}
  ${langSw()}
  <a class="ib" href="#/dash" aria-label="${alerts} alerts">${ic('bell')}${alerts?`<span class="bdg">${alerts}</span>`:''}</a>
  <button class="me" data-a="menu">${av(u.name,u.c)}<div><b>${esc(u.name)}</b><small>${esc(me().role)}</small></div></button>
 </header><main class="content" id="page"></main></div></div>`;
}

function render(){
 applyTextSize();document.documentElement.lang=ADMIN_LANG;
 if(!S.user){$('#root').innerHTML=login();return}
 let k=cur();if(!P[k]||!can(k)){k='dash'}
 const sy=scrollY;$('#root').innerHTML=shell();
 const pg=P[k];$('#page').innerHTML=pg.r(location.hash.split('/').slice(2).join('/'));pg.after&&pg.after();
 document.title=pg.t+' · Verdant Care Admin';document.body.classList.remove('navopen');
 if(render.keep)scrollTo(0,sy);render.keep=false;
}
const rerender=()=>{render.keep=true;render()};
function head(eyebrow,title,sub,acts='',solves=''){const k=cur(),hp=HELP[k],hid=(S.HELPOFF||[]).includes(k);
 return `<div class="ph"><div class="t"><div class="eyebrow">${eyebrow}</div><h1>${title}</h1>${sub?`<p>${sub}</p>`:''}${solves?`<span class="solves">${ic('bolt','sm')}<span><b>Solves:</b> ${solves}</span></span>`:''}</div><div class="acts">${hp&&hid?`<button class="btn o" data-a="helpT">${ic('info','sm')}How to use</button>`:''}${acts}</div></div>${hp&&!hid?`<div class="help"><h4>${ic('info','sm')}How to use this page<button class="btn gh sm x" data-a="helpT">${ic('x','sm')}Hide</button></h4><ol>${hp.map(x=>`<li><span>${x}</span></li>`).join('')}</ol></div>`:''}`}
const HELP={
 dash:['Cards at the top need action first. Tap one to fix it.','The big buttons take you straight to everyday jobs.','Numbers update by themselves. Nothing to refresh.'],
 serials:['Pick the doctor at the top.','Press “Call next” when the doctor is ready for the next patient.','If the doctor is late, press “Doctor late”. Every waiting patient gets an SMS.'],
 billing:['Type the patient’s phone number. Old patients fill in by themselves.','Tap tests to add them. Prices come from the price list.','Choose how they paid and press “Create invoice”.'],
 patients:['Search by phone number or name.','Open a patient to see every visit, report and bill.','Press “New invoice” to bill them again.'],
 home:['New requests appear in the first column.','Open a card, choose a collector and press the green button.','Each step sends the patient an SMS.'],
 samples:['Scan the barcode on the tube, or tap a card.','Press the green button to move it to the next step.','Red cards are late. Do those first.'],
 reports:['Open a report from the list.','Check the numbers. Red rows are outside the normal range.','Press “Sign & send to patient”. The patient gets an SMS with a download link.'],
 inventory:['Red rows are running out.','Press “Reorder” to place an order.','When goods arrive, press “Receive stock”.'],
 machines:['Log the daily QC pass for each machine.','If a machine has a problem, press “Report problem”.','Watch the calibration dates in yellow and red.'],
 rates:['Type a new price in the box. It saves by itself.','Use the switch to show or hide a test on the website.','Use “Schedule” for a price that starts on a later date.'],
 cash:['At the end of a shift press “Count & close”.','Enter how many notes of each kind are in the drawer.','Any shortfall shows in red with the person’s name.'],
 referrals:['Commission is worked out on every bill by itself.','Press “Statement” to see or print a month.','Press “Pay” when you hand over the money.'],
 doctors:['Change today’s status from the list: available, late or on leave.','Press the pencil to edit days, time or fee.','Changes show on the website straight away.'],
 website:['Choose a tab: notice, doctors, services, specialties, home page or design.','Make your change. It saves by itself.','Press “Open website” to see it live.'],
 sms:['Turn each automatic message on or off with the switch.','Edit the Bangla text if you like. Words in {braces} fill in by themselves.','Sent messages are listed at the bottom.'],
 feedback:['Open complaints are at the top.','Choose who will handle each one.','Press “Resolve” and write what was done. The patient gets an SMS.'],
 staff:['Each person has their own sign-in.','The table shows what each role can do.','The activity log shows who did what and when.'],
 compliance:['Red and yellow cards need renewing soon.','After renewing, press “Mark renewed”.','Log medical waste every day, ready for inspections.'],
 analytics:['Choose 7 or 30 days at the top.','Point at any chart to see exact numbers.','Use this to plan staff, stock and offers.']
};
A.helpT=()=>{const k=cur();S.HELPOFF=S.HELPOFF||[];S.HELPOFF=S.HELPOFF.includes(k)?S.HELPOFF.filter(x=>x!==k):[...S.HELPOFF,k];save();rerender()};
window.ADMIN_LANG=(()=>{try{return localStorage.getItem('vc-admin-lang')||'bn'}catch(e){return'bn'}})();
const langSw=()=>`<div class="lang" role="group" aria-label="Language"><button class="${ADMIN_LANG==='en'?'on':''}" data-a="lang" data-x="en" lang="en">EN</button><button class="${ADMIN_LANG==='bn'?'on':''}" data-a="lang" data-x="bn" lang="bn">বাংলা</button></div>`;
A.lang=l=>{window.ADMIN_LANG=l;try{localStorage.setItem('vc-admin-lang',l)}catch(e){}document.documentElement.lang=l;window.VCI18N&&VCI18N.set(l);S.user?rerender():($('#root').innerHTML=login())};
const applyTextSize=()=>document.documentElement.classList.toggle('big',!!S.BIG);
A.textSize=v=>{S.BIG=v==='big';save();applyTextSize();rerender()};
addEventListener('hashchange',()=>{render.keep=false;render()});
addEventListener('scroll',()=>$('#top')?.classList.toggle('scr',scrollY>4),{passive:true});

/* ===== Login (demo: pick a role) ===== */
let pickRole='Owner';
const RDESC={Owner:['dash','Everything, plus money and licences'],Manager:['shield','Daily operations and website'],'Front desk':['bill','Serials, billing, patients'],Lab:['flask','Samples, reports, stock, machines'],Doctor:['steth','Own queue and report sign-off'],Accounts:['cash','Cash, dues and commissions']};
function login(){return `<div class="login"><div class="art"><div class="row">${LOGO}<b style="font-size:18px">Verdant Care Diagnostic</b></div>
 <div><h2>Run the whole centre from one screen.</h2><ul>
 <li><i>${ic('queue','sm')}</i>Live doctor serials with SMS, no more paper</li>
 <li><i>${ic('tag','sm')}</i>One rate list for counter, invoice and website</li>
 <li><i>${ic('flask','sm')}</i>Every sample tracked to a signed report</li>
 <li><i>${ic('cash','sm')}</i>Cash, dues and commissions closed daily</li></ul></div>
 <small style="opacity:.6">Demo with sample data · fictional centre</small></div>
 <div class="frm"><div><div class="row" style="justify-content:space-between">${LOGO}${langSw()}</div><h1>Sign in</h1><p class="mut">Choose who you are for this demo. Each role sees only its own tools.</p>
 <div class="roles">${Object.keys(RDESC).map(r=>`<button class="role ${r===pickRole?'on':''}" data-a="pickrole" data-x="${r}"><span class="ic">${ic(RDESC[r][0])}</span><b>${r}</b><small>${RDESC[r][1]}</small></button>`).join('')}</div>
 ${window.CLOUD&&CLOUD.state!=='local'?`<label class="fld mt5" data-noi18n><span>${ADMIN_LANG==='bn'?'ওয়েবসাইটের পাসওয়ার্ড (প্রকাশ করতে লাগবে)':'Website password (needed to publish)'}</span><input class="inp" id="lk" type="password" autocomplete="current-password" value="${esc(window.__lk||'')}" oninput="window.__lk=this.value" placeholder="${ADMIN_LANG==='bn'?'না দিলেও সব ঘুরে দেখতে পারবেন':'Leave empty to try it without publishing'}"></label>`:''}
 <button class="btn p mt5" style="width:100%;height:48px" data-a="signin">Continue as ${pickRole} ${ic('arrow','sm')}</button>
 <p class="mut sm-t" style="margin-top:var(--s4);text-align:center">A real install uses phone number + OTP and per-user passwords.</p></div></div></div>`}
A.pickrole=x=>{pickRole=x;$('#root').innerHTML=login()};
A.signin=async()=>{const k=(window.__lk||'').trim();
 if(k&&window.CLOUD&&!(CLOUD.key===k)){const b=$('[data-a="signin"]');if(b)b.disabled=true;const ok=await CLOUD.connect(k);if(b)b.disabled=false;
  if(!ok){toast(ADMIN_LANG==='bn'?'পাসওয়ার্ড ভুল':'Wrong password',ADMIN_LANG==='bn'?'পাসওয়ার্ড দেখে আবার চেষ্টা করুন, বা খালি রেখে ঢুকুন।':'Check the password, or leave it empty to try without publishing.','warn');return}}
 window.__lk='';S.user={role:pickRole,id:roleUser(pickRole)};save();location.hash='#/dash';render()};

/* ===== Command palette ===== */
function openCmd(){
 const items=[];NAV.forEach(([g,its])=>its.forEach(([id,l,i])=>can(id)&&items.push({g:'Go to',l,i,s:'',go:'#/'+id})));
 S.PAT.forEach(p=>items.push({g:'Patients',l:p.name,i:'user',s:p.phone+' · '+p.id,go:'#/patients/'+p.id}));
 S.TESTS.forEach(t=>items.push({g:'Tests',l:t.name,i:'tag',s:tk(t.price),go:'#/rates'}));
 S.INV.slice(0,40).forEach(v=>items.push({g:'Invoices',l:v.no,i:'bill',s:pat(v.pid).name+' · '+tk(v.net),go:'#/billing/'+v.no}));
 modal('Search',`<div class="cmd"><div class="ci">${ic('search')}<input id="cq" placeholder="Type a name, phone, invoice or test" autocomplete="off"></div><div class="cl" id="cl"></div></div>`);
 $('#ov .mdl').classList.add('cmd');$('#ov .mh').remove();$('#ov .mb').style.padding=0;
 let sel=0,list=[];
 const draw=()=>{const q=$('#cq').value.toLowerCase().trim();list=(q?items.filter(x=>(x.l+' '+x.s).toLowerCase().includes(q)):items.filter(x=>x.g==='Go to')).slice(0,12);sel=Math.min(sel,list.length-1);let g='';$('#cl').innerHTML=list.length?list.map((x,i)=>{const h=x.g!==g?`<div class="cg">${x.g}</div>`:'';g=x.g;return h+`<div class="co ${i===sel?'on':''}" data-go="${x.go}">${ic(x.i,'sm')}<span>${esc(x.l)}</span><small>${esc(x.s)}</small></div>`}).join(''):`<div class="empty">No match for “${esc(q)}”</div>`};
 draw();$('#cq').addEventListener('input',()=>{sel=0;draw()});
 $('#cq').addEventListener('keydown',e=>{if(e.key==='ArrowDown'){sel=Math.min(list.length-1,sel+1);draw();e.preventDefault()}if(e.key==='ArrowUp'){sel=Math.max(0,sel-1);draw();e.preventDefault()}if(e.key==='Enter'&&list[sel]){closeModal();location.hash=list[sel].go}});
 $('#cl').addEventListener('click',e=>{const o=e.target.closest('[data-go]');if(o){closeModal();location.hash=o.dataset.go}});
}

/* Small shared bits */
const empty=(t,i='check')=>`<div class="empty">${ic(i)}<p style="margin-top:var(--s2)">${t}</p></div>`;
const stPill=st=>({Running:'g','QC failed':'r','Service due':'y',Down:'r',Open:'r','In progress':'y',Resolved:'g',New:'y',Assigned:'b','On the way':'b',Collected:'g','Delivered to lab':'n'})[st]||'n';

const App={boot(){render();setInterval(()=>{if(!$('#ov')&&!$('.tv')&&document.visibilityState==='visible'&&['dash','samples'].includes(cur()))rerender()},60000)}};
function boot(){render()}
