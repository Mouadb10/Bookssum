{
/* ---------- helpers ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paras=t=>String(t||'').split(/\n{1,}/).map(x=>x.trim()).filter(Boolean).map(x=>`<p>${esc(x)}</p>`).join('');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const IC={
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M9 5l7 7-7 7"/></svg>',
 chev:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M15 5l-7 7 7 7"/></svg>',
 up:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg>',
 book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 6c-2-1.5-5-2-8-1.6v13c3-.4 6 .1 8 1.6 2-1.5 5-2 8-1.6v-13c-3-.4-6 .1-8 1.6zM12 6v13"/></svg>',
 cap:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/></svg>',
 users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M17 14.5c2.4 0 4 1.6 4.6 4.5"/></svg>',
 chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>',
 rew:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4h4"/><path d="M12 8v4l3 2"/></svg>',
 cards:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="6" width="13" height="15" rx="2.5"/><path d="M8 3h10.5A2.5 2.5 0 0 1 21 5.5V18"/></svg>',
 gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></svg>',
 ear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
 stop:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
 doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>',
 send:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 4L3 11l7 2 2 7z" transform="scale(-1,1) translate(-24,0)"/></svg>',
 x:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 star:'<svg width="14" height="14" viewBox="0 0 24 24"><path fill="#E9B949" d="M12 1l3 6.4 7 .6-5.3 4.6L18.4 20 12 16.3 5.6 20l1.7-7.4L2 8l7-.6z"/></svg>',
 trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>'
};
const LANGS=[["ar","العربية","Modern Standard Arabic, clear and simple","ar"],["fr","Français","French","fr"],["en","English","English","en"]];
const DEPTHS=[["simple","مبسّط","الأفكار الكبرى في دقائق","Very short and simple: 120 to 180 words, plain words, only the essentials."],["medium","متوسط","الأفكار مع أمثلة وتفاصيل مهمة","Balanced: 250 to 400 words, with one concrete example or vivid detail."],["deep","مفصّل","قريب من الكتاب، فصلا بفصل","Detailed: 600 to 900 words, close to the original, with details, explanations and memorable lines."]];
const langOf=k=>LANGS.find(l=>l[0]===k)||LANGS[0];
const depthOf=k=>DEPTHS.find(d=>d[0]===k)||DEPTHS[1];
const COLORS=[["#7C5CFF","#24125E"],["#FF7A59","#7A1F0E"],["#14B8A6","#064E48"],["#3A6FC4","#13295C"],["#23B07F","#0A4A37"],["#E4405C","#55091B"],["#8C6BD9","#2E1F5E"],["#D9A43A","#5A3B08"]];
const hash=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
const coverStyle=t=>{const c=COLORS[hash(t)%COLORS.length];return `--c1:${c[0]};--c2:${c[1]}`};
const initial=t=>(String(t||'؟').trim()[0]||'؟');
const BI={
clock:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 3h6"/>',
sprout:'<path d="M12 21v-9"/><path d="M12 12C12 8 9 6 5 6c0 4 3 6 7 6zM12 10c0-3 2-5 6-5 0 3-2 5-6 5z"/>',
heart:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
sword:'<path d="M14 4h6v6L9 21l-3-3L17 7"/><path d="M5 15l4 4M3 21l2-2"/>',
wave:'<path d="M2 9c3 0 3-2 5-2s2 2 5 2 3-2 5-2 2 2 5 2M2 15c3 0 3-2 5-2s2 2 5 2 3-2 5-2 2 2 5 2"/>',
rocket:'<path d="M12 3c3 2 5 6 4 11l-2 3h-4l-2-3c-1-5 1-9 4-11z"/><circle cx="12" cy="9" r="1.6"/><path d="M8 14l-3 3 1 3 3-2M16 14l3 3-1 3-3-2"/>',
search:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
coin:'<ellipse cx="12" cy="7" rx="7" ry="3"/><path d="M5 7v5c0 1.7 3 3 7 3s7-1.3 7-3V7M5 12v5c0 1.7 3 3 7 3s7-1.3 7-3v-5"/>',
brain:'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>',
columns:'<path d="M3 9l9-5 9 5M5 9v9M10 9v9M14 9v9M19 9v9M3 20h18"/>',
apple:'<path d="M12 8c-2-2-7-1-7 4 0 4 3 8 5 8 1 0 1-.5 2-.5s1 .5 2 .5c2 0 5-4 5-8 0-5-5-6-7-4z"/><path d="M12 8c0-2 1-4 3-5"/>',
chart:'<path d="M4 20V4M4 20h16"/><path d="M7 15l4-4 3 3 5-6"/>',
code:'<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
compass:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
star:'<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
moon:'<path d="M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10z"/>',
flask:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/><path d="M7.5 15h9"/>',
feather:'<path d="M20 4C11 4 6 9 6 18v2M6 14h7M9 10h8"/><path d="M20 4c0 8-5 12-11 12"/>',
mask:'<path d="M4 6c5-2 11-2 16 0v5c0 5-4 8-8 8s-8-3-8-8z"/><path d="M8 11h2M14 11h2M9 15c2 1.5 4 1.5 6 0"/>',
bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
book:'<path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5zM12 6v13"/>',
house:'<path d="M4 10l8-6 8 6v10H4z"/><path d="M10 20v-5h4v5"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'};
Object.assign(BI,{fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',medal:'<circle cx="12" cy="15" r="5"/><path d="M8 3l2.5 7.5M16 3l-2.5 7.5M8 3h8"/><path d="M12 13v4"/>',trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8M10 17h4"/>',pen:'<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 7l3 3"/>',hand:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/><path d="M12 8v6M9 11h6"/>',spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>'});
const U=new Proxy({},{get:(_,k)=>`<svg class="ui" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${BI[k]||''}</svg>`});
const BKEYS=Object.keys(BI).join('|');
const ICONMAP=[[/ساعة|وقت|زمن|time|clock|temps/i,'clock'],[/عاد|habit|habitude|نمو|grow/i,'sprout'],[/حب|love|amour|قلب/i,'heart'],[/حرب|war|guerre|معرك/i,'sword'],[/بحر|sea|mer|سفين|ship/i,'wave'],[/فضاء|space|كوكب|planet/i,'rocket'],[/جريم|قتل|crime|murder|محقق|detective|لغز|mystery/i,'search'],[/مال|ثرو|money|rich|invest|استثمار|argent/i,'coin'],[/نفس|عقل|mind|psych|brain/i,'brain'],[/تاريخ|history|histoire/i,'columns'],[/صح|health|santé|طعام|food/i,'apple'],[/قياد|lead|business|شرك|مشروع/i,'chart'],[/برمج|code|program|tech/i,'code'],[/سفر|رحل|travel|voyage/i,'compass'],[/ليل|night|nuit|حلم|dream/i,'moon'],[/علم|science/i,'flask'],[/شعر|poem|poésie|أدب/i,'feather'],[/رعب|horror|خوف|مسرح|theatre/i,'mask'],[/عائل|family|بيت|home/i,'house'],[/عالم|world|monde/i,'globe']];
const bookIcon=b=>{const k=(b.icon&&BI[b.icon])?b.icon:(ICONMAP.find(([r])=>r.test((b.title||'')+' '+(b.genre||'')))?.[1])||(b.type==='course'?'bulb':'book');return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${BI[k]}</svg>`};

/* ---------- state ---------- */
const KEY='midad.v1';
let S={books:[],set:{lang:'ar',depth:'medium',engine:'claude'},used:0,month:''};
try{const d=JSON.parse(localStorage.getItem(KEY)||'null');if(d&&d.books)S=Object.assign(S,d)}catch(e){}
const mon=new Date().getFullYear()+'-'+(new Date().getMonth()+1);
if(S.month!==mon){S.month=mon;S.used=0}
if(!S.set.engine)S.set.engine='claude';
const save=()=>{if(typeof scheduleSync==='function')scheduleSync();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){try{for(const b of S.books)for(const s of b.sections||[])s.excerpt=(s.excerpt||'').slice(0,600);localStorage.setItem(KEY,JSON.stringify(S))}catch(e2){}}};
const RAW={}; // bookId -> full section texts (memory only)
let V={name:'home'};let pending=null;let busy=false;

/* ---------- Claude ---------- */
let SAMPLE=null,TTS=null,sampleReady=true;
if(window.pdfjsLib)pdfjsLib.GlobalWorkerOptions.workerSrc='vendor/pdf.worker.min.js';
/* ---------- cloud: Google sign-in, sync, Claude through the server ---------- */
var CFG=window.MIDAD_CONFIG||{};
var sb=null,USER=null,syncTimer=null,syncing=false,syncAgain=false,syncState='off';
var SY={};try{SY=JSON.parse(localStorage.getItem('midad.sync')||'{}')}catch(e){}
SY.h=SY.h||{};
const saveSY=()=>{try{localStorage.setItem('midad.sync',JSON.stringify(SY))}catch(e){}};
const hsh=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return String(h)};
function scheduleSync(){if(!sb||!USER)return;clearTimeout(syncTimer);syncTimer=setTimeout(sync,1500)}
function localRecs(){const r={};for(const b of S.books)r['b_'+b.id]={type:'book',data:b};r.state={type:'state',data:{g:S.g,set:S.set,used:S.used,month:S.month}};return r}
function mergeState(d){if(!d)return;const g=d.g||{};G.xp=Math.max(G.xp||0,g.xp||0);G.quiz=Math.max(G.quiz||0,g.quiz||0);
 for(const[k,v]of Object.entries(g.days||{}))G.days[k]=Math.max(G.days[k]||0,v);
 G.badges=[...new Set([...(G.badges||[]),...(g.badges||[])])];G.ex=Object.assign({},g.ex||{},G.ex||{});
 if(!G.onb&&g.onb){for(const k of ['onb','goal','rate','plan'])if(g[k]!=null)G[k]=g[k]}
 if(!SY.h.state&&d.set)Object.assign(S.set,d.set);
 if(d.month===S.month)S.used=Math.max(S.used||0,d.used||0)}
async function sync(){
 if(!sb||!USER)return;if(syncing){syncAgain=true;return}
 if(!navigator.onLine){syncState='off';return}
 syncing=true;syncState='busy';let changed=false;
 try{
  let from=0,maxTs=SY.last||null;
  for(;;){
   let q=sb.from('midad_records').select('id,type,data,updated_at,deleted,server_ts').order('server_ts',{ascending:true}).range(from,from+199);
   if(SY.last)q=q.gt('server_ts',SY.last);
   const {data,error}=await q;if(error)throw error;
   const loc=localRecs();
   for(const r of data){
    maxTs=r.server_ts;
    if(r.type==='state'){mergeState(r.data);changed=true;continue}
    const l=loc[r.id];const lchanged=l&&hsh(JSON.stringify(l.data))!==SY.h[r.id];
    if(lchanged)continue; // local edit wins, it will be pushed below
    if(r.deleted){if(l){S.books=S.books.filter(b=>'b_'+b.id!==r.id);changed=true}delete SY.h[r.id];continue}
    const i=S.books.findIndex(b=>'b_'+b.id===r.id);
    if(i>=0)S.books[i]=r.data;else S.books.push(r.data);
    SY.h[r.id]=hsh(JSON.stringify(r.data));changed=true;
   }
   if(data.length<200)break;from+=200;
  }
  if(changed){const at=x=>parseInt(String(x.id).slice(1),36)||0;S.books.sort((a,b)=>at(b)-at(a));try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
  const loc=localRecs(),rows=[],now=Date.now();
  for(const[id,r]of Object.entries(loc)){const h=hsh(JSON.stringify(r.data));if(h!==SY.h[id])rows.push({id,type:r.type,data:r.data,updated_at:now,deleted:false,_h:h})}
  for(const id of Object.keys(SY.h))if(!loc[id])rows.push({id,type:'book',data:{},updated_at:now,deleted:true,_h:null});
  for(let i=0;i<rows.length;i+=20){
   const part=rows.slice(i,i+20);
   const {error}=await sb.from('midad_records').upsert(part.map(({_h,...x})=>x),{onConflict:'user_id,id'});if(error)throw error;
   part.forEach(r=>{if(r._h)SY.h[r.id]=r._h;else delete SY.h[r.id]});
  }
  SY.last=maxTs;saveSY();syncState='ok';
  if(changed&&!$('#sh')&&['home','lib','prog','set'].includes(V.name))render();
 }catch(e){console.error('sync',e);syncState='err'}
 finally{syncing=false;if(syncAgain){syncAgain=false;scheduleSync()}}
}
async function signIn(){
 if(!sb){toast('تسجيل الدخول غير متاح الآن');return}
 const {error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname,queryParams:{prompt:'select_account'}}});
 if(error)toast(error.message);
}
async function signOut(){try{await sb.auth.signOut()}catch(e){}USER=null;SAMPLE=null;render()}
function b64(x){if(typeof x==='string')return Promise.resolve(x.replace(/^data:[^,]+,/,''));
 return x.arrayBuffer().then(buf=>{const u=new Uint8Array(buf);let s='';for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)})}
async function serverSample(prompt,opts={}){
 if(!USER)throw {code:'login'};
 const images=opts.images?await Promise.all(opts.images.map(async im=>({media_type:(im&&im.type)||'image/jpeg',data:await b64(im)}))):undefined;
 const {data,error}=await sb.functions.invoke('midad-ai',{body:{prompt,tier:opts.modelTier==='quick'?'quick':'default',images}});
 if(error){let code='server';try{const j=await error.context.json();if(j&&j.code)code=j.code}catch(e){}if(code==='server'&&error.context&&error.context.status===429)code='rate_limited';throw {code}}
 if(!data||typeof data.text!=='string')throw {code:'server'};
 if(opts.onText)try{opts.onText(data.text)}catch(e){}
 return {text:data.text};
}
serverSample.limits=async()=>({images:true});
function initCloud(){
 if(!window.supabase||!CFG.SUPABASE_URL)return;
 sb=window.supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,storageKey:'midad-auth'}});
 sb.auth.onAuthStateChange((ev,session)=>{
  const was=USER&&USER.id;USER=session?session.user:null;SAMPLE=USER?serverSample:null;
  if(USER&&USER.id!==was){if(SY.owner!==USER.id){SY={owner:USER.id,h:{},last:null};saveSY()}setTimeout(sync,50)}
  if(USER?.id!==was&&['home','set','add'].includes(V.name)&&!busy)render();
 });
 const errp=new URLSearchParams(location.hash.slice(1)).get('error_description')||new URLSearchParams(location.search).get('error_description');
 if(errp)setTimeout(()=>toast(errp),600);
 window.addEventListener('online',scheduleSync);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')sync()});
}
const userName=()=>USER?(USER.user_metadata?.full_name||USER.user_metadata?.name||USER.email||'حسابي'):'';
function donateHTML(){const D=CFG.DONATE||{},rib=String(D.rib||'').replace(/\s/g,''),ribF=rib.replace(/(\d{3})(\d{3})(\d{16})(\d{2})/,'$1 $2 $3 $4');
 const cp=v=>`<button class="lk" data-a="cpy" data-v="${esc(v)}">نسخ</button>`;
 return `<p class="mute sm" style="text-align:center">مِداد بلا إعلانات. أي مبلغ يساعدنا على تغطية تكلفة الذكاء الاصطناعي. اختر الطريقة الأسهل لك.</p>
 <div class="dm"><b>تحويل بنكي (RIB)</b><small>${esc(D.bank||'')}</small><div class="cpx"><span dir="ltr">${esc(ribF)}</span>${cp(rib)}</div>${D.cihAccount?`<small>زبناء CIH: رقم الحساب <span dir="ltr">${esc(D.cihAccount)}</span> ${cp(D.cihAccount)}</small>`:''}</div>
 ${D.cashplus?`<div class="dm"><b>Cash Plus</b><div class="cpx"><span dir="ltr">${esc(D.cashplus.replace(/(\d{2})(?=\d)/g,'$1 '))}</span>${cp(D.cashplus)}</div></div>`:''}
 ${D.paypal?`<details class="oth"><summary>طرق أخرى</summary><div class="dm"><b>PayPal</b><div class="cpx"><span dir="ltr">${esc(D.paypal)}</span>${cp(D.paypal)}</div></div></details>`:''}
 <p class="mute sm" style="text-align:center">نفس النافذة في ميقات ودين وحب</p>`}

let speaking=false;
function parseJSON(t){t=String(t||'').replace(/```json|```/g,'');const a=t.indexOf('{'),b=t.lastIndexOf('}');if(a<0||b<a)throw new Error('json');return JSON.parse(t.slice(a,b+1))}
async function ask(prompt,{tier='default',json=true,images,onText}={}){
 if(!SAMPLE)throw {code:'no_claude'};
 let last;
 for(let i=0;i<3;i++){
  try{
   const opts={modelTier:tier,cache:false};if(images)opts.images=images;if(onText)opts.onText=onText;
   const r=await SAMPLE(prompt,opts);
   return json?parseJSON(r.text):r.text;
  }catch(e){last=e;if(e&&e.code==='not_granted')throw e;if(e&&e.code==='rate_limited'){await sleep(4000*(i+1));continue}if(e&&e.message==='json'){continue}if(i<1){await sleep(1500);continue}throw e}
 }
 throw last;
}
async function pool(items,n,fn){let i=0;const run=async()=>{while(i<items.length){const k=i++;await fn(items[k],k)}};await Promise.all(Array.from({length:Math.min(n,items.length)},run))}
const errText=e=>{const c=e&&e.code;if(c==='no_claude'||c==='login')return 'سجّل الدخول بـ Google من الإعدادات لتستعمل Claude، أو اختر «مجاني».';if(c==='quota')return 'وصلت إلى حدّ Claude لهذا الشهر. يمكنك المتابعة بالمحرك المجاني.';if(c==='budget')return 'Claude متوقف مؤقتا هذا الشهر. استعمل المحرك المجاني وسنعود قريبا.';if(c==='nokey')return 'Claude غير مفعّل في الخادم بعد. استعمل المحرك المجاني.';if(c==='refused')return 'Claude لم يستطع معالجة هذا الجزء من الكتاب.';if(c==='too_big')return 'هذا الجزء كبير جدا. جرّب كتابا أصغر.';if(c==='not_granted')return 'يجب أن تسمح لـ Claude بالعمل في هذه الصفحة. اضغط مجددا واقبل الطلب.';if(c==='rate_limited')return 'Claude مشغول قليلا. انتظر دقيقة وأعد المحاولة.';return 'حدث خطأ بسيط مع Claude. عاود المحاولة.'};

/* ---------- reading files ---------- */
async function readFile(f){
 const name=f.name.replace(/\.[^.]+$/,'');const ext=(f.name.split('.').pop()||'').toLowerCase();
 if(ext==='pdf'||f.type==='application/pdf')return readPDF(f,name);
 if(ext==='epub')return readEPUB(f,name);
 const text=await f.text();return {title:name,author:'',text,pages:null,kind:'txt'};
}
async function readPDF(f,name){
 const lib=window.pdfjsLib;if(!lib)throw {code:'lib'};
 const doc=await lib.getDocument({data:await f.arrayBuffer()}).promise;
 let text='',starts=[];
 for(let p=1;p<=doc.numPages;p++){
  const pg=await doc.getPage(p);const c=await pg.getTextContent();
  starts.push(text.length);
  let line='',lastY=null;
  for(const it of c.items){const y=it.transform?it.transform[5]:0;if(lastY!==null&&Math.abs(y-lastY)>4){text+=line.trim()+'\n';line=''}line+=it.str+(it.hasEOL?'\n':' ');lastY=y}
  text+=line.trim()+'\n\n';
  if(p%10===0)setStep('read',`أقرأ الصفحة ${p} من ${doc.numPages}`);
 }
 let title=name,author='';try{const m=await doc.getMetadata();if(m.info?.Title&&m.info.Title.length>2)title=m.info.Title;if(m.info?.Author)author=m.info.Author}catch(e){}
 return {title,author,text,pages:doc.numPages,starts,kind:'pdf',doc};
}
async function readEPUB(f,name){
 const Z=window.JSZip;if(!Z)throw {code:'lib'};
 const zip=await Z.loadAsync(await f.arrayBuffer());
 const cont=await zip.file('META-INF/container.xml').async('string');
 const opfPath=new DOMParser().parseFromString(cont,'application/xml').querySelector('rootfile').getAttribute('full-path');
 const base=opfPath.includes('/')?opfPath.slice(0,opfPath.lastIndexOf('/')+1):'';
 const opf=new DOMParser().parseFromString(await zip.file(opfPath).async('string'),'application/xml');
 const man={};opf.querySelectorAll('manifest > item').forEach(i=>man[i.getAttribute('id')]=i.getAttribute('href'));
 const title=opf.getElementsByTagName('dc:title')[0]?.textContent||name;
 const author=opf.getElementsByTagName('dc:creator')[0]?.textContent||'';
 let text='';
 for(const ir of opf.querySelectorAll('spine > itemref')){
  const href=man[ir.getAttribute('idref')];if(!href)continue;
  const path=decodeURIComponent(base+href.split('#')[0]);const zf=zip.file(path);if(!zf)continue;
  const html=await zf.async('string');const d=new DOMParser().parseFromString(html,'text/html');
  d.querySelectorAll('script,style').forEach(x=>x.remove());
  const t=(d.body?.innerText||d.body?.textContent||'').replace(/\n{3,}/g,'\n\n').trim();
  if(t)text+=t+'\n\n';
 }
 return {title,author,text,pages:null,kind:'epub'};
}
async function ocrPDF(doc,maxPages){
 const n=Math.min(doc.numPages,maxPages);let out='',starts=[];
 for(let p=1;p<=n;p+=3){
  const imgs=[];
  for(let q=p;q<Math.min(p+3,n+1);q++){
   const pg=await doc.getPage(q);const vp=pg.getViewport({scale:1.4});
   const cv=document.createElement('canvas');cv.width=vp.width;cv.height=vp.height;
   await pg.render({canvasContext:cv.getContext('2d'),viewport:vp}).promise;
   imgs.push(await new Promise(r=>cv.toBlob(r,'image/jpeg',.8)));
  }
  setStep('read',`أقرأ صور الصفحات ${p}–${Math.min(p+2,n)} من ${n}`);
  const t=await ask('These are photos of consecutive book pages. Transcribe all the text exactly as written, in its original language, page by page, separated by a blank line. Output only the text.',{tier:'quick',json:false,images:imgs});
  starts.push(out.length);out+=t+'\n\n';
 }
 return {text:out,starts};
}
function sectionize(text,starts){
 text=text.replace(/[ \t]+/g,' ').replace(/\n{3,}/g,'\n\n').trim();
 const total=text.length;const maxN=14;const size=Math.max(9000,Math.ceil(total/maxN));
 const secs=[];let i=0;
 while(i<total){
  let end=Math.min(total,i+size);
  if(end<total){const nb=text.lastIndexOf('\n\n',end);if(nb>i+size*.6)end=nb;else{const dot=text.lastIndexOf('.',end);if(dot>i+size*.6)end=dot+1}}
  const t=text.slice(i,end).trim();
  let pg=null;if(starts&&starts.length){const pf=x=>{let k=0;while(k+1<starts.length&&starts[k+1]<=x)k++;return k+1};pg=[pf(i),pf(end-1)]}
  if(t.length>40)secs.push({t,pg});
  i=end;
 }
 return secs;
}

/* ---------- free local engine (no external AI) ---------- */
const STOP=new Set(('في من على إلى الى عن مع هذا هذه ذلك تلك التي الذي الذين ما لا لم لن إن ان أن كان كانت يكون قد ثم أو او بل كل بعد قبل حين حتى عند كما هو هي هم هن نحن أنا انا أنت انت له لها لهم به بها فيه فيها منه منها إذا اذا لكن لأن لان وقد وكان وهو وهي وما ولا وفي ومن وعلى غير بين أي اي هناك هنا أيضا ايضا جدا كيف لماذا متى أين اين the a an and or of to in on at for with is are was were be been it this that these those he she they we you i his her their its as by from not but if so do does did have has had will would can could my your our me him them who what which when where why how there here than then also just more most very into about over after before le la les un une des et ou de du en dans sur pour par avec est sont était il elle ils elles nous vous je que qui ne pas plus son sa ses leur au aux ce cette ces').split(' '));
const normA=w=>w.replace(/[ً-ٰٟـ]/g,'').replace(/[أإآ]/g,'ا').replace(/^(وال|بال|فال|كال|لل|ال)/,'').replace(/^و(?=..)/,'');
const toks=s=>String(s).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean).map(normA).filter(w=>w.length>2&&!STOP.has(w));
const sents=t=>String(t).replace(/\s+/g,' ').split(/(?<=[.!?؟!…»"])\s+|(?<=[.!?؟])(?=\S)|\s(?=الفصل|Chapter|CHAPTER)/u).map(x=>x.trim()).filter(x=>x.length>=25&&x.length<=420);
function rankSents(text,docFreq,nDocs){
 const ss=sents(String(text).replace(/^[ \t]*(?:الفصل|الباب|Chapter|CHAPTER|Chapitre|CHAPITRE)(?=[\s:：])[^\n]{0,80}$/gm,''));const tf={};for(const s of ss)for(const w of toks(s))tf[w]=(tf[w]||0)+1;
 const idf=w=>Math.log(1+(nDocs||1)/(1+(docFreq?.[w]||0)));
 return ss.map((s,i)=>{const ws=toks(s);const sc=ws.reduce((a,w)=>a+tf[w]*idf(w),0)/Math.sqrt(ws.length+1)+(i<2?1.5:0);return {s,i,sc}});
}
function topSents(text,k,df,n){const r=rankSents(text,df,n);return r.slice().sort((a,b)=>b.sc-a.sc).slice(0,k).sort((a,b)=>a.i-b.i).map(x=>x.s)}
function keywords(text,k,df,n){const tf={};for(const w of toks(text))tf[w]=(tf[w]||0)+1;const idf=w=>Math.log(1+(n||1)/(1+(df?.[w]||0)));return Object.keys(tf).filter(w=>w.length>3&&tf[w]>1).sort((a,b)=>tf[b]*idf(b)-tf[a]*idf(a)).slice(0,k)}
function docFreq(texts){const df={};for(const t of texts)for(const w of new Set(toks(t)))df[w]=(df[w]||0)+1;return df}
function localDetect(text){
 const t=text.slice(0,60000);const c=re=>(t.match(re)||[]).length;
 const story=c(/[«»“”"]/g)/4+c(/(^|\s)(قال|قالت|سأل|سألت|أجاب|ابتسم|ابتسمت|نظر|نظرت|صرخ|همس|said|asked|replied|whispered|dit|demanda|répondit)(\s|$)/g)*2+c(/(^|\s)(كان|كانت|was|were|était)(\s|$)/g)*.3;
 const course=c(/(^|\s)(يجب|عليك|مثال|مثلا|خطوة|خطوات|القاعدة|الفكرة|نصيحة|تعلم|اجعل|you should|example|step|rule|idea|tip|learn|il faut|exemple|étape|règle)(\s|$)/gi)*2+c(/(^|\n)\s*([-•*]|\d+[.)])\s/g);
 const isS=story>course;
 return {type:isS?'story':'course',genre:isS?'قصة':'كتاب تعليمي',why:isS?`وجدت كثيرا من الحوار والأفعال مثل «قال» و«كان» (${Math.round(story)} مقابل ${Math.round(course)}).`:`وجدت كثيرا من الكلمات التعليمية مثل «يجب» و«مثال» و«خطوات» (${Math.round(course)} مقابل ${Math.round(story)}).`};
}
function localNames(text){
 const cnt={};const ar=/(?:قال|قالت|سأل|سألت|أجاب|أجابت|ابتسم|ابتسمت|نظر|نظرت|همس|صرخ|يا)\s+([ء-ي]{3,})/g;let m;
 while((m=ar.exec(text)))if(!STOP.has(normA(m[1])))cnt[m[1]]=(cnt[m[1]]||0)+2;
 const lat=/(?<=[a-zà-ÿ,;]\s)([A-Z][a-zà-ÿ]{2,})/g;while((m=lat.exec(text)))if(!STOP.has(m[1].toLowerCase()))cnt[m[1]]=(cnt[m[1]]||0)+1;
 return Object.keys(cnt).filter(k=>cnt[k]>=2).sort((a,b)=>cnt[b]-cnt[a]).slice(0,6);
}
const KD={simple:3,medium:6,deep:12};
function localBuild(b,secs){
 const df=docFreq(secs);const n=secs.length;b.df=null;
 b.sections=secs.map((t,k)=>{const top=topSents(t,4,df,n);const head=(t.match(/^\s*((?:الفصل|الباب|Chapter|CHAPTER|Chapitre)[^\n]{0,60})/m)||[])[1]||'';return {summary:top.join(' '),points:topSents(t,3,df,n),characters:b.type==='story'?localNames(t):[],quote:top[0]||'',kw:keywords(t,6,df,n),head:head.trim(),excerpt:t.slice(0,2500)}});
 b.list=b.sections.map((s,k)=>({title:b.type==='story'?`المشهد ${k+1}`:(s.head?s.head.replace(/^[^:：]*[:：]\s*/,'')||s.head:`الدرس ${k+1}: ${s.kw.slice(0,2).join(' و ')}`),part:k,minutes:Math.max(2,Math.round(secs[k].length/1500)),objective:b.type==='course'?`الكلمات المهمة: ${s.kw.slice(0,3).join('، ')}`:''}));
 b.one=b.sections[0]?.quote||'';
 if(b.type==='story'){const seen=new Set();b.chars=[];b.sections.forEach((s,k)=>s.characters.forEach(nm=>{if(seen.has(nm))return;seen.add(nm);const d=sents(secs[k]).find(x=>x.includes(nm))||'';b.chars.push({name:nm,role:'',desc:d.slice(0,160),first_scene:k})}))}
}
function localItem(b,i){
 const it=b.list[i];const raw=RAW[b.id]?.[it.part]||b.sections[it.part].excerpt;const secs=RAW[b.id]||b.sections.map(s=>s.excerpt);
 const df=docFreq(secs),n=secs.length;const k=KD[b.depth]||6;const top=topSents(raw,k,df,n);
 if(b.type==='story'){const nm=b.chars.filter(c=>c.first_scene===it.part);return {text:top.join('\n'),hook:'',quote:topSents(raw,1,df,n)[0]||'',new_characters:nm.map(c=>({name:c.name,desc:c.desc}))}}
 const kw=keywords(raw,8,df,n);const ss=sents(raw);
 const quiz=[];for(const s of topSents(raw,8,df,n)){if(quiz.length>=4)break;const w=kw.find(x=>s.includes(x)||normA(s).includes(x));if(!w)continue;const others=kw.filter(x=>x!==w).slice(0,3);if(others.length<3)continue;const opts=[w,...others].sort(()=>Math.random()-.5);quiz.push({q:'أكمل الجملة: '+s.replace(w,'_____'),options:opts,answer:opts.indexOf(w),why:'الجملة الأصلية: '+s})}
 const ex=ss.find(x=>/مثال|مثلا|مثلاً|example|for instance|exemple/i.test(x))||'';
 return {content:top.join('\n'),key_points:topSents(raw,3,df,n).map(x=>x.length>140?x.slice(0,140)+'…':x),example:ex,exercise:kw[0]?`اختر فكرة واحدة من هذا الدرس (مثل «${kw[0]}») وطبّقها اليوم، ثم اكتب ماذا حدث.`:'',quote:top[0]||'',quiz,cards:kw.slice(0,3).map(w=>({front:w,back:(ss.find(x=>x.includes(w)||normA(x).includes(w))||'').slice(0,200)}))};
}
function localAnswer(b,q,maxPart){
 const qs=new Set(toks(q));let best=[];const raws=RAW[b.id]||b.sections.map(s=>s.excerpt);
 for(let k=0;k<=maxPart&&k<raws.length;k++)for(const s of sents(raws[k])){const sc=toks(s).filter(w=>qs.has(w)).length;if(sc)best.push({s,k,sc})}
 best.sort((a,c)=>c.sc-a.sc);if(!best.length)return {answer:'لم أجد جوابا واضحا في الكتاب. المحرك المجاني يبحث فقط عن الكلمات الموجودة في السؤال، جرّب كلمات أخرى أو استعمل Claude.',part:0};
 return {answer:best.slice(0,2).map(x=>x.s).join('\n'),part:best[0].k+1};
}
let LS=null;
function localSpeak(text,lg){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=lg==='ar'?'ar-SA':lg==='fr'?'fr-FR':'en-US';u.onend=()=>{speaking=false;const b=$('#speak');if(b)b.innerHTML=speakLabel()};speaking=true;speechSynthesis.speak(u)}catch(e){toast('الصوت غير متاح في هذا المتصفح')}}
const isFree=b=>(b?b.engine:S.set.engine)==='free';

/* ---------- flow: upload -> detect -> build ---------- */
async function startFile(f){
 if(busy)return;busy=true;
 V={name:'build',title:f.name.replace(/\.[^.]+$/,''),steps:{read:'run',detect:'',sum:'',path:''},note:{read:'أقرأ الملف…'},pct:0};render();
 try{
  let r=await readFile(f);
  const avg=r.pages?r.text.replace(/\s/g,'').length/r.pages:999;
  if(r.kind==='pdf'&&avg<60){
   if(isFree())throw {code:'scanfree'};
   if(!SAMPLE)throw {code:'no_claude'};
   let canImg=false;try{canImg=!!(await SAMPLE.limits?.())?.images}catch(e){}
   if(!canImg)throw {code:'scan'};
   setStep('read','هذا الكتاب ممسوح ضوئيا، Claude سيقرأ الصور (حتى 24 صفحة في هذه النسخة)');
   const o=await ocrPDF(r.doc,24);r.text=o.text;r.starts=null;
  }
  if(r.text.replace(/\s/g,'').length<300)throw {code:'empty'};
  await prepare(r);
 }catch(e){busy=false;V={name:'home',err:e.code==='scanfree'?'هذا الـ PDF ممسوح ضوئيا. المحرك المجاني لا يقرأ الصور، جرّب Claude.':e.code==='scan'?'هذا الـ PDF ممسوح ضوئيا (صور بلا نص)، وقراءة الصور غير متاحة هنا. جرّب EPUB أو PDF فيه نص.':e.code==='empty'?'لم أجد نصا في هذا الملف. جرّب ملفا آخر.':e.code==='lib'?'تعذّر تحميل قارئ الملفات. أعد فتح الصفحة.':errText(e)};render()}
}
async function startDemo(k){
 if(busy)return;busy=true;const d=DEMO[k];
 V={name:'build',title:d.title,steps:{read:'run',detect:'',sum:'',path:''},note:{read:'أقرأ الملف…'},pct:0};render();
 await sleep(500);
 try{await prepare({title:d.title,author:d.author,text:d.text,pages:null,kind:'demo'})}catch(e){busy=false;V={name:'home',err:errText(e)};render()}
}
async function prepare(r){
 const secs=sectionize(r.text,r.starts);
 setStep('read',`${secs.length} أجزاء · ${Math.round(r.text.length/1000)} ألف حرف${r.pages?` · ${r.pages} صفحة`:''}`,'done');
 setStep('detect',isFree()?'أحلّل النص بالمحرك المجاني…':'Claude يتحقق هل هو رواية أم كتاب تعليمي…','run');
 if(isFree()){const d=localDetect(r.text);await sleep(400);pending={id:'b'+Date.now().toString(36),title:r.title,author:r.author,type:d.type,genre:d.genre,why:d.why,blang:/[\u0600-\u06FF]/.test(r.text.slice(0,2000))?'العربية':'',pages:r.pages,chars:r.text.length,secs,lang:S.set.lang,depth:S.set.depth,engine:'free'};busy=false;V={name:'detect'};render();return}
 const head=r.text.slice(0,5000),mid=r.text.slice(Math.floor(r.text.length/2),Math.floor(r.text.length/2)+1500);
 const det=await ask(`You classify books. Title: "${r.title}". Author: "${r.author||'unknown'}".
Opening text:
"""${head}"""
Text from the middle:
"""${mid}"""
Decide if this is a STORY (novel, short stories, fiction, narrative biography read as a story) or a COURSE (non-fiction to learn from: self-help, business, science, history, religion, textbooks, manuals).
Reply with JSON only: {"type":"story"|"course","genre":"short genre name in Modern Standard Arabic","why":"one short sentence in Modern Standard Arabic explaining the choice","title":"clean book title in its original language","author":"author name or empty","icon":"the ONE key that best represents this book, from: ${BKEYS}","lang":"language of the book, e.g. Arabic"}`,{tier:'quick'});
 const id='b'+Date.now().toString(36);
 pending={id,demo:r.kind==='demo',engine:'claude',title:det.title||r.title,author:det.author||r.author,type:det.type==='course'?'course':'story',genre:det.genre||'',icon:BI[det.icon]?det.icon:'',why:det.why||'',blang:det.lang||'',pages:r.pages,chars:r.text.length,secs,lang:S.set.lang,depth:S.set.depth};
 busy=false;V={name:'detect'};render();
}
async function build(){
 if(busy)return;busy=true;const P=pending;
 const b={id:P.id,title:P.title,author:P.author,type:P.type,genre:P.genre,icon:P.icon||'',pages:P.pages,lang:P.lang,depth:P.depth,engine:P.engine||'claude',created:Date.now(),sections:[],outline:null,items:{},done:[],at:0,cards:[],chars:[]};
 RAW[b.id]=P.secs.map(s=>s.t);
 V={name:'build',title:P.title,steps:{read:'done',detect:'done',sum:'run',path:''},note:{read:'تقرأ الملف',detect:P.type==='story'?'رواية/قصة ← مسار القصة':'كتاب تعليمي ← مسار الدورة',sum:`0 من ${P.secs.length}`},pct:0};render();
 try{
  if(b.engine==='free'){V.note.sum='أختار أهم الجمل في كل جزء…';paint();await sleep(300);{const full=P.secs.map(s=>s.t).join('\n\n');const re=/^[ \t]*(?:الفصل|الباب|Chapter|CHAPTER|Chapitre|CHAPITRE)(?=[\s:：])[^\n]{0,80}$/gm;const idx=[];let m;while((m=re.exec(full)))idx.push(m.index);let parts=P.secs.map(s=>s.t);if(idx.length>=2){const ch=[];if(idx[0]>200)ch.push(full.slice(0,idx[0]));idx.forEach((x,k)=>ch.push(full.slice(x,idx[k+1]??full.length)));if(ch.every(c=>c.length<60000))parts=ch.map(c=>c.trim()).filter(c=>c.length>40)}else if(full.length<20000){parts=[];for(let k=0;k<full.length;k+=3500)parts.push(full.slice(k,k+3500))}RAW[b.id]=parts;localBuild(b,parts)}V.steps.sum='done';V.steps.path='done';V.note.path=`${b.list.length} ${b.type==='story'?'مشهد':'درس'}`;V.pct=100;paint();S.books.unshift(b);save();await sleep(600);busy=false;pending=null;V={name:'book',id:b.id};render();return}
  let n=0;
  await pool(P.secs,3,async(s,k)=>{
   const j=await ask(`This is part ${k+1} of ${P.secs.length} of the book "${P.title}". ${P.type==='story'?'It is fiction.':'It is a non-fiction book to learn from.'}
"""${s.t}"""
Reply with JSON only, written in the same language as the text: {"summary":"faithful summary of this part in 150 to 230 words${P.type==='story'?', in story order, naming characters':' with the key ideas and arguments'}","points":["${P.type==='story'?'key event':'key idea'}", "..."] (4 to 6 items),"characters":[${P.type==='story'?'"names of characters who appear in this part"':''}],"quote":"one short memorable sentence copied exactly from the text"}`,{tier:'quick'});
   b.sections[k]={summary:j.summary||'',points:j.points||[],characters:j.characters||[],quote:j.quote||'',pg:s.pg,excerpt:s.t.slice(0,2500)};
   n++;V.note.sum=`${n} من ${P.secs.length}`;V.pct=Math.round(n/P.secs.length*80);paint();
  });
  V.steps.sum='done';V.steps.path='run';V.note.path=P.type==='story'?'أقسّم القصة إلى مشاهد دون حرق…':'أُعدّ خطة الدورة والدروس…';paint();
  const L=langOf(P.lang);
  const digest=b.sections.map((s,i)=>`[Part ${i}] ${s.summary}${P.type==='story'&&s.characters?.length?` (characters: ${s.characters.join(', ')})`:''}`).join('\n');
  const o=await ask(P.type==='story'?
`You design a "story path" for the novel "${P.title}" so a reader can live the story in short scenes without reading the whole book. Here is the book, part by part:
${digest}
Create 6 to 18 scenes in story order (about 1 or 2 per part). Each scene title must be intriguing but must not spoil what happens later. Also list the main characters (max 10). Each character description must only use what the reader knows at their first appearance (no spoilers).
Write all text in ${L[2]}.
Reply with JSON only: {"one_line":"spoiler-free hook for the book in one sentence","scenes":[{"title":"...","part":0,"minutes":4}],"characters":[{"name":"...","role":"short role","desc":"one spoiler-free sentence","first_scene":0}]}`:
`You turn the non-fiction book "${P.title}" into a short course. Here is the book, part by part:
${digest}
Create 5 to 14 lessons in a logical order (about one per part, merge or split when useful). Write all text in ${L[2]}.
Reply with JSON only: {"one_line":"what the learner will gain, one sentence","goal":"the main goal of the course in one sentence","days":7,"lessons":[{"title":"...","part":0,"minutes":6,"objective":"one sentence"}]}`,{tier:'default'});
  b.outline=o;b.one=o.one_line||'';
  if(P.type==='story')b.chars=(o.characters||[]).map(c=>({...c,first_scene:+c.first_scene||0}));
  const items=(P.type==='story'?o.scenes:o.lessons)||[];
  if(!items.length)throw {code:'outline'};
  b.list=items.map(x=>({title:x.title,part:Math.max(0,Math.min(b.sections.length-1,+x.part||0)),minutes:+x.minutes||5,objective:x.objective||''}));
  V.steps.path='done';V.pct=100;paint();
  if(!P.demo)useQuota(b);S.books.unshift(b);save();await sleep(600);
  busy=false;pending=null;V={name:'book',id:b.id};render();
 }catch(e){busy=false;V={name:'home',err:errText(e)};render()}
}
function setStep(k,note,state){if(V.name!=='build')return;V.note[k]=note;if(state)V.steps[k]=state;paint()}

/* ---------- item generation ---------- */
const book=()=>S.books.find(b=>b.id===V.id);
function rawFor(b,part){const r=RAW[b.id];return r&&r[part]?r[part].slice(0,14000):(b.sections[part]?.excerpt||'')}
async function genItem(b,i){
 const it=b.list[i];const key=`${i}|${b.depth}|${b.lang}`;if(b.items[key])return b.items[key];
 const L=langOf(b.lang),D=depthOf(b.depth);const sec=b.sections[it.part];
 let j;
 if(b.engine==='free'){j=localItem(b,i);b.items[key]=j;if(j.cards)for(const c of j.cards)if(!b.cards.find(x=>x.front===c.front))b.cards.push({...c,lesson:i});save();return j}
 if(b.type==='story'){
  const before=b.list.slice(0,i).map((x,k)=>`${k+1}. ${x.title}`).join('\n')||'(none, this is the first scene)';
  const prevSum=b.sections.slice(Math.max(0,it.part-1),it.part).map(s=>s.summary).join('\n');
  j=await ask(`You retell the novel "${b.title}" as a story path. Write scene ${i+1} of ${b.list.length}: "${it.title}".
Earlier scenes:
${before}
${prevSum?`What happened just before:\n${prevSum}\n`:''}Summary of this part: ${sec.summary}
Original text of this part:
"""${rawFor(b,it.part)}"""
Rules: retell this scene as an engaging narrative in third person, faithful to the book, with atmosphere and a bit of dialogue. NEVER reveal or hint at anything that happens after this scene. End with a one-line hook that makes the reader want the next scene, without spoilers. Length: ${D[3]} Write in ${L[2]}.
Reply with JSON only: {"text":"the scene, paragraphs separated by \\n","hook":"...","quote":"one short sentence copied exactly from the original text, in the original language","new_characters":[{"name":"...","desc":"one spoiler-free sentence"}]}`,{tier:'default'});
 }else{
  j=await ask(`You teach lesson ${i+1} of ${b.list.length} of a course made from the book "${b.title}": "${it.title}" (objective: ${it.objective||'-'}).
Summary of this part: ${sec.summary}
Original text:
"""${rawFor(b,it.part)}"""
Teach it clearly and practically, faithful to the book. Length of the lesson body: ${D[3]} Write in ${L[2]}.
Reply with JSON only: {"content":"the lesson, paragraphs separated by \\n","key_points":["3 to 5 short points"],"example":"one concrete everyday example","exercise":"one short sentence introducing today's practice","exercise_options":["3 to 4 concrete, different actions taken from THIS lesson that the learner can do today, each one short sentence starting with a verb"],"quote":"one short sentence copied exactly from the original text, in its original language","quiz":[{"q":"question","options":["4 options"],"answer":0,"why":"short explanation"}] (exactly 4 questions),"cards":[{"front":"question or term","back":"short answer"}] (exactly 3 cards)}`,{tier:'default'});
  if(j.cards)for(const c of j.cards)if(!b.cards.find(x=>x.front===c.front))b.cards.push({...c,lesson:i});
 }
 b.items[key]=j;
 if(b.type==='story'&&j.new_characters)for(const c of j.new_characters)if(c&&c.name&&!b.chars.find(x=>x.name===c.name))b.chars.push({name:c.name,role:'',desc:c.desc||'',first_scene:i});
 save();return j;
}


/* ---------- gamification ---------- */
S.g=Object.assign({xp:0,days:{},quiz:0,badges:[],goal:10,rate:null,onb:false},S.g||{});S.set.fs=S.set.fs||18;
const G=S.g;
const dk=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const today=()=>dk(new Date());
const dayAdd=(n)=>{const d=new Date();d.setDate(d.getDate()+n);return d};
function streak(){let n=0,o=G.days[today()]?0:-1;while(G.days[dk(dayAdd(o-n))])n++;return n}
const level=()=>Math.floor(G.xp/100)+1;
const BADGES=[['first','أول خطوة','أكمل أول مشهد أو درس',()=>S.books.some(b=>b.done.length)],['streak3','3 أيام متتالية','اقرأ 3 أيام دون انقطاع',()=>streak()>=3],['book1','كتاب كامل','أكمل كتابا من أوله إلى آخره',()=>S.books.some(b=>b.list&&b.done.length>=b.list.length)],['quiz5','عقل حاضر','5 أجوبة صحيحة في الاختبارات',()=>G.quiz>=5],['xp200','200 نقطة','جمع 200 نقطة',()=>G.xp>=200],['streak7','أسبوع كامل','اقرأ 7 أيام متتالية',()=>streak()>=7],['books3','قارئ نشيط','أضف 3 كتب إلى المكتبة',()=>S.books.length>=3]];
function checkBadges(){const nw=[];for(const b of BADGES)if(!G.badges.includes(b[0])&&b[3]()){G.badges.push(b[0]);nw.push(b)}return nw}
function award(min,xp){G.days[today()]=(G.days[today()]||0)+min;G.xp+=xp;const nb=checkBadges();save();return nb}
const AR_DAYS=['الحد','الاثنين','الثلاثاء','الاربعاء','الخميس','الجمعة','السبت'];
const AR_MON=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const greet=()=>{const h=new Date().getHours();return h<12?'صباح الخير':h<18?'طاب يومك':'مساء الخير'};
const ring=(p,sz=56,c='var(--a1)')=>{const r=sz/2-5,C=2*Math.PI*r;return `<svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" style="transform:rotate(-90deg)"><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="var(--tint)" stroke-width="6"/><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-Math.min(1,p))}"/></svg>`};
const STARBG=`<svg class="stars" viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice"><circle cx="185" cy="5" r="55" fill="rgba(255,255,255,.10)"/><circle cx="20" cy="125" r="45" fill="rgba(255,255,255,.07)"/><circle cx="150" cy="105" r="14" fill="rgba(233,185,73,.25)"/></svg>`;

/* ---------- render ---------- */
const TABS=['home','lib','prog','set'];
function render(){const s=$('#scr');s.innerHTML=VIEWS[V.name]();s.scrollTop=0;tabs();after()}
function tabs(){const t=$('#tabs');const on=TABS.includes(V.name);t.hidden=!on;$('#scr').classList.toggle('withtabs',on);if(!on)return;t.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab===V.name))}
function paint(){if(V.name==='build'){$('#scr').innerHTML=VIEWS.build();}}
function after(){setTimeout(maybeDonate,900);if(V.name==='item'&&V.loading)loadItem()}
function quizHTML(){const b=book(),j=b.items[`${V.i}|${b.depth}|${b.lang}`];const quiz=j.quiz||[],q=V.q||0,cur=quiz[q];if(!cur)return '';
 return `<div class="qprog">${quiz.map((_,k)=>`<i class="${k<q?'d':k===q?'c':''}"></i>`).join('')}</div><p class="mute sm">السؤال ${q+1} من ${quiz.length}</p><h3 class="qq" dir="auto">${esc(cur.q)}</h3><div class="list">${cur.options.map((o,k)=>{let c='';if(V.pick!=null){if(k===+cur.answer)c='ok';else if(k===V.pick)c='no'}return `<button class="opt ${c}" data-a="ans" data-k="${k}" ${V.pick!=null?'disabled':''}><span class="dot"></span><span class="tx"><b dir="auto">${esc(o)}</b></span></button>`}).join('')}</div>${V.pick!=null?`<div class="qfb ${V.pick===+cur.answer?'good':''}" dir="auto">${V.pick===+cur.answer?'✓ أحسنت! ':'✗ قريبة. '}${esc(cur.why||'')}</div><button class="btn" data-a="nextq">${q<quiz.length-1?'السؤال التالي':'إنهاء'}</button>`:''}`}
function exOpts(j){if(j.exercise_options?.length)return j.exercise_options.slice(0,4);return (j.key_points||[]).slice(0,4).map(k=>'طبّق اليوم: '+String(k).replace(/[.。]$/,''))}
function exHTML(){const b=book(),j=b.items[`${V.i}|${b.depth}|${b.lang}`];const op=exOpts(j);const key=`${b.id}|${V.i}`;G.ex=G.ex||{};const st=G.ex[key]||{};
 if(st.pick==null)return `<p class="mute">${esc(b.engine==='free'||!j.exercise?'اختر خطوة واحدة من هذا الدرس، طبّقها اليوم، ثم سجّل ماذا حدث.':j.exercise)}</p><div class="sec" style="margin-top:4px"><h2>اختر تمرينك</h2></div>${op.length?`<div class="list">${op.map((o,k)=>`<button class="opt" data-a="expick" data-k="${k}"><span class="dot"></span><span class="tx"><b dir="auto">${esc(o)}</b></span></button>`).join('')}</div>`:''}<button class="lk" data-a="expick" data-k="-1" style="width:100%">أو اكتب تمرينا من عندك</button>`;
 return `<div class="exch"><small>تمرينك اليوم</small><b dir="auto">${st.pick>=0?esc(op[st.pick]||''):'تمرين من اختيارك'}</b><button class="lk" data-a="exre">غيّر</button></div><h3 style="margin:14px 0 6px">ماذا فعلت؟ وما النتيجة؟</h3><p class="mute sm" style="margin:0 0 8px">اكتب ما حدث بعد التطبيق، ولو جملة واحدة. Claude سيعلّق ويعطيك خطوة للغد.</p><textarea id="ex" rows="4" placeholder="مثلا: قرأت صفحة بعد الفجر، وشعرت أن الأمر أسهل مما توقعت…">${esc(V.exa||st.a||'')}</textarea><div style="margin-top:10px"><button class="btn" data-a="exfb">احفظ وعلّق على نتيجتي</button></div>${V.exfb?`<div class="quote" style="margin-bottom:0">${esc(V.exfb)}</div>`:''}`}
function _oldExHTML(){const b=book(),j=b.items[`${V.i}|${b.depth}|${b.lang}`];return `<p dir="auto">${esc(j.exercise)}</p><textarea id="ex" rows="4" placeholder="اكتب جوابك هنا…">${esc(V.exa||'')}</textarea><div style="margin-top:10px"><button class="btn" data-a="exfb">علّق على جوابي</button></div>${V.exfb?`<div class="quote" style="margin-bottom:0">${esc(V.exfb)}</div>`:''}`}
function refreshAct(){if($('#sh')&&V.sh==='quiz')shb(quizHTML());else if($('#sh')&&V.sh==='ex')shb(exHTML());const s=$('#scr');const y=s.scrollTop;s.innerHTML=VIEWS.item();s.scrollTop=y}
let dShown=false;
function maybeDonate(){if(dShown||$('#sh')||$('#pop')||curPlan()!=='free'||!G.onb)return;const nv=V.name;const since=Date.now()-(G.dz||0);
 const ok=(nv==='yay'&&since>3*864e5&&(G.xp%100<30||book()?.done.length>=book()?.list.length))||(nv==='home'&&since>7*864e5&&S.books.some(b=>b.done.length>=2));if(!ok)return;dShown=true;
 const d=document.createElement('div');d.className='pop-bg';d.id='pop';d.innerHTML=`<div class="pop" role="dialog" aria-label="تبرّع"><div class="pi">${U.hand}</div><b>مِداد مجاني بفضل المتبرعين</b><p>إذا استفدت، ساهم ولو بقليل لنبقى بلا إعلانات.</p><button class="btn gold" data-a="popdon">تبرّع</button><button class="lk" data-a="nolater">لاحقا</button></div>`;d.addEventListener('click',e=>{if(e.target===d)A.nolater()});$('#app').appendChild(d)}
const back=(to,title,extra='')=>`<div class="nav"><button class="ib" data-a="${to}" aria-label="رجوع">${IC.back}</button><div class="nt">${title?esc(title):''}</div>${extra||'<span style="width:44px"></span>'}</div>`;
const cont=()=>{const r=[];for(const b of S.books){if(!b.list)continue;const nx=b.list.findIndex((x,i)=>!b.done.includes(i));if(nx>=0)r.push({b,nx})}return r};
const pct=b=>b.list?b.done.length/b.list.length:0;
function coverEl(b,cls=''){return `<span class="cover ${cls}" style="${coverStyle(b.title)}"><i class="emo">${bookIcon(b)}</i><em>${b.type==='story'?'قصة':'دورة'}</em></span>`}
function quoteOfDay(){const qs=[];for(const b of S.books)for(const s of b.sections||[])if(s.quote&&s.quote.length>20&&s.quote.length<220)qs.push([s.quote,b.title]);if(!qs.length)return null;const d=new Date();return qs[(d.getDate()+d.getMonth()*31)%qs.length]}

const DEMOS=()=>`<div class="sec"><h2>المكتبة الجاهزة</h2><small>بلا رفع وبلا رصيد</small></div><div class="list"><button class="row" data-a="demo" data-k="story"><span class="ic c1 em">${bookIcon({icon:'clock'})}</span><span class="tx"><b>«ساعة جدّي» · قصة قصيرة</b><small>ساعة متوقفة تخبّئ سرّا عمره خمسون عاما</small></span><span class="ch">${IC.chev}</span></button><button class="row" data-a="demo" data-k="course"><span class="ic c2 em">${bookIcon({icon:'sprout'})}</span><span class="tx"><b>«العادات الصغيرة» · دورة قصيرة</b><small>كيف تبني عادة جديدة بدقيقتين في اليوم</small></span><span class="ch">${IC.chev}</span></button></div>`;
const RATES=[['r0','أقل من كتاب في الشهر','أقرأ أحيانا فقط'],['r1','من 1 إلى 3 كتب','قارئ هادئ'],['r2','من 4 إلى 6 كتب','قارئ نشيط'],['r3','من 7 إلى 15 كتابا','قارئ نَهِم'],['r4','أكثر من 15 كتابا','الكتب حياتي']];
const GOALS=[['5','5 دقائق','خفيف، مناسب للبداية'],['10','10 دقائق','مشهد أو اثنان'],['15','15 دقيقة','درس كامل يوميا'],['20','20 دقيقة','قارئ نشيط'],['30','30 دقيقة','نصف ساعة من القراءة'],['45','45 دقيقة','قارئ نَهِم'],['60','ساعة كاملة','الكتب حياتي']];
const GOAL_FOR={r0:'5',r1:'10',r2:'20',r3:'30',r4:'45'};
const PLANS={free:{n:'المجاني',d:'تبرّع إن أحببت',o:[['كتاب كامل كل شهر','0 درهم','+ أول درسين من أي كتاب']],f:['المحرك المجاني بلا حدود','مسار القصة والدورة واختيار العمق']},
 active:{n:'نشيط',d:'اشتراك شهري',o:[['6 كتب في الشهر','29 درهم','في الشهر']],f:['الاستماع بالصوت','اسأل الكتاب','تعليق Claude على تمارينك']},
 avid:{n:'نَهِم',d:'15 كتابا في الشهر',o:[['سنوي','490 درهم','في السنة · 41 درهم للشهر'],['شهري','59 درهم','في الشهر']],f:['قراءة الكتب الممسوحة ضوئيا','أولوية في التجهيز','كل مزايا نشيط']},
 packs:{n:'باقات بلا اشتراك',d:'تدفع مرة واحدة ولا تنتهي صلاحيتها',o:[['باقة 5 كتب','35 درهم','7 دراهم للكتاب'],['باقة 15 كتابا','89 درهم','5.9 دراهم للكتاب'],['باقة 40 كتابا','199 درهم','5 دراهم للكتاب']],f:['بلا تجديد تلقائي','مناسبة لمن يقرأ في فترات']}};
const PLAN_FOR={r0:['free','packs'],r1:['free','packs'],r2:['active','packs'],r3:['avid','active'],r4:['avid','packs']};
const PLAN_IDS={free:['free'],active:['active'],avid:['avid_y','avid_m'],packs:['pack5','pack15','pack40']};
const curPlan=()=>(G.plan&&PLAN_NAME[G.plan])?G.plan:'free';
const QUOTA={free:1,active:6,avid_m:15,avid_y:15,pack5:5,pack15:15,pack40:40},PREVIEW=2;
const quota=()=>QUOTA[curPlan()]||1;
const fullLeft=()=>Math.max(0,quota()-(S.used||0))+(G.credits||0);
function useQuota(b){if(b.engine==='free')return;if((S.used||0)<quota())S.used=(S.used||0)+1;else if((G.credits||0)>0)G.credits--;else b.preview=true}
const isLockedPreview=(b,i)=>b&&b.preview&&i>=PREVIEW;
const GUAR=`<div class="guar"><b>${'ضمان مِداد'}</b><div class="gl"><span class="gk">1</span><span>إذا تحوّل كتاب بشكل خاطئ أو ناقص، أبلغنا من أدوات الدرس، ونرجع لك رصيد الكتاب + كتابا زائدا.</span></div><div class="gl"><span class="gk">2</span><span>اقرأ 10 أيام من أول 14 يوما من اشتراكك. إذا لم تكمل ولو كتابا واحدا، الشهر التالي علينا.</span></div><div class="gl"><span class="gk">3</span><span>أول 100 مشترك يحتفظون بنفس الثمن مدى الحياة، ونذكّرك 3 أيام قبل أي تجديد.</span></div></div>`;
function unlockSheet(b){const has=(G.credits||0)>0,left=Math.max(0,quota()-(S.used||0));
 sheet('أكمل الكتاب كاملا',`<p class="mute sm">قرأت المعاينة المجانية (أول ${PREVIEW} ${b.type==='story'?'مشاهد':'دروس'}) من «${esc(b.title)}». لتكمل:</p>
 <div class="list">${left>0?`<button class="opt on" data-a="unlock" data-k="quota"><span class="dot"></span><span class="tx"><b>استعمل كتابا من خطتك</b><small>باقي لك ${left} هذا الشهر</small></span></button>`:''}
 ${has?`<button class="opt ${left>0?'':'on'}" data-a="unlock" data-k="credit"><span class="dot"></span><span class="tx"><b>استعمل رصيد كتاب مجاني</b><small>عندك ${G.credits} في رصيدك</small></span></button>`:''}
 <button class="opt" data-a="plan"><span class="dot"></span><span class="tx"><b>اختر خطة أو حزمة</b><small>نشيط 29 درهم · نَهِم 59 درهم · حزمة 5 كتب 35 درهم</small></span></button>
 <button class="opt" data-a="invite"><span class="dot"></span><span class="tx"><b>ادعُ صديقا</b><small>يحصل صديقك على كتاب مجاني</small></span></button></div>${GUAR}`)}
function planCard(k,rec){const p=PLANS[k];return `<div class="plan ${rec?'rec':''}">${rec?`<span class="pill dark">${IC.star} مقترح لك</span>`:''}${k!=='free'?'<span class="fnd">سعر المؤسسين</span>':''}<b class="pn2">${p.n}</b><small>${p.d}</small><div class="popts">${p.o.map((o,x)=>{const id=PLAN_IDS[k][x];const on=curPlan()===id;return `<button class="po ${on?'on':''}" data-a="pickplan" data-k="${id}"><span class="dot"></span><span class="tx"><b>${o[0]}</b><small>${o[2]}</small></span><span class="pr">${o[1]}</span></button>`}).join('')}</div><ul>${p.f.map(x=>`<li>${x}</li>`).join('')}</ul></div>`}
const allPlans=()=>{const pl=PLAN_FOR[G.rate]||['free','packs'];const rest=['free','active','avid','packs'].filter(k=>k!==pl[0]);return planCard(pl[0],1)+rest.map(k=>planCard(k,0)).join('')};
const PLAN_NAME={free:'المجاني',active:'نشيط',avid_m:'نَهِم شهري',avid_y:'نَهِم سنوي',pack5:'باقة 5 كتب',pack15:'باقة 15 كتابا',pack40:'باقة 40 كتابا'};
const VIEWS={
 onb(){
  const st=V.st||0;const dots=`<div class="odots">${[0,1,2,3].map(k=>`<i class="${k<=st?'on':''}"></i>`).join('')}</div>`;
  const top=`<div class="otop">${st?`<button class="ib" data-a="ob" aria-label="رجوع">${IC.back}</button>`:'<span style="width:44px"></span>'}${dots}<span style="width:44px"></span></div>`;
  if(st===0)return `<div class="onb0">${STARBG}<div class="obig">${IC.book}</div><h1>مرحبا بك في مِداد</h1><p>كل كتاب يصبح رحلة قصيرة: رواية تعيشها في مشاهد، أو كتاب تعليمي يصبح دورة. لنجهّز التطبيق على مقاسك في 3 خطوات.</p><button class="btn xl gold" data-a="on">لنبدأ ${IC.chev}</button></div>`;
  if(st===1)return `${top}<div class="wrap"><h1 class="oh">كم كتابا تقرأ عادة في الشهر؟</h1><p class="mute">لنقترح عليك هدفا وخطة تناسبك. لا يوجد جواب خاطئ.</p>${optList('orate',RATES,G.rate)}</div>`;
  if(st===2){const sug=GOAL_FOR[G.rate]||'10';return `${top}<div class="wrap"><h1 class="oh">كم دقيقة تريد أن تقرأ يوميا؟</h1><p class="mute">أنت من يختار. اقترحنا لك هدفا حسب قراءتك، ويمكنك تغييره في أي وقت.</p><div class="list">${GOALS.map(x=>`<button class="opt ${String(V.g||'')===x[0]?'on':''}" data-a="ogoal" data-k="${x[0]}"><span class="dot"></span><span class="tx"><b>${x[1]}${x[0]===sug?' <em class="sugg">مقترح لك</em>':''}</b><small>${x[2]}</small></span></button>`).join('')}</div><div class="sticky"><button class="btn" data-a="on" ${V.g?'':'disabled'}>متابعة</button></div></div>`}
  return `${top}<div class="wrap"><h1 class="oh">اختر خطتك</h1><p class="mute">اقترحنا لك خطة حسب قراءتك (${RATES.find(r=>r[0]===G.rate)?.[1]||''})، لكن الاختيار لك. يمكنك تغييرها في أي وقت.</p>${allPlans()}${GUAR}<div class="sticky"><button class="btn" data-a="odone">متابعة · ${PLAN_NAME[curPlan()]}</button></div></div>`;
 },
 home(){
  const d=new Date(),st=streak(),mt=G.days[today()]||0,c=cont(),q=quoteOfDay();
  const h=c[0];
  let hero;
  if(h){const b=h.b,isS=b.type==='story';hero=`<button class="hero" data-a="item" data-id="${esc(b.id)}" data-i="${h.nx}">${STARBG}<div class="hrow">${coverEl(b,'md')}<div class="htx"><span class="pill">${isS?'أكمل القصة':'أكمل الدورة'}</span><b>${esc(b.title)}</b><small>${isS?'المشهد':'الدرس'} ${h.nx+1} من ${b.list.length} · ${b.list[h.nx].minutes} دقائق</small></div></div><div class="hbar"><span style="width:${pct(b)*100}%"></span></div><div class="hgo">${isS?'لنكمل القصة':'إلى الدرس التالي'} ${IC.chev}</div></button>`}
  else hero=`<button class="hero" data-a="add">${STARBG}<div class="hrow"><div class="htx"><span class="pill">ابدأ من هنا</span><b>أكمل الكتب التي عندك</b><small>بعشر دقائق في اليوم: رواية تعيشها في مشاهد، أو كتاب يصبح دورة</small></div><span class="hico">${IC.up}</span></div><div class="hgo">ارفع كتابا أو جرّب كتابا تجريبيا ${IC.chev}</div></button>`;
  const teaser=c.find(x=>x.b.type==='story'&&x.nx>0);
  let tz='';if(teaser){const b=teaser.b,pj=b.items[`${teaser.nx-1}|${b.depth}|${b.lang}`];tz=`<button class="tease" data-a="item" data-id="${esc(b.id)}" data-i="${teaser.nx}"><span class="ti">${U.lock}</span><span class="tx"><small>المشهد التالي في «${esc(b.title)}»</small><b>${esc(pj?.hook||'ماذا سيحدث بعد ذلك؟ هناك طريقة واحدة فقط لتعرف…')}</b></span><span class="ch">${IC.chev}</span></button>`}
  return `<header class="hdr"><div><h1>${greet()}</h1><div class="sub">${AR_DAYS[d.getDay()]} ${d.getDate()} ${AR_MON[d.getMonth()]}</div></div><button class="streak ${mt?'on':''}" data-tab="prog" data-a="tab">${U.fire} ${st}</button></header>
  <div class="wrap">
   ${V.err?`<div class="err">${esc(V.err)}</div>`:''}
   ${hero}
   <div class="strip">
    <div class="si"><span class="rg">${ring(mt/G.goal,40)}</span><span><b>${mt}/${G.goal}</b><small>دقائق اليوم</small></span></div>
    <div class="si"><span class="em">${U.fire}</span><span><b>${st}</b><small>${st===1?'يوم':'أيام'}</small></span></div>
    <div class="si"><span class="em">${U.star}</span><span><b>${G.xp}</b><small>المستوى ${level()}</small></span></div>
   </div>
   ${tz}
   ${c.length>1?`<div class="sec"><h2>أقرأ الآن</h2><button class="lk" data-a="tab" data-tab="lib">الكل</button></div><div class="shelf">${c.map(({b})=>`<button class="sb" data-a="open" data-id="${esc(b.id)}">${coverEl(b,'lg')}<b>${esc(b.title)}</b><div class="mini"><span style="width:${pct(b)*100}%"></span></div></button>`).join('')}</div>`:''}
   ${q?`<div class="qod"><small>${IC.star} اقتباس اليوم من كتبك</small><p dir="auto">«${esc(q[0])}»</p><span>${esc(q[1])}</span></div>`:''}
   ${S.books.length?'':DEMOS()}
   <div style="display:none">
    <button class="row" data-a="demo" data-k="story"><span class="ic c1 em">${bookIcon({icon:'clock'})}</span><span class="tx"><b>«ساعة جدّي» · قصة قصيرة</b><small>ساعة متوقفة تخبّئ سرّا عمره خمسون عاما</small></span><span class="ch">${IC.chev}</span></button>
    <button class="row" data-a="demo" data-k="course"><span class="ic c2 em">${bookIcon({icon:'sprout'})}</span><span class="tx"><b>«العادات الصغيرة» · دورة قصيرة</b><small>كيف تبني عادة جديدة بدقيقتين في اليوم</small></span><span class="ch">${IC.chev}</span></button>
   </div>
  </div>`;
 },
 lib(){
  const reading=S.books.filter(b=>b.list&&pct(b)<1),done=S.books.filter(b=>b.list&&pct(b)>=1);
  const row=b=>`<button class="bk" data-a="open" data-id="${esc(b.id)}">${coverEl(b)}<span class="tx"><b>${esc(b.title)}</b><small>${b.type==='story'?'مسار القصة':'دورة'} · ${b.done.length} من ${b.list.length} · ${b.engine==='free'?'مجاني':'Claude'}</small><div class="mini"><span style="width:${pct(b)*100}%"></span></div></span><span class="pc">${Math.round(pct(b)*100)}%</span></button>`;
  return `<header class="hdr"><div><h1>مكتبتي</h1><div class="sub">${S.books.length} كتاب · خاصة بك وحدك</div></div></header><div class="wrap">
   <button class="btn" data-a="add">${IC.up.replace('<svg','<svg width="20" height="20"')} أضف كتابا جديدا</button>
   ${reading.length?`<div class="sec"><h2>أقرأ الآن</h2><small>${reading.length}</small></div><div class="list">${reading.map(row).join('')}</div>`:''}
   ${done.length?`<div class="sec"><h2>أكملتها</h2><small>${done.length}</small></div><div class="list">${done.map(row).join('')}</div>`:''}
   ${S.books.length?'':`<div class="empty">${IC.book}<p>المكتبة فارغة الآن. أضف أول كتاب، أو جرّب أحد الكتب التجريبية في الرئيسية.</p></div>`}
  </div>`;
 },
 prog(){
  const st=streak(),lv=level();const week=[...Array(7)].map((_,k)=>{const d=dayAdd(k-6);return {d,m:G.days[dk(d)]||0}});const mx=Math.max(G.goal,...week.map(w=>w.m));
  const items=S.books.reduce((a,b)=>a+b.done.length,0),mins=Object.values(G.days).reduce((a,x)=>a+x,0),booksDone=S.books.filter(b=>b.list&&pct(b)>=1).length;
  return `<header class="hdr"><div><h1>تقدّمي</h1><div class="sub">كل دقيقة تُحتسب</div></div></header><div class="wrap">
   <div class="hero lvl">${STARBG}<div class="hrow"><div class="lvn"><small>المستوى</small><b>${lv}</b></div><div class="htx"><b>${G.xp} نقطة</b><small>${100-G.xp%100} نقطة باقية للمستوى ${lv+1}</small></div><div class="fl">${U.fire}<b>${st}</b><small>يوم</small></div></div><div class="hbar"><span style="width:${G.xp%100}%"></span></div></div>
   <div class="card"><h3>هذا الأسبوع</h3><div class="week">${week.map(w=>`<div class="wd ${w.m>=G.goal?'full':w.m?'some':''}"><div class="wb"><span style="height:${Math.max(6,w.m/mx*100)}%"></span></div><small>${AR_DAYS[w.d.getDay()].slice(0,3)}</small></div>`).join('')}</div><p class="note" style="margin:8px 0 0">الهدف: ${G.goal} دقائق في اليوم · يمكنك تغييره من الإعدادات</p></div>
   ${(()=>{if(curPlan()==='free'||!G.planAt)return '';const st=G.planAt,end=st+14*864e5;if(Date.now()>st+30*864e5)return '';const n=Object.keys(G.days).filter(k=>{const t=new Date(k).getTime();return t>=st-864e5&&t<=end&&G.days[k]>0}).length;const left=Math.max(0,Math.ceil((end-Date.now())/864e5));const fin=S.books.some(b=>b.fin&&b.fin>=st);return `<div class="card"><h3>${U.medal} ضمان أول 14 يوما</h3><p class="mute sm" style="margin:0 0 8px">${fin?'أكملت كتابا، أحسنت! الضمان حقّق هدفه.':`اقرأ 10 أيام من أول 14. إن لم تكمل كتابا، الشهر التالي علينا. ${left?`باقي ${left} أيام.`:''}`}</p><div class="mini"><span style="width:${Math.min(1,n/10)*100}%"></span></div><small class="mute">${n} من 10 أيام</small></div>`})()}
   <div class="tiles four"><div class="tile"><div class="big">${S.books.filter(b=>b.fin&&new Date(b.fin).getFullYear()===new Date().getFullYear()).length}</div><span>كتب أكملتها هذه السنة</span></div><div class="tile"><div class="big">${items}</div><span>مشاهد ودروس</span></div><div class="tile"><div class="big">${mins}</div><span>دقيقة قراءة</span></div><div class="tile"><div class="big">${G.quiz}</div><span>أجوبة صحيحة</span></div></div>
   <div class="sec"><h2>الإنجازات</h2><small>${G.badges.length} من ${BADGES.length}</small></div>
   <div class="list">${BADGES.map(b=>{const on=G.badges.includes(b[0]);return `<div class="row ${on?'':'off'}"><span class="ic badge ${on?'on':''}">${on?U.medal:U.lock}</span><span class="tx"><b>${b[1]}</b><small>${b[2]}</small></span>${on?'<span class="okk">✓</span>':''}</div>`}).join('')}</div>
   ${booksDone?`<p class="note">أكملت ${booksDone} كتاب. أحسنت!</p>`:''}
  </div>`;
 },
 set(){
  const grp=(t,rows)=>`<div class="gt">${t}</div><div class="grp">${rows.join('')}</div>`;
  const r=(a,ic,t,v)=>`<button class="gr" data-a="${a}"><span class="gi">${ic}</span><span class="tx">${t}</span><span class="gv">${v||''}</span><span class="ch">${IC.chev}</span></button>`;
  return `<header class="hdr"><div><h1>الإعدادات</h1></div></header><div class="wrap">
   ${USER?`<div class="acct"><span class="av" style="background:linear-gradient(160deg,var(--a1),var(--a2))">${esc(userName()[0]||'م')}</span><div class="tx"><b>${esc(userName())}</b><small>${esc(USER.email||'')} · ${syncState==='err'?'تعذّرت المزامنة':syncState==='busy'?'أزامن…':'متزامن'}</small></div><button class="lk" data-a="logout">خروج</button></div>`:`<button class="acct" data-a="login" style="width:100%;text-align:start"><span class="av" style="background:linear-gradient(160deg,var(--a1),var(--a2))">م</span><div class="tx"><b>سجّل الدخول بـ Google</b><small>للمزامنة واستعمال Claude · نفس الحساب في كل التطبيقات</small></div></button>`}
   ${grp('القراءة',[r('sl',IC.chat,'لغة الشرح',langOf(S.set.lang)[1]),r('sd',IC.doc,'العمق الافتراضي',depthOf(S.set.depth)[1]),r('se',IC.star,'من يقرأ الكتاب',S.set.engine==='free'?'مجاني':'Claude'),r('sg',IC.rew,'هدف اليوم',G.goal+' دقيقة'),r('plan',IC.star,'خطتي',PLAN_NAME[curPlan()]),r('sf',IC.book,'حجم الخط',{17:'صغير',18:'عادي',20:'كبير',22:'كبير جدا'}[S.set.fs]||'عادي')])}
   ${grp('تطبيقاتي',[['ميقات','miqat','مخطط النهار بالصلاة'],['دين','dayn','الديون والمال'],['حب','hob','تطبيق الزوجين'],['مِداد','','الكتب والدورات']].map(a=>{const u=a[1]&&(CFG.APPS||{})[a[1]];const img=`<span class="gi"><img src="icons/app-${a[1]||'midad'}.png" alt="" width="34" height="34" style="border-radius:9px;display:block"></span><span class="tx">${a[0]}<small>${a[2]}</small></span>`;return u?`<a class="gr" href="${u}">${img}<span class="gv">افتح</span><span class="ch">${IC.chev}</span></a>`:`<div class="gr">${img}<span class="gv">مفتوح</span></div>`}))}
   ${grp('شارك',[r('invite',U.heart,'ادعُ صديقا','كتاب مجاني له')])}
   <div class="donate"><b>${U.hand} ساهم في استمرار مِداد</b><p>المجاني كتاب كامل كل شهر. تبرّعك يساعدنا على تغطية تكلفة الذكاء الاصطناعي والبقاء بلا إعلانات.</p><button class="btn gold" data-a="donate">تبرّع</button></div>
   ${grp('حول',[r('about',IC.doc,'حول مِداد','نسخة تجريبية'),r('reset',IC.trash,'ابدأ من الصفر','')])}
  </div>`;
 },
 add(){
  return `${back('home','أضف كتابا')}<div class="wrap">
   <button class="drop" id="drop" data-a="pick"><div class="ico">${IC.up}</div><b>اختر كتابا من هاتفك</b><span class="mute sm">PDF · EPUB · TXT</span><span class="mute sm">أو اسحبه إلى هنا</span></button>
   ${V.err?`<div class="err">${esc(V.err)}</div>`:''}
   <div class="grp" style="margin-top:14px"><button class="gr" data-a="se"><span class="gi">${IC.star}</span><span class="tx">من يقرأ الكتاب</span><span class="gv">${S.set.engine==='free'?'مجاني':'Claude'}</span><span class="ch">${IC.chev}</span></button></div>
   ${!USER&&!isFree()?`<button class="row" data-a="login" style="margin-top:10px"><span class="ic">${IC.star}</span><span class="tx"><b>سجّل الدخول لتستعمل Claude</b><small>بحساب Google، نفس الحساب في كل تطبيقاتي. أو اختر «مجاني».</small></span><span class="ch">${IC.chev}</span></button>`:''}
   ${isFree()?'':`<div class="lim">${IC.star}<span>${PLAN_NAME[curPlan()]}: ${Math.min(S.used||0,quota())} من ${quota()} هذا الشهر${G.credits?` · رصيد ${G.credits}`:''}</span><div class="mini" style="flex:1"><span style="width:${Math.min(S.used||0,quota())/quota()*100}%"></span></div></div>${fullLeft()?'':`<p class="note">انتهت كتب هذا الشهر. يمكنك رفع كتاب ورؤية أول ${PREVIEW} دروس مجانا، ثم تكمله برصيد أو خطة.</p>`}`}
   ${DEMOS()}
   <p class="note">الكتب التي ترفعها تبقى خاصة بك، ولا تُشارك مع أي أحد.</p>
  </div>`;
 },
 build(){
  const st=V.steps,n=V.note;const L=[['read','قراءة الكتاب'],['detect','معرفة النوع'],['sum',isFree()?'اختيار أهم الجمل':'قراءة الأجزاء بـ Claude'],['path','بناء المسار']];
  return `<div class="bscr"><div class="bcov">${coverEl({title:V.title,type:''},'xl')}<div class="orb"></div></div><h1>${esc(V.title)}</h1><p class="mute">نجهّز لك رحلتك…</p><div class="hbar big"><span style="width:${V.pct||4}%"></span></div>
  <div class="steps">${L.map(([k,t],i)=>`<div class="step ${st[k]}"><span class="ic">${st[k]==='done'?'✓':st[k]==='run'?'<span class="spin"></span>':i+1}</span><div class="tx"><b>${t}</b>${n[k]?`<div class="mute sm">${esc(n[k])}</div>`:''}</div></div>`).join('')}</div>
  <p class="note">كتاب من 300 صفحة يأخذ دقيقة أو دقيقتين. ابقَ في هذه الصفحة حتى ينتهي.</p></div>`;
 },
 detect(){
  const P=pending;const isS=P.type==='story';
  return `${back('add','')}<div class="wrap">
   <div class="dcard">${coverEl({title:P.title,type:P.type},'xl')}<span class="pill dark">${IC.star} ${isS?'رواية / قصة':'كتاب تعليمي'}</span><h1>${esc(P.title)}</h1>${P.author?`<div class="mute">${esc(P.author)}</div>`:''}<p class="why">${esc(P.why)}</p></div>
   <div class="sec"><h2>كيف تريد أن تقرأه؟</h2></div>
   <div class="list">${[['story','مسار القصة','مشاهد قصيرة دون حرق، شخصيات، و«أين وصلنا؟»'],['course','مسار الدورة','دروس قصيرة، اختبارات، وبطاقات مراجعة']].map(o=>`<button class="opt ${P.type===o[0]?'on':''}" data-a="ptype" data-k="${o[0]}"><span class="dot"></span><span class="tx"><b>${o[1]}</b><small>${o[2]}</small></span></button>`).join('')}</div>
   <div class="sec"><h2>الإعدادات</h2><small>قابلة للتغيير في أي وقت</small></div>
   <div class="grp"><button class="gr" data-a="dd"><span class="gi">${IC.doc}</span><span class="tx">العمق</span><span class="gv">${depthOf(P.depth)[1]}</span><span class="ch">${IC.chev}</span></button>${P.engine==='free'?'':`<button class="gr" data-a="dl"><span class="gi">${IC.chat}</span><span class="tx">لغة الشرح</span><span class="gv">${langOf(P.lang)[1]}</span><span class="ch">${IC.chev}</span></button>`}</div>
   ${P.engine==='free'?`<p class="note">المحرك المجاني يعطيك أهم الجمل من الكتاب بلغته الأصلية.</p>`:''}
   <div class="sticky"><button class="btn" data-a="build">لنبدأ الرحلة</button></div>
  </div>`;
 },
 book(){
  const b=book();if(!b){V={name:'home'};return VIEWS.home()}
  const isS=b.type==='story',n=b.list.length,d=b.done.length,next=b.list.findIndex((x,i)=>!b.done.includes(i));
  const tile=(a,ic,t,s,dis)=>`<button class="tb" data-a="${a}" ${dis?'disabled':''}><span class="ic">${ic}</span><small>${t}</small></button>`;
  return `${back('home','',`<button class="ib" data-a="del" aria-label="احذف">${IC.trash}</button>`)}<div class="wrap">
   <div class="bhero" style="${coverStyle(b.title)}">${STARBG}<div class="hrow">${coverEl(b,'lg')}<div class="htx"><span class="pill">${isS?'مسار القصة':'دورة'} · ${b.engine==='free'?'مجاني':'Claude'}</span><b>${esc(b.title)}</b>${b.author?`<small>${esc(b.author)}</small>`:''}</div></div>${b.one?`<p dir="auto">${esc(b.one)}</p>`:''}
   <div class="meta"><span>${n} ${isS?'مشهد':'درس'}</span><span>${b.list.reduce((a,x)=>a+x.minutes,0)} دقيقة</span><span>${depthOf(b.depth)[1]}</span></div><div class="hbar"><span style="width:${d/n*100}%"></span></div></div>
   ${b.preview?`<button class="pvb" data-a="unl"><span class="ai">${U.lock}</span><span class="tx"><b>معاينة مجانية · ${PREVIEW} ${isS?'مشاهد':'دروس'}</b><small>اضغط لتكمل الكتاب كاملا</small></span><span class="ch">${IC.chev}</span></button>`:''}
   ${next>=0?`<button class="btn xl" data-a="item" data-i="${next}">${d?'أكمل':'ابدأ'} · ${isS?'المشهد':'الدرس'} ${next+1}</button>`:`<div class="card fin"><div class="big">${U.trophy}</div><h2>${isS?'أكملت القصة!':'أكملت الدورة!'}</h2><p class="mute">${isS?'الآن يمكنك أن تسأل الكتاب عن أي شيء دون خوف من حرق الأحداث.':'راجع البطاقات لتبقى المعلومات في ذهنك.'}</p></div>`}
   <div class="tbar">
    ${isS?tile('chars',IC.users,'الشخصيات',`${b.chars.filter(c=>(+c.first_scene||0)<=Math.max(...b.done,-1)+1).length} لحد الآن`)+tile('recap',IC.rew,'أين وصلنا؟',d?'ملخص 30 ثانية':'من بعد أول مشهد',!d):tile('cards',IC.cards,'بطاقات المراجعة',`${b.cards.length} بطاقة`)+tile('askb',IC.chat,'اسأل الكتاب','مع رقم الجزء')}
    ${isS?tile('askb',IC.chat,'اسأل الكتاب','بلا حرق'):''}
    ${tile('depth',IC.doc,'العمق',depthOf(b.depth)[1])}
   </div>
   <div class="sec"><h2>${isS?'الرحلة':'خطة الدورة'}</h2><small>${d} من ${n}</small></div>
   <div class="path">${b.list.map((x,i)=>{const done=b.done.includes(i),pv=isLockedPreview(b,i),now=i===next&&!pv,lock=pv||(isS&&!done&&!now);return `<button class="pn ${done?'done':''} ${now?'now':''} ${lock?'lock':''}" data-a="item" data-i="${i}"><span class="nd">${done?'✓':lock?U.lock:i+1}</span><span class="tx"><b>${esc(x.title)}</b><small>${pv?'بعد المعاينة: أكمل الكتاب كاملا':lock?'مخفيّ حتى لا تُحرق عليك الأحداث':`${x.minutes} دقائق${x.objective?' · '+esc(x.objective):''}`}</small></span>${now?'<span class="nowt">الآن</span>':''}</button>`}).join('')}</div>
  </div>`;
 },
 item(){
  const b=book();const i=V.i,it=b.list[i],isS=b.type==='story';
  const j=b.items[`${i}|${b.depth}|${b.lang}`];
  const head=`<div class="rtop"><button class="ib" data-a="book" aria-label="رجوع">${IC.x}</button><div class="rbar"><span style="width:${(i+(j?.5:0))/b.list.length*100}%"></span></div><span class="rc">${i+1}/${b.list.length}</span>${j?`${('speechSynthesis' in window)?`<button class="ib sm" id="speak" data-a="speak" aria-label="اسمع">${speakLabel(b)}</button>`:''}<button class="ib sm" data-a="more" aria-label="أدوات">⋯</button>`:''}</div><div class="rhead"><small>${isS?'المشهد':'الدرس'} ${i+1} · ${it.minutes} دقائق · ${depthOf(b.depth)[1]}</small><h1>${esc(it.title)}</h1></div>`;
  if(V.err)return `${head}<div class="wrap"><div class="err">${esc(V.err)}</div><button class="btn" data-a="item" data-i="${i}">أعد</button></div>`;
  if(!j)return `${head}<div class="wrap"><div class="mute sm" style="display:flex;gap:8px;align-items:center;margin-bottom:8px">${IC.star} ${b.engine==='free'?'أختار أهم الجمل…':isS?'Claude يكتب مشهدك…':'Claude يحضّر درسك…'}</div>${[100,92,96,70,88,94,60].map(w=>`<div class="shim" style="width:${w}%"></div>`).join('')}</div>`;
  const sec=b.sections[it.part];const pg=sec?.pg?` · ص ${sec.pg[0]}–${sec.pg[1]}`:'';
  const og=`<button class="ogl" data-a="orig">${IC.doc} اقرأ المقطع الأصلي من الكتاب${pg}</button>`;
  const fin=`${og}<div class="endbox"><button class="btn xl" data-a="finish">${i<b.list.length-1?(isS?'أكملت المشهد ✓':'أكملت الدرس ✓'):(isS?'أكملت القصة':'أكملت الدورة')}</button></div>`;
  if(isS){
   return `${head}<div class="wrap"><div class="prose" style="font-size:${S.set.fs}px" dir="auto">${paras(j.text)}</div>${j.hook?`<div class="hook"><small>${U.lock} المشهد التالي</small>${esc(j.hook)}</div>`:''}
   ${j.quote?`<div class="quote" dir="auto">«${esc(j.quote)}»<small>من النص الأصلي</small></div>`:''}
   ${j.new_characters?.length?`<div class="sec"><h2>تعرّفت على</h2></div><div class="chips">${j.new_characters.map(c=>charRow(c)).join('')}</div>`:''}
   ${fin}</div>`;
  }
  const q=V.q||0,quiz=j.quiz||[];const cur=quiz[q];
  return `${head}<div class="wrap"><div class="prose" style="font-size:${S.set.fs}px" dir="auto">${paras(j.content)}</div>
   ${j.key_points?.length?`<div class="kpc"><h3>${IC.star} خذ معك</h3><ol>${j.key_points.map(k=>`<li dir="auto">${esc(k)}</li>`).join('')}</ol></div>`:''}
   ${j.example?`<div class="card"><h3>${U.bulb} مثال من الحياة</h3><p style="margin:0" dir="auto">${esc(j.example)}</p></div>`:''}
   ${j.quote?`<div class="quote" dir="auto">«${esc(j.quote)}»<small>من النص الأصلي</small></div>`:''}
   <div class="acts">${quiz.length?`<button class="act" data-a="oquiz"><span class="ai">${U.spark}</span><span class="tx"><b>اختبر نفسك</b><small>${quiz.length} أسئلة · +5 نقاط لكل جواب صحيح${V.qd?` · ${V.qd} صحيحة`:''}</small></span><span class="ch">${IC.chev}</span></button>`:''}${j.exercise?`<button class="act" data-a="oex"><span class="ai">${U.pen}</span><span class="tx"><b>تمرين اليوم</b><small>${(()=>{const e=(G.ex||{})[`${b.id}|${i}`];return e?.a?'سجّلت نتيجتك ✓':e?'اخترت تمرينك · اكتب النتيجة':'اختر تمرينا من الكتاب وطبّقه'})()}</small></span><span class="ch">${IC.chev}</span></button>`:''}</div>
   ${fin}</div>`;
 },
 yay(){
  const b=book(),i=V.i,isS=b.type==='story',last=i>=b.list.length-1,st=streak(),mt=G.days[today()]||0;
  const j=b.items[`${i}|${b.depth}|${b.lang}`];
  return `<div class="yay">${STARBG}<div class="conf">${[...Array(22)].map((_,k)=>`<i style="--x:${(k*37)%100}%;--d:${(k%7)*.12}s;--c:${['#E9B949','#FBF3E0','#B6A3FF','#fff'][k%4]}"></i>`).join('')}</div>
   <div class="burst">${last?U.trophy:U.star}</div><h1>${last?(isS?'أكملت القصة!':'أكملت الدورة!'):(isS?'مشهد رائع!':'درس رائع!')}</h1>
   <div class="gain"><span>${Math.round(pct(b)*100)}% من الكتاب</span><span>+${V.xp} نقطة</span><span>${U.fire} ${st} ${st===1?'يوم':'أيام'}</span><span>${mt}/${G.goal} دقائق</span></div>
   ${V.gift?`<div class="nb">${U.medal} هدية: كتاب مجاني أُضيف لرصيدك</div>`:''}${V.nb?.length?V.nb.map(x=>`<div class="nb">${U.medal} إنجاز جديد: <b>${x[1]}</b></div>`).join(''):''}
   ${!last?`<div class="next"><small>${isS?'المشهد التالي':'الدرس التالي'} · ${b.list[i+1].minutes} دقائق</small><b>${isS?esc(j?.hook||'الأحداث ستنقلب… وليس هناك إلا طريقة واحدة لتعرف.'):esc(b.list[i+1].title)}</b></div><button class="btn xl gold" data-a="gonext">${isS?'أكمل القصة':'الدرس التالي'} ${IC.chev}</button>`:`<div class="next"><b>${isS?'الآن يمكنك أن تسأل الكتاب عن أي شيء دون خوف من حرق الأحداث.':'راجع البطاقات من حين لآخر حتى لا تنسى.'}</b></div><button class="btn xl gold" data-a="sharefin">شارك إنجازك</button>`}
   <button class="btn ghostw" data-a="book">العودة إلى الكتاب</button></div>`;
 }
};
const AVC=['#7C5CFF','#3A6FC4','#23B07F','#E4405C','#8C6BD9','#D9A43A'];
const charRow=c=>`<div class="char"><span class="av" style="background:${AVC[hash(c.name)%AVC.length]}">${esc(initial(c.name))}</span><div><b>${esc(c.name)}</b>${c.role?` <span class="mute sm">· ${esc(c.role)}</span>`:''}<div class="mute sm" dir="auto">${esc(c.desc||'')}</div></div></div>`;
const speakLabel=()=>speaking?IC.stop:IC.ear;

async function loadItem(){
 const b=book(),i=V.i;V.loading=false;
 try{await genItem(b,i)}catch(e){if(V.name==='item'&&V.i===i){V.err=errText(e)}}
 if(V.name==='item'&&V.i===i){$('#scr').innerHTML=VIEWS.item()}
 if(b.engine!=='free'&&i+1<b.list.length&&!isLockedPreview(b,i+1)&&!b.items[`${i+1}|${b.depth}|${b.lang}`])genItem(b,i+1).catch(()=>{});
}

/* ---------- sheets ---------- */
function sheet(title,html){closeSheet();const d=document.createElement('div');d.className='sheet-bg';d.id='sh';d.innerHTML=`<div class="sheet" role="dialog" aria-label="${esc(title)}"><div class="grab"></div><div class="hd"><h2>${esc(title)}</h2><button class="x" data-a="close" aria-label="إغلاق">${IC.x}</button></div><div id="shb">${html}</div></div>`;d.addEventListener('click',e=>{if(e.target===d)closeSheet()});$('#app').appendChild(d)}
function closeSheet(){$('#sh')?.remove()}
const shb=h=>{const x=$('#shb');if(x)x.innerHTML=h};
function toast(t){$('.toast')?.remove();const d=document.createElement('div');d.className='toast';d.textContent=t;$('#app').appendChild(d);setTimeout(()=>d.remove(),2600)}
let chat=[];
function chatHTML(b){return `${chat.length?'':`<p class="mute sm">${b.type==='story'?'اسأل عن الشخصيات أو الأحداث أو معنى أي شيء. الجواب يبقى في حدود ما قرأته فقط.':'اسأل عن أي فكرة في الكتاب، أو كيف تطبّقها.'}</p>`}${chat.map(m=>`<div class="msg ${m.me?'me':'ai'}" dir="auto">${esc(m.t)}${m.ref?`<small>${esc(m.ref)}</small>`:''}</div>`).join('')}<div class="inrow"><textarea id="q" rows="2" placeholder="اكتب سؤالك…"></textarea><button class="send" data-a="sendq" aria-label="أرسل">${IC.send}</button></div>`}
const optList=(a,items,cur)=>`<div class="list">${items.map(x=>`<button class="opt ${cur===x[0]?'on':''}" data-a="${a}" data-k="${x[0]}"><span class="dot"></span><span class="tx"><b>${x[1]}</b>${x[2]?`<small>${x[2]}</small>`:''}</span></button>`).join('')}</div>`;
function stopSpeak(){if(speaking){try{TTS?.stop()}catch(e){}try{speechSynthesis.cancel()}catch(e){}speaking=false}}

/* ---------- actions ---------- */
const A={
 ptype(e){pending.type=e.dataset.k;render()},
 pdepth(e){pending.depth=e.dataset.k;S.set.depth=e.dataset.k;save();closeSheet();render()},
 plang(e){pending.lang=e.dataset.k;S.set.lang=e.dataset.k;save();closeSheet();render()},
 dd(){sheet('العمق',optList('pdepth',DEPTHS,pending.depth))},
 dl(){sheet('لغة الشرح',optList('plang',LANGS,pending.lang))},
 more(){const b=book(),s=b.sections[b.list[V.i].part];sheet('أدوات',`<div class="grp"><button class="gr" data-a="orig"><span class="gi">${IC.doc}</span><span class="tx">المقطع الأصلي</span><span class="gv">${s?.pg?`ص ${s.pg[0]}–${s.pg[1]}`:''}</span><span class="ch">${IC.chev}</span></button><button class="gr" data-a="depth"><span class="gi">${IC.cap}</span><span class="tx">العمق</span><span class="gv">${depthOf(b.depth)[1]}</span><span class="ch">${IC.chev}</span></button><button class="gr" data-a="sf"><span class="gi" style="font-weight:700">Aa</span><span class="tx">حجم الخط</span><span class="gv"></span><span class="ch">${IC.chev}</span></button>${b.engine!=='free'?`<button class="gr" data-a="report"><span class="gi">${U.spark}</span><span class="tx">أبلغ عن مشكلة<small>نرجع لك الكتاب + كتابا زائدا</small></span><span class="gv">${b.reported?'تم ✓':''}</span><span class="ch">${IC.chev}</span></button>`:''}</div>`)},
 report(){const b=book();if(b.reported){toast('أبلغت عن هذا الكتاب سابقا، شكرا لك');return}sheet('ما المشكلة؟',`<p class="mute sm">رأيك يحسّن مِداد. سنرجع لك رصيد هذا الكتاب + كتابا زائدا.</p>${optList('reportok',[['wrong','معلومات غير موجودة في الكتاب أو خاطئة'],['missing','أجزاء مهمة ناقصة'],['lang','اللغة أو الأسلوب سيئ'],['other','مشكلة أخرى']],'')}`)},
 reportok(e){const b=book();if(b.reported)return;b.reported={why:e.dataset.k,i:V.i,at:Date.now()};G.credits=(G.credits||0)+2;save();closeSheet();toast('شكرا! أضفنا كتابين إلى رصيدك')},
 unl(){unlockSheet(book())},
 unlock(e){const b=book();if(!b)return;if(e.dataset.k==='quota'&&(S.used||0)<quota())S.used=(S.used||0)+1;else if(e.dataset.k==='credit'&&(G.credits||0)>0)G.credits--;else{toast('لا يوجد رصيد كاف');return}b.preview=false;save();closeSheet();toast('الكتاب مفتوح كاملا الآن ✓');render()},
 async invite(){const code=G.code||(G.code=Math.random().toString(36).slice(2,8));save();const url=location.origin+location.pathname+'?ref='+code;const text='جرّب مِداد: يحوّل أي كتاب إلى رحلة قصة أو دورة قصيرة. بهذا الرابط تحصل على كتاب مجاني:';try{if(navigator.share){await navigator.share({title:'مِداد',text,url});return}}catch(e){return}try{await navigator.clipboard.writeText(text+' '+url);toast('نُسخ رابط الدعوة ✓')}catch(e){toast(url)}},
 async sharefin(){const b=book();const days=Object.keys(G.days).length;const text=`أكملت «${b.title}» على مِداد 🎉 ${b.list.length} ${b.type==='story'?'مشاهد':'دروس'}، ${G.xp} نقطة.`;try{if(navigator.share){await navigator.share({title:'مِداد',text,url:location.origin+location.pathname});return}}catch(e){return}try{await navigator.clipboard.writeText(text);toast('نُسخ ✓ ألصقه في الستوري')}catch(e){toast(text)}},
 build(){build()},
 nextq(){const j=book().items[`${V.i}|${book().depth}|${book().lang}`];if(V.q>=j.quiz.length-1){V.q=0;V.pick=null;closeSheet();V.sh=null;toast(`أنهيت الاختبار · ${V.qd||0} من ${j.quiz.length} صحيحة`);rerenderItem();return}V.q++;V.pick=null;refreshAct()},
 oquiz(){V.sh='quiz';V.q=0;V.pick=null;V.qd=0;sheet('اختبر نفسك',quizHTML())},
 expick(e){const b=book();G.ex=G.ex||{};G.ex[`${b.id}|${V.i}`]={pick:+e.dataset.k};save();refreshAct()},
 exre(){const b=book();delete G.ex[`${b.id}|${V.i}`];V.exa='';V.exfb='';save();refreshAct()},
 oex(){V.sh='ex';sheet('تمرين اليوم',exHTML())},
 async exfb(){const b=book(),j=b.items[`${V.i}|${b.depth}|${b.lang}`];const a=$('#ex').value.trim();if(!a){toast('اكتب ما حدث أولا');return}V.exa=a;const key=`${b.id}|${V.i}`;G.ex=G.ex||{};const st=G.ex[key]||{pick:-1};const first=!st.a;st.a=a;G.ex[key]=st;if(first){G.xp+=10;checkBadges();toast('+10 نقاط على التطبيق')}save();const task=st.pick>=0?exOpts(j)[st.pick]:'an action of their own choice from the lesson';
  if(b.engine==='free'){V.exfb='أحسنت على التطبيق! الكتابة عن النتيجة تثبّت العادة. مع Claude ستحصل على تعليق شخصي وخطوة للغد.';refreshAct();return}V.exfb='Claude يقرأ نتيجتك…';refreshAct();
  try{V.exfb=await ask(`A learner of the book "${b.title}" (lesson: "${b.list[V.i].title}") chose this practice: "${task}". They report what they did and the result: "${a}". Reply warmly in 2 to 4 sentences: acknowledge the result, link it to an idea from the book, and give ONE concrete next step for tomorrow. Write in ${langOf(b.lang)[2]}. Output only the reply.`,{tier:'quick',json:false})}catch(err){V.exfb=errText(err)}refreshAct()},
 orig(){const b=book(),it=b.list[V.i],s=b.sections[it.part];const raw=RAW[b.id]?.[it.part];const t=(raw||s.excerpt||'').slice(0,3000);
  sheet('المقطع الأصلي',`<p class="mute sm">الجزء ${it.part+1}${s.pg?` · الصفحات ${s.pg[0]}–${s.pg[1]}`:''}${raw?'':' · مقتطف محفوظ'}</p><div class="card prose" dir="auto">${paras(t)}${(raw||s.excerpt||'').length>3000?'<p class="mute">…</p>':''}</div>`)},
 async speak(){const b=book(),j=b.items[`${V.i}|${b.depth}|${b.lang}`];if(!j)return;
  if(b.engine==='free'||!TTS){if(speaking){speechSynthesis.cancel();speaking=false;const x=$('#speak');if(x)x.innerHTML=speakLabel();return}const t=(b.type==='story'?j.text:j.content)||'';localSpeak(t.slice(0,4000),/[\u0600-\u06FF]/.test(t)?'ar':/[éèàç]/.test(t)?'fr':'en');const x=$('#speak');if(x)x.innerHTML=speakLabel();return}
  if(!TTS)return;if(speaking){TTS.stop();return}const lg=langOf(b.lang)[3];
  const t=(b.type==='story'?[j.text,j.hook]:[j.content]).join('\n').split(/\n+/).map(x=>x.trim()).filter(Boolean);
  const lines=[];for(const p of t){for(let k=0;k<p.length;k+=1800)lines.push({text:p.slice(k,k+1800),language:lg})}
  try{await TTS.speak(lines)}catch(err){if(err&&err.code==='rate_limited')toast('انتظر قليلا وأعد المحاولة')}},
 chars(){const b=book();const reach=Math.max(...b.done,-1)+1;const cs=b.chars.filter(c=>(+c.first_scene||0)<=reach);
  sheet('الشخصيات',cs.length?`<p class="mute sm">فقط الشخصيات التي ظهرت حتى المشهد ${reach+1}، والوصف دون حرق.</p><div class="chips">${cs.map(charRow).join('')}</div>`:`<div class="empty">${IC.users}<p>ابدأ أول مشهد لتتعرف على الشخصيات.</p></div>`)},
 async recap(){const b=book();if(!b.done.length)return;sheet('أين وصلنا؟',`<div class="card"><div class="mute sm">Claude يذكّرك…</div><div class="shim"></div><div class="shim" style="width:80%"></div><div class="shim" style="width:60%"></div></div>`);
  const done=[...b.done].sort((a,c)=>a-c);const parts=[...new Set(done.map(i=>b.list[i].part))];
  if(b.engine==='free'){shb(`<p class="mute sm">أهم جملة من كل مشهد قرأته (المحرك المجاني لا يكتب ملخصا بكلماته).</p><div class="card prose" dir="auto">${parts.map(p=>`<p>${esc(b.sections[p].quote)}</p>`).join('')}</div><button class="btn" data-a="close">لنكمل</button>`);return}
  try{const t=await ask(`The reader of the novel "${b.title}" paused and wants a 30-second recap of what they have read so far. Scenes they finished: ${done.map(i=>b.list[i].title).join(' | ')}. Summaries of those parts: ${parts.map(p=>b.sections[p].summary).join('\n')}.
Write a warm recap in 5 to 7 short sentences, ending with where the story stands now. NEVER mention anything after the last finished scene. Write in ${langOf(b.lang)[2]}. Output only the recap.`,{tier:'quick',json:false});
   shb(`<div class="card prose">${paras(t)}</div><button class="btn" data-a="close">لنكمل</button>`)}catch(e){shb(`<div class="err">${esc(errText(e))}</div>`)}},
 askb(){sheet('اسأل الكتاب',chatHTML(book()))},
 async sendq(){const b=book();const q=$('#q')?.value.trim();if(!q)return;chat.push({me:1,t:q});chat.push({t:'…'});shb(chatHTML(b));
  const reach=b.type==='story'?Math.max(...b.done,-1)+1:b.list.length-1;const maxPart=b.type==='story'?(b.list[Math.min(reach,b.list.length-1)]?.part??0):b.sections.length-1;
  const secs=b.sections.slice(0,maxPart+1);const words=q.split(/\s+/).filter(w=>w.length>2);
  let best=-1,bs=0;const raw=RAW[b.id];if(raw)for(let k=0;k<=maxPart;k++){const sc=words.reduce((a,w)=>a+(raw[k].split(w).length-1),0);if(sc>bs){bs=sc;best=k}}
  if(b.engine==='free'){const r=localAnswer(b,q,maxPart);const s=b.sections[r.part-1];chat[chat.length-1]={t:r.answer,ref:s?`جمل من الجزء ${r.part}${s.pg?` · الصفحات ${s.pg[0]}–${s.pg[1]}`:''}`:''};shb(chatHTML(b));return}
  try{const r=await ask(`You answer questions about the book "${b.title}" using only the book.${b.type==='story'?' The reader has only read up to the parts below: never reveal anything beyond them; if the answer needs later parts, say kindly that they will find out soon.':''}
Book parts:
${secs.map((s,i)=>`[Part ${i+1}${s.pg?`, pages ${s.pg[0]}-${s.pg[1]}`:''}] ${s.summary}`).join('\n')}
${best>=0?`Original text of part ${best+1}:\n"""${raw[best].slice(0,8000)}"""\n`:''}Question: ${q}
Reply in ${langOf(b.lang)[2]} with JSON only: {"answer":"2 to 6 sentences","part":number of the most relevant part}`,{tier:'default'});
   const s=b.sections[(+r.part||1)-1];chat[chat.length-1]={t:r.answer||'',ref:s?`الجزء ${r.part}${s.pg?` · الصفحات ${s.pg[0]}–${s.pg[1]}`:''}`:''}}catch(e){chat[chat.length-1]={t:errText(e)}}
  shb(chatHTML(b));const sh=$('#sh .sheet');if(sh)sh.scrollTop=sh.scrollHeight},
 cards(){const b=book();V.ci=0;V.cf=false;cardSheet(b)},
 flip(){V.cf=!V.cf;$('#fc')?.classList.toggle('f',V.cf)},
 cnext(){V.ci++;V.cf=false;cardSheet(book())},
 tab(e){V={name:e.dataset.tab};render()},
 add(){V={name:'add'};render()},
 pick(){$('#file').click()},
 demo(e){startDemo(e.dataset.k)},
 open(e){V={name:'book',id:e.dataset.id};chat=[];render()},
 home(){V={name:'home'};render()},
 book(){stopSpeak();V={name:'book',id:V.id};render()},
 item(e){const id=e.dataset.id||V.id;const i=+e.dataset.i;const b=S.books.find(x=>x.id===id);if(!b)return;if(isLockedPreview(b,i)){V.id=id;unlockSheet(b);return}if(b.type==='story'&&!b.done.includes(i)){const nx=b.list.findIndex((x,k)=>!b.done.includes(k));if(i>nx){toast('أكمل المشاهد السابقة حتى لا تُحرق عليك الأحداث');return}}stopSpeak();V={name:'item',id,i,loading:true,q:0,pick:null};render()},
 depth(){const b=book();sheet('العمق',`<p class="mute sm">إلى أي حد تريد التفاصيل؟ يُطبَّق على ${b.type==='story'?'المشاهد':'الدروس'} القادمة، وعلى الحالي إن كنت فيه.</p>${optList('setdepth',DEPTHS,b.depth)}`)},
 setdepth(e){const b=book();b.depth=e.dataset.k;save();closeSheet();if(V.name==='item'){V.loading=true;V.pick=null;V.q=0}render()},
 sf(){sheet('حجم الخط',optList('setfs',[['17','صغير'],['18','عادي'],['20','كبير'],['22','كبير جدا']],String(S.set.fs)))},
 setfs(e){S.set.fs=+e.dataset.k;save();closeSheet();const s=$('#scr');const y=s.scrollTop;s.innerHTML=VIEWS[V.name]();s.scrollTop=y},
 finish(){const b=book(),i=V.i;stopSpeak();const first=!b.done.includes(i);if(first)b.done.push(i);let xp=0,nb=[],gift=false;if(first){xp=b.type==='story'?20:30;if(b.done.length>=b.list.length){xp+=50;b.fin=Date.now();if(!b.rewarded&&b.engine!=='free'&&b.list.length>=5){b.rewarded=true;G.credits=(G.credits||0)+1;gift=true}}nb=award(b.list[i].minutes,xp)}save();V={name:'yay',id:b.id,i,xp,nb,gift};render()},
 gonext(){const b=book();if(isLockedPreview(b,V.i+1)){unlockSheet(b);return}V={name:'item',id:b.id,i:V.i+1,loading:true,q:0,pick:null};render()},
 ans(e){const b=book();V.pick=+e.dataset.k;const j=b.items[`${V.i}|${b.depth}|${b.lang}`];const cur=j.quiz[V.q||0];const key=`${b.id}|${V.i}|${V.q||0}`;if(V.pick===+cur.answer){V.qd=(V.qd||0)+1;G.ans=G.ans||{};if(!G.ans[key]){G.ans[key]=1;G.quiz++;G.xp+=5;const nb=checkBadges();save();toast(nb.length?`إنجاز جديد: ${nb[0][1]}`:'+5 نقاط')}}refreshAct()},
 sl(){sheet('لغة الشرح',optList('slang',LANGS,S.set.lang))},
 slang(e){S.set.lang=e.dataset.k;save();closeSheet();render()},
 sd(){sheet('العمق الافتراضي',optList('sdepth',DEPTHS,S.set.depth))},
 sdepth(e){S.set.depth=e.dataset.k;save();closeSheet();render()},
 se(){sheet('من يقرأ الكتاب',optList('eng2',[['claude','Claude · جودة عالية','يفهم ويعيد الحكي بلغتك'],['free','مجاني · داخل الهاتف','أهم الجمل من الكتاب، بلا تكلفة']],S.set.engine))},
 eng2(e){S.set.engine=e.dataset.k;save();closeSheet();render()},
 sg(){sheet('هدف اليوم',optList('sgoal',GOALS,String(G.goal)))},
 sgoal(e){G.goal=+e.dataset.k;save();closeSheet();render()},
 about(){sheet('حول مِداد',`<div class="card"><p>مِداد يحوّل أي كتاب إلى رحلة قصيرة: رواية تعيشها في مشاهد دون حرق للأحداث، أو كتاب تعليمي يصبح دورة بدروس واختبارات.</p><p class="mute sm" style="margin:0">نسخة تجريبية · كتبك خاصة بك ولا تُشارَك مع أي أحد</p></div><div class="card"><h3>من صنعه؟</h3><p style="margin:0">صنعه مطوّر مغربي لأن عنده كتبا كثيرة لم يكملها. التطبيق ما زال في التجربة، ورأيك يصنع الفرق.</p></div>`)},
 donate(){sheet('شكرا على دعمك',donateHTML())},
 login(){signIn()},
 logout(){signOut()},
 cpy(e){const v=e.dataset.v;(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(()=>toast('نُسخ ✓')).catch(()=>toast(v))},
 del(){const b=book();sheet('حذف الكتاب؟',`<p>«${esc(b.title)}» وتقدّمك سيُحذفان من هذا الجهاز.</p><button class="btn" style="background:var(--bad)" data-a="delok">نعم، احذفه</button><button class="btn line" data-a="close">لا، أبقِه</button>`)},
 delok(){S.books=S.books.filter(b=>b.id!==V.id);save();closeSheet();V={name:'lib'};render()},
 async ping(){toast('أتواصل مع Claude…');try{await ask('Reply with the single word OK.',{tier:'quick',json:false});S.ok=true;save();V.err=null;toast('Claude مربوط ✓ يمكنك رفع الكتاب الآن');render()}catch(e){S.ok=false;save();V.err=errText(e)+(e&&e.code==='not_granted'?' إذا رفضت سابقا، أغلق الصفحة وأعد فتحها.':'');render()}},
 eng(e){S.set.engine=e.dataset.k;save();V.err=null;render()},
 on(){if(V.st===2&&V.g){G.goal=+V.g;save()}V.st=(V.st||0)+1;render()},
 ob(){V.st--;render()},
 orate(e){G.rate=e.dataset.k;save();V.st=2;V.g=null;render()},
 ogoal(e){V.g=e.dataset.k;const y=$('#scr').scrollTop;render();$('#scr').scrollTop=y},
 odone(){G.onb=true;save();V={name:'home'};render()},
 plan(){sheet('خطتي',`<p class="mute sm">خطتك الآن: <b>${PLAN_NAME[curPlan()]}</b>. اختر أي خطة أو باقة مباشرة.</p>${allPlans()}${GUAR}`)},
 pickplan(e){G.plan=e.dataset.k;G.planAt=G.plan==='free'?null:Date.now();save();if($('#sh')){shb(`<p class="mute sm">خطتك الآن: <b>${PLAN_NAME[curPlan()]}</b>. اختر أي خطة أو باقة مباشرة.</p>${allPlans()}${GUAR}`);toast(G.plan==='free'?'رجعت للمجاني ✓':`اخترت ${PLAN_NAME[G.plan]} ✓ (الدفع قريبا، استمتع مجانا خلال التجربة)`)}else{const y=$('#scr').scrollTop;render();$('#scr').scrollTop=y}if(V.name==='set'){const y=$('#scr').scrollTop;$('#scr').innerHTML=VIEWS.set();$('#scr').scrollTop=y}},
 nolater(){G.dz=Date.now();save();$('#pop')?.remove()},
 popdon(){G.dz=Date.now();save();$('#pop')?.remove();A.donate()},
 redo(){closeSheet();V={name:'onb',st:1};render()},
 reset(){sheet('ابدأ من الصفر؟',`<p>سيُحذف كل شيء من هذا الجهاز: الكتب، التقدم، النقاط والإعدادات، وتبدأ من شاشة الترحيب.</p><button class="btn" style="background:var(--bad)" data-a="resetok">نعم، ابدأ من الصفر</button><button class="btn line" style="margin-top:8px" data-a="close">لا</button>`)},
 resetok(){try{Object.keys(localStorage).filter(k=>k.startsWith('midad')&&k!=='midad-auth').forEach(k=>localStorage.removeItem(k))}catch(e){}location.reload()},
 close(){closeSheet()}
};
function cardSheet(b){const cs=b.cards;if(!cs.length){sheet('بطاقات المراجعة',`<div class="empty">${IC.cards}<p>أكمل أول درس، وستُضاف البطاقات هنا تلقائيا.</p></div>`);return}
 const c=cs[V.ci%cs.length];sheet('بطاقات المراجعة',`<p class="mute sm">البطاقة ${V.ci%cs.length+1} من ${cs.length} · اضغط على البطاقة لقلبها</p><div class="flash"><div class="fc" id="fc" data-a="flip"><div class="fr" dir="auto">${esc(c.front)}</div><div class="bkk" dir="auto">${esc(c.back)}</div></div></div><button class="btn ghost" data-a="cnext">البطاقة التالية</button>`)}
function rerenderItem(){const s=$('#scr');const y=s.scrollTop;s.innerHTML=VIEWS.item();s.scrollTop=y}
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t||t.disabled)return;const f=A[t.dataset.a];if(f){e.preventDefault();f(t)}});
document.addEventListener('input',e=>{if(e.target.id==='ex')V.exa=e.target.value});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&e.target.id==='q'){e.preventDefault();A.sendq()}});
$('#file').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';if(f)startFile(f)});
const app=$('#app');
app.addEventListener('dragover',e=>{e.preventDefault();$('#drop')?.classList.add('hot')});
app.addEventListener('dragleave',e=>{if(e.target===app)$('#drop')?.classList.remove('hot')});
app.addEventListener('drop',e=>{e.preventDefault();$('#drop')?.classList.remove('hot');const f=e.dataTransfer.files[0];if(f&&(V.name==='add'||V.name==='home'))startFile(f)});
document.addEventListener('gesturestart',e=>e.preventDefault());
let lastT=0;document.addEventListener('touchend',e=>{const n=Date.now();if(n-lastT<300&&!e.target.closest('textarea,input'))e.preventDefault();lastT=n},{passive:false});

/* ---------- demo books (original sample texts) ---------- */
const DEMO={
story:{title:'ساعة جدّي',author:'نص تجريبي',text:`الفصل الأول
وصل يوسف إلى بيت جدّه في فاس بعد غياب عشر سنوات. كان البيت كما تركه: باب خشبي ثقيل، ونافورة صغيرة في وسط الدار، ورائحة النعناع تملأ المكان. لكن الجدّ لم يكن هناك. استقبلته خالته زينب بعينين متعبتين وقالت: «جدّك رحل قبل أسبوع يا ولدي، وترك لك شيئاً». ثم مدّت له علبة نحاسية صغيرة.
فتح يوسف العلبة فوجد ساعة جيب قديمة متوقفة على الساعة الثالثة وسبع دقائق، وورقة مطوية كُتب عليها بخط مرتجف: «حين تعرف لماذا توقفت، ستعرف من أنا».

الفصل الثاني
في الليل، جلس يوسف قرب النافورة يقلّب الساعة بين يديه. لاحظ أن ظهرها يحمل نقشاً لطائر وحرفين: ع . م. لم يكن هذان حرفا اسم جدّه عبد الله بن عيسى. سأل خالته في الصباح، فارتبكت وغيّرت الموضوع، وقالت إن عليه أن يزور السوق ليشتري الخبز.
في السوق، توقف أمام دكان صغير لإصلاح الساعات. رفع الساعاتي العجوز رأسه حين رأى الساعة، وشحب وجهه وقال بصوت خافت: «من أين لك هذه؟ هذه ساعة عمر المراكشي... ظننتها ضاعت مع صاحبها».

الفصل الثالث
عرف يوسف من الساعاتي، واسمه با إدريس، أن عمر المراكشي كان صديق جدّه الأقرب، وأنهما كانا يعملان معاً في ورشة نحاس قبل خمسين عاماً. ثم في يوم من أيام الشتاء اختفى عمر فجأة، وانتشرت إشاعات أنه سافر إلى الخارج دون وداع.
قال با إدريس: «جدّك لم يصدّق تلك الإشاعات أبداً. كان يأتي إلى هنا كل سنة في اليوم نفسه، ويسألني إن كان أحد قد رأى ساعة عمر». ثم سكت قليلاً وأضاف: «ابحث في الورشة القديمة، ربما ترك جدّك هناك ما لم يستطع قوله».

الفصل الرابع
كانت الورشة مغلقة منذ سنوات. فتحها يوسف بمفتاح وجده في علبة الساعة. الغبار يغطي كل شيء، والأدوات النحاسية مصفوفة كأن أصحابها خرجوا للتو. في درج الطاولة وجد دفتراً صغيراً بخط جدّه، آخر صفحاته تحمل تاريخاً واحداً تكرر خمسين مرة، وتحته جملة: «سامحني يا عمر، لم أصل في الوقت».
خرج يوسف من الورشة وقلبه يخفق. وعند الباب وجد خالته زينب تنتظره، تبكي هذه المرة بلا خوف، وقالت: «أظن أن الوقت قد حان لتعرف الحقيقة كلها».

الفصل الخامس
روت زينب أن عمر كان قد طلب من جدّه أن يلقاه عند الثالثة من ذلك اليوم الشتوي، لأنه كان في ورطة مالية ويحتاج مساعدة. لكن الجدّ تأخر بسبب مرض ابنته الصغيرة، زينب نفسها. حين وصل، لم يجد إلا الساعة على الأرض متوقفة على الثالثة وسبع دقائق. عمر لم يسافر، بل غادر المدينة خجلاً وعاش بعيداً.
وبعد أيام، وصلت رسالة من مدينة الصويرة إلى عنوان الجدّ، يقول صاحبها إنه حفيد عمر، وإن جدّه مات وهو يذكر صديقه عبد الله بالخير. أدار يوسف عقارب الساعة للمرة الأولى، فعادت تدق. وقرّر أن يسافر إلى الصويرة، ليعيد الساعة إلى عائلتها، ويكمل الطريق الذي لم يكمله جدّه.`},
course:{title:'العادات الصغيرة',author:'نص تجريبي',text:`الفصل الأول: لماذا تفشل البدايات الكبيرة
يبدأ أغلب الناس التغيير بحماس كبير: سأقرأ ساعة كل يوم، سأجري خمسة كيلومترات، سأتوقف عن الهاتف نهائياً. بعد أسبوع يختفي الحماس وتعود العادات القديمة. المشكلة ليست في الإرادة، بل في حجم الخطوة. الدماغ يقاوم التغييرات الكبيرة لأنها تكلّف طاقة كثيرة، ويرحّب بالتغييرات الصغيرة لأنها لا تبدو تهديداً.
الفكرة الأساسية: اجعل العادة صغيرة إلى درجة أنه يستحيل أن تفشل فيها. صفحة واحدة بدل ساعة قراءة، دقيقتان من المشي بدل خمسة كيلومترات. الهدف في البداية ليس النتيجة، بل أن تصبح شخصاً يحضر كل يوم.

الفصل الثاني: قاعدة الدقيقتين
كل عادة جديدة يجب أن تبدأ بنسخة لا تتجاوز دقيقتين. «سأقرأ قبل النوم» تصبح «سأقرأ صفحة واحدة». «سأرتب البيت» تصبح «سأرتب الطاولة». بعد أن تثبت العادة، يمكنك أن تكبرها تدريجياً.
السر هنا أن بدء الفعل هو أصعب جزء. حين تبدأ، غالباً ما تكمل أكثر مما خططت له. لكن حتى لو توقفت بعد دقيقتين، فقد ربحت اليوم، لأنك عززت هويتك الجديدة.

الفصل الثالث: البيئة أقوى من الإرادة
نحن نتصرف حسب ما يحيط بنا أكثر مما نظن. إذا كان الهاتف بجانب السرير، ستتصفحه قبل النوم. إذا كان الكتاب فوق الوسادة، ستقرأ. لذلك صمّم بيئتك: اجعل العادات الجيدة واضحة وسهلة، والعادات السيئة مخفية وصعبة.
أمثلة عملية: ضع قنينة الماء على المكتب، أخرج ملابس الرياضة في الليل، احذف التطبيقات المشتتة من الشاشة الأولى. كل خطوة صغيرة في البيئة توفر عليك معركة يومية مع نفسك.

الفصل الرابع: ربط العادة بعادة موجودة
أسهل طريقة لزرع عادة جديدة هي أن تربطها بعادة تفعلها أصلاً كل يوم. الصيغة بسيطة: «بعد أن أفعل كذا، سأفعل كذا». بعد أن أصلي الفجر، سأقرأ صفحة. بعد أن أشرب قهوة الصباح، سأكتب ثلاثة أشياء أنا ممتن لها.
العادة القديمة تصبح منبّهاً طبيعياً للعادة الجديدة، فلا تحتاج إلى تذكير أو قوة إرادة. ومع الوقت تتكون سلسلة من العادات الصغيرة التي تصنع يوماً مختلفاً، ثم حياة مختلفة.

الفصل الخامس: لا تكسر السلسلة مرتين
سيأتي يوم تنسى فيه العادة أو يمنعك ظرف ما. هذا طبيعي. القاعدة الذهبية: لا بأس أن تفوّت يوماً، لكن لا تفوّت يومين متتاليين. اليوم الضائع حادث، واليومان بداية عادة جديدة معاكسة.
تتبّع عاداتك بعلامة بسيطة على ورقة أو في تطبيق. رؤية السلسلة تكبر يعطيك دافعاً لتحافظ عليها. وتذكّر أن التحسن بنسبة واحد في المئة كل يوم يصبح، بعد سنة، فرقاً هائلاً.`}
};


/* ---------- boot ---------- */
if(!G.onb)V={name:'onb',st:0};
{const rf=new URLSearchParams(location.search).get('ref');if(rf&&!G.refBy&&rf!==G.code){G.refBy=rf;G.credits=(G.credits||0)+1;save();setTimeout(()=>toast('مرحبا! دعاك صديق: كتاب مجاني أُضيف لرصيدك'),2600)}}
render();
setTimeout(()=>$('#splash').classList.add('out'),matchMedia('(prefers-reduced-motion:reduce)').matches?300:2300);
setTimeout(()=>$('#splash')?.remove(),3000);
}
{const go=new URLSearchParams(location.search).get('go');if(go){history.replaceState(null,'',location.pathname);if(go==='add'&&G.onb){V={name:'add'};render()}}}
initCloud();
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
