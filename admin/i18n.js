/* Verdant Care Admin · Bangla / English switch.
   The screens are written in English; in Bangla mode every piece of text is swapped using the
   dictionary (BN) and patterns (RULES) below. Names of people and tests stay as typed.
   To add a word: add 'English': 'বাংলা' to BN. */
(function(){
const DIG='০১২৩৪৫৬৭৮৯';const n=s=>String(s);/* staff are used to English digits on bills, so digits stay */
const BN=window.ADMIN_BN||{};
const RULES=window.ADMIN_RULES||[];
const live=s=>{const S=window.S;if(!S)return null;for(const d of S.DOCTORS||[])if(d.name===s&&d.bn)return d.bn;const W=S.WEB||{};for(const c of W.docCats||[])if(c.en===s&&c.bn)return c.bn;for(const v of W.services||[])if(v.en===s&&v.bn)return v.bn;for(const v of W.sections||[])if(v.en===s&&v.bn)return v.bn;return null};
const look=s=>Object.prototype.hasOwnProperty.call(BN,s)?BN[s]:live(s);
function tr(s){const v=look(s);if(v!=null)return v;
 for(const[re,f]of RULES){const m=s.match(re);if(m)return f(m,tr)}
 for(const sep of[' · ',', ',' — ']){if(s.includes(sep)){const parts=s.split(sep).map(p=>{const t=p.trim();return look(t)??(RULES.some(([re])=>re.test(t))?tr(t):(/^[\d৳.,%:\s\-–+]+$/.test(t)||!/[A-Za-z]/.test(t)?t:null))});if(parts.some((p,i)=>p!==s.split(sep)[i].trim())&&parts.every(p=>p!=null))return parts.join(sep)}}
 return null}
window.atr=tr;
let lang=window.ADMIN_LANG||'bn';
const SKIP='script,style,.mono,.tag,[data-noi18n],textarea,option[value^="VC"],.bn';
function apply(root){if(lang!=='bn'||!root)return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:t=>{const p=t.parentElement;return !p||p.closest(SKIP)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});
 const list=[];let t;while((t=w.nextNode()))list.push(t);
 for(const x of list){const raw=x.data,key=raw.replace(/\s+/g,' ').trim();if(!key||!/[A-Za-z]/.test(key))continue;const v=tr(key);if(v==null||v===key)continue;
  const op=x.parentElement;if(op&&op.tagName==='OPTION'&&!op.hasAttribute('value'))op.setAttribute('value',key);/* the form keeps the English value */
  x.data=raw.replace(/\S[\s\S]*\S|\S/,()=>v)}
 const els=root.nodeType===1?[root,...root.querySelectorAll('[placeholder],[aria-label],[title],[data-tip]')]:[];
 for(const el of els){for(const a of['placeholder','aria-label','title']){const val=el.getAttribute&&el.getAttribute(a);if(!val)continue;const v=tr(val.trim());if(v!=null)el.setAttribute(a,v)}
  const dt=el.getAttribute&&el.getAttribute('data-tip');if(dt&&!el.__tipdone){el.__tipdone=1;el.setAttribute('data-tip',dt.replace(/<\/b>([^<]+)$/,(m,x)=>'</b>'+(tr(x.trim())||x)).replace(/<b>([^<]+)<\/b>/,(m,x)=>'<b>'+(tr(x.trim())||x)+'</b>'))}}
}
const mo=new MutationObserver(ms=>{if(lang!=='bn')return;for(const m of ms)m.addedNodes.forEach(nd=>{if(nd.nodeType===3){nd.parentElement&&apply(nd.parentElement)}else if(nd.nodeType===1)apply(nd)})});
mo.observe(document.body,{childList:true,subtree:true});
window.VCI18N={set(l){lang=l;document.documentElement.lang=l;if(l==='bn')apply(document.body)},tr};
document.documentElement.lang=lang;apply(document.body);
})();
