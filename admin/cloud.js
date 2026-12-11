/* Verdant Care Admin · publish website changes to the live website.
   On the live site (Vercel) the website settings are kept on the server, so every visitor sees them.
   Saving there needs the website password, typed once per device. Without it, the admin works as a
   preview: changes stay in this browser. When the page is opened without a server (a file or a
   preview copy), everything stays in this browser, as before. */
(function(){
const API=/^https?:$/.test(location.protocol)?new URL('../api/site',location.href).href:null;
const C=window.CLOUD={state:API?'checking':'local',key:null,last:0};
try{C.key=localStorage.getItem('vc-admin-key')||null}catch(e){}
const T=(en,bn)=>window.ADMIN_LANG==='bn'?bn:en;
const hm=t=>new Date(t).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
const sameDay=t=>new Date(t).toDateString()===new Date().toDateString();

function chip(){const s=C.state;
 if(s==='local')return `<span class="cloud" id="cloudChip" data-noi18n title="${T('Not connected to the live website. Changes show on the website in this browser only.','লাইভ ওয়েবসাইটের সাথে যুক্ত নয়। পরিবর্তন শুধু এই ব্রাউজারের ওয়েবসাইটে দেখা যাবে।')}"><i></i><span>${T('Demo · this browser','ডেমো · এই ব্রাউজার')}</span></span>`;
 if(s==='checking')return `<span class="cloud wait" id="cloudChip" data-noi18n><i></i><span>${T('Connecting…','যুক্ত হচ্ছে…')}</span></span>`;
 if(s==='preview')return `<button class="cloud warn" id="cloudChip" data-noi18n data-a="cloudKey" title="${T('Changes stay on this device until you enter the website password','ওয়েবসাইটের পাসওয়ার্ড না দেওয়া পর্যন্ত পরিবর্তন এই ডিভাইসেই থাকবে')}"><i></i><span>${T('Preview · tap to publish','প্রিভিউ · প্রকাশ করতে চাপুন')}</span></button>`;
 if(s==='saving')return `<span class="cloud wait" id="cloudChip" data-noi18n><i></i><span>${T('Publishing…','প্রকাশ হচ্ছে…')}</span></span>`;
 if(s==='error')return `<button class="cloud bad" id="cloudChip" data-noi18n data-a="cloudRetry"><i></i><span>${T('Not published · retry','প্রকাশ হয়নি · আবার চেষ্টা')}</span></button>`;
 return `<button class="cloud ok" id="cloudChip" data-noi18n data-a="cloudInfo" title="${T('Connected: every change shows on the live website','যুক্ত: প্রতিটি পরিবর্তন লাইভ ওয়েবসাইটে দেখায়')}"><i></i><span>${C.last?T('Published ','প্রকাশিত ')+hm(C.last):T('Website up to date','ওয়েবসাইট হালনাগাদ')}</span></button>`}
window.cloudChip=chip;
function setState(s){const was=C.state;C.state=s;const el=document.getElementById('cloudChip');if(el)el.outerHTML=chip();
 if(was!==s&&(was==='checking'||s==='local')&&window.S&&!S.user&&document.querySelector('.login')&&typeof login==='function')document.getElementById('root').innerHTML=login()}

async function getDoc(){const r=await fetch(API+'?full=1',{cache:'no-store'});if(!r.ok)throw new Error('http '+r.status);const ct=r.headers.get('content-type')||'';if(!ct.includes('json'))throw new Error('not json');return r.json()}
async function check(key){const r=await fetch(API,{method:'POST',headers:{'content-type':'application/json','x-admin-key':key},body:JSON.stringify({check:true})});return r.status===200}

/* Bring this device up to date with what the live website shows */
function merge(doc){const a=doc.admin||{};
 ['SITE','WEB','TESTS','PACKAGES'].forEach(k=>{if(a[k])S[k]=a[k]});
 if(Array.isArray(a.DOCTORS)&&a.DOCTORS.length){const today=sameDay(doc.at);const mine=Object.fromEntries(S.DOCTORS.map(d=>[d.id,d]));
  S.DOCTORS=a.DOCTORS.map(d=>{const o=mine[d.id]||{};const x=Object.assign({},d);if(!today){x.status=x.status==='late'?'on':x.status;x.late=0}if(!x.photo&&o.photo&&!String(o.photo).startsWith('data:'))x.photo=o.photo;return x});
  S.DOCTORS.forEach(d=>{if(!S.SER[d.id])S.SER[d.id]=[]})}
 S.WEBAT=doc.at;save(true)}

let busy=false,timer=null,again=false;
async function sync(force){if(!API||busy)return;busy=true;
 try{const doc=await getDoc();
  if(doc.at&&doc.admin&&(!S.WEBAT||doc.at>S.WEBAT)){merge(doc);if(S.user&&!document.getElementById('ov'))rerender()}
  else if(C.key&&(force||!doc.at||(S.WEBAT&&S.WEBAT>doc.at))){busy=false;return push()}
  setState(C.key?'live':'preview')}
 catch(e){setState(C.state==='checking'?'local':C.state)}
 busy=false;if(again){again=false;push()}}

async function push(){if(!API||!C.key)return;if(busy){again=true;return}busy=true;clearTimeout(timer);setState('saving');
 const body={at:S.WEBAT||Date.now(),site:window.__siteOut||buildSite(),admin:{SITE:S.SITE,WEB:S.WEB,TESTS:S.TESTS,PACKAGES:S.PACKAGES,DOCTORS:S.DOCTORS}};
 try{const r=await fetch(API,{method:'POST',headers:{'content-type':'application/json','x-admin-key':C.key},body:JSON.stringify(body)});
  if(r.status===401){forget();busy=false;toast(T('Website password needed','ওয়েবসাইটের পাসওয়ার্ড দরকার'),T('Changes are saved on this device only. Enter the password to publish them.','পরিবর্তন শুধু এই ডিভাইসে আছে। প্রকাশ করতে পাসওয়ার্ড দিন।'),'warn');return}
  if(!r.ok)throw new Error('http '+r.status);
  const j=await r.json();C.last=Date.now();
  if(j.photos&&Object.keys(j.photos).length){S.DOCTORS.forEach(d=>{if(j.photos[d.id]&&String(d.photo||'').startsWith('data:'))d.photo=j.photos[d.id]});save(true)}
  busy=false;setState('live');if(again){again=false;push()}}
 catch(e){busy=false;setState('error');timer=setTimeout(push,10000)}}

function schedule(){if(!API)return;if(!C.key){if(C.state!=='local')setState('preview');return}clearTimeout(timer);setState('saving');timer=setTimeout(push,700)}
addEventListener('vc-site-change',schedule);
function forget(){C.key=null;try{localStorage.removeItem('vc-admin-key')}catch(e){}setState(API?'preview':'local')}
async function connect(key){key=(key||'').trim();if(!key)return false;
 try{if(!(await check(key)))return false}catch(e){return false}
 C.key=key;try{localStorage.setItem('vc-admin-key',key)}catch(e){}await sync(true);if(C.state!=='saving'&&C.state!=='error')setState('live');return true}
C.connect=connect;C.sync=sync;

const eye=`<div class="fld"><span>${T('Website password','ওয়েবসাইটের পাসওয়ার্ড')}</span><input class="inp" id="ck" type="password" autocomplete="current-password" placeholder="${T('Type the password','পাসওয়ার্ড লিখুন')}"></div>`;
Object.assign(A,{
 async cloudKey(){modal(T('Publish to the live website','লাইভ ওয়েবসাইটে প্রকাশ'),`<p data-noi18n>${T('Right now your changes stay on this device. Type the website password once and every change you make will show on the live website for all patients.','এখন আপনার পরিবর্তন শুধু এই ডিভাইসে থাকছে। একবার ওয়েবসাইটের পাসওয়ার্ড দিন, তারপর প্রতিটি পরিবর্তন সব রোগীর জন্য লাইভ ওয়েবসাইটে দেখাবে।')}</p><div class="mt5" data-noi18n>${eye}</div>`,`<button class="btn o" data-a="closeModal">${T('Not now','এখন না')}</button><button class="btn p" data-a="cloudKeySave">${T('Connect','যুক্ত করুন')}</button>`);setTimeout(()=>$('#ck')&&$('#ck').focus(),50)},
 async cloudKeySave(){const v=$('#ck').value;const b=document.querySelector('[data-a="cloudKeySave"]');if(b)b.disabled=true;const ok=await connect(v);if(b)b.disabled=false;
  if(!ok){toast(T('Wrong password','পাসওয়ার্ড ভুল'),T('Check the password and try again.','পাসওয়ার্ড দেখে আবার চেষ্টা করুন।'),'warn');return}
  closeModal();toast(T('Connected to the live website','লাইভ ওয়েবসাইটের সাথে যুক্ত'),T('Every change now shows for all patients.','এখন প্রতিটি পরিবর্তন সব রোগী দেখবেন।'));rerender()},
 cloudInfo(){modal(T('Live website','লাইভ ওয়েবসাইট'),`<div data-noi18n><p>${T('This device is connected. Every change to prices, doctors, services, the notice or the design is published to the website within a second.','এই ডিভাইস যুক্ত আছে। মূল্য, ডাক্তার, সেবা, নোটিশ বা ডিজাইনের প্রতিটি পরিবর্তন এক সেকেন্ডের মধ্যে ওয়েবসাইটে প্রকাশ হয়।')}</p>
  <p class="mut mt3">${C.last?T('Last published at ','শেষ প্রকাশ ')+hm(C.last):T('Everything is up to date.','সবকিছু হালনাগাদ আছে।')}</p></div>`,`<button class="btn o" data-a="cloudForget">${T('Stop publishing from this device','এই ডিভাইস থেকে প্রকাশ বন্ধ')}</button><a class="btn p" href="../index.html" target="_blank">${T('Open website','ওয়েবসাইট খুলুন')}</a>`)},
 cloudForget(){forget();closeModal();toast(T('Disconnected','যুক্ত নেই'),T('Changes now stay on this device.','পরিবর্তন এখন শুধু এই ডিভাইসে থাকবে।'));rerender()},
 cloudRetry(){push()}
});

if(API){sync();setInterval(()=>{if(document.visibilityState==='visible'&&!busy&&C.state!=='saving')sync()},60000);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&!busy)sync()})}
})();
