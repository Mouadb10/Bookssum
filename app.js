{
/* ---------- helpers ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paras=t=>String(t||'').split(/\n{1,}/).map(x=>x.trim()).filter(Boolean).map(x=>`<p>${esc(x)}</p>`).join('');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const IC={
 back:'<svg class="dirx" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M9 5l7 7-7 7"/></svg>',
 chev:'<svg class="dirx" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M15 5l-7 7 7 7"/></svg>',
 up:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg>',
 book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 6c-2-1.5-5-2-8-1.6v13c3-.4 6 .1 8 1.6 2-1.5 5-2 8-1.6v-13c-3-.4-6 .1-8 1.6zM12 6v13"/></svg>',
 cap:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/></svg>',
 users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M17 14.5c2.4 0 4 1.6 4.6 4.5"/></svg>',
 chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>',
 rew:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4h4"/><path d="M12 8v4l3 2"/></svg>',
 cards:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="6" width="13" height="15" rx="2.5"/><path d="M8 3h10.5A2.5 2.5 0 0 1 21 5.5V18"/></svg>',
 sliders:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2.2"/><circle cx="10" cy="17" r="2.2"/></svg>',
 gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>',
 ear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
 stop:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
 doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>',
 send:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 4L3 11l7 2 2 7z" transform="scale(-1,1) translate(-24,0)"/></svg>',
 x:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 star:'<svg width="14" height="14" viewBox="0 0 24 24"><path fill="#E9B949" d="M12 1l3 6.4 7 .6-5.3 4.6L18.4 20 12 16.3 5.6 20l1.7-7.4L2 8l7-.6z"/></svg>',
 trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>'
};
const UILANGS=[["ar","العربية","واجهة التطبيق بالعربية"],["fr","Français","Interface en français"],["en","English","App in English"]];
const LANGS=[["ar","العربية","Modern Standard Arabic, clear and simple","ar"],["fr","Français","French","fr"],["en","English","English","en"]];
const DEPTHS=[["simple","مبسّط","الأفكار الكبرى في دقائق","Very short and simple: 120 to 180 words, plain words, only the essentials."],["medium","متوسط","الأفكار مع أمثلة وتفاصيل مهمة","Balanced: 250 to 400 words, with one concrete example or vivid detail."],["deep","مفصّل","قريب من الكتاب، فصلا بفصل","Detailed: 600 to 900 words, close to the original, with details, explanations and memorable lines."]];
const langOf=k=>LANGS.find(l=>l[0]===k)||LANGS[0];
const depthOf=k=>DEPTHS.find(d=>d[0]===k)||DEPTHS[1];
const COLORS=[["#7C5CFF","#24125E"],["#FF7A59","#7A1F0E"],["#14B8A6","#064E48"],["#3A6FC4","#13295C"],["#23B07F","#0A4A37"],["#E4405C","#55091B"],["#8C6BD9","#2E1F5E"],["#D9A43A","#5A3B08"]];
const hash=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
const _lum=h=>{const n=parseInt(h.slice(1),16),f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(n>>16)+.7152*f(n>>8&255)+.0722*f(n&255)};
const _dk=(h,k)=>'#'+[16,8,0].map(b=>Math.round(((parseInt(h.slice(1),16)>>b)&255)*k).toString(16).padStart(2,'0')).join('');
const _CF={};const readable=h=>{if(_CF[h])return _CF[h];let c=h,k=1;while(1.05/(_lum(c)+.05)<5.1&&k>.3){k-=.03;c=_dk(h,k)}return _CF[h]=c};
const coverCol=t=>{const L=typeof LIBS!=='undefined'&&LIBS.find(x=>x.title===t);const c=(L&&L.cc)||COLORS[hash(t)%COLORS.length];return [readable(c[0]),c[1]]};
const coverStyle=t=>{const c=coverCol(t);return `--c1:${c[0]};--c2:${c[1]}`};
const initial=t=>(String(t||'؟').trim()[0]||'؟');
const BI={bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',minus:'<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>',check:'<path d="M5 12.5l4.5 4.5L19 7"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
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
if(S.set.theme)document.documentElement.dataset.theme=S.set.theme;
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
  SY.last=maxTs;saveSY();syncState='ok';window.SYNCERR='';
  if(changed&&!$('#sh')&&['home','lib','prog','set'].includes(V.name))render();
 }catch(e){console.error('sync',e);syncState='err';const c=e&&(e.code||''),m=String(e&&e.message||e||'');window.SYNCERR=(c==='42P01'||c==='PGRST205'||/does not exist|schema cache/i.test(m))?'جدول المزامنة غير موجود في Supabase بعد':(c==='42501'||/permission|row-level/i.test(m))?'صلاحيات قاعدة البيانات تمنع الحفظ':!navigator.onLine?'لا يوجد اتصال بالإنترنت':'خطأ في الاتصال بالخادم: '+(c||m).slice(0,60)}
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
  if(USER?.id!==was&&['home','set','add','me'].includes(V.name)&&!busy)render();
 });
 const errp=new URLSearchParams(location.hash.slice(1)).get('error_description')||new URLSearchParams(location.search).get('error_description');
 if(errp)setTimeout(()=>toast(errp),600);
 window.addEventListener('online',scheduleSync);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')sync()});
}
const userName=()=>USER?(USER.user_metadata?.full_name||USER.user_metadata?.name||USER.email||'حسابي'):'';
function donateHTML(){const D=CFG.DONATE||{},rib=String(D.rib||'').replace(/\s/g,''),ribF=rib.replace(/(\d{3})(\d{3})(\d{16})(\d{2})/,'$1 $2 $3 $4');
 const cp=v=>`<button class="lk" data-a="cpy" data-v="${esc(v)}">نسخ</button>`;
 return `<p class="mute sm" style="text-align:center">هامش بلا إعلانات. أي مبلغ يساعدنا على تغطية تكلفة الذكاء الاصطناعي. اختر الطريقة الأسهل لك.</p>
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
 const qs=new Set(toks(q));let best=[];const raws=RAW[b.id]||b.sections.map((s,k)=>s.excerpt||(()=>{const L=libOf(b);return L?b.list.map((x,i)=>x.part===k?(L.items[i].slides||[]).map(z=>z.t).join(' ')+' '+(L.items[i].content||''):'').join(' '):(s.summary||'')})());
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
const GDRIVE={clientId:'',apiKey:'',appId:''};
function nrm(t){return String(t||'').toLowerCase().replace(/[ً-ْـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/\.[a-z0-9]{2,4}$/,'').replace(/[^a-z0-9ء-ي]+/g,' ').replace(/\b(the|a|an|pdf|epub|ebook|book)\b/g,' ').replace(/\s+/g,' ').trim()}
function matchLib(name){const n=nrm(name);if(n.length<3)return null;const nw=n.split(' ').map(w=>w.replace(/^ال/,''));let best=null,bs=0;for(const L of LIBS){for(const t of [L.title,L.orig]){const k=nrm(t);if(!k)continue;if(n.includes(k))return L;const kw=k.split(' ').map(w=>w.replace(/^ال/,'')).filter(w=>w.length>1);const hit=kw.filter(w=>nw.includes(w)).length/kw.length;if(hit>bs){bs=hit;best=L}}}return bs>=.75?best:null}
let mfile=null;
function matchPop(L,f){$('#pop')?.remove();mfile={L,f};const d=document.createElement('div');d.className='pop-bg tpbg';d.id='pop';d.innerHTML=`<div class="tpop mpop" role="dialog" aria-label="هذا الكتاب موجود"><div class="tph"><h3>هذا الكتاب موجود في هامش</h3><button class="ib tpx" data-a="mlclose" aria-label="إغلاق"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="mrow">${coverEl(L,'sm')}<div><b>${esc(L.title)}</b><small>${esc(L.author||'')}</small><small class="mf">ملفك: ${esc(f.name)}</small></div></div><div class="list"><button class="opt on" data-a="mllink"><span class="dot"></span><span class="tx"><b>اربط ملفك بالكتاب</b><small>ملخص هامش جاهز، ومعه نسختك لتفتح المقطع الأصلي</small></span></button><button class="opt" data-a="mlopen"><span class="dot"></span><span class="tx"><b>افتح ملخص هامش فقط</b><small>بدون ملفك</small></span></button><button class="opt" data-a="mlnew"><span class="dot"></span><span class="tx"><b>أضفه ككتاب جديد</b><small>نقرأ ملفك ونبني له مسارا خاصا</small></span></button></div><label class="mchk"><input type="checkbox" id="mauto"> اربط تلقائيا في المرات القادمة</label></div>`;d.addEventListener('click',e=>{if(e.target===d)A.mlclose()});$('#app').appendChild(d)}
function manPop(f,L){$('#pop')?.remove();mfile={L,f};const d=document.createElement('div');d.className='pop-bg tpbg';d.id='pop';const books=LIBS.map(B=>`<button class="mlb ${L&&L.id===B.id?'on':''}" data-a="mlpick" data-id="${B.id}">${coverEl(B,'sm')}<span><b>${esc(B.title)}</b><small>${esc(B.author||'')}</small></span></button>`).join('');d.innerHTML=`<div class="tpop mpop" role="dialog" aria-label="اربط كتابك"><div class="tph"><h3>${L?'هل هذا هو الكتاب؟':'لم نجده في مكتبة هامش'}</h3><button class="ib tpx" data-a="mlclose" aria-label="إغلاق"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><p class="mf2">ملفك: <span dir="auto">${esc(f.name)}</span></p><button class="opt on" data-a="mlnew"><span class="dot"></span><span class="tx"><b>أضفه ككتاب جديد</b><small>نقرأ ملفك ونبني له مسارا خاصا</small></span></button><div class="gt" style="margin:14px 2px 8px">أو اربطه بكتاب موجود في هامش</div><div class="mlbs">${books}</div></div>`;d.addEventListener('click',e=>{if(e.target===d)A.mlclose()});$('#app').appendChild(d)}
function pickFile(f){if(busy)return;const L=matchLib(f.name);if(L&&G.autolink!==0){linkLib(L,f);toast(`ربطنا ملفك بـ«${L.title}» في هامش`);return}manPop(f,L)}
function linkLib(L,f){const bk=addLib(L.id);if(!bk){startFile(f);return}chat=[];V={name:'book',id:bk.id};render();if(f)attachFile(bk,f)}
async function drivePick(){
 if(!GDRIVE.clientId||!GDRIVE.apiKey){toast('اختر «Drive» من قائمة الملفات التي ستظهر');$('#file').click();return}
 const load=src=>new Promise((ok,no)=>{if(document.querySelector(`script[src="${src}"]`))return ok();const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s)});
 try{await load('https://apis.google.com/js/api.js');await load('https://accounts.google.com/gsi/client');await new Promise(ok=>gapi.load('picker',ok));
  const tok=await new Promise((ok,no)=>{const c=google.accounts.oauth2.initTokenClient({client_id:GDRIVE.clientId,scope:'https://www.googleapis.com/auth/drive.file',callback:r=>r.error?no(r):ok(r.access_token)});c.requestAccessToken()});
  const view=new google.picker.DocsView(google.picker.ViewId.DOCS).setMimeTypes('application/pdf,application/epub+zip,text/plain');
  const pk=new google.picker.PickerBuilder().addView(view).setOAuthToken(tok).setDeveloperKey(GDRIVE.apiKey).setAppId(GDRIVE.appId).setLocale('ar').setCallback(async d=>{if(d.action!==google.picker.Action.PICKED)return;const doc=d.docs[0];toast('أحمّل الملف من Drive…');try{const r=await fetch(`https://www.googleapis.com/drive/v3/files/${doc.id}?alt=media`,{headers:{Authorization:'Bearer '+tok}});if(!r.ok)throw 0;const bl=await r.blob();pickFile(new File([bl],doc.name,{type:doc.mimeType}))}catch(e){toast('تعذّر تحميل الملف من Drive')}}).build();pk.setVisible(true)
 }catch(e){toast('تعذّر فتح Google Drive. جرّب مرة أخرى.')}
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
 if(b.lib){const L=libOf(b);if(L&&L.items[i]){j=libItem(L.items[i],b.depth);if(b.depth==='deep'&&!j.slides&&sec?.excerpt&&b.kind!=='idea'){j.quote=j.quote||''}b.items[key]=j;if(j.cards)for(const c of j.cards)if(!b.cards.find(x=>x.front===c.front))b.cards.push({...c,lesson:i});save();return j}}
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
Rules: retell this scene as an engaging narrative in third person, faithful to the book, with atmosphere and a bit of dialogue. NEVER reveal or hint at anything that happens after this scene. End with a one-line hook that makes the reader want the next scene, without spoilers. Length: ${D[3]} Write in ${L[2]}.${S.set.soft===false?'':' If the scene has sexual content, leave it out or only hint at it in one discreet line.'}
Reply with JSON only: {"text":"the scene, paragraphs separated by \\n","hook":"...","quote":"one short sentence copied exactly from the original text, in the original language","new_characters":[{"name":"...","desc":"one spoiler-free sentence"}],"event":{"title":"2-4 words naming the most important moment of THIS scene, or empty","text":"one sentence about it, no spoilers beyond this scene"}}`,{tier:'default'});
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
const LVN=['مبتدئ','مستكشف','قارئ','متمكّن','مثقّف','حكيم الكتب'];const lvName=l=>LVN[Math.min(LVN.length-1,Math.floor((l-1)/2))];
const BADGES=[['master','أتقنته','اجتز اختبار كتاب كامل بـ 4 من 5',()=>Object.keys(G.mastered||{}).length>0],['first','أول خطوة','أكمل أول مشهد أو درس',()=>S.books.some(b=>b.done.length)],['streak3','3 أيام متتالية','اقرأ 3 أيام دون انقطاع',()=>streak()>=3],['book1','كتاب كامل','أكمل كتابا من أوله إلى آخره',()=>S.books.some(b=>b.list&&b.done.length>=b.list.length)],['quiz5','عقل حاضر','5 أجوبة صحيحة في الاختبارات',()=>G.quiz>=5],['xp200','200 نقطة','جمع 200 نقطة',()=>G.xp>=200],['streak7','أسبوع كامل','اقرأ 7 أيام متتالية',()=>streak()>=7],['books3','قارئ نشيط','أضف 3 كتب إلى المكتبة',()=>S.books.length>=3]];
function payReports(){let n=0;for(const b of S.books){const r=b.reported;if(r&&r.status==='approved'&&!r.paid){r.paid=Date.now();G.credits=(G.credits||0)+2;n++}}if(n){save();setTimeout(()=>toast('راجعنا بلاغك · أضفنا كتابين إلى رصيدك'),1200)}}
function checkBadges(){const nw=[];for(const b of BADGES)if(!G.badges.includes(b[0])&&b[3]()){G.badges.push(b[0]);nw.push(b)}return nw}
function award(min,xp){G.days[today()]=(G.days[today()]||0)+min;G.xp+=xp;const nb=checkBadges();save();return nb}
const AR_DAYS=['الحد','الاثنين','الثلاثاء','الاربعاء','الخميس','الجمعة','السبت'];
const AR_MON=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const hlink=(a,tab,ic,t,sub)=>`<button class="hlink" data-a="${a}"${tab?` data-tab="${tab}"`:''}><span class="hli">${ic}</span><span class="hlt"><b>${t}</b><small>${sub}</small></span><span class="hlg">${IC.chev}</span></button>`;
const HBv=()=>window.HB||'a';const NTv=()=>(window.NT||'a')!=='old';const LIBI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M5 4h4v16H5zM10 4h4v16h-4zM15.5 5l3.5-1 3 15-3.5 1z"/></svg>';
function hsData(){const g=goalNow(),p=Math.min(1,g.cur/Math.max(1,g.target)),st=streak(),on=(G.days[today()]||0)>0;return {g,p,st,on,lv:level(),ln:lvName(level()),done:g.cur>=g.target}}
function gring(p,sz,w,c){const r=sz/2-w/2-1,C=2*Math.PI*r;return `<svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" style="transform:rotate(-90deg)"><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="${c[0]}" stroke-width="${w}"/><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="${c[1]}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-p)}"/></svg>`}
function hsA(){const h=hsData();return `<div class="hsa"><button class="hsg ${h.done?'ok':''}" data-a="sg" aria-label="هدف اليوم">${gring(h.p,38,4,['var(--tint)','var(--a1)'])}<span>${h.done?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>':h.g.cur}</span></button><i></i><button class="hss ${h.on?'on':''}" data-tab="me" data-a="tab">${U.fire}<b>${h.st}</b></button><i></i><button class="hsl" data-tab="me" data-a="tab">${IC.star}<b>${h.lv}</b></button></div>`}
function hsB(){const h=hsData();return `<div class="hsb"><button data-a="sg" class="${h.done?'ok':''}"><span class="rg">${gring(h.p,40,4.5,['var(--tint)','var(--a1)'])}</span><b>${h.g.cur}<small>/${h.g.target}</small></b><small>هدف اليوم · ${h.g.unit}</small></button><i></i><button data-tab="me" data-a="tab" class="${h.on?'on':'off'}"><span class="ic fire">${U.fire}</span><b>${h.st}</b><small>${h.st===1||h.st>10?'يوم':'أيام'} متتالية</small></button><i></i><button data-tab="me" data-a="tab"><span class="ic star">${IC.star}</span><b>${h.lv}</b><small>المستوى · ${h.ln}</small></button></div>`}
function hsC(){const h=hsData();return `<button class="hsc" data-a="sg"><span class="top"><b>هدف اليوم</b><span class="chips"><span class="ch ${h.on?'on':''}">${U.fire} ${h.st}</span><span class="ch">${IC.star} ${h.lv} · ${h.ln}</span></span></span><span class="bar"><i style="width:${Math.round(h.p*100)}%"></i></span><span class="bot"><span>${h.g.cur} من ${h.g.target} ${h.g.unit}</span><small>${h.done?'أحسنت! حقّقت هدفك اليوم':'اقرأ قليلا اليوم وحافظ على سلسلتك'}</small></span></button>`}
const greet=()=>{const h=new Date().getHours();return h<12?'صباح الخير':h<18?'طاب يومك':'مساء الخير'};
const ring=(p,sz=56,c='var(--a1)')=>{const r=sz/2-5,C=2*Math.PI*r;return `<svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" style="transform:rotate(-90deg)"><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="var(--tint)" stroke-width="6"/><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-Math.min(1,p))}"/></svg>`};
const STARBG=`<svg class="stars" viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice"><circle cx="185" cy="5" r="55" fill="rgba(255,255,255,.10)"/><circle cx="20" cy="125" r="45" fill="rgba(255,255,255,.07)"/><circle cx="150" cy="105" r="14" fill="rgba(233,185,73,.25)"/></svg>`;

/* ---------- render ---------- */
const TABS=['home','lib','mine','clubs','me'];
document.addEventListener('scroll',e=>{const q=e.target;if(!q.classList||!q.classList.contains('qcs'))return;const w=q.firstElementChild?q.firstElementChild.offsetWidth+16:1;const i=Math.round(Math.abs(q.scrollLeft)/w);q.nextElementSibling?.querySelectorAll('i').forEach((d,k)=>d.classList.toggle('on',k===i))},true);
function render(){document.documentElement.dataset.hcv=window.HCV||'0';const s=$('#scr');try{s.innerHTML=VIEWS[V.name]()}catch(e){console.error(e);s.innerHTML=`<div class="wrap"><div class="empty">${IC.book}<p>حدث خطأ في هذه الصفحة. ارجع للرئيسية وحاول مرة أخرى.</p><button class="btn" data-a="home">الرئيسية</button></div></div>`}s.scrollTop=0;tabs();after()}
function tabs(){const t=$('#tabs');const on=TABS.includes(V.name),nt=NTv();t.hidden=!on;document.documentElement.classList.toggle('notabs',!on);const bt=$('#beta');if(bt)bt.hidden=V.name!=='home';$('#scr').classList.toggle('withtabs',on&&!nt);if(V.name==='set'){const h=$('#scr .hdr');if(h&&!h.querySelector('.hbk')){h.classList.add('hasbk');h.insertAdjacentHTML('afterbegin',`<button class="ib hbk" data-a="tab" data-tab="me" aria-label="رجوع">${IC.back}</button>`)}}if(!on)return;t.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab===V.name))}
function paint(){if(V.name==='build'){$('#scr').innerHTML=VIEWS.build();}}
function after(){payReports();{const k=(G.remind?.t||'')+'|'+(G.days[today()]?1:0);if(window.__rk!==k){window.__rk=k;remindSync();if(window.__rt===undefined)remindTick()}}setTimeout(maybeDonate,900);if(V.name==='item'&&V.loading)loadItem()}
function quizHTML(){const b=book(),j=b.items[`${V.i}|${b.depth}|${b.lang}`];const quiz=j.quiz||[],q=V.q||0,cur=quiz[q];if(!cur)return '';
 return `<div class="qprog">${quiz.map((_,k)=>`<i class="${k<q?'d':k===q?'c':''}"></i>`).join('')}</div><p class="mute sm">السؤال ${q+1} من ${quiz.length}</p><h3 class="qq" dir="auto">${esc(cur.q)}</h3><div class="list">${cur.options.map((o,k)=>{let c='';if(V.pick!=null){if(k===+cur.answer)c='ok';else if(k===V.pick)c='no'}return `<button class="opt ${c}" data-a="ans" data-k="${k}" ${V.pick!=null?'disabled':''}><span class="dot"></span><span class="tx"><b dir="auto">${esc(o)}</b></span></button>`}).join('')}</div>${V.pick!=null?`<div class="qfb ${V.pick===+cur.answer?'good':''}" dir="auto">${V.pick===+cur.answer?'✓ أحسنت! ':'✗ قريبة. '}${esc(cur.why||'')}</div><button class="btn" data-a="nextq">${q<quiz.length-1?'السؤال التالي':'إنهاء'}</button>`:''}`}
function exOpts(j){if(j.exercise_options?.length)return j.exercise_options.slice(0,4);return (j.key_points||[]).slice(0,4).map(k=>'طبّق اليوم: '+String(k).replace(/[.。]$/,''))}
function exHTML(){const b=book(),j=b.items[`${V.i}|${b.depth}|${b.lang}`];const op=exOpts(j);const key=`${b.id}|${V.i}`;G.ex=G.ex||{};const st=G.ex[key]||{};
 if(st.pick==null)return `<p class="mute">${esc(b.engine==='free'||!j.exercise?'اختر خطوة واحدة من هذا الدرس، طبّقها اليوم، ثم سجّل ماذا حدث.':j.exercise)}</p><div class="sec" style="margin-top:4px"><h2>اختر تمرينك</h2></div>${op.length?`<div class="list">${op.map((o,k)=>`<button class="opt" data-a="expick" data-k="${k}"><span class="dot"></span><span class="tx"><b dir="auto">${esc(o)}</b></span></button>`).join('')}</div>`:''}<button class="lk" data-a="expick" data-k="-1" style="width:100%">أو اكتب تمرينا من عندك</button>`;
 return `<div class="exch"><small>تمرينك اليوم</small><b dir="auto">${st.pick>=0?esc(op[st.pick]||''):'تمرين من اختيارك'}</b><button class="lk" data-a="exre">غيّر</button></div><h3 style="margin:14px 0 6px">ماذا فعلت؟ وما النتيجة؟</h3><p class="mute sm" style="margin:0 0 8px">اكتب ما حدث بعد التطبيق، ولو جملة واحدة. Claude سيعلّق ويعطيك خطوة للغد.</p><textarea id="ex" rows="4" placeholder="مثلا: قرأت صفحة بعد الفجر، وشعرت أن الأمر أسهل مما توقعت…">${esc(V.exa||st.a||'')}</textarea><div style="margin-top:10px"><button class="btn" data-a="exfb">احفظ وعلّق على نتيجتي</button></div>${V.exfb?`<div class="quote" style="margin-bottom:0">${esc(V.exfb)}</div>`:''}`}
function _oldExHTML(){const b=book(),j=b.items[`${V.i}|${b.depth}|${b.lang}`];return `<p dir="auto">${esc(j.exercise)}</p><textarea id="ex" rows="4" placeholder="اكتب جوابك هنا…">${esc(V.exa||'')}</textarea><div style="margin-top:10px"><button class="btn" data-a="exfb">علّق على جوابي</button></div>${V.exfb?`<div class="quote" style="margin-bottom:0">${esc(V.exfb)}</div>`:''}`}
function refreshAct(){if($('#sh')&&V.sh==='quiz')shb(quizHTML());else if($('#sh')&&V.sh==='ex')shb(exHTML());const s=$('#scr');const y=s.scrollTop;s.innerHTML=VIEWS.item();s.scrollTop=y}
let dShown=false;
function finPop(){const b=book();if(!b||$('#pop'))return;G.dfin=G.dfin||{};if(G.dfin[b.id])return;G.dfin[b.id]=1;save();
 const d=document.createElement('div');d.className='pop-bg tpbg';d.id='pop';d.innerHTML=`<div class="tpop dpop" role="dialog" aria-label="تبرّع"><div class="dpi">${U.heart}</div><h3>أعجبك الكتاب؟</h3><p>ساعدنا نضيف كتابا جديدا كل أسبوع. التبرّع سهل: انسخ الرقم وحوّل من تطبيق بنكك أو من Cash Plus في أقل من دقيقة. أي مبلغ يكفي، حتى 10 دراهم.</p><div class="dfr"><span>تحويل بنكي</span><span>Cash Plus</span><span>PayPal</span></div><button class="btn gold" data-a="fpdon">${U.hand} تبرّع الآن</button><button class="lk" data-a="tpclose">لاحقا</button></div>`;
 d.addEventListener('click',e=>{if(e.target===d)A.tpclose()});$('#app').appendChild(d)}
function revPop(L,late){if(!L||$('#pop'))return;G.ra=G.ra||{};G.ra[L.id]=Date.now();save();const SL=isStoryL(L);const d=document.createElement('div');d.className='pop-bg tpbg';d.id='pop';d.innerHTML=`<div class="tpop rvpop" role="dialog" aria-label="رأيك" style="${coverStyle(L.title)}"><span class="rvph">${STARBG}<span class="rvpc">${coverEl(L,'')}</span></span><h3>${late?(SL?'مرّت مدة على هذه الرواية':'مرّت مدة على هذا الكتاب'):(SL?'أكملت الرواية':'أكملت الكتاب')}</h3><b class="rvpt">${esc(L.title)}</b><p>${SL?'هل أعجبتك الرواية؟':'هل أعجبك الكتاب؟'}</p><div class="rvpl">${[['like',U.heart,'أعجبني'],['no',U.x,'لم يعجبني'],['meh',U.minus,'لا يهمّني هذا النوع']].map(([k,ic,t])=>`<button class="rvpk ${k}" data-a="rvp" data-id="${esc(L.id)}" data-k="${k}">${ic}<span>${t}</span></button>`).join('')}</div><button class="lk" data-a="tpclose">لاحقا</button></div>`;d.addEventListener('click',e=>{if(e.target===d)A.tpclose()});$('#app').appendChild(d)}
function staleRev(){const D=864e5,now=Date.now();G.ra=G.ra||{};return S.books.filter(b=>b.list&&b.done&&b.done.length&&b.done.length<b.list.length&&b.lastAt&&now-b.lastAt>14*D&&!REV()[b.id]&&!G.ra[b.id]).map(b=>LIBS.find(L=>L.id===b.id)).filter(Boolean)[0]}
function maybeDonate(){if(V.name==='yay'&&book()&&book().done.length>=book().list.length){const L=LIBS.find(x=>x.id===book().id);if(L&&!REV()[L.id]&&!(G.ra||{})[L.id]){revPop(L);return}finPop();return}if(V.name==='home'&&G.onb&&!$('#sh')&&!$('#pop')){const L=staleRev();if(L){revPop(L,1);return}}if(dShown||$('#sh')||$('#pop')||curPlan()!=='free'||!G.onb)return;const nv=V.name;const since=Date.now()-(G.dz||0);
 const fin=nv==='yay'&&book()&&book().done.length>=book().list.length;const ok=(nv==='yay'&&!fin&&since>3*864e5&&G.xp%100<30)||(nv==='home'&&since>7*864e5&&S.books.some(b=>b.done.length>=2));if(!ok)return;dShown=true;
 const d=document.createElement('div');d.className='pop-bg';d.id='pop';d.innerHTML=`<div class="pop" role="dialog" aria-label="تبرّع"><div class="pi">${U.hand}</div><b>هامش مجاني بفضل المتبرعين</b><p>إذا استفدت، ساهم ولو بقليل لنبقى بلا إعلانات.</p><button class="btn gold" data-a="popdon">تبرّع</button><button class="lk" data-a="nolater">لاحقا</button></div>`;d.addEventListener('click',e=>{if(e.target===d)A.nolater()});$('#app').appendChild(d)}
const back=(to,title,extra='')=>`<div class="nav"><button class="ib" data-a="${to}" aria-label="رجوع">${IC.back}</button><div class="nt">${title?esc(title):''}</div>${extra||'<span style="width:44px"></span>'}</div>`;
const cont=()=>{const r=[];for(const b of S.books){if(!b.list)continue;const nx=b.list.findIndex((x,i)=>!b.done.includes(i));if(nx>=0)r.push({b,nx})}return r};
const pct=b=>b.list?b.done.length/b.list.length:0;
const LIBART={'lib-atomic':'<circle cx="14.0" cy="18.0" r="0.90" fill="#FBF3E0" opacity="0.35"/><circle cx="28.5" cy="18.0" r="1.06" fill="#FBF3E0" opacity="0.37"/><circle cx="43.0" cy="18.0" r="1.22" fill="#FBF3E0" opacity="0.39"/><circle cx="57.5" cy="18.0" r="1.38" fill="#FBF3E0" opacity="0.40"/><circle cx="72.0" cy="18.0" r="1.54" fill="#FBF3E0" opacity="0.42"/><circle cx="86.5" cy="18.0" r="1.70" fill="#FBF3E0" opacity="0.44"/><circle cx="14.0" cy="32.5" r="1.86" fill="#FBF3E0" opacity="0.46"/><circle cx="28.5" cy="32.5" r="2.02" fill="#FBF3E0" opacity="0.48"/><circle cx="43.0" cy="32.5" r="2.18" fill="#FBF3E0" opacity="0.49"/><circle cx="57.5" cy="32.5" r="2.34" fill="#FBF3E0" opacity="0.51"/><circle cx="72.0" cy="32.5" r="2.50" fill="#FBF3E0" opacity="0.53"/><circle cx="86.5" cy="32.5" r="2.66" fill="#FBF3E0" opacity="0.55"/><circle cx="14.0" cy="47.0" r="2.82" fill="#FBF3E0" opacity="0.57"/><circle cx="28.5" cy="47.0" r="2.98" fill="#FBF3E0" opacity="0.58"/><circle cx="43.0" cy="47.0" r="3.14" fill="#FBF3E0" opacity="0.60"/><circle cx="57.5" cy="47.0" r="3.30" fill="#FBF3E0" opacity="0.62"/><circle cx="72.0" cy="47.0" r="3.46" fill="#FBF3E0" opacity="0.64"/><circle cx="86.5" cy="47.0" r="3.62" fill="#FBF3E0" opacity="0.66"/><circle cx="14.0" cy="61.5" r="3.78" fill="#FBF3E0" opacity="0.67"/><circle cx="28.5" cy="61.5" r="3.94" fill="#FBF3E0" opacity="0.69"/><circle cx="43.0" cy="61.5" r="4.10" fill="#FBF3E0" opacity="0.71"/><circle cx="57.5" cy="61.5" r="4.26" fill="#FBF3E0" opacity="0.73"/><circle cx="72.0" cy="61.5" r="4.42" fill="#FBF3E0" opacity="0.75"/><circle cx="86.5" cy="61.5" r="4.58" fill="#FBF3E0" opacity="0.76"/><circle cx="14.0" cy="76.0" r="4.74" fill="#FBF3E0" opacity="0.78"/><circle cx="28.5" cy="76.0" r="4.90" fill="#FBF3E0" opacity="0.80"/><circle cx="43.0" cy="76.0" r="5.06" fill="#FBF3E0" opacity="0.82"/><circle cx="57.5" cy="76.0" r="5.22" fill="#FBF3E0" opacity="0.84"/><circle cx="72.0" cy="76.0" r="5.38" fill="#FBF3E0" opacity="0.85"/><circle cx="86.5" cy="76.0" r="5.54" fill="#E9B949" opacity="0.87"/><circle cx="14.0" cy="90.5" r="5.70" fill="#E9B949" opacity="0.89"/><circle cx="28.5" cy="90.5" r="5.86" fill="#E9B949" opacity="0.91"/><circle cx="43.0" cy="90.5" r="6.02" fill="#E9B949" opacity="0.93"/><circle cx="57.5" cy="90.5" r="6.18" fill="#E9B949" opacity="0.94"/><circle cx="72.0" cy="90.5" r="6.34" fill="#E9B949" opacity="0.96"/><circle cx="86.5" cy="90.5" r="6.50" fill="#E9B949" opacity="0.98"/>','lib-richdad':'<path d="M50 84 V62 M50 62 C50 44 24 40 18 14 M50 62 C50 44 76 40 82 14" stroke="#FBF3E0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/><path d="M50 62 C50 44 76 40 82 14" stroke="#E9B949" stroke-width="3.4" fill="none" stroke-linecap="round"/><ellipse cx="82" cy="12" rx="9" ry="3" fill="#E9B949" stroke="#7a5a10" stroke-width=".8"/><ellipse cx="82" cy="8" rx="9" ry="3" fill="#E9B949" stroke="#7a5a10" stroke-width=".8"/><ellipse cx="82" cy="4" rx="9" ry="3" fill="#E9B949" stroke="#7a5a10" stroke-width=".8"/><circle cx="18" cy="12" r="5" fill="none" stroke="#FBF3E0" stroke-width="2" opacity=".7"/>','lib-deepwork':'<circle cx="50" cy="48" r="42" fill="none" stroke="#FBF3E0" stroke-width="1.6" opacity="0.18"/><circle cx="50" cy="48" r="34" fill="none" stroke="#FBF3E0" stroke-width="1.6" opacity="0.28"/><circle cx="50" cy="48" r="26" fill="none" stroke="#FBF3E0" stroke-width="1.6" opacity="0.4"/><circle cx="50" cy="48" r="18" fill="none" stroke="#FBF3E0" stroke-width="1.6" opacity="0.6"/><circle cx="50" cy="48" r="9" fill="#E9B949"/><line x1="6" y1="8" x2="12" y2="11" stroke="#FBF3E0" stroke-width="1.4" opacity=".35"/><line x1="84" y1="14" x2="90" y2="17" stroke="#FBF3E0" stroke-width="1.4" opacity=".35"/><line x1="10" y1="84" x2="16" y2="87" stroke="#FBF3E0" stroke-width="1.4" opacity=".35"/><line x1="80" y1="86" x2="86" y2="89" stroke="#FBF3E0" stroke-width="1.4" opacity=".35"/><line x1="4" y1="46" x2="10" y2="49" stroke="#FBF3E0" stroke-width="1.4" opacity=".35"/><line x1="90" y1="52" x2="96" y2="55" stroke="#FBF3E0" stroke-width="1.4" opacity=".35"/>','lib-psymoney':'<path d="M6 86 C40 85 58 80 70 66 C80 54 86 34 94 8" stroke="#E9B949" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M6 86 C40 85 58 80 70 66 C80 54 86 34 94 8 L94 94 L6 94 Z" fill="#E9B949" opacity=".16"/><line x1="10" y1="94" x2="10" y2="88" stroke="#FBF3E0" stroke-width="1.2" opacity=".5"/><line x1="20" y1="94" x2="20" y2="88" stroke="#FBF3E0" stroke-width="1.2" opacity=".5"/><line x1="30" y1="94" x2="30" y2="88" stroke="#FBF3E0" stroke-width="1.2" opacity=".5"/><line x1="40" y1="94" x2="40" y2="88" stroke="#FBF3E0" stroke-width="1.2" opacity=".5"/><line x1="50" y1="94" x2="50" y2="88" stroke="#FBF3E0" stroke-width="1.2" opacity=".5"/><line x1="60" y1="94" x2="60" y2="88" stroke="#FBF3E0" stroke-width="1.2" opacity=".5"/><line x1="70" y1="94" x2="70" y2="88" stroke="#FBF3E0" stroke-width="1.2" opacity=".5"/><line x1="80" y1="94" x2="80" y2="88" stroke="#FBF3E0" stroke-width="1.2" opacity=".5"/><line x1="90" y1="94" x2="90" y2="88" stroke="#FBF3E0" stroke-width="1.2" opacity=".5"/><circle cx="94" cy="8" r="3.5" fill="#FBF3E0"/>'};
function coverEl(b,cls=''){const CV=window.COVERART&&window.COVERART[b.id];if(CV)return `<span class="cover lc cvi ${cls}" style="${coverStyle(b.title)}" role="img" aria-label="${esc(b.title)}">${CV}</span>`;const A=LIBART[b.id];if(A)return `<span class="cover lc ${cls}" style="${coverStyle(b.title)}"><svg class="art" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">${A}</svg><span class="ct"><b>${esc(b.title)}</b><i>${esc(b.author||'')}</i></span></span>`;return `<span class="cover ${cls}" style="${coverStyle(b.title)}"><i class="emo">${bookIcon(b)}</i><em>${b.type==='story'?'قصة':'دورة'}</em></span>`}
function quoteOfDay(){const qs=[];for(const b of S.books.filter(x=>!isIdea(x)))for(const s of b.sections||[])if(s.quote&&s.quote.length>20&&s.quote.length<220)qs.push([s.quote,b.title]);if(!qs.length)return null;const d=new Date();return qs[(d.getDate()+d.getMonth()*31)%qs.length]}

const tasteFan=list=>`<span class="fan">${list.slice(0,3).map(L=>coverEl(L,'fn')).join('')}</span>`;
function myCats(){let c=S.set.cats;if(!Array.isArray(c)){const k=S.set.libk;c=k==='story'?['novels']:k==='growth'?['self','biz','mind','sci']:[]}return c.filter(k=>CATS.some(x=>x.k===k))}
function tasteMatch(L){const c=myCats();if(!c.length)return true;const bc=BOOKCAT[L.id]||[];return bc.some(x=>c.includes(x.split('/')[0]))}
function tasteCards(act,sel){const cur=sel||myCats();return `<div class="tcg">${CATS.map(c=>{const n=catBooks(c.k).length,on=cur.includes(c.k);return `<button class="tct ${on?'on':''}" data-a="${act}" data-k="${c.k}" aria-pressed="${on}"><span class="cti">${U[c.i]}</span><span class="tx"><b>${esc(c.n)}</b><small>${n?nBooks(n):'<i class="soonb">قريبا</i>'}</small></span><span class="tck">${on?CKI:''}</span></button>`}).join('')}</div>`}
const tasteLbl=()=>{const c=myCats();return !c.length||c.length===CATS.length?'كل الأقسام':c.length===1?CATS.find(x=>x.k===c[0]).n:c.length===2?'قسمان':`${c.length} أقسام`};
const UXON=['home','read','mine','badge','share','welcome'];const UX=k=>UXON.includes(k);document.documentElement.classList.add(...UXON.map(k=>'ux-'+k));
function mine2(){const MV=window.MV||'c';const reading=S.books.filter(b=>b.list&&pct(b)<1),done=S.books.filter(b=>b.list&&pct(b)>=1);
 const nx=b=>{const i=b.list.findIndex((x,k)=>!b.done.includes(k));return i<0?null:{i,t:b.list[i].title}};
 const ring=(p,sz=44)=>{const r=(sz-6)/2,c=2*Math.PI*r;return `<svg class="mring" width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}"><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="var(--tint)" stroke-width="5"/><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="url(#mrg)" stroke-width="5" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-p/100)}" transform="rotate(-90 ${sz/2} ${sz/2})"/><text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle">${p}%</text></svg>`};
 const DEF='<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="mrg" x1="0" x2="1"><stop offset="0" stop-color="#6A4AF0"/><stop offset="1" stop-color="#9A82F8"/></linearGradient></defs></svg>';
 const unit=b=>b.type==='story'?'المشهد':'الدرس';
 const PLAY='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>';
 const tileA=b=>{const p=Math.round(pct(b)*100),fin=p>=100;return `<button class="mt ${fin?'fin':''}" data-a="open" data-id="${esc(b.id)}"><span class="mtc">${coverEl(b,'xl')}${fin?`<span class="mtk">${CKI}</span>`:`<span class="mpc">${p}%</span>`}<span class="mtb in"><span style="width:${p}%"></span></span></span><b>${esc(b.title)}</b><small>${fin?'أكملته':`${b.done.length} من ${b.list.length}`}</small></button>`};
 const rowB=b=>{const p=Math.round(pct(b)*100),fin=p>=100,n=nx(b);return `<button class="mrw ${fin?'fin':''}" data-a="open" data-id="${esc(b.id)}">${coverEl(b,'sm')}<span class="mrt"><b>${esc(b.title)}</b><small>${esc(b.author||'')}</small><span class="mtb"><span style="width:${p}%"></span></span><small class="mrn">${fin?'أكملته':`${unit(b)} ${n.i+1} من ${b.list.length}: ${esc(n.t)}`}</small></span>${fin?`<span class="mpl ok">${CKI}</span>`:`<span class="mpl">${PLAY}</span>`}</button>`};
 const smart=()=>{const now=Date.now(),D=864e5;G.rev=G.rev||{};const rs=[...reading].sort((x,y)=>(y.lastAt||0)-(x.lastAt||0));
  const rv=S.books.filter(b=>b.list&&(b.cards||[]).length>=3&&(now-(G.rev[b.id]||b.lastAt||now))>3*D&&b.done.length).sort((x,y)=>(G.rev[x.id]||0)-(G.rev[y.id]||0))[0];
  if(rv)return {k:'rev',b:rv,tag:'حان وقت المراجعة',t:`${cn(rv.cards.length)} من «${rv.title}»`,sub:'دقيقتان تكفي لتثبيت ما قرأت',btn:'راجع الآن',a:'mrev'};
  const jf=done.filter(b=>b.lastAt&&now-b.lastAt<2*D&&LIBS.find(L=>L.id===b.id)).sort((x,y)=>y.lastAt-x.lastAt)[0];
  if(jf&&!(G.shq||{})[jf.id])return {k:'share',b:jf,tag:'أكملته، مبروك',t:`شارك فكرة من «${jf.title}»`,sub:'صورة جاهزة للستوري بغلاف الكتاب',btn:'صمّم الصورة',a:'mshare'};
  const sk=streak();if(sk>=2&&!G.days[today()]&&rs.length){const b=rs[0],n=nx(b);return {k:'streak',b,tag:`سلسلتك ${pl(sk,'يوم واحد','يومان','أيام','يوما')}`,t:'لا تكسرها اليوم',sub:`${unit(b)} ${n.i+1} من «${b.title}» · ${mn(b.list[n.i].minutes||4)}`,btn:'اقرأ الآن',a:'open'}}
  const nr=rs.find(b=>b.list.length-b.done.length<=2&&pct(b)>=.6);if(nr){const r=nr.list.length-nr.done.length,n=nx(nr);return {k:'near',b:nr,tag:'قريب من النهاية',t:`${r===1?'بقي درس واحد':'بقي درسان'} وتكمل «${nr.title}»`,sub:`${unit(nr)} ${n.i+1}: ${n.t}`,btn:'أكمل الكتاب',a:'open'}}
  const old=rs.filter(b=>b.lastAt&&now-b.lastAt>4*D).pop();
  if(old){const d=Math.round((now-old.lastAt)/D),n=nx(old);return {k:'old',b:old,tag:`توقفت منذ ${pl(d,'يوم واحد','يومان','أيام','يوما')}`,t:`نكمل «${old.title}»؟`,sub:`${unit(old)} ${n.i+1}: ${n.t}`,btn:'نكمل الآن',a:'open'}}
  if(rs.length){const b=rs[0],n=nx(b);return {k:'go',b,tag:'تابع من حيث توقفت',t:b.title,sub:`${unit(b)} ${n.i+1}: ${n.t}`,btn:'تابع القراءة',a:'open'}}
  const nb=LIBS.filter(L=>!S.books.find(x=>x.id===L.id)&&tasteMatch(L))[0]||LIBS.find(L=>!S.books.find(x=>x.id===L.id));
  if(nb)return {k:'new',b:nb,tag:done.length?'أحسنت! ما الكتاب التالي؟':'ابدأ أول كتاب',t:nb.title,sub:nb.one||'',btn:'ابدأ الكتاب',a:'addlib'};return null};
 const heroC=()=>{const m=smart();if(!m)return '';const b=m.b,isB=!!(b.list&&b.done),p=isB?Math.round(pct(b)*100):0;const ICN={rev:IC.cards,old:U.heart||IC.star,go:PLAY,new:IC.star,share:SHI,streak:IC.rew,near:IC.cap}[m.k]||IC.star;
  return `<div class="mhero2 mk-${m.k} hc-${window.HC||'d'}" style="${(window.HC||'d')==='b'?coverStyle(b.title):''}"><div class="mhr">${coverEl(b,'lg')}<div class="mht"><small class="mtag"><i>${ICN}</i>${esc(m.tag)}</small><b>${esc(m.t)}</b>${m.k==='rev'?'':`<span>${esc(b.author||'')}</span>`}<em>${esc(m.sub)}</em></div></div>${isB&&!['rev','share'].includes(m.k)?`<div class="mpr"><span class="mtb"><span style="width:${p}%"></span></span><b>${p}%</b></div><small class="mprs">أنهيت ${b.done.length} من ${b.list.length}</small>`:''}<button class="mgo" data-a="${m.a}" data-id="${esc(b.id)}">${['go','old','streak','near'].includes(m.k)?PLAY:''}<span>${m.btn}</span></button></div>`};
 const shelfC=b=>{const p=Math.round(pct(b)*100);return `<button class="msh2" data-a="open" data-id="${esc(b.id)}"><span class="mtc">${coverEl(b,'xl')}</span><b>${esc(b.title)}</b><span class="mpr"><span class="mtb"><span style="width:${p}%"></span></span><em>${p}%</em></span><small>${b.done.length} من ${b.list.length}</small></button>`};
 const smallD=b=>`<button class="msm" data-a="open" data-id="${esc(b.id)}"><span class="mtc">${coverEl(b,'xl')}<span class="mtk">${CKI}</span></span></button>`;
 const stats=`<div class="mst"><div><b>${reading.length}</b><small>أقرأ الآن</small></div><div><b>${done.length}</b><small>أكملتها</small></div><div><b>${S.books.reduce((x,b)=>x+b.done.length,0)}</b><small>دروس ومشاهد</small></div></div>`;
 const add=`<button class="madd" data-a="add"><span class="mai"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span><span class="tx"><b>أضف كتابك</b><small>PDF أو EPUB، من هاتفك أو من Drive</small></span><span class="ch">${IC.chev}</span></button>`;
 let body='';
 if(MV==='a')body=`${add}${stats}${reading.length?`<div class="sec"><h2>أقرأ الآن</h2></div><div class="mgrid">${reading.map(tileA).join('')}</div>`:''}${done.length?`<div class="sec"><h2>أكملتها</h2></div><div class="mgrid">${done.map(tileA).join('')}</div>`:''}`;
 else if(MV==='b')body=`${add}${reading.length?`<div class="sec"><h2>أقرأ الآن</h2><small>${reading.length}</small></div><div class="mlist">${reading.map(rowB).join('')}</div>`:''}${done.length?`<div class="sec"><h2>أكملتها</h2><small>${done.length}</small></div><div class="mlist">${done.map(rowB).join('')}</div>`:''}`;
 else{const hm=heroC();const top=smart();const rest=reading.filter(b=>!top||top.b.id!==b.id);body=`${hm}${rest.length?`<div class="sec"><h2>${top&&top.k!=='go'?'أقرأ الآن':'أقرأ أيضا'}</h2></div><div class="mshelf">${rest.map(shelfC).join('')}</div>`:''}${done.length?`<div class="sec"><h2>أكملتها</h2><small>${pl(done.length,'كتاب واحد','كتابان','كتب','كتابا')}</small></div><div class="mdone">${done.map(smallD).join('')}</div>`:''}<button class="mnotes" data-a="notes"><span class="mai2">${HLI}</span><span class="tx"><b>ملاحظاتي</b><small>${(G.notes||[]).length?`${pl((G.notes||[]).length,'فكرة واحدة محفوظة','فكرتان محفوظتان','أفكار محفوظة','فكرة محفوظة')}`:'الأفكار التي علّمتها أثناء القراءة'}</small></span><span class="ch">${IC.chev}</span></button>${add}`}
 return `${mineHead()}<div class="wrap mv-${MV}">${DEF}${body}
  ${S.books.length?'':`<div class="empty">${IC.book}<p>مكتبتك فارغة الآن. أضف أول كتاب، أو ابدأ بكتاب من المكتبة.</p></div>`}</div>`}
const DEMOS=()=>`<div class="sec"><h2>جرّب بكتاب تجريبي</h2><small>نص قصير لترى كيف يعمل</small></div><div class="list"><button class="row" data-a="demo" data-k="story"><span class="ic c1 em">${bookIcon({icon:'clock'})}</span><span class="tx"><b>«ساعة جدّي» · قصة قصيرة</b><small>ساعة متوقفة تخبّئ سرّا عمره خمسون عاما</small></span><span class="ch">${IC.chev}</span></button><button class="row" data-a="demo" data-k="course"><span class="ic c2 em">${bookIcon({icon:'sprout'})}</span><span class="tx"><b>«العادات الصغيرة» · دورة قصيرة</b><small>كيف تبني عادة جديدة بدقيقتين في اليوم</small></span><span class="ch">${IC.chev}</span></button></div>`;
const RATEB={r0:'0-1',r1:'1-3',r2:'4-6',r3:'7-15',r4:'15+'};
const RATES=[['r0','أقل من كتاب في الشهر','أقرأ أحيانا فقط'],['r1','من 1 إلى 3 كتب','قارئ هادئ'],['r2','من 4 إلى 6 كتب','قارئ نشيط'],['r3','من 7 إلى 15 كتابا','قارئ نَهِم'],['r4','أكثر من 15 كتابا','الكتب حياتي']];
const mn=n=>n+' '+(n>=3&&n<=10?'دقائق':'دقيقة');
const cn=n=>n===1?'بطاقة واحدة':n===2?'بطاقتان':n+' '+(n<=10?'بطاقات':'بطاقة');
const pl=(n,s1,s2,p,m)=>n===1?s1:n===2?s2:n+' '+(n<=10?p:m);
const GOALS=[['5','5 دقائق','خفيف، مناسب للبداية'],['10','10 دقائق','مشهد أو اثنان'],['15','15 دقيقة','درس كامل يوميا'],['20','20 دقيقة','قارئ نشيط'],['30','30 دقيقة','نصف ساعة من القراءة'],['45','45 دقيقة','قارئ نَهِم'],['60','ساعة كاملة','الكتب حياتي']];
const GOAL_FOR={r0:'5',r1:'10',r2:'20',r3:'30',r4:'45'};
const GSUG={min:{r0:5,r1:15,r2:15,r3:30,r4:30},les:{r0:1,r1:1,r2:3,r3:5,r4:5},book:{r0:1,r1:1,r2:1,r3:1,r4:2}};
const gU=(t,n)=>n===1||n>10?GT[t][1]:GT[t][2];
const PLANS={free:{n:'المجاني',d:'تبرّع إن أحببت',o:[['أول 3 دروس من كل كتاب','0$','+ كتاب واحد من ملفاتك كل شهر']],f:['اقتباس اليوم وبطاقات للمشاركة','المحرك المجاني بلا حدود','مسار القصة والدورة واختيار العمق']},
 full:{n:'هامش كامل',d:'المكتبة كاملة + كتاب جديد كل أسبوع + 3 كتب من ملفاتك في الشهر',o:[['سنوي','24.99$','في السنة · 2.08$ للشهر'],['شهري','2.99$','في الشهر']],f:['كل كتب المكتبة كاملة','كتاب جديد كل أسبوع في فترة الإطلاق، وكتابان على الأقل كل شهر بعدها','3 كتب من ملفاتك في الشهر، حتى الممسوحة ضوئيا','الاستماع، اسأل الكتاب، تعليق Claude على تمارينك']},
 packs:{n:'باقات بلا اشتراك',d:'لمن يرفع كتبا كثيرة. تدفع مرة واحدة ولا تنتهي',o:[['باقة 5 كتب','3.49$','0.70$ للكتاب'],['باقة 15 كتابا','8.99$','0.60$ للكتاب'],['باقة 40 كتابا','19.99$','0.50$ للكتاب']],f:['كل رصيد يفتح كتابا من ملفاتك أو كتابا كاملا من المكتبة','بلا تجديد تلقائي']}};
const PLAN_FOR={r0:['free','full'],r1:['free','full'],r2:['full','packs'],r3:['full','packs'],r4:['full','packs']};
const PLAN_IDS={free:['free'],full:['full_y','full_m'],packs:['pack5','pack15','pack40']};
const curPlan=()=>(G.plan&&PLAN_NAME[G.plan])?G.plan:'free';
const QUOTA={free:1,full_m:3,full_y:3,pack5:5,pack15:15,pack40:40},PREVIEW=3;
const quota=()=>TRIAL?99:(QUOTA[curPlan()]||1);
const fullLeft=()=>Math.max(0,quota()-(S.used||0))+(G.credits||0);
function useQuota(b){if(b.engine==='free')return;if((S.used||0)<quota())S.used=(S.used||0)+1;else if((G.credits||0)>0)G.credits--;else b.preview=true}
const isGift=(b,i)=>TRIAL&&!!b&&!!b.lib&&i>=PREVIEW;
const isLockedPreview=(b,i)=>!TRIAL&&!!b&&(b.preview||libLocked(b))&&i>=PREVIEW;
const GLOGO=`<svg viewBox="0 0 24 24" width="20" height="20"><path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.2-2.7l-3.5-2.7c-1 .7-2.2 1-3.7 1-2.9 0-5.3-1.9-6.2-4.5H2.2v2.8A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.2a11 11 0 0 0 0 9.8z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.1-3.1A11 11 0 0 0 2.2 7.1l3.6 2.8C6.7 7.3 9.1 5.4 12 5.4z"/></svg>`;
const GUAR=`<div class="guar"><b>${U.medal} ضمان هامش</b><div class="gl"><span class="gk">1</span><span>إذا تحوّل كتاب بشكل خاطئ أو ناقص، أبلغنا من أدوات الدرس. بعد مراجعة البلاغ، نرجع لك رصيد الكتاب + كتابا زائدا.</span></div><div class="gl"><span class="gk">2</span><span>اقرأ 10 أيام من أول 14 يوما من اشتراكك. إذا لم تكمل ولو كتابا واحدا، الشهر التالي علينا.</span></div><div class="gl"><span class="gk">3</span><span>أول 100 مشترك يحتفظون بنفس الثمن مدى الحياة، ونذكّرك 3 أيام قبل أي تجديد.</span></div></div>`;
function unlockSheet(b){const has=(G.credits||0)>0,left=Math.max(0,quota()-(S.used||0));
 if(b.lib){sheet('أكمل الكتاب كاملا',`<p class="mute sm">قرأت أول ${PREVIEW} ${b.type==='story'?'مشاهد':'دروس'} مجانا من «${esc(b.title)}». الكتاب كامل، ومعه كل المكتبة وكتاب جديد كل أسبوع، داخل «هامش كامل».</p>
 <div class="list"><button class="opt on" data-a="plan"><span class="dot"></span><span class="tx"><b>اشترك في هامش كامل</b><small>المكتبة كاملة + كتاب جديد كل أسبوع · 2.08$ للشهر (سنوي)</small></span></button>
 ${left>0&&curPlan()!=='free'?`<button class="opt" data-a="unlock" data-k="quota"><span class="dot"></span><span class="tx"><b>افتح هذا الكتاب فقط من باقتك</b><small>باقي لك ${left}</small></span></button>`:''}
 ${has?`<button class="opt" data-a="unlock" data-k="credit"><span class="dot"></span><span class="tx"><b>افتح هذا الكتاب برصيد</b><small>عندك ${G.credits} في رصيدك</small></span></button>`:''}
 <button class="opt" data-a="invite"><span class="dot"></span><span class="tx"><b>ادعُ صديقا</b><small>تحصل على رصيد كتاب حين يسجّل</small></span></button></div>${GUAR}`);return}
 sheet('أكمل الكتاب كاملا',`<p class="mute sm">قرأت المعاينة المجانية (أول ${PREVIEW} ${b.type==='story'?'مشاهد':'دروس'}) من «${esc(b.title)}». لتكمل:</p>
 <div class="list">${left>0?`<button class="opt on" data-a="unlock" data-k="quota"><span class="dot"></span><span class="tx"><b>استعمل كتابا من خطتك</b><small>باقي لك ${left} هذا الشهر</small></span></button>`:''}
 ${has?`<button class="opt ${left>0?'':'on'}" data-a="unlock" data-k="credit"><span class="dot"></span><span class="tx"><b>استعمل رصيد كتاب مجاني</b><small>عندك ${G.credits} في رصيدك</small></span></button>`:''}
 <button class="opt" data-a="plan"><span class="dot"></span><span class="tx"><b>اختر خطة أو حزمة</b><small>هامش كامل 2.99$ للشهر · أو حزمة 5 كتب 3.49$</small></span></button>
 <button class="opt" data-a="invite"><span class="dot"></span><span class="tx"><b>ادعُ صديقا</b><small>يحصل صديقك على كتاب مجاني</small></span></button></div>${GUAR}`)}
function planCard(k,rec){const p=PLANS[k];return `<div class="plan ${rec?'rec':''}">${rec?`<span class="pill dark">${IC.star} مقترح لك</span>`:''}${k!=='free'?'<span class="fnd">سعر المؤسسين</span>':''}<b class="pn2">${p.n}</b><small>${p.d}</small><div class="popts">${p.o.map((o,x)=>{const id=PLAN_IDS[k][x];const on=curPlan()===id;return `<button class="po ${on?'on':''}" data-a="pickplan" data-k="${id}"><span class="dot"></span><span class="tx"><b>${o[0]}</b><small>${o[2]}</small></span><span class="pr">${o[1]}</span></button>`}).join('')}</div><ul>${p.f.map(x=>`<li>${x}</li>`).join('')}</ul></div>`}
const TRIALBOX=`<div class="trb"><span class="trbi">${U.heart}</span><div><b>هامش مجاني بالكامل الآن</b><p>أول 3 دروس أو مشاهد من كل كتاب مجانية دائما، والباقي هدية منّا لك طوال فترة التجربة. الاشتراكات تبدأ بعد الإطلاق فقط.</p></div></div>`;
const DONBOX=`<div class="dnb"><b>ساعدنا نطلق هامش</b><p>كل تبرّع، ولو صغير، يغطي تكلفة الذكاء الاصطناعي والكتب الجديدة، ويقرّب يوم الإطلاق.</p><button class="btn gold" data-a="donate">${U.heart} تبرّع لهامش</button></div>`;
const packRows=(cur)=>{const po=(id,t,sub,pr,badge)=>`<button class="pwo ${cur===id?'on':''}" data-a="pickplan" data-k="${id}"><span class="dot"></span><span class="tx"><b>${t}${badge?`<i class="pwb">${badge}</i>`:''}</b><small>${sub}</small></span><span class="pr"><b>${pr}</b><small>مرة واحدة</small></span></button>`;return po('pack5','5 كتب','0.70$ للكتاب','3.49$','')+po('pack15','15 كتابا','0.60$ للكتاب','8.99$','')+po('pack40','40 كتابا','0.50$ للكتاب','19.99$','الأوفر')};
const trialPlans=()=>`${TRIALBOX}<div class="pkb"><div class="pkh"><span class="pkic">${U.book}</span><div><b>باقات الكتب</b><small>متاحة الآن · تدفع مرة واحدة ولا تنتهي</small></div></div><p class="pkp">كل كتاب تفتحه بالباقة يبقى لك كاملا حتى بعد نهاية التجربة، وتستعملها أيضا لكتبك من ملفاتك.</p><div class="pwos">${packRows(curPlan())}</div></div>${DONBOX}<h3 class="pkt">الاشتراك بعد الإطلاق <small>للاطلاع فقط</small></h3><div class="pwinfo">${allPlans(true)}</div>${GUAR}`;
const allPlans=(subsOnly)=>{const cur=curPlan();const po=(id,t,sub,pr,per,badge)=>`<button class="pwo ${cur===id?'on':''}" data-a="pickplan" data-k="${id}"><span class="dot"></span><span class="tx"><b>${t}${badge?`<i class="pwb">${badge}</i>`:''}</b><small>${sub}</small></span><span class="pr"><b>${pr}</b><small>${per}</small></span></button>`;
 const covers=LIBS.slice(0,3).map(L=>coverEl(L,'')).join('');
 const ben=[[U.book,'كل كتب المكتبة كاملة','بدل أول 3 دروس فقط'],[U.spark,'كتاب جديد كل أسبوع','في فترة الإطلاق، وكتابان على الأقل كل شهر بعدها'],[U.pen,'3 كتب من ملفاتك كل شهر','PDF أو EPUB، حتى الممسوحة ضوئيا'],[U.bulb,'اسأل الكتاب واستمع إليه','وتعليق Claude على تمارينك']];
 return `<div class="pw"><div class="pwh">${STARBG}<div class="pwc">${covers}</div><span class="pwk">${U.star} سعر المؤسسين</span><h3>هامش كامل</h3><p>اقرأ أكثر، بلا حدود تقريبا</p></div>
  <div class="pwf">${ben.map(x=>`<div><span class="pwi">${x[0]}</span><span><b>${x[1]}</b><small>${x[2]}</small></span></div>`).join('')}</div>
  <div class="pwos">${po('full_y','سنوي','24.99$ تُدفع مرة في السنة','2.08$','للشهر','وفّر \u206630%\u2069')}${po('full_m','شهري','تُجدَّد كل شهر، ألغِ متى شئت','2.99$','للشهر','')}</div>
  <p class="pwn">نذكّرك 3 أيام قبل أي تجديد. بلا مفاجآت.</p></div>
 ${subsOnly?'':`<div class="pwalt"><button class="pwo sm ${cur==='free'?'on':''}" data-a="pickplan" data-k="free"><span class="dot"></span><span class="tx"><b>المجاني</b><small>أول 3 دروس من كل كتاب + كتاب واحد من ملفاتك كل شهر</small></span><span class="pr"><b>0$</b></span></button>
 <details class="pwd" ${/^pack/.test(cur)?'open':''}><summary><span><b>باقات بلا اشتراك</b><small>تدفع مرة واحدة ولا تنتهي أبدا</small></span>${IC.chev}</summary>${po('pack5','5 كتب','0.70$ للكتاب','3.49$','مرة واحدة','')}${po('pack15','15 كتابا','0.60$ للكتاب','8.99$','مرة واحدة','')}${po('pack40','40 كتابا','0.50$ للكتاب','19.99$','مرة واحدة','الأوفر')}</details></div>`}`};
const PLAN_NAME={free:'المجاني',full_m:'هامش كامل · شهري',full_y:'هامش كامل · سنوي',pack5:'باقة 5 كتب',pack15:'باقة 15 كتابا',pack40:'باقة 40 كتابا'};
/* ملخّصات بأسلوب هامش لأفكار كتب مشهورة، بكلماتنا، بلا نص من الكتب. */
const NOTE='ملخّص بأسلوب هامش لأفكار الكتاب، مكتوب بكلماتنا. ليس نص الكتاب ولا ترجمته. إن أعجبتك الأفكار فالكتاب الكامل يستحق الشراء.';
const mk=(o)=>({month:'2026-12',kind:'idea',lang:'ar',type:'course',note:NOTE,...o,
 sections:o.L.map(l=>({summary:l.sum,quote:'',kw:l.kw})),
 list:o.L.map((l,i)=>({title:l.title,part:i,minutes:l.min||4,objective:l.obj})),
 items:o.L.map(l=>({slides:l.s.map(x=>Array.isArray(x)?{lv:x[0],h:x[1],t:x[2]}:x),content:l.sum,key_points:l.kp,example:l.ex,exercise:l.exo[0],exercise_options:l.exo,quiz:l.q.map(q=>({q:q[0],options:q[1],answer:q[2],why:q[3]})),cards:l.c.map(c=>({front:c[0],back:c[1]}))}))});

const LIB_RICH=mk({id:'lib-richdad',cc:['#6A3A9E','#2E1250'],title:'الأب الغني والأب الفقير',orig:'Rich Dad Poor Dad',author:'روبرت كيوساكي',genre:'المال',icon:'coin',
 blurb:'قصة طفل بين أبوين: واحد يعلّمه أن يعمل من أجل المال، والآخر يعلّمه كيف يجعل المال يعمل من أجله.',
 one:'الثراء لا يأتي من الراتب الكبير، بل مما تفعله بالمال الذي يبقى.',
 L:[
  {title:'أبوان ونصيحتان',obj:'الفرق بين عقلية الراتب وعقلية الثروة',sum:'أب متعلم براتب جيد يبقى قلقا ماليا، وأب بلا شهادات يبني ثروة لأنه يفكر في المال بطريقة مختلفة.',kw:['poor dad','rich dad','two dads','الأب الفقير','الأب الغني'],
   s:[[1,'فكرة الدرس','الكاتب نشأ بين رجلين: أبوه الحقيقي، موظف متعلم براتب محترم، ووالد صديقه، رجل أعمال لم يكمل دراسته.'],[1,'نصيحتان مختلفتان','الأول كان يقول: ادرس جيدا لتجد وظيفة آمنة. والثاني كان يقول: تعلّم كيف يعمل المال، حتى لا تحتاج أن تعمل من أجله طوال حياتك.'],[2,'الجملة التي تغلق الباب','الأب الفقير كان يقول «لا أستطيع شراء هذا». الأب الغني كان يسأل «كيف أستطيع شراء هذا؟». الجملة الأولى توقف التفكير، والثانية تشغّله.'],[2,'الخوف من المال','أغلب الناس يعملون بدافع الخوف: الخوف من عدم دفع الفواتير. فيأخذون أي راتب، ويصرفونه، ثم يعودون للخوف من جديد.'],[3,'تجربة الطفولة','في التاسعة من عمره عمل الكاتب عند الأب الغني بأجر زهيد. غضب وطلب زيادة، فقال له الأب الغني: هذا هو الدرس. أغلب الناس يقضون حياتهم في طلب زيادة بدل أن يتعلّموا كيف يصنعون المال بأنفسهم. لهذا يرى الكاتب أن كثيرا من أفكارنا عن المال ليست أفكارنا نحن، بل ورثناها من البيت دون أن نختارها. والخطوة الأولى للتغيير أن تنتبه لهذه الجمل حين تقولها، وتسأل: هل هي صحيحة فعلا، أم مجرد عادة في التفكير؟'],[3,'العقل كعضلة','كان الأب الغني يرى أن التفكير في المال يشبه التمرين: كلما سألت «كيف؟» قوي عقلك المالي. أما «لا أستطيع» فتجعله كسولا مع الوقت. والعضلة لا تقوى بالراحة، بل بالتمرين المتكرر. كل مرة تسأل فيها «كيف أستطيع؟» بدل «لا أستطيع»، تدرّب عقلك على البحث عن حلول. ومع الوقت يصبح هذا السؤال طريقة طبيعية في التفكير، لا جهدا تبذله.'],[1,'الخلاصة','الشهادة والراتب مهمّان، لكنهما لا يكفيان. الذي يصنع الفرق هو ثقافتك المالية: كيف تفكر في المال وماذا تفعل به.']],
   kp:['اسأل «كيف أستطيع؟» بدل «لا أستطيع»','الراتب وحده لا يصنع الأمان المالي','الثقافة المالية مهارة تُتعلَّم'],ex:'موظفان بنفس الراتب: الأول يصرف كل زيادة على هاتف جديد، والثاني يخصص جزءا منها ليتعلم ويستثمر. بعد عشر سنوات يعيشان حياتين مختلفتين.',
   exo:['حوّل جملة «لا أستطيع» إلى سؤال «كيف أستطيع؟» في أمر مالي واحد','اكتب 3 أشياء لا تعرفها عن المال وتريد تعلّمها','لاحظ قرارا ماليا اتخذته اليوم بدافع الخوف'],
   q:[['ما الفرق بين الأبوين حسب الدرس؟',['الدخل','طريقة التفكير في المال','الشهادة'],1,'الفرق الحقيقي في العقلية لا في الدخل.'],['أي جملة تشغّل التفكير؟',['لا أستطيع شراء هذا','كيف أستطيع شراء هذا؟','هذا غالٍ'],1,'السؤال يفتح باب الحلول.']],
   c:[['ما أقوى سؤال مالي حسب الدرس؟','كيف أستطيع؟ بدل لا أستطيع.'],['لماذا لا يكفي الراتب؟','لأن ما يهم هو ما تفعله بالمال الذي يبقى.']]},
  {title:'الأصول والخصوم',obj:'أهم تعريف في الكتاب',sum:'الأصل يضع المال في جيبك، والخصم يأخذ المال من جيبك. الأغنياء يشترون الأصول، والآخرون يشترون خصوما يظنونها أصولا.',kw:['assets','liabilities','asset','liability','الأصول','الخصوم'],
   s:[[1,'فكرة الدرس','لو تعلّمت شيئا واحدا من هذا الكتاب، فليكن هذا: الفرق بين الأصل والخصم.'],[1,'التعريف البسيط','الأصل: شيء يدخل المال إلى جيبك كل شهر. الخصم: شيء يخرج المال من جيبك كل شهر.'],[2,'الفخ الشائع','كثيرون يعتبرون سيارتهم أو بيتهم الكبير أصلا. لكن إن كان يكلّفك كل شهر صيانة وقروضا ولا يدخل لك شيئا، فهو خصم بهذا التعريف.'],[2,'دورة المال','عند أغلب الناس: الراتب يدخل، ثم يخرج كله في المصاريف والقروض. عند من يبني ثروة: جزء من الراتب يشتري أصولا، والأصول تدرّ مالا يشتري أصولا أخرى.'],[3,'اقرأ قائمة دخلك','انظر إلى أين يذهب مالك كل شهر، لا إلى ما تملكه فقط. إن كانت أغلب الخطوط خارجة نحو القروض والأقساط، فأنت تبني خصوما ولو بدا لك أنك تملك الكثير. ضع أمامك ورقة بسيطة بعمودين: ما يدخل جيبك كل شهر، وما يخرج منه. ثم اسأل عن كل بند: هل هذا الشيء يزيد دخلي في المستقبل، أم ينقصه؟ هذا التمرين الصغير يكشف لك في دقائق أين يذهب مالك فعلا.'],[3,'أمثلة على الأصول','عمل جانبي يدرّ دخلا، عقار مؤجّر، أسهم توزّع أرباحا، حقوق كتاب أو تطبيق تبيعه. كلها أشياء تعمل من أجلك وأنت نائم. المهم ليس اسم الشيء، بل ما يفعله: إن كان يضع المال في جيبك فهو أصل، وإن كان يأخذه منك فهو خصم. لذلك قد يكون البيت الذي تسكنه خصما، بينما شقة صغيرة تؤجّرها أصلا حقيقيا.'],[1,'الخلاصة','قبل أي شراء كبير اسأل: هل هذا يضع مالا في جيبي، أم يأخذ منه؟']],
   kp:['الأصل يدخل المال، والخصم يخرجه','لا تخلط بين ما تملكه وما يدرّ عليك','اجعل جزءا من دخلك يشتري أصولا'],ex:'شخص اشترى سيارة بالتقسيط ليتباهى بها، وآخر اشترى بنفس المبلغ معدات صغيرة لعمل جانبي يدخل له مالا كل شهر.',
   exo:['اكتب ما تملك، وضع بجانب كل شيء: أصل أم خصم','اختر خصما واحدا تقلّل تكلفته هذا الشهر','فكّر في أصل صغير يمكنك أن تبدأه بمبلغ بسيط'],
   q:[['ما الأصل حسب الكتاب؟',['كل شيء غالٍ تملكه','شيء يدخل المال إلى جيبك','بيتك دائما'],1,'التعريف مبني على حركة المال.'],['سيارة بالتقسيط لا تدرّ شيئا هي:',['أصل','خصم','لا هذا ولا ذاك'],1,'لأنها تخرج المال كل شهر.']],
   c:[['ما الأصل؟','شيء يضع المال في جيبك.'],['ما الخصم؟','شيء يأخذ المال من جيبك.']]},
  {title:'ادفع لنفسك أولا',obj:'ترتيب المال قبل المصاريف',sum:'قبل أن تدفع أي فاتورة، خصّص جزءا من دخلك لنفسك: للادخار والاستثمار. الضغط الصغير يجعلك تبحث عن دخل أكبر.',kw:['pay yourself first','pay yourself','ادفع لنفسك'],
   s:[[1,'فكرة الدرس','أغلب الناس يدفعون للجميع أولا: الكراء، الفواتير، المشتريات. ثم يدّخرون ما يتبقى… وغالبا لا يتبقى شيء.'],[1,'اقلب الترتيب','ادفع لنفسك أولا: بمجرد أن يدخل المال، ضع جزءا منه جانبا للادخار والاستثمار، ثم دبّر الباقي.'],[2,'لماذا ينجح؟','حين يقل المال المتاح للمصاريف، تبدأ تلقائيا في التفكير: كيف أقلّل؟ وكيف أزيد دخلي؟ هذا الضغط الصغير محرّك قوي.'],[3,'ابدأ صغيرا','لا يهم المبلغ في البداية. حتى 5٪ من دخلك تبني العادة. المهم أن يكون أول شيء تفعله، لا آخر شيء. حتى مبلغ صغير جدا يكفي في البداية، لأن الهدف هنا ليس الرقم بل العادة. من يتعلّم أن يدفع لنفسه أولا بمبلغ بسيط، يجد الأمر أسهل حين يكبر دخله، لأن القاعدة صارت جزءا منه.'],[3,'لماذا يصعب الأمر؟','لأننا نعطي الأولوية لكل الفواتير قبل أنفسنا، فلا يبقى شيء. عكس الترتيب: اقتطع حصتك أول يوم من الشهر، ثم دبّر الباقي. الضغط الصغير يجعلك تبحث عن دخل إضافي. الكاتب يعترف أن الضغط حقيقي، لكنه يراه مفيدا: حين لا يبقى مال للفواتير، يضطر عقلك إلى البحث عن دخل إضافي بدل أن يلمس مدّخراتك. الخوف هنا يتحول إلى دافع للعمل والإبداع.'],[1,'الخلاصة','الادخار ليس ما يتبقى، بل ما تأخذه أولا.']],
   kp:['خصّص جزءا لنفسك قبل أي مصروف','الضغط الصغير يدفعك لزيادة الدخل','ابدأ بنسبة صغيرة لكن ثابتة'],ex:'سعاد تحوّل 10٪ من راتبها إلى حساب آخر يوم دخوله. بعد سنة وجدت مبلغا لم تكن تتوقعه، دون أن تشعر بحرمان كبير.',
   exo:['حدّد نسبة تدفعها لنفسك من الدخل القادم','افتح مكانا منفصلا لهذا المال (حساب، ظرف…)','اكتب مصروفا واحدا يمكنك حذفه لتغطي هذه النسبة'],
   q:[['متى تدّخر حسب الدرس؟',['بعد كل المصاريف','قبل أي مصروف','آخر السنة'],1,'ادفع لنفسك أولا.'],['ماذا يفعل الضغط الصغير؟',['يجعلك تستسلم','يدفعك للبحث عن حلول ودخل أكبر','لا شيء'],1,'المال الأقل يحرّك التفكير.']],
   c:[['ما معنى ادفع لنفسك أولا؟','تضع جزءا من الدخل جانبا قبل أي مصروف.'],['بكم تبدأ؟','بأي نسبة صغيرة ثابتة، المهم العادة.']]},
  {title:'اعمل لتتعلم',obj:'اختيار العمل حسب المهارات',sum:'لا تختر عملك بالراتب فقط، بل بما يعلّمك. مهارات البيع والتواصل والإدارة تفتح أبوابا لا يفتحها التخصص الضيق.',kw:['work to learn','sell','skills','المهارات','البيع','تعلم'],
   s:[[1,'فكرة الدرس','كثيرون يختارون العمل بسؤال واحد: كم سأربح؟ الكتاب يقترح سؤالا آخر: ماذا سأتعلم؟'],[1,'المهارات أهم من الوظيفة','الوظيفة قد تنتهي، لكن المهارات تبقى معك. من يعرف كيف يبيع ويتواصل ويدير المال، يجد طريقه في أي مكان.'],[2,'البيع مهارة الجميع','الكاتب يرى أن البيع والتواصل من أهم المهارات. ليس فقط لمن يعمل في التجارة، بل لكل من يريد أن يقنع أو يتفاوض أو يقدّم فكرة.'],[3,'التخصص الضيق','أن تعرف الكثير عن القليل قد يجعلك مرتبطا بمكان واحد. أما أن تعرف القليل عن أشياء كثيرة مفيدة، فيعطيك مرونة. المتخصص جدا يربح كثيرا ما دام مجاله مطلوبا، لكنه يصبح هشّا حين يتغير السوق. أما من يعرف قليلا من البيع والإدارة والتواصل والمال، فيستطيع أن ينتقل ويتأقلم ويبني عملا خاصا به.'],[3,'وظائف للتعلّم','يقترح الكتاب أن تختار أحيانا العمل الذي يعلّمك البيع والتواصل والإدارة، حتى لو كان أجره أقل. هذه المهارات تبقى معك وتضاعف قيمة أي فكرة مستقبلا. اسأل قبل أي وظيفة: ماذا سأتعلّم هنا بعد سنة؟ إن كان الجواب «لا شيء جديد» فالراتب وحده ثمن قليل. أحيانا تكون الوظيفة الأقل أجرا هي الاستثمار الأفضل، لأنها تعطيك مهارة تبقى معك طول العمر.'],[1,'الخلاصة','انظر إلى عملك كمدرسة: ماذا تعلّمك هذه السنة؟']],
   kp:['اختر العمل بما يعلّمك لا بالراتب فقط','البيع والتواصل مهارتان لكل الناس','تنوّع المهارات يعطيك مرونة'],ex:'شاب قبل عملا في المبيعات براتب أقل قليلا، لأنه أراد أن يتعلم التواصل مع الزبناء. بعد سنتين فتح مشروعه الصغير بثقة.',
   exo:['اكتب مهارة واحدة تريد أن تتعلمها هذه السنة','ابحث عن فرصة صغيرة لتجرّب البيع أو العرض','اسأل نفسك: ماذا علّمني عملي الحالي؟'],
   q:[['بماذا تختار العمل حسب الدرس؟',['بالراتب فقط','بما يعلّمك','بالقرب من البيت'],1,'المهارات تبقى بعد الوظيفة.'],['أي مهارة يركّز عليها الكتاب؟',['البيع والتواصل','الحفظ','الطبخ'],0,'مهارة مفيدة في كل مجال.']],
   c:[['ما سؤال اختيار العمل؟','ماذا سأتعلم هنا؟'],['لماذا البيع مهم؟','لأنه أساس الإقناع والتفاوض وتقديم الأفكار.']]},
  {title:'ابدأ رغم الخوف',obj:'التغلب على ما يمنعك من التحرك',sum:'الخوف والشك والكسل والعادات السيئة تمنع أغلب الناس من البدء. ابدأ صغيرا، تعلّم من الخطأ، واجعل لنفسك سببا قويا.',kw:['fear','cynicism','laziness','start','الخوف','الكسل','ابدأ'],
   s:[[1,'فكرة الدرس','أغلب الناس يعرفون ما يجب فعله بمالهم. لكن شيئا ما يمنعهم من البدء.'],[1,'ما الذي يمنعك؟','الخوف من الخسارة، والشك الذي يزرعه الآخرون، والكسل المقنّع بالانشغال، والعادات التي تعوّدنا عليها.'],[2,'الخسارة جزء من الطريق','من يبني ثروة يخسر أحيانا، لكنه يتعلم. أما من لا يجرّب أبدا، فلا يخسر… ولا يتقدم.'],[2,'سبب قوي','حين يكون عندك سبب واضح، حرية عائلتك أو وقتك، يصبح البدء أسهل من البقاء في مكانك.'],[3,'الخوف من الخسارة','كل مستثمر ناجح خسر مرات. الفرق أنه يتعامل مع الخسارة كدرس، لا كدليل على أنه غير قادر. ابدأ بمبالغ صغيرة تحتمل خسارتها، وتعلّم من كل تجربة. الأغنياء أيضا يخافون، لكنهم ينظرون إلى الخسارة كدرس مدفوع الثمن. الفرق أنهم يبدؤون بمبالغ يقدرون على خسارتها، ويتعلمون منها، ثم يكبّرون خطواتهم شيئا فشيئا.'],[3,'الكسل المقنّع','عبارة «أنا مشغول جدا» قد تكون خوفا متنكّرا. حين تجد نفسك تؤجّل تعلّم المال كل مرة، اسأل: ما الذي أخاف منه حقا؟ الكسل المقنّع يبدو كأنه انشغال: «ليس عندي وقت»، «سأبدأ حين أستقر». لكنه في الحقيقة خوف من البدء. والحل أن تستبدل جملة «لا أقدر» بسؤال صغير: «ما أصغر خطوة أستطيع فعلها اليوم؟».'],[1,'الخلاصة','لا تنتظر أن يختفي الخوف. ابدأ بخطوة صغيرة، وتعلّم في الطريق.']],
   kp:['حدّد ما يمنعك: خوف، شك، كسل، أم عادة','الخسارة الصغيرة درس، وعدم البدء خسارة أكبر','اكتب سببك القوي'],ex:'شخص ظل خمس سنوات يقرأ عن الاستثمار ولا يبدأ، ثم بدأ بمبلغ صغير جدا ليتعلم. أول خطأ علّمه أكثر من كل ما قرأه.',
   exo:['اكتب أكبر شيء يمنعك من البدء ماليا','حدّد خطوة صغيرة جدا تبدأ بها هذا الأسبوع','اكتب سببك القوي في جملة واحدة'],
   q:[['ماذا يقول الدرس عن الخسارة؟',['تجنّبها بأي ثمن','جزء من التعلم','دليل على الفشل'],1,'الخسارة الصغيرة درس.'],['متى تبدأ؟',['حين يختفي الخوف','الآن بخطوة صغيرة','بعد سنة من القراءة'],1,'الخوف لا يختفي قبل البدء.']],
   c:[['ما الذي يمنع أغلب الناس؟','الخوف والشك والكسل والعادات.'],['كيف تبدأ؟','بخطوة صغيرة وسبب قوي.']]}
 ]});

const LIB_DEEP=mk({id:'lib-deepwork',cc:['#5A5650','#141416'],title:'العمل العميق',orig:'Deep Work',author:'كال نيوبورت',genre:'الإنتاجية',icon:'brain',
 blurb:'في عالم مليء بالإشعارات، القدرة على التركيز العميق لساعات أصبحت نادرة، ولهذا صارت ثمينة جدا.',
 one:'ساعة تركيز حقيقي تساوي يوما كاملا من العمل المشتّت.',
 L:[
  {title:'مهارة نادرة وثمينة',obj:'لماذا التركيز العميق هو ميزتك',sum:'العمل العميق تركيز بلا تشتيت يدفع عقلك لأقصى طاقته. هو نادر لأن الكل مشتّت، وثمين لأنه يصنع نتائج لا يصنعها غيره.',kw:['deep work','shallow work','focus','العمل العميق','التركيز'],
   s:[[1,'فكرة الدرس','هناك نوعان من العمل: عميق، تركّز فيه دون انقطاع على شيء صعب. وسطحي، مهام سهلة تُنجز وأنت مشتّت: رسائل، اجتماعات، تصفّح.'],[1,'لماذا العميق ثمين؟','لأنه يجعلك تتعلم الأشياء الصعبة بسرعة، وتنتج عملا بجودة عالية. وهاتان المهارتان هما ما يطلبه سوق اليوم.'],[2,'ولماذا هو نادر؟','لأن أغلب الناس يقضون يومهم بين الإشعارات والرسائل. يشعرون أنهم مشغولون جدا، لكنهم نادرا ما ينجزون شيئا عميقا.'],[2,'وهم الانشغال','الرد السريع على كل رسالة يعطي إحساسا بالإنتاجية. لكنه في الحقيقة يقطع التركيز مرات كثيرة في اليوم.'],[3,'مثال من الواقع','الكاتب يذكر باحثين وكتّابا أنجزوا أهم أعمالهم في ساعات قليلة من العمل العميق يوميا، بينما ضاعت أيام زملائهم في الرسائل والاجتماعات. السر ليس في عدد الساعات، بل في نوعها: ساعتان من التركيز الكامل تنتج أكثر من يوم كامل من العمل المتقطع. لأن كل مرة تقطع فيها عملك لتنظر إلى رسالة، يبقى جزء من انتباهك عالقا هناك.'],[3,'اختبر نفسك','كم ساعة هذا الأسبوع عملت فيها دون أن تنظر إلى هاتفك؟ هذا الرقم هو رصيدك الحقيقي من العمل العميق. إن كان الرقم صغيرا فلا بأس، هذا طبيعي في عالم مليء بالتنبيهات. المهم أن تعرف نقطة البداية، ثم ترفعها شيئا فشيئا: نصف ساعة، ثم ساعة، ثم ساعتان. التركيز مهارة تتحسن بالتدريب.'],[1,'الخلاصة','إن تعلّمت أن تركّز بعمق، ستتميز في عالم أصبح فيه التركيز عملة نادرة.']],
   kp:['العمل العميق: تركيز بلا تشتيت على شيء صعب','الانشغال ليس إنتاجية','التركيز ميزة نادرة في هذا العصر'],ex:'طالبان يدرسان 3 ساعات: الأول مع الهاتف بجانبه، والثاني بلا هاتف. الثاني يفهم في ساعة ما لم يفهمه الأول في الثلاث.',
   exo:['اكتب مهامك اليوم وضع بجانب كل واحدة: عميقة أم سطحية','خصص 25 دقيقة لمهمة عميقة بلا هاتف','احسب كم مرة فتحت هاتفك في ساعة عمل'],
   q:[['ما العمل العميق؟',['العمل لساعات طويلة','تركيز بلا تشتيت على شيء صعب','الرد على الرسائل بسرعة'],1,'المعيار هو التركيز لا عدد الساعات.'],['لماذا هو نادر؟',['لأنه صعب الفهم','لأن الناس مشتّتون بالإشعارات','لأنه ممنوع'],1,'التشتيت أصبح هو العادي.']],
   c:[['ما الفرق بين العمل العميق والسطحي؟','العميق تركيز على الصعب، والسطحي مهام سهلة تُنجز مشتّتا.'],['لماذا التركيز ثمين اليوم؟','لأنه نادر ويصنع نتائج عالية.']]},
  {title:'اختر طريقتك في التركيز',obj:'أربع طرق لجدولة العمل العميق',sum:'يمكنك الانعزال تماما، أو تقسيم السنة، أو جعل التركيز عادة يومية ثابتة، أو استغلال أي وقت فارغ. الأهم أن تختار طريقة تناسب حياتك.',kw:['rhythmic','monastic','bimodal','journalistic','ritual','طقوس','جدولة'],
   s:[[1,'فكرة الدرس','لا توجد طريقة واحدة للتركيز. المهم أن تختار ما يناسب ظروفك.'],[2,'الانعزال الكامل','بعض الناس يبتعدون تقريبا عن كل تشتيت لفترات طويلة. مناسب لقلة قليلة فقط.'],[2,'التقسيم','أيام أو أسابيع للتركيز الكامل، وأيام أخرى للمهام العادية.'],[1,'الإيقاع اليومي','الأسهل لأغلبنا: وقت ثابت كل يوم للعمل العميق، مثلا من 8 إلى 10 صباحا. التكرار يجعله عادة.'],[3,'الطريقة الصحفية','إن كان يومك غير منتظم، اقتنص أي فرصة فارغة وادخل فيها مباشرة في التركيز، كما يفعل الصحفي حين يكتب تحت ضغط الموعد. لكن الكاتب ينبّه: هذه الطريقة صعبة على المبتدئ، لأنها تحتاج قدرة سريعة على الانتقال إلى التركيز. لذلك الأفضل أن تبدأ بإيقاع ثابت، ثم تجرب الطريقة الصحفية حين تتقوى عضلة التركيز عندك.'],[3,'قواعد المكان','حدّد مسبقا: هل يُسمح بالإنترنت؟ كم مدة الجلسة؟ وما الذي ستنجزه بالضبط؟ القواعد الواضحة تقلل التردد. كلما أخذت قرارات أقل أثناء العمل، بقيت طاقتك أكبر للمهمة نفسها. لذلك يحب الكتّاب والباحثون أماكن ثابتة وطقوسا متكررة: لأنها تخبر العقل أن وقت التركيز بدأ، دون نقاش.'],[1,'الخلاصة','اختر وقتا ثابتا، ومكانا ثابتا، وطقسا صغيرا تبدأ به: نفس المشروب، نفس الكرسي، الهاتف في غرفة أخرى.']],
   kp:['اختر طريقة تناسب حياتك','الوقت الثابت يجعل التركيز عادة','طقس بداية صغير يدخلك في الحالة'],ex:'أمينة تعمل في مكتب مزدحم، فقررت أن تبدأ كل يوم بساعة تركيز قبل وصول زملائها. خلال شهر أنهت مشروعا كان مؤجلا منذ أشهر.',
   exo:['حدّد وقتا ثابتا يوميا للعمل العميق','اختر طقس بداية: مكان، مشروب، أو جملة','جرّب ساعة واحدة غدا بهذا الترتيب'],
   q:[['ما الطريقة الأسهل لأغلب الناس؟',['الانعزال الكامل','الإيقاع اليومي الثابت','العمل ليلا فقط'],1,'وقت ثابت كل يوم يبني العادة.'],['لماذا الطقس الصغير مفيد؟',['لأنه ممتع','لأنه يدخلك في حالة التركيز بسرعة','لا فائدة منه'],1,'الدماغ يربط الطقس بالتركيز.']],
   c:[['ما الإيقاع اليومي؟','وقت ثابت كل يوم للعمل العميق.'],['ما طقس البداية؟','عادة صغيرة تعلن لعقلك أن وقت التركيز بدأ.']]},
  {title:'احتضن الملل',obj:'درّب عقلك على عدم الهروب',sum:'إن كنت تفتح الهاتف عند كل لحظة ملل، يتعوّد عقلك على التشتت. درّبه على تحمّل الملل، وخذ استراحات من التشتيت لا من التركيز.',kw:['boredom','embrace boredom','internet','الملل','التشتت'],
   s:[[1,'فكرة الدرس','التركيز مثل العضلة. وكل مرة تهرب فيها من الملل إلى الهاتف، تضعفها قليلا.'],[1,'المشكلة الحقيقية','طابور قصير، انتظار في المقهى، دقيقة فراغ… كلها صارت لحظات للهاتف. عقلك لم يعد يعرف كيف يبقى بلا تحفيز.'],[2,'اقلب الفكرة','بدل أن تأخذ استراحات من التركيز، خذ استراحات من التشتيت: حدّد أوقاتا لاستعمال الإنترنت، وخارجها لا تفتحه.'],[3,'التفكير أثناء المشي','جرّب أن تمشي وتفكر في مشكلة واحدة فقط. كلما شرد ذهنك، أرجعه بلطف. هذا تمرين قوي للتركيز. لكن المشي وحده لا يكفي، يجب أن تبدأ بسؤال واضح. حدّد المشكلة قبل أن تخرج، وعد إليها كلما شرد ذهنك. وفي النهاية لخّص ما وصلت إليه في جملة أو جملتين.'],[3,'جدول الإنترنت','بدل أن تأخذ استراحة من المشتتات، خذ استراحة من التركيز: حدد أوقاتا معينة لاستخدام الإنترنت، وخارجها لا تستعمله أبدا. الفكرة أن عقلك تعوّد على التنقل السريع، وكل مرة تفتح الهاتف عند أول ملل تقوي هذه العادة. حين تجعل الإنترنت في أوقات محددة، تعلّم عقلك أن يصبر على الملل، وهذا أساس التركيز العميق.'],[3,'تمرين الذاكرة','احفظ قائمة أو نصا قصيرا كل يوم. هذا التمرين البسيط يقوي قدرتك على حصر انتباهك في شيء واحد. الكاتب يذكر هذا التمرين لأنه يجبرك على الانتباه لشيء واحد مدة طويلة. ليس المهم ماذا تحفظ، بل أن تتدرّب على إرجاع انتباهك كلما شرد. مع الأيام تلاحظ أنك تركّز أسرع وأطول.'],[1,'الخلاصة','لا تخف من الملل. هو المساحة التي يتدرب فيها عقلك على التركيز.']],
   kp:['الهروب الدائم من الملل يضعف التركيز','خذ استراحات من التشتيت لا من التركيز','تمرّن على التفكير في شيء واحد'],ex:'يوسف قرر ألا يفتح الهاتف في الطوابير لمدة أسبوع. في البداية كان صعبا، ثم صار يستغل هذه الدقائق للتفكير في أفكار لعمله.',
   exo:['لا تفتح الهاتف في أول لحظة ملل اليوم','حدّد ساعتين فقط لاستعمال وسائل التواصل','امشِ 10 دقائق وفكّر في مشكلة واحدة'],
   q:[['ماذا يحدث حين تهرب دائما من الملل؟',['يقوى تركيزك','يضعف تركيزك','لا شيء'],1,'العقل يتعوّد على التشتت.'],['ما الفكرة المقلوبة في الدرس؟',['استراحات من التركيز','استراحات من التشتيت','لا استراحات أبدا'],1,'التشتيت هو الاستثناء المجدول.']],
   c:[['لماذا تحتضن الملل؟','لأنه يدرّب عقلك على التركيز.'],['ما استراحة التشتيت؟','أوقات محددة للإنترنت، وخارجها تركيز.']]},
  {title:'قلّل الضحالة',obj:'تحكّم في المهام السطحية',sum:'خطّط يومك بالوقت، وقلّل المهام السطحية، واجعل للعمل نهاية يومية واضحة حتى يرتاح عقلك.',kw:['shallow','schedule','shutdown','الضحالة','جدولة','نهاية اليوم'],
   s:[[1,'فكرة الدرس','المهام السطحية لن تختفي: رسائل، اجتماعات، أوراق. لكن يمكنك أن تحاصرها حتى لا تأكل يومك.'],[1,'خطّط كل دقيقة','في بداية اليوم، قسّم ساعاتك إلى كتل: هذه للعمل العميق، وهذه للرسائل، وهذه للاستراحة. حين تعرف ماذا ستفعل، لا تضيع في التشتت.'],[2,'اسأل: كم يحتاج متدرّب؟','لتعرف إن كانت مهمة سطحية، اسأل: كم من الوقت يحتاج شخص ذكي حديث التخرج ليتعلمها؟ إن كانت قليلا، فهي سطحية.'],[2,'نهاية واضحة','في آخر يوم العمل، راجع ما تبقى، واكتب خطة الغد، ثم أغلق. هذا يسمح لعقلك بالراحة بدل التفكير في العمل طوال المساء.'],[3,'قاعدة البريد','لا ترد على كل رسالة. إن كانت غامضة أو لا تستحق الوقت، يمكنك تجاهلها. أن تكون صعب الوصول قليلا ثمن مقبول للتركيز. ويمكنك أن تطلب من الآخرين أن يكتبوا رسائل أوضح، أو أن تضع شروطا على صفحة تواصلك. هكذا تحمي وقتك دون أن تقطع علاقتك بالناس، وتركّز ردودك على ما يستحق فعلا.'],[3,'طقس الإغلاق','في نهاية اليوم، راجع مهامك واكتب خطة الغد، ثم قل لنفسك: انتهى العمل. هذا يريح عقلك ويجدد طاقته للغد. عقلك يحتاج أن يعرف أن المهام المفتوحة مكتوبة في مكان آمن، وإلا يبقى يفكر فيها طول الليل. طقس الإغلاق يعطيه هذا الأمان، فترتاح بعمق، وتعود في الصباح بطاقة كاملة للعمل العميق.'],[1,'الخلاصة','المهام السطحية ضرورية، لكن لا تجعلها تقود يومك.']],
   kp:['قسّم يومك إلى كتل زمنية','اعرف المهام السطحية وقلّلها','أغلق يوم العمل بطقس واضح'],ex:'كريم كان يرد على البريد كل عشر دقائق. صار يفتحه ثلاث مرات فقط في اليوم، فربح ساعتين للعمل الحقيقي.',
   exo:['خطّط يوم الغد بالكتل الزمنية','حدد مرتين أو ثلاثا فقط للرسائل','جرّب طقس إغلاق العمل الليلة'],
   q:[['كيف تحاصر المهام السطحية؟',['بفعلها فورا','بجدولتها في كتل محددة','بتجاهلها'],1,'الكتل تضعها في مكانها.'],['لماذا طقس نهاية العمل؟',['ليرتاح عقلك في المساء','لتعمل أكثر','لا فائدة'],0,'العقل يحتاج نهاية واضحة.']],
   c:[['ما التخطيط بالكتل؟','تقسيم اليوم إلى أوقات محددة لكل نوع عمل.'],['ما طقس الإغلاق؟','مراجعة اليوم وكتابة خطة الغد ثم التوقف.']]}
 ]});

const LIB_PSY=mk({id:'lib-psymoney',cc:['#2E7D4F','#123A24'],title:'سيكولوجية المال',orig:'The Psychology of Money',author:'مورغان هاوسل',genre:'المال',icon:'chart',
 blurb:'النجاح المالي لا يتعلق بالذكاء أو الحسابات، بل بالسلوك: الصبر، والتواضع، ومعرفة متى تكتفي.',
 one:'طريقة تصرفك مع المال أهم بكثير مما تعرفه عنه.',
 L:[
  {title:'لا أحد مجنون',obj:'لماذا نختلف في قرارات المال',sum:'كل شخص يتخذ قرارات مالية تبدو منطقية بالنسبة لتجربته. من عاش أزمة يرى المال بعيون مختلفة عمّن عاش الرخاء.',kw:['no one is crazy','experience','التجربة','الخبرة'],
   s:[[1,'فكرة الدرس','نستغرب أحيانا قرارات الآخرين المالية. لكن قراراتهم منطقية… بالنسبة لما عاشوه.'],[1,'التجربة تصنع النظرة','من كبر في أزمة يخاف من المخاطرة ويحب الادخار. ومن كبر في زمن الرخاء يرى الاستثمار فرصة دائمة.'],[2,'لماذا يهم هذا؟','لأنك أنت أيضا تتصرف حسب تجربتك، لا حسب الحقيقة كاملة. تجربتك صغيرة مقارنة بكل ما يحدث في العالم.'],[3,'جيلان مختلفان','من عاش تضخما كبيرا في شبابه لا يثق في المال المدّخر، ومن عاش ازدهار السوق يرى الاستثمار سهلا. كلاهما محق بحسب تجربته. لذلك لا تحكم بسرعة على شخص يدّخر كثيرا أو يغامر كثيرا. اسأل: ماذا رأى في حياته؟ هذا السؤال يجعلك أكثر تفهما للآخرين، وأكثر وعيا بالأسباب الحقيقية وراء قراراتك أنت.'],[3,'اسأل نفسك','ما أول تجربة مالية تتذكرها في بيتك؟ كثير من قراراتك اليوم تبدأ من هناك دون أن تشعر. ربما تجد أنك تخاف من الديون لأنك رأيت أهلك يعانون منها، أو تصرف بسرعة لأن المال كان قليلا ثم صار متاحا. فهم هذا لا يعني أنك مخطئ، بل يعطيك فرصة لتختار بوعي بدل أن تتبع ذكرى قديمة.'],[1,'الخلاصة','قبل أن تحكم على قرار مالي، اسأل: ماذا عاش هذا الشخص؟ وقبل أن تقرر أنت، اسأل: هل أنظر من تجربتي فقط؟']],
   kp:['كل قرار مالي يتأثر بتجربة صاحبه','تجربتك الشخصية جزء صغير من الحقيقة','تواضع في أحكامك المالية'],ex:'جدّ عاش سنوات فقر لا يثق في البنوك ويخبّئ ماله في البيت. حفيده يستغرب، لكن الجد يتصرف بمنطق ما عاشه.',
   exo:['اكتب تجربة مالية أثّرت في طريقة تفكيرك','اسأل شخصا من جيل مختلف عن نظرته للمال','اكتب قرارا ماليا اتخذته بدافع تجربة قديمة'],
   q:[['لماذا تختلف قرارات الناس المالية؟',['لأن بعضهم غبي','لأن تجاربهم مختلفة','بسبب الحظ فقط'],1,'التجربة تصنع النظرة.'],['ماذا يطلب منك الدرس؟',['الحكم بسرعة','التواضع وفهم تجربة الآخر','تقليد الأغنياء'],1,'تجربتك ليست كل الحقيقة.']],
   c:[['ما الذي يشكّل نظرتك للمال؟','تجاربك الشخصية.'],['كيف تحكم على قرار مالي؟','بفهم ما عاشه صاحبه أولا.']]},
  {title:'متى تكتفي؟',obj:'أصعب مهارة مالية',sum:'أخطر شيء في المال أن يتحرك الهدف كلما وصلت إليه. معرفة «الكفاية» تحميك من المخاطرة بما تملك من أجل ما لا تحتاج.',kw:['enough','الكفاية','يكفي'],
   s:[[1,'فكرة الدرس','أصعب مهارة مالية ليست الربح، بل أن تعرف متى يكفي.'],[1,'الهدف الذي يهرب','كلما زاد دخلك زادت رغباتك. فتشعر دائما أنك تحتاج أكثر، مهما كسبت.'],[2,'الخطر الحقيقي','حين لا تعرف الكفاية، قد تخاطر بما تملكه وتحتاجه من أجل شيء لا تحتاجه. والسمعة والعائلة والحرية أشياء لا تُعوّض.'],[2,'المقارنة لا تنتهي','دائما سيكون هناك من يملك أكثر منك. إن جعلته مقياسك، لن تشعر بالرضا أبدا.'],[3,'قصة من الكتاب','يذكر الكاتب رجالا أغنياء خسروا كل شيء لأنهم أرادوا المزيد مما لا يحتاجونه، فخاطروا بما كانوا يملكونه ويحتاجونه. المشكلة أن «المزيد» لا خط نهاية له: كلما ارتفع دخلك، ارتفعت توقعاتك معه. ومن لا يعرف متى يكفيه، يخاطر يوما بالأشياء الثمينة فعلا: سمعته، وحريته، وعائلته، من أجل شيء لا يحتاجه.'],[3,'ارسم خط الكفاية','اكتب رقما واضحا لما يكفيك شهريا. كل ما فوقه هدية، لا سباق مع الآخرين. الكفاية ليست رقما واحدا لكل الناس، بل اتفاق مع نفسك. حين تعرف رقمك، تصبح قراراتك أهدأ: لا تقارن نفسك بكل من يملك أكثر، ولا تدخل مخاطرة كبيرة من أجل ربح لا يغيّر حياتك.'],[1,'الخلاصة','حدّد ما يكفيك، واحمِ ما تملك. الرضا ليس كسلا، بل حكمة.']],
   kp:['حدّد معنى الكفاية بالنسبة لك','لا تخاطر بما تحتاج من أجل ما لا تحتاج','المقارنة لا تنتهي'],ex:'تاجر ناجح دخل في مضاربة كبيرة ليصبح «أغنى»، فخسر ما بناه في عشرين سنة. لو عرف الكفاية لعاش مرتاحا.',
   exo:['اكتب ما يكفيك فعلا لتعيش مرتاحا','لاحظ مقارنة مالية أزعجتك هذا الأسبوع','حدد شيئا تملكه لن تخاطر به أبدا'],
   q:[['ما أصعب مهارة مالية حسب الدرس؟',['الربح السريع','معرفة متى يكفي','الحساب'],1,'الكفاية تحميك.'],['لماذا المقارنة خطيرة؟',['لأنها لا تنتهي','لأنها مفيدة','لا خطر فيها'],0,'دائما هناك من يملك أكثر.']],
   c:[['ما الكفاية؟','أن تعرف ما يكفيك فلا تخاطر بما تحتاجه.'],['لماذا الهدف يهرب؟','لأن الرغبات تكبر مع الدخل.']]},
  {title:'سحر الوقت',obj:'الصبر أقوى من الذكاء',sum:'أغلب الثروات الكبيرة جاءت من الاستمرار لفترة طويلة جدا. الوقت يضاعف النتائج، والصبر هو المهارة الأهم.',kw:['compounding','time','patience','الوقت','الصبر','المركبة'],
   s:[[1,'فكرة الدرس','ليس المهم أن تحقق أعلى ربح، بل أن تحقق ربحا جيدا لأطول مدة ممكنة.'],[1,'الوقت يضاعف','المال المستثمر يكبر، ثم يكبر ما كبر منه. مع السنوات يصبح النمو ضخما، حتى لو كانت البداية صغيرة.'],[2,'لماذا لا نصبر؟','لأن النتائج في البداية بطيئة ومملة. والدماغ يحب النتائج السريعة.'],[2,'البقاء أولا','لكي يعمل الوقت لصالحك، يجب أن تبقى في اللعبة: لا ديون خطيرة، ولا مخاطرة تُخرجك تماما.'],[3,'مثال بافيت','معظم ثروة وارن بافيت جاءت بعد سن الستين، ليس لأنه أذكى المستثمرين فقط، بل لأنه بدأ صغيرا جدا واستمر عقودا طويلة. لو بدأ بافيت الاستثمار في الثلاثين وتوقف في الستين، لكانت ثروته جزءا صغيرا جدا مما هي عليه. الدرس أن الوقت هو أقوى عامل في المعادلة، وأنك تحتاج أن تبقى في اللعبة سنوات طويلة دون أن تخرج منها.'],[3,'هامش الأمان','اترك دائما مساحة للخطأ: مدخرات للطوارئ، وتوقعات متواضعة. من يبقى في اللعبة يربح في النهاية. الهامش ليس تشاؤما، بل اعتراف بأن المستقبل غير معروف. من يترك مساحة للخطأ يستطيع أن يتحمل سنة سيئة دون أن يبيع كل شيء في أسوأ وقت، وهذا وحده يصنع فرقا كبيرا في النتيجة.'],[1,'الخلاصة','الصبر والاستمرار يتفوقان على الذكاء والسرعة.']],
   kp:['الربح الجيد لمدة طويلة أفضل من الربح الكبير القصير','الوقت يضاعف النتائج','ابقَ في اللعبة: تجنّب ما يخرجك منها'],ex:'شخصان: الأول يدّخر مبلغا صغيرا من عمر 25، والثاني يبدأ بمبلغ أكبر من عمر 40. في التقاعد يملك الأول غالبا أكثر، بفضل الوقت.',
   exo:['ابدأ ادخارا صغيرا ثابتا هذا الشهر','اكتب خطرا ماليا قد يخرجك من اللعبة وكيف تتجنبه','احسب كم يصبح مبلغ صغير بعد 20 سنة'],
   q:[['ما سر الثروات الكبيرة حسب الدرس؟',['الذكاء','الاستمرار لوقت طويل','الحظ فقط'],1,'الوقت يضاعف.'],['لماذا يجب أن تبقى في اللعبة؟',['ليعمل الوقت لصالحك','لتربح بسرعة','لا يهم'],0,'الخروج يوقف المضاعفة.']],
   c:[['ما أهم مهارة مع المال؟','الصبر والاستمرار.'],['ما معنى ابقَ في اللعبة؟','تجنّب ما قد يُخرجك تماما: ديون ومخاطر كبيرة.']]},
  {title:'الثروة ما لا تراه',obj:'الفرق بين الغنى والمظهر',sum:'الثروة الحقيقية هي المال الذي لم تصرفه. السيارة الفاخرة تُظهر الإنفاق لا الغنى. والحرية في وقتك هي أعظم عائد للمال.',kw:['wealth','rich','freedom','control your time','الثروة','الحرية'],
   s:[[1,'فكرة الدرس','حين ترى شخصا بسيارة فاخرة، فكل ما تعرفه أنه صرف مالا. لا تعرف إن كان غنيا.'],[1,'الثروة مخفية','الثروة هي المال الذي بقي ولم يُصرف: مدخرات واستثمارات لا يراها أحد.'],[2,'الادخار بلا سبب','لا تحتاج سببا محددا لتدّخر. المدخرات تحميك من المفاجآت وتعطيك خيارات.'],[1,'أعظم عائد','أثمن ما يعطيك المال ليس الأشياء، بل الحرية: أن تتحكم في وقتك وتقرر ماذا تفعل ومع من.'],[3,'الثروة مقابل الغنى','الغنى هو الدخل الذي تراه: سيارة وبيت. الثروة هي المال الذي لم يُنفق، ولذلك لا يراها أحد. لذلك قد ترى شخصا بسيطا في مظهره وهو أغنى بكثير ممن يملك سيارة فاخرة بالدين. الثروة الحقيقية هادئة: مدّخرات واستثمارات وخيارات، لا تظهر في الصور لكنها تظهر حين تحتاجها.'],[3,'حرية الوقت','أعظم ما يشتريه المال هو أن تتحكم في وقتك: أن تقول لا لعمل لا تحبه، وأن تختار متى وأين تعمل. يرى الكاتب أن السيطرة على الوقت ترتبط بالسعادة أكثر من الدخل نفسه. حتى مبلغ صغير مدّخر يعطيك حرية صغيرة: أن تنتظر عملا أفضل، أو تأخذ راحة، أو تقول لا لشيء لا يناسبك.'],[1,'الخلاصة','لا تشترِ مظهر الغنى، ابنِ الثروة الحقيقية: حرية لا يراها الناس.']],
   kp:['الإنفاق الظاهر ليس دليلا على الغنى','الثروة هي ما لم تصرفه','الحرية في وقتك أعظم عائد للمال'],ex:'جاران: الأول يغيّر سيارته كل سنتين، والثاني يقود سيارة قديمة. حين فقد الاثنان عملهما، عاش الثاني سنة كاملة دون قلق.',
   exo:['اكتب ماذا تعني لك الحرية المالية','حدد مصروفا للمظهر فقط يمكنك تقليله','ابدأ صندوق طوارئ ولو بمبلغ صغير'],
   q:[['ماذا تخبرك السيارة الفاخرة؟',['أن صاحبها غني','أن صاحبها صرف مالا','لا شيء'],1,'الإنفاق ظاهر، والثروة مخفية.'],['ما أعظم عائد للمال حسب الدرس؟',['الأشياء الفاخرة','التحكم في وقتك','إعجاب الناس'],1,'الحرية هي الكنز.']],
   c:[['ما الثروة الحقيقية؟','المال الذي لم تصرفه.'],['ما أعظم ما يعطيك المال؟','الحرية والتحكم في وقتك.']]}
 ]});

/* ملخّص بأسلوب هامش لأفكار كتاب Atomic Habits (جيمس كلير). كلماتنا نحن، بلا أي نص من الكتاب.
   slides: بطاقات قصيرة. lv: 1 = في كل المستويات (المبسّط)، 2 = المتوسط والمفصّل، 3 = المفصّل فقط. */
const LIB_AH={id:'lib-atomic',month:'2026-12',kind:'idea',cc:['#C9862B','#1E1E22'],title:'العادات الذرّية',orig:'Atomic Habits',author:'جيمس كلير',type:'course',genre:'تطوير الذات',icon:'sprout',lang:'ar',
 blurb:'كيف تبني عادات جيدة وتتخلص من السيئة بتغييرات صغيرة جدا، تتراكم حتى تصنع فرقا كبيرا.',
 one:'لا تحتاج تغييرا كبيرا. تحتاج نظاما صغيرا تكرّره كل يوم.',
 note:'ملخّص بأسلوب هامش لأفكار الكتاب، مكتوب بكلماتنا. ليس نص الكتاب ولا ترجمته. إن أعجبتك الأفكار فالكتاب الكامل يستحق الشراء.',
 sections:[
  {summary:'التحسن الصغير اليومي يتراكم مثل الفائدة المركّبة، ونتائجه تتأخر ثم تظهر فجأة.',quote:'تحسّن صغير كل يوم يصنع فرقا كبيرا مع الوقت.',kw:['1%','one percent','compound','plateau','latent','1 بالمئة','التراكم','مركبة']},
  {summary:'العادات الدائمة تبدأ من الهوية: من تريد أن تكون، لا ماذا تريد أن تحقق.',quote:'كل فعل صغير صوتٌ للشخص الذي تريد أن تكونه.',kw:['identity','identity-based','systems','goals','الهوية','الأنظمة','الأهداف']},
  {summary:'كل عادة تمر بأربع مراحل: إشارة، رغبة، استجابة، مكافأة. ومنها تخرج القوانين الأربعة.',quote:'افهم الحلقة، تتحكم في العادة.',kw:['cue','craving','response','reward','habit loop','الإشارة','الرغبة','الاستجابة','المكافأة']},
  {summary:'القانون الأول: اجعل إشارة العادة واضحة بنيّة محددة، وربطها بعادة قائمة، وتهيئة المكان.',quote:'حين تكون الإشارة أمام عينيك، يصبح الفعل أسهل.',kw:['make it obvious','implementation intention','habit stacking','environment','واضحة','تكديس','البيئة']},
  {summary:'القانون الثاني: اجعل العادة جذابة بربطها بشيء تحبه وبالناس الذين يفعلونها.',quote:'نحن نقلّد من حولنا أكثر مما نظن.',kw:['make it attractive','temptation bundling','dopamine','tribe','جذابة','الدوبامين','الجماعة']},
  {summary:'القانون الثالث: اجعل العادة سهلة، قلّل الخطوات، وابدأ بنسخة دقيقتين.',quote:'ابدأ صغيرا جدا حتى لا تجد عذرا.',kw:['make it easy','friction','two-minute rule','two minutes','سهلة','دقيقتين','الاحتكاك']},
  {summary:'القانون الرابع: اجعل العادة مُرضية بمكافأة فورية، وتتبّعها، ولا تفوّتها مرتين متتاليتين.',quote:'ما يُكافَأ يتكرّر.',kw:['make it satisfying','habit tracker','never miss twice','immediate','مرضية','التتبع','مرتين']}
 ],
 list:[
  {title:'سحر ⁦1%⁩',part:0,minutes:4,objective:'لماذا التغيير الصغير أقوى مما تظن'},
  {title:'من تريد أن تكون؟',part:1,minutes:4,objective:'ابنِ عادتك على هويتك لا على هدفك'},
  {title:'كيف تعمل أي عادة',part:2,minutes:4,objective:'الحلقة ذات المراحل الأربع'},
  {title:'اجعلها واضحة',part:3,minutes:5,objective:'النية المحددة وربط العادات والمكان'},
  {title:'اجعلها جذابة',part:4,minutes:4,objective:'اربطها بما تحب وبمن تحب'},
  {title:'اجعلها سهلة',part:5,minutes:5,objective:'قاعدة الدقيقتين وتقليل الخطوات'},
  {title:'اجعلها مُرضية',part:6,minutes:5,objective:'المكافأة الفورية وتتبّع العادة'}
 ],
 items:[
  {slides:[
    {lv:1,h:'فكرة الدرس',t:'لا تحتاج قفزة كبيرة لتتغيّر. تحسّن صغير جدا، تكرّره كل يوم، يكفي.'},
    {lv:1,h:'الحساب البسيط',t:'لو تحسّنت قليلا كل يوم لمدة سنة، ستصل إلى مستوى أعلى بكثير مما بدأت منه. ولو تراجعت قليلا كل يوم، ستنزل تقريبا إلى الصفر.'},
    {lv:2,t:'العادات تعمل مثل الفائدة المركّبة في المال: كل يوم يُبنى على اليوم الذي قبله. لذلك لا تحكم على عادتك بيوم واحد.'},
    {lv:2,h:'لماذا نستسلم؟',t:'في البداية لا ترى أي نتيجة. تشعر أنك تعمل بلا فائدة. هذا طبيعي: النتائج مخزّنة، وتظهر متأخرة ثم دفعة واحدة.'},
    {lv:3,t:'تخيّل مكعب ثلج في غرفة باردة. ترفع الحرارة درجة بعد درجة ولا يحدث شيء… ثم عند درجة معيّنة يبدأ بالذوبان. الدرجات السابقة لم تضِع، كانت تتراكم. وهذا يعني أن أهم شيء في البداية هو ألا تتوقف. التحسن الحقيقي لا يظهر في الأيام الأولى، لكن كل يوم تلتزم فيه يضيف طبقة جديدة. ومن يفهم هذا يصبح أصبر على نفسه، وأكثر ثقة بأن الجهد لا يضيع.'},
    {lv:3,h:'هضبة الإحباط',t:'بين ما تتوقعه وما تراه فعلا توجد مسافة يسميها الكاتب «وادي الإحباط». أكثر الناس يتوقفون فيه، قبل لحظة ظهور النتائج بقليل. الكاتب يقول إن معظم الناس يتوقعون أن يكون التقدم خطا مستقيما، لكن الحقيقة أنه منحنى بطيء ثم سريع. لذلك الحكم على عادة بعد أسبوعين ظلم لها. أعطها وقتا كافيا لتعبر الوادي.'},
    {lv:1,h:'الخلاصة',t:'ركّز على الاتجاه لا على النتيجة اليوم. هل عاداتك الحالية تأخذك إلى الأمام أم إلى الخلف؟'}
   ],
   content:'تحسن صغير يومي يتراكم مثل الفائدة المركبة. النتائج تتأخر ثم تظهر دفعة واحدة، فلا تحكم على عادتك بيوم واحد. ركّز على الاتجاه.',
   key_points:['تحسّن صغير يومي يتراكم إلى فرق كبير','النتائج تتأخر، وهذا طبيعي','انظر إلى اتجاه عاداتك لا إلى نتيجة اليوم'],
   example:'سعيد قرّر قراءة صفحتين فقط كل ليلة. بعد شهر لم يلاحظ شيئا، لكن بعد سنة كان قد أنهى أكثر من عشرة كتب.',
   exercise:'اختر عادة صغيرة جدا وكرّرها اليوم.',
   exercise_options:['اقرأ صفحتين قبل النوم','امشِ 5 دقائق بعد الغداء','اكتب 3 أشياء أنجزتها اليوم','رتّب مكتبك دقيقتين'],
   quiz:[
    {q:'لماذا لا نرى نتيجة العادة في الأيام الأولى؟',options:['لأن العادة خاطئة','لأن النتائج تتراكم وتظهر متأخرة','لأننا نحتاج عادة أكبر'],answer:1,why:'التحسن الصغير يتخزّن ويظهر لاحقا، مثل الثلج الذي يذوب فجأة.'},
    {q:'ماذا يحدث إذا تراجعت قليلا كل يوم لمدة سنة؟',options:['لا شيء يذكر','تتراجع كثيرا مع الوقت','تبقى في نفس المكان'],answer:1,why:'التراجع الصغير يتراكم أيضا، تماما مثل التحسن.'},
    {q:'على ماذا تركّز حسب هذا الدرس؟',options:['على نتيجة اليوم','على الاتجاه الذي تأخذك إليه عاداتك','على المقارنة بالآخرين'],answer:1,why:'الاتجاه أهم من النتيجة الآنية.'}
   ],
   cards:[{front:'لماذا التغيير الصغير قوي؟',back:'لأنه يتراكم يوما بعد يوم مثل الفائدة المركبة.'},{front:'ماذا تفعل حين لا ترى نتيجة؟',back:'تتذكر أن النتائج تتأخر، وتستمر في الاتجاه الصحيح.'}]},

  {slides:[
    {lv:1,h:'فكرة الدرس',t:'أغلب الناس يبدؤون بالسؤال: ماذا أريد أن أحقق؟ الأقوى أن تسأل: من أريد أن أكون؟'},
    {lv:2,h:'الأهداف لا تكفي',t:'الفائز والخاسر في أي سباق لهما نفس الهدف: الفوز. الفرق ليس في الهدف، بل في النظام الذي يتبعه كل واحد يوميا.'},
    {lv:3,t:'والهدف لحظة واحدة: بعد أن تصل إليه قد ترجع لعاداتك القديمة. أما النظام فيستمر بعد الهدف. لذلك اسأل نفسك قبل كل عادة: ما نوع الشخص الذي يفعل هذا؟ «أنا شخص يقرأ»، «أنا شخص يهتم بصحته». حين تتبنى الهوية، تصبح العادة نتيجة طبيعية لها، وليس قرارا تجاهد لاتخاذه كل يوم.'},
    {lv:1,h:'العادة صوت',t:'كل مرة تفعل فيها العادة، كأنك تعطي صوتا للشخص الذي تريد أن تكونه. لا تحتاج كل الأصوات، تحتاج الأغلبية.'},
    {lv:2,h:'غيّر الجملة',t:'بدل «أحاول أن أترك التدخين» قل «أنا لا أدخّن». وبدل «أريد أن أقرأ» قل «أنا قارئ». الجملة الثانية تغيّر قرارك في اللحظة.'},
    {lv:3,h:'ثلاث طبقات للتغيير',t:'يمكن أن تغيّر النتائج (ماذا تحقق)، أو العمليات (ماذا تفعل)، أو الهوية (بماذا تؤمن). التغيير الأعمق والأطول عمرا يبدأ من الطبقة الثالثة. من يريد أن يجري ماراثون يركّز على النتيجة، ومن يريد أن يصبح عدّاء يركّز على الهوية. الأول يتوقف بعد السباق، والثاني يستمر لأن الجري صار جزءا منه. هذا هو الفرق بين تغيير مؤقت وتغيير دائم.'},
    {lv:1,h:'خطوتان',t:'1. قرّر من تريد أن تكون. 2. أثبت ذلك لنفسك بانتصارات صغيرة كل يوم.'}
   ],
   content:'ابنِ عاداتك على الهوية لا على الأهداف. الأنظمة اليومية تصنع الفرق. كل فعل صغير صوت للشخص الذي تريد أن تكونه.',
   key_points:['اسأل من تريد أن تكون، لا ماذا تريد أن تحقق','النظام اليومي أهم من الهدف','كل فعل صغير دليل على هويتك الجديدة'],
   example:'ليلى لم تقل «أريد أن أخسر 5 كيلو». قالت «أنا شخص يتحرك كل يوم»، فصارت تصعد الدرج بدل المصعد دون تفكير.',
   exercise:'اكتب الهوية التي تريدها، ثم فعلا صغيرا يثبتها اليوم.',
   exercise_options:['اكتب: «أنا شخص…» ثم فعلا واحدا يثبتها','غيّر جملة «أحاول» إلى «أنا» في عادة واحدة','اختر انتصارا صغيرا اليوم يناسب هويتك الجديدة'],
   quiz:[
    {q:'ما الفرق بين الفائز والخاسر حسب الدرس؟',options:['الهدف','النظام اليومي','الحظ'],answer:1,why:'لهما نفس الهدف، والفرق في النظام.'},
    {q:'أي جملة تبني الهوية؟',options:['أحاول أن أقرأ أكثر','أنا قارئ','سأقرأ يوما ما'],answer:1,why:'الجملة التي تصف من أنت تغيّر قرارك في اللحظة.'},
    {q:'كيف تثبت هويتك الجديدة؟',options:['بقرار كبير مرة واحدة','بانتصارات صغيرة متكررة','بانتظار الحماس'],answer:1,why:'كل فعل صغير صوت لهويتك.'}
   ],
   cards:[{front:'بماذا تبدأ العادة الدائمة؟',back:'بالهوية: من تريد أن تكون.'},{front:'لماذا النظام أهم من الهدف؟',back:'لأن الكل له نفس الهدف، والنظام هو ما يصنع الفرق ويستمر بعد الهدف.'}]},

  {slides:[
    {lv:1,h:'فكرة الدرس',t:'كل عادة، جيدة أو سيئة، تمر بنفس الحلقة ذات المراحل الأربع.'},
    {lv:1,h:'1. الإشارة',t:'شيء يلفت انتباهك: إشعار في الهاتف، رائحة، وقت معيّن، أو شعور بالملل.'},
    {lv:1,h:'2. الرغبة',t:'أنت لا تريد الهاتف نفسه، تريد الإحساس الذي يعطيك: التسلية، الراحة، الشعور بأنك لست وحدك.'},
    {lv:1,h:'3. الاستجابة',t:'الفعل نفسه: تفتح التطبيق، تأكل الحلوى، تبدأ القراءة.'},
    {lv:1,h:'4. المكافأة',t:'الإحساس الذي حصلت عليه. دماغك يسجّله ويقول: «لنكرّر هذا في المرة القادمة».'},
    {lv:2,h:'القوانين الأربعة',t:'لكل مرحلة قانون: اجعلها واضحة، جذابة، سهلة، مُرضية. ولترك عادة سيئة اعكس القوانين: مخفية، منفّرة، صعبة، غير مُرضية.'},
    {lv:3,h:'مثال من الحياة',t:'رنين الهاتف إشارة، الفضول رغبة، فتح الرسالة استجابة، ومعرفة المحتوى مكافأة. حين ترى الحلقة بوضوح، تعرف أين تتدخل. والقوانين الأربعة تأتي من هذه المراحل: اجعل الإشارة واضحة، والرغبة جذابة، والاستجابة سهلة، والمكافأة مُرضية. ولكسر عادة سيئة تقلب القوانين: اجعلها خفية، غير جذابة، صعبة، وغير مُرضية.'},
    {lv:3,t:'هذه الحلقة تعمل غالبا دون أن تنتبه. مجرد ملاحظتها، وتسمية كل مرحلة بصوت داخلي، يعطيك فرصة للتحكم فيها. جرّب أن تراقب عادة واحدة اليوم بهذه الحلقة: ما الذي أطلقها؟ ماذا كنت تريد فعلا؟ ماذا فعلت؟ وماذا حصلت؟ هذا الوعي وحده يغيّر الكثير، لأنك تتوقف عن التصرف بشكل آلي.'}
   ],
   content:'كل عادة تمر بأربع مراحل: إشارة، رغبة، استجابة، مكافأة. لكل مرحلة قانون: واضحة، جذابة، سهلة، مرضية. ولترك عادة سيئة اعكسها.',
   key_points:['الإشارة ← الرغبة ← الاستجابة ← المكافأة','القوانين الأربعة: واضحة، جذابة، سهلة، مُرضية','لترك عادة سيئة: اعكس القوانين'],
   example:'عند الملل (إشارة) تريد التسلية (رغبة)، فتفتح الهاتف (استجابة)، وتضحك قليلا (مكافأة). وهكذا تتكرر الحلقة كل يوم.',
   exercise:'راقب عادة واحدة اليوم وسمِّ مراحلها الأربع.',
   exercise_options:['اكتب مراحل عادة فتح الهاتف عندك','اكتب مراحل عادة جيدة تحبها','لاحظ إشارة واحدة تدفعك لعادة سيئة'],
   quiz:[
    {q:'ما ترتيب الحلقة الصحيح؟',options:['رغبة، إشارة، مكافأة، استجابة','إشارة، رغبة، استجابة، مكافأة','استجابة، إشارة، رغبة، مكافأة'],answer:1,why:'الإشارة تولّد الرغبة، ثم الفعل، ثم المكافأة.'},
    {q:'ماذا تريد فعلا حين تفتح الهاتف؟',options:['الجهاز نفسه','الإحساس الذي يعطيك','لا شيء'],answer:1,why:'الرغبة في الإحساس لا في الشيء.'},
    {q:'كيف تترك عادة سيئة؟',options:['بقوة الإرادة فقط','بعكس القوانين الأربعة','بتجاهلها'],answer:1,why:'اجعلها مخفية، منفّرة، صعبة، وغير مُرضية.'}
   ],
   cards:[{front:'ما مراحل العادة الأربع؟',back:'إشارة، رغبة، استجابة، مكافأة.'},{front:'ما القوانين الأربعة؟',back:'اجعلها واضحة، جذابة، سهلة، مُرضية.'}]},

  {slides:[
    {lv:1,h:'فكرة الدرس',t:'كثير من العادات لا تحدث لأننا ننسى، أو لأننا لم نقرر متى وأين بالضبط.'},
    {lv:1,h:'النية المحددة',t:'لا تقل «سأقرأ أكثر». قل: «سأقرأ 10 دقائق، الساعة 9 ليلا، في سريري».'},
    {lv:1,h:'اربطها بعادة قائمة',t:'اختر شيئا تفعله كل يوم دون تفكير، وألصق به العادة الجديدة: «بعد أن أشرب قهوة الصباح، أكتب هدف اليوم».'},
    {lv:2,h:'المكان يقرّر عنك',t:'نحن نختار غالبا ما هو أمام أعيننا. ضع الكتاب على الوسادة، والفاكهة على الطاولة، وقنينة الماء بجانب الحاسوب.'},
    {lv:3,t:'مكان واحد لعادة واحدة يساعد كثيرا: كرسي للقراءة فقط، طاولة للعمل فقط. الدماغ يربط المكان بالفعل. السر أن العادة الجديدة تستعير قوة العادة القديمة: أنت لا تحتاج أن تتذكر، لأن القهوة تذكّرك. ومع الوقت تتكوّن سلسلة كاملة من العادات المتتالية، كل واحدة تقود إلى التي بعدها بشكل طبيعي.'},
    {lv:3,h:'صيغة الربط',t:'«بعد [عادتي الحالية]، سأفعل [عادتي الجديدة]». مثال: بعد أن أصبّ قهوة الصباح، سأكتب ثلاثة أشياء أنا ممتن لها. البيئة أقوى من الإرادة. إن أردت أن تشرب ماء أكثر ضع القنينة أمامك، وإن أردت أن تقرأ ضع الكتاب على الطاولة لا في الدرج. ما تراه كل يوم هو ما تفعله غالبا، فصمّم مكانك لصالحك.'},
    {lv:2,h:'والعكس للعادات السيئة',t:'أخفِ الإشارة: أبعِد الهاتف عن السرير، ولا تُبقِ الحلوى في المطبخ. ما لا تراه، تفكر فيه أقل.'}
   ],
   content:'اجعل العادة واضحة: حدّد متى وأين، اربطها بعادة قائمة، ورتّب المكان ليذكّرك بها. وأخفِ إشارات العادات السيئة.',
   key_points:['حدّد الوقت والمكان: «سأفعل كذا، الساعة كذا، في مكان كذا»','اربط العادة الجديدة بعادة قائمة','اجعل إشارة العادة الجيدة أمامك، وأخفِ إشارة السيئة'],
   example:'مريم وضعت سجادة الرياضة مفروشة بجانب السرير. صباحا لم تحتج أن تتذكر، السجادة ذكّرتها.',
   exercise:'اكتب نيّة محددة واحدة، أو رتّب مكانا واحدا اليوم.',
   exercise_options:['اكتب: «بعد أن [عادة قائمة] سأ[عادة جديدة]»','ضع شيئا يذكّرك بعادة جيدة أمام عينيك','أبعِد الهاتف عن السرير الليلة','حدّد وقتا ومكانا لعادة تريدها'],
   quiz:[
    {q:'أي نية أوضح؟',options:['سأتمرن أكثر','سأمشي 10 دقائق بعد العشاء أمام البيت','سأحاول أن أتحرك'],answer:1,why:'الوقت والمكان المحددان يجعلان العادة واضحة.'},
    {q:'ما معنى ربط العادات؟',options:['فعل عادتين في نفس الوقت','إلصاق عادة جديدة بعادة تفعلها يوميا','ترك عادة لأجل أخرى'],answer:1,why:'العادة القائمة تصبح إشارة للجديدة.'},
    {q:'كيف تساعد البيئة على ترك عادة سيئة؟',options:['بإخفاء إشارتها','بوضعها أمامك','لا علاقة للبيئة'],answer:0,why:'ما لا تراه تفكر فيه أقل.'}
   ],
   cards:[{front:'صيغة النية المحددة؟',back:'سأفعل [العادة] في [الوقت] في [المكان].'},{front:'صيغة ربط العادات؟',back:'بعد أن [عادة قائمة]، سأ[عادة جديدة].'}]},

  {slides:[
    {lv:1,h:'فكرة الدرس',t:'كلما كانت العادة أكثر جاذبية، زادت فرصة أن تفعلها. الدماغ يتحرك نحو ما يتوقع أن يفرحه.'},
    {lv:1,h:'اربطها بما تحب',t:'اجمع شيئا تحتاجه مع شيء تحبه: «أسمع البودكاست المفضل فقط وأنا أمشي».'},
    {lv:2,h:'الصيغة الكاملة',t:'بعد [عادة قائمة] أفعل [ما أحتاجه]، وبعد [ما أحتاجه] أحصل على [ما أحبه].'},
    {lv:1,h:'الناس من حولك',t:'نحن نقلّد من حولنا: العائلة، الأصدقاء، والمجموعة التي نحب أن ننتمي إليها. ادخل وسطا تكون فيه عادتك الجديدة شيئا عاديا.'},
    {lv:3,t:'إن كنت تريد القراءة، ابحث عن نادي قراءة أو مجموعة تشارك فيها ما قرأت. حين يفعل الكل الشيء، يصبح سهلا عليك. ويمكنك أن تربط العادة الصعبة بشيء تحبه: «أستمع إلى البودكاست المفضل فقط وأنا أمشي». هكذا يصبح انتظار المتعة دافعا للعادة نفسها، ويتحول الواجب إلى شيء تنتظره.'},
    {lv:3,h:'أعد صياغة العبء',t:'بدل أن تقول «عليّ أن أتمرن»، قل «أستطيع أن أتمرن». تغيير كلمة واحدة يحول العادة من واجب ثقيل إلى فرصة. وانضم إلى مجموعة يكون فيها سلوكك المرغوب هو الأمر العادي. حين يقرأ كل من حولك، تصبح القراءة طبيعية. نحن نميل بقوة إلى ما يفعله الناس الذين نحبهم ونريد أن ننتمي إليهم.'},
    {lv:2,h:'غيّر نظرتك',t:'بدل «يجب أن أذهب للرياضة» قل «أستطيع أن أقوّي جسدي اليوم». نفس الفعل، لكن بإحساس فرصة لا عبء.'}
   ],
   content:'اجعل العادة جذابة: اربطها بشيء تحبه، ادخل وسطا يفعلها، وغيّر نظرتك من «يجب» إلى «أستطيع».',
   key_points:['اربط ما تحتاجه بما تحبه','الوسط الذي تعيش فيه يصنع عاداتك','قل «أستطيع» بدل «يجب»'],
   example:'يوسف لا يشرب قهوته المفضلة إلا بعد أن يراجع دروسه 15 دقيقة. صارت المراجعة مرتبطة بشيء ينتظره.',
   exercise:'اجعل عادة واحدة أكثر جاذبية اليوم.',
   exercise_options:['اربط عادة ثقيلة بشيء تحبه','ابحث عن شخص أو مجموعة تشاركك العادة','أعد صياغة «يجب» إلى «أستطيع» في عادة واحدة'],
   quiz:[
    {q:'ما فكرة الربط بالمحبوب؟',options:['تفعل ما تحب فقط','تجمع ما تحتاجه مع ما تحبه','تكافئ نفسك بعد شهر'],answer:1,why:'الشيء المحبوب يجعل العادة الثقيلة جذابة.'},
    {q:'لماذا الوسط مهم؟',options:['لأننا نقلّد من حولنا','لأنه يراقبنا','ليس مهما'],answer:0,why:'نتبنّى عادات المجموعة التي ننتمي إليها.'},
    {q:'أي جملة تجعل العادة أجذب؟',options:['يجب أن أقرأ','أستطيع أن أتعلم شيئا جديدا اليوم','لا مفر من القراءة'],answer:1,why:'الفرصة أجذب من العبء.'}
   ],
   cards:[{front:'ما الربط بالمحبوب؟',back:'تسمح لنفسك بشيء تحبه فقط أثناء أو بعد عادة تحتاجها.'},{front:'كيف يساعدك الوسط؟',back:'حين تكون العادة شيئا عاديا عند من حولك، تفعلها بسهولة.'}]},

  {slides:[
    {lv:1,h:'فكرة الدرس',t:'لا تحتاج حماسا أكبر. تحتاج أن تجعل العادة سهلة لدرجة أنك لا تجد عذرا.'},
    {lv:1,h:'قاعدة الدقيقتين',t:'اختصر أي عادة جديدة في نسخة تأخذ دقيقتين فقط: «أقرأ كتابا» تصبح «أقرأ صفحة». «أتمرن» تصبح «ألبس حذاء الرياضة».'},
    {lv:2,h:'لماذا تنجح؟',t:'الهدف في البداية ليس النتيجة، بل أن تحضر كل يوم. عادة لا تبدأ لا يمكن تحسينها. ابدأ صغيرا، ثم كبّرها.'},
    {lv:1,h:'قلّل الخطوات',t:'كل خطوة زائدة بينك وبين العادة تنقص احتمال أن تفعلها. جهّز ملابس الرياضة من الليل، وافتح الكتاب على الصفحة.'},
    {lv:3,t:'وزِد الخطوات أمام العادة السيئة: احذف التطبيق من الشاشة الرئيسية، أو سجّل الخروج بعد كل استعمال. كل خطوة إضافية فرصة للتراجع. قاعدة الدقيقتين لا تعني أن تتوقف بعد دقيقتين، بل أن تجعل البداية سهلة جدا. لأن أصعب جزء في أي عادة هو أن تبدأ. وبعد أن تبدأ، غالبا تكمل أكثر مما خططت دون أن تشعر.'},
    {lv:3,h:'قلّل الاحتكاك',t:'جهّز ملابس الرياضة من الليلة السابقة، وضع الكتاب على الوسادة، واحذف تطبيق التشتت من الشاشة الأولى. كل خطوة أقل تعني احتمالا أكبر. والعكس صحيح: لتترك عادة سيئة زد الخطوات. أخرج التلفاز من الغرفة، أو اترك الهاتف في غرفة أخرى وقت النوم. كل خطوة إضافية تعطيك لحظة تفكير قبل أن تستسلم للعادة القديمة.'},
    {lv:2,h:'الكثرة قبل الكمال',t:'التكرار يبني العادة أكثر من التخطيط الطويل. عشر محاولات ناقصة أفضل من خطة كاملة لم تبدأ.'}
   ],
   content:'اجعل العادة سهلة: ابدأ بنسخة دقيقتين، قلّل الخطوات أمام العادة الجيدة وزِدها أمام السيئة، وكرّر قبل أن تبحث عن الكمال.',
   key_points:['ابدأ بنسخة دقيقتين من العادة','قلّل الخطوات أمام الجيدة وزِدها أمام السيئة','التكرار أهم من الخطة الكاملة'],
   example:'كريم أراد أن يكتب يوميا. بدأ بجملة واحدة فقط كل صباح. بعد أسبوعين صارت الجملة فقرة، ثم صفحة.',
   exercise:'طبّق قاعدة الدقيقتين على عادة واحدة اليوم.',
   exercise_options:['اقرأ صفحة واحدة فقط','جهّز ما تحتاجه لعادة الغد من الليلة','احذف تطبيقا مشتّتا من الشاشة الرئيسية','افعل عادة واحدة لمدة دقيقتين فقط'],
   quiz:[
    {q:'ما قاعدة الدقيقتين؟',options:['تمرن دقيقتين فقط طوال حياتك','ابدأ بنسخة من العادة تأخذ دقيقتين','انتظر دقيقتين قبل أي عادة'],answer:1,why:'النسخة الصغيرة تجعل البداية سهلة، ثم تكبر.'},
    {q:'كيف تصعّب عادة سيئة؟',options:['بإضافة خطوات أمامها','بالتفكير فيها كثيرا','بتجاهلها'],answer:0,why:'كل خطوة إضافية تقلل احتمال فعلها.'},
    {q:'ما الأهم في البداية؟',options:['النتيجة الكبيرة','الحضور كل يوم','الخطة الكاملة'],answer:1,why:'عادة لا تبدأ لا يمكن تحسينها.'}
   ],
   cards:[{front:'ما قاعدة الدقيقتين؟',back:'اختصر أي عادة جديدة في نسخة تأخذ دقيقتين، ثم كبّرها.'},{front:'كيف تجعل العادة الجيدة سهلة؟',back:'قلّل الخطوات بينك وبينها وجهّز ما تحتاجه مسبقا.'}]},

  {slides:[
    {lv:1,h:'فكرة الدرس',t:'نكرّر ما يعطينا إحساسا جيدا فورا. المشكلة: كثير من العادات الجيدة تعطي نتيجتها بعد وقت طويل.'},
    {lv:1,h:'مكافأة فورية',t:'أعطِ نفسك مكافأة صغيرة مباشرة بعد العادة الجيدة: علامة على ورقة، أو مبلغ صغير في حصّالة لشيء تحبه.'},
    {lv:1,h:'تتبّع العادة',t:'ضع علامة كل يوم تفعل فيه العادة. رؤية السلسلة تكبر تعطيك متعة، وتذكّرك ألا تقطعها.'},
    {lv:2,h:'لا تفوّتها مرتين',t:'كلنا نفوّت يوما. المهم ألا يصبح يومين. يوم واحد صدفة، يومان بداية عادة جديدة سيئة.'},
    {lv:3,t:'وللعادة السيئة اجعلها مؤلمة فورا: اتفق مع صديق أن تدفع له مبلغا صغيرا كل مرة تفعلها. حين يكون للفعل ثمن فوري، تفكر مرتين. المشكلة أن العادات الجيدة مكافأتها متأخرة، والسيئة مكافأتها فورية. لذلك أضف مكافأة صغيرة فورية للعادة الجيدة: علامة في جدول، أو تحويل مبلغ صغير لحساب «الحلم». هكذا يشعر عقلك بالنجاح الآن.'},
    {lv:3,h:'لا تفوّتها مرتين',t:'الخطأ مرة واحدة حادث عادي. الخطأ مرتين بداية عادة جديدة. حين تنقطع، ارجع فورا ولو بنسخة صغيرة جدا. والتتبّع نفسه مكافأة: رؤية سلسلة الأيام المتصلة تعطيك رغبة في عدم قطعها. لكن لا تجعل الجدول هدفا بحد ذاته. المهم هو العادة، والتتبع مجرد أداة تساعدك على الاستمرار.'},
    {lv:1,h:'الخلاصة الكاملة',t:'واضحة، جذابة، سهلة، مُرضية. أربعة أسئلة تسألها لأي عادة. وتذكّر: التغيير الصغير، مع الوقت، يصبح كبيرا.'}
   ],
   content:'اجعل العادة مرضية: مكافأة فورية، تتبّع يومي، ولا تفوّتها مرتين. واجعل للعادة السيئة ثمنا فوريا.',
   key_points:['أضف مكافأة فورية صغيرة بعد العادة','تتبّع العادة ولا تقطع السلسلة','لا تفوّتها مرتين متتاليتين'],
   example:'سلمى تضع علامة خضراء في رزنامة على باب الثلاجة كل يوم تمشي فيه. بعد 20 علامة لم تعد تريد قطع السلسلة.',
   exercise:'أضف مكافأة أو أداة تتبّع لعادة واحدة اليوم.',
   exercise_options:['ارسم جدولا صغيرا وضع أول علامة اليوم','اختر مكافأة فورية صغيرة بعد عادتك','اتفق مع صديق على «ثمن» عادة سيئة','إن فوّتّ عادة أمس، افعلها اليوم ولو دقيقتين'],
   quiz:[
    {q:'لماذا يصعب الاستمرار في العادات الجيدة؟',options:['لأن نتيجتها متأخرة','لأنها سيئة','لأنها طويلة'],answer:0,why:'الدماغ يحب المكافأة الفورية.'},
    {q:'ما قاعدة «لا تفوّتها مرتين»؟',options:['لا تفوّت أي يوم أبدا','يوم واحد مقبول، يومان لا','فوّت يومين ثم ارجع'],answer:1,why:'يومان متتاليان بداية عادة جديدة.'},
    {q:'ما الأسئلة الأربعة لأي عادة؟',options:['متى، أين، كيف، لماذا','واضحة، جذابة، سهلة، مُرضية','كبيرة، صعبة، طويلة، مكلفة'],answer:1,why:'هي القوانين الأربعة.'}
   ],
   cards:[{front:'كيف تجعل العادة مُرضية؟',back:'مكافأة فورية صغيرة، وتتبّع يومي ترى فيه السلسلة.'},{front:'ماذا تفعل إذا فوّتّ يوما؟',back:'ارجع في اليوم التالي، ولو بنسخة دقيقتين. لا تفوّتها مرتين.'}]}
 ]};


/* ---------- ready library ---------- */
/* قصص مشهورة بأسلوب هامش: نحكيها بكلماتنا مشهدا مشهدا، بلا نص الكتاب. */
const NOTE_S='قصة محكية بأسلوب هامش، بكلماتنا. ليست نص الرواية ولا ترجمتها. إن أعجبتك، فالرواية الكاملة تستحق القراءة.';
const LIB_ALCH={id:'lib-alchemist',month:'2026-12',kind:'idea',lang:'ar',type:'story',title:'الخيميائي',orig:'The Alchemist',author:'باولو كويلو',genre:'روايات',icon:'compass',cc:['#3F6DB3','#1E3A7B'],note:NOTE_S,
 blurb:'راعي غنم شاب يحلم مرتين نفس الحلم: كنز ينتظره عند أهرامات مصر. فيترك كل شيء ويسافر ليعرف هل الحلم حقيقة.',
 one:'رحلة راعٍ يتبع حلمه من إسبانيا إلى الصحراء.',
 chars:[{name:'سانتياغو',role:'الراعي',desc:'شاب أندلسي ترك الدراسة ليرعى الغنم ويرى العالم.',first_scene:0},{name:'الملك العجوز',role:'رجل غامض',desc:'شيخ يظهر فجأة ويعرف عن سانتياغو أشياء لم يخبر بها أحدا.',first_scene:1},{name:'تاجر البلّور',role:'صاحب دكان',desc:'رجل طيب في طنجة، يخاف أن يحقق حلمه حتى لا يفقده.',first_scene:2},{name:'فاطمة',role:'فتاة الواحة',desc:'فتاة من الصحراء تفهم معنى الانتظار.',first_scene:3},{name:'الخيميائي',role:'الحكيم',desc:'رجل يعرف لغة الصحراء ويعلّم بالأفعال لا بالكلام.',first_scene:3}],
 sections:[{summary:'سانتياغو يرعى غنمه ويحلم بكنز عند الأهرامات.'},{summary:'لقاء الملك العجوز وفكرة «الأسطورة الشخصية».'},{summary:'طنجة: يُسرق ماله فيعمل عند تاجر البلّور.'},{summary:'القافلة والواحة: فاطمة والخيميائي.'},{summary:'الطريق الأخير إلى الأهرامات.'}],
 list:[{title:'الحلم الذي تكرّر',part:0,minutes:4},{title:'ملك في ساحة صغيرة',part:1,minutes:4},{title:'طنجة ودكان البلّور',part:2,minutes:5},{title:'واحة في قلب الصحراء',part:3,minutes:5},{title:'عند الأهرامات',part:4,minutes:5}],
 items:[
  {short:'سانتياغو راعٍ شاب في الأندلس، ترك الدراسة ليرى العالم. رأى مرتين نفس الحلم: كنز ينتظره عند أهرامات مصر.\nقالت له مفسّرة الأحلام: اذهب إلى الأهرامات. فضحك وظن أن الأمر انتهى.',deep:'وراء المشهد: الحلم المتكرر هو أول «علامة» في الرواية. كويلو يبدأ بشاب عنده حياة مريحة نسبيا، ليطرح السؤال الكبير: هل نكتفي بما نعرف، أم نخاطر من أجل ما نتمنى؟\nلاحظ أيضا أن سانتياغو اختار أن يكون راعيا لأنه يريد السفر، لا لأنه مجبر. هو إذن يتبع حلما صغيرا من قبل، لكن الحلم الكبير يطلب منه شجاعة أكبر.\nوضحكه من المفسّرة يكشف شيئا فينا جميعا: نحب أن نسمع أن حلمنا ممكن، لكننا نتردد حين يطلب منا الحلم أن نتحرك فعلا.',text:'كان سانتياغو راعيا شابا في الأندلس. ترك المدرسة التي أرادها له أبوه، لأنه كان يريد شيئا واحدا: أن يرى العالم. فاشترى قطيعا صغيرا، وصار يتنقل به من قرية إلى قرية.\nفي ليلة، نام تحت شجرة جمّيز كبيرة نبتت داخل كنيسة قديمة مهجورة. ورأى حلما غريبا: طفل يمسك يده ويأخذه إلى أهرامات مصر، ويقول له: «هنا ستجد كنزا». ثم يستيقظ قبل أن يعرف المكان بالضبط.\nكان قد رأى الحلم نفسه من قبل. مرتين.\nذهب إلى عجوز تفسّر الأحلام، فقالت له بجدية: الحلم واضح، اذهب إلى الأهرامات. وطلبت عُشر الكنز أجرا. ضحك سانتياغو في نفسه وخرج، وهو يظن أن الأمر انتهى هنا.',hook:'لكن رجلا غريبا كان ينتظره في الساحة، ويعرف اسمه…',new_characters:[{name:'سانتياغو',desc:'راعٍ شاب يحب السفر ويقرأ الكتب'}]},
  {short:'شيخ غريب يقول إنه ملك، ويحدّث سانتياغو عن «الأسطورة الشخصية»: الحلم الذي يتمناه الإنسان بصدق.\nيعطيه حجرين للعلامات، فيبيع سانتياغو غنمه ويسافر إلى طنجة.',deep:'وراء المشهد: الملك يطلب عُشر الغنم ثمنا للنصيحة. الفكرة أن الحلم له ثمن دائما، وأن أول خطوة هي أن تتخلى عن شيء تملكه لتصل إلى ما تريده.\nوالحجران أوريم وتوميم يذكّران بأن العلامات موجودة، لكن الملك يطلب منه أن يقرر بنفسه. الرسالة واضحة: العلامات تساعد، لكنها لا تعفيك من مسؤولية الاختيار.\nوفكرة «الكون يساعدك» في الرواية لا تعني أن الطريق سهل، بل أن من يتحرك بصدق يرى فرصا لم يكن يراها وهو جالس.',text:'جلس سانتياغو في ساحة المدينة يقرأ كتابا. اقترب منه شيخ بثياب غريبة، وبدأ يكلمه كأنه يعرفه منذ زمن. ذكر له أشياء عن حياته لم يخبر بها أحدا.\nقال الشيخ إنه ملك، وإن لكل إنسان «أسطورة شخصية»: الشيء الذي يتمناه بصدق منذ صغره. وقال جملة بقيت مع سانتياغو طوال الرحلة: حين تريد شيئا بصدق، يساعدك الكون كله لتحققه.\nثم طلب عُشر الغنم مقابل أن يدله على الطريق. وأعطاه حجرين صغيرين، أبيض وأسود، وقال: حين لا تعرف ماذا تقرر، اسألهما بنعم أو لا. ولكن حاول أن تقرر وحدك.\nفي تلك الليلة، باع سانتياغو غنمه، وركب البحر إلى طنجة.',hook:'وفي أول يوم له في إفريقيا، خسر كل ما يملك…',new_characters:[{name:'الملك العجوز',desc:'يتكلم عن «الأسطورة الشخصية» وعن العلامات'}]},
  {short:'في طنجة يُسرق مال سانتياغو في يومه الأول. يعمل سنة عند تاجر بلّور، ويجمع مالا يكفيه ليعود.\nلكن التاجر يعترف أنه يخاف أن يحقق حلمه حتى لا يفقده.',deep:'وراء المشهد: تاجر البلّور مرآة لما كان يمكن أن يصبح عليه سانتياغو: رجل طيب يعيش مع حلمه ولا يقترب منه. الرواية تقول إن الخوف من الفشل أخطر من الفشل نفسه.\nوموقف السرقة نقطة تحوّل: سانتياغو كان يمكن أن يعود إلى بلده ويقول «جربت وفشلت». لكنه اختار أن يرى نفسه مغامرا، وهذا الاختيار وحده غيّر مصيره.\nولاحظ كيف أن عمله في الدكان لم يكن ضياعا للوقت: تعلم فيه التجارة والصبر واللغة، وكلها احتاجها لاحقا في الصحراء.',text:'في طنجة، لم يفهم سانتياغو اللغة. صادق شابا يتكلم الإسبانية وعده أن يأخذه إلى الأهرامات، وأعطاه كل ماله ليشتري جملين. وفي زحام السوق، اختفى الشاب، ومعه المال.\nجلس سانتياغو وحيدا وبكى. كان قبل يوم راعيا عنده قطيع، والآن غريب بلا شيء. ثم تذكر كلام الملك: الخيار بين أن يرى نفسه ضحية لص، أو مغامرا يبحث عن كنز.\nدخل دكان تاجر بلّور على ربوة، فاشتغل عنده. نظّف الأواني، واقترح أفكارا جديدة: عرض البلّور في الخارج، ثم بيع الشاي في كؤوس جميلة للصاعدين المتعبين. فكثر الزبائن.\nبعد سنة، صار عنده مال يكفي ليعود ويشتري ضعف غنمه. لكن التاجر قال له شيئا غريبا: أنا أحلم بالحج منذ سنين، ولن أذهب، لأني أخاف أن أفقد الحلم إن حققته.',hook:'فهل يعود سانتياغو إلى غنمه، أم يكمل نحو الصحراء؟',new_characters:[{name:'تاجر البلّور',desc:'يعيش مع حلمه ولا يجرؤ على تحقيقه'}]},
  {short:'يعبر سانتياغو الصحراء مع قافلة، ويحب فاطمة في الواحة. تقول له: اذهب وراء حلمك وسأنتظرك.\nيقرأ علامة في الصقرين فينقذ الواحة، ويلتقي بالخيميائي.',deep:'وراء المشهد: الإنجليزي يتعلم من الكتب، وسانتياغو يتعلم من الصحراء. كويلو يقارن بين المعرفة النظرية والمعرفة التي تأتي من التجربة والانتباه لما حولك.\nوحب فاطمة امتحان من نوع آخر: هل يترك حلمه من أجل الحب؟ جوابها يقول إن الحب الحقيقي لا يمنع صاحبه من أن يكتمل، بل ينتظره ويشجعه.\nأما علامة الصقرين فتُظهر أن سانتياغو صار يقرأ العالم بطريقة جديدة. لم يتعلم هذا من كتاب، بل من الانتباه والصبر الطويل في القافلة.',text:'اختار سانتياغو أن يكمل. انضم إلى قافلة تعبر الصحراء، وفيها رجل إنجليزي يبحث عن خيميائي يعرف سرّ تحويل المعادن إلى ذهب. الإنجليزي يقرأ الكتب طوال الطريق، وسانتياغو يراقب الصحراء والجمال والنجوم، ويتعلم منها.\nوصلوا إلى واحة كبيرة، وتوقفت القافلة بسبب حروب القبائل. هناك، عند البئر، رأى سانتياغو فتاة اسمها فاطمة، فعرف من أول نظرة أنها المرأة التي يحبها.\nفكر أن يبقى معها وينسى الكنز. لكن فاطمة قالت له: أنا امرأة من الصحراء، أعرف أن الرجال يرحلون. اذهب وراء حلمك، وسأنتظرك.\nوفي الواحة رأى علامة في طيران صقرين: جيش سيهاجم الواحة. أخبر الشيوخ، فاستعدوا، ونجت الواحة. وبعدها جاءه فارس بثياب سوداء: الخيميائي نفسه.',hook:'قال له الخيميائي: سأرافقك عبر الصحراء. لكن الطريق لن يكون سهلا…',new_characters:[{name:'فاطمة',desc:'فتاة الواحة'},{name:'الخيميائي',desc:'حكيم يعلّم بالأفعال'}]},
  {short:'يعلّمه الخيميائي أن ينصت إلى قلبه، فينجو من المحاربين بعاصفة. عند الأهرامات لا يجد شيئا.\nثم يكشف له لصّ أن الكنز مدفون تحت الشجرة التي نام تحتها في إسبانيا.',deep:'وراء المشهد: النهاية تقلب كل شيء: الكنز كان قريبا منذ البداية، لكن سانتياغو ما كان ليعرفه دون الرحلة. ما تغيّر ليس المكان، بل الشخص الذي عاد إليه.\nوقصة التحوّل إلى ريح ليست سحرا فقط، بل رمز: حين يواجه الإنسان خوفه حتى النهاية، يكتشف قدرات لم يكن يعرفها في نفسه.\nوالرواية تختم بفكرة بسيطة وعميقة: أحيانا يكون ما نبحث عنه قريبا جدا منا، لكننا نحتاج الرحلة كلها لنصبح الشخص القادر على رؤيته.',text:'عبر سانتياغو والخيميائي الصحراء أياما. لم يعطه الخيميائي دروسا طويلة، بل قال له: أنصت إلى قلبك، فهو يعرف كل شيء.\nقبض عليهما محاربون في منطقة حرب، فقال الخيميائي إن سانتياغو يستطيع أن يتحول إلى ريح. ولم يكن سانتياغو يعرف كيف! لكنه أمضى ثلاثة أيام يكلم الصحراء والريح والشمس، حتى هبّت عاصفة كبيرة، ونجيا.\nافترقا قرب الأهرامات. حفر سانتياغو في المكان الذي بكى فيه فرحا، فلم يجد شيئا. وجاء رجال وضربوه وأخذوا ماله. وقال له قائدهم ساخرا: أنا أيضا حلمت مرتين بكنز تحت شجرة جمّيز في كنيسة مهجورة في إسبانيا، ولم أكن غبيا لأسافر من أجل حلم.\nابتسم سانتياغو. فقد عرف أخيرا أين الكنز.\nالفكرة التي تبقى: الرحلة نفسها هي التي صنعته، والكنز كان قريبا منه منذ البداية.',hook:'',new_characters:[]}
 ]};
const LIB_SEA={id:'lib-oldsea',month:'2026-12',kind:'idea',lang:'ar',type:'story',title:'الشيخ والبحر',orig:'The Old Man and the Sea',author:'إرنست همنغواي',genre:'روايات',icon:'wave',cc:['#3E8FB0','#123A57'],note:NOTE_S,
 blurb:'صياد عجوز لم يصطد شيئا منذ 84 يوما، يخرج وحده إلى البحر العميق، فتعلق بخيطه أكبر سمكة رآها في حياته.',
 one:'معركة رجل عجوز مع سمكة عملاقة، ومع نفسه.',
 chars:[{name:'سانتياغو',role:'الصياد العجوز',desc:'صياد كوبي فقير، عيناه بلون البحر ولا تعرفان الهزيمة.',first_scene:0},{name:'مانولين',role:'الصبي',desc:'صبي تعلّم الصيد من العجوز ويحبه كأبيه.',first_scene:0},{name:'السمكة',role:'الخصم',desc:'سمكة مارلين عملاقة، قوية وهادئة.',first_scene:1}],
 sections:[{summary:'84 يوما بلا صيد، والصبي الوفي.'},{summary:'الخروج بعيدا وتعلق السمكة الكبيرة.'},{summary:'أيام الصراع مع السمكة.'},{summary:'أسماك القرش.'},{summary:'العودة إلى الشاطئ.'}],
 list:[{title:'84 يوما بلا سمكة',part:0,minutes:4},{title:'أبعد من كل الصيادين',part:1,minutes:4},{title:'يدان متعبتان وقلب لا يستسلم',part:2,minutes:5},{title:'رائحة الدم في الماء',part:3,minutes:4},{title:'ما بقي من الحلم',part:4,minutes:4}],
 items:[
  {short:'صياد عجوز في كوبا لم يصطد شيئا منذ 84 يوما، والناس يقولون إنه منحوس.\nالصبي مانولين وحده بقي وفيا له. والعجوز يقرر أن يذهب أبعد من الجميع.',deep:'وراء المشهد: همنغواي يصف كل شيء في العجوز بأنه قديم، إلا عينيه. هذه الجملة تلخص الرواية كلها: الجسد يتعب، لكن الروح التي لا تقبل الهزيمة تبقى.\nوالعلاقة بين العجوز والصبي من أجمل ما في الرواية: الصبي يتعلم الصيد، والعجوز يجد فيه سببا ليبقى متماسكا. لا أحد منهما يملك الكثير، لكنهما يعطيان بعضهما الكرامة.\nوحتى حديثهما عن البيسبول له معنى: العجوز يحب «دي ماجيو» لأنه لاعب يلعب رغم الألم، وهذا بالضبط ما سيفعله هو في البحر.',text:'في قرية صغيرة على شاطئ كوبا، كان يعيش صياد عجوز اسمه سانتياغو. مرّ عليه 84 يوما ولم يصطد سمكة واحدة. صار الناس يقولون إنه منحوس، وأمر أهل الصبي مانولين ابنهم أن يصطاد مع قارب آخر.\nلكن مانولين لم يترك العجوز. كان يساعده في حمل الحبال، ويأتيه بالطعام، ويجلس معه يتحدثان عن البيسبول وعن الأيام الجميلة.\nكل شيء في العجوز كان قديما ومتعبا، إلا عينيه. كانتا بلون البحر، مرحتين، لا تعرفان الهزيمة.\nقال سانتياغو للصبي: غدا سأذهب بعيدا. أبعد من الجميع.',hook:'وفي الصباح، دفع قاربه الصغير في الظلام نحو البحر العميق…',new_characters:[{name:'سانتياغو',desc:'صياد عجوز لا يستسلم'},{name:'مانولين',desc:'الصبي الوفي'}]},
  {short:'يبتعد العجوز في البحر حتى يختفي الشاطئ. تعلق بخيطه سمكة عملاقة.\nبدل أن تهرب، تسحب القارب كله نحو البحر المفتوح، والعجوز يمسك الحبل وحده.',deep:'وراء المشهد: العجوز يكلم نفسه والطيور والبحر لأنه وحيد. همنغواي يجعل الوحدة جزءا من الامتحان: لا أحد يراه، ولا أحد يصفق له، ومع ذلك يقاتل بكل ما فيه.\nوقرار الذهاب «أبعد من الجميع» يحمل مخاطرة كبيرة: كلما ابتعد، صارت العودة أصعب. لكنه يعرف أن السمكة الكبيرة لا تأتي إلى المياه القريبة.\nولاحظ أن العجوز لا يقاتل السمكة بالقوة وحدها، بل بالخبرة: يعرف متى يرخي الحبل ومتى يشدّه، كأنه يحاور البحر لا يحاربه.',text:'خرج العجوز قبل الفجر، وابتعد حتى لم يعد يرى الشاطئ. أنزل خيوطه في الماء العميق، وانتظر وهو يكلم نفسه والطيور والبحر، لأنه لم يكن معه أحد.\nقرب الظهر، شعر بشدّ خفيف في أحد الخيوط. ثم شدّ أقوى. كانت سمكة كبيرة جدا. لكنها لم تقفز ولم تهرب إلى الأعماق. بدأت تسحب القارب كله، ببطء وقوة، نحو البحر المفتوح.\nأمسك العجوز الحبل على ظهره، وترك السمكة تسحبه. قال في نفسه: ليت الصبي كان هنا.\nغابت الشمس، والسمكة ما زالت تسحب، والعجوز ما زال يمسك.',hook:'كم يستطيع رجل عجوز أن يصمد أمام سمكة أقوى منه؟',new_characters:[{name:'السمكة',desc:'مارلين عملاقة تسحب القارب'}]},
  {short:'يومان وليلتان من الصراع. يده تنقبض، ويأكل سمكا نيئا ليبقى قويا.\nفي اليوم الثالث ينتصر على السمكة ويربطها إلى قاربه، منهكا وسعيدا.',deep:'وراء المشهد: العجوز يحترم السمكة ويسميها أخته. الصراع هنا ليس عداوة، بل لقاء بين قوتين نبيلتين. ولذلك يشعر بالحزن والفخر معا حين ينتصر.\nوكلام العجوز مع يده يكشف الوحدة والتعب، لكنه يكشف أيضا أنه لا يستسلم لجسده. يعامل الألم كرفيق في الرحلة، لا كعدو يجب أن يوقفه.\nوهمنغواي يكتب هذه الأيام بجمل بسيطة وقصيرة، فيشعر القارئ بالإرهاق نفسه، وبالصبر الطويل الذي يحتاجه الانتصار الحقيقي.',text:'مرّ الليل، ثم يوم آخر. انقبضت يد العجوز اليسرى من التعب، فأكل سمكا نيئا ليحافظ على قوته، وكلم يده كأنها صديق يرجوه ألا يخذله.\nحين قفزت السمكة أخيرا فوق الماء، رآها: أطول من قاربه، فضية لامعة. شعر باحترام كبير لها. قال: أنتِ تقتلينني يا أختي، ولا أرى في حياتي شيئا أجمل ولا أنبل منك.\nفي اليوم الثالث، بدأت السمكة تدور حول القارب. وكل دورة تقترب أكثر. جمع العجوز آخر ما بقي فيه من قوة، وانتصر عليها. ربطها إلى جانب القارب، لأنها كانت أكبر من أن تدخله.\nكان منهكا، لكنه سعيد. الآن يعود إلى القرية بأكبر سمكة رآها أحد.',hook:'لكن الطريق إلى الشاطئ كان طويلا… والبحر لم ينته بعد.',new_characters:[]},
  {short:'تشم القروش الدم وتهاجم السمكة. يقاتلها العجوز بالحربة ثم السكين ثم الهراوة.\nمع الليل لا يبقى من السمكة إلا هيكلها العظمي.',deep:'وراء المشهد: جملة «الإنسان قد يُدمَّر لكنه لا يُهزم» هي قلب الرواية. القروش تأخذ الجائزة، لكنها لا تستطيع أن تأخذ الطريقة التي قاتل بها.\nوكل سلاح يخسره العجوز يجعله أضعف، لكنه يستمر بما بقي في يده. هذه هي الفكرة: الهزيمة ليست أن تخسر، بل أن تتوقف عن المحاولة.\nوبعض القراء يرون القروش رمزا لكل ما يأخذ منا ثمرة تعبنا: الظروف، أو الناس، أو الزمن. والعجوز يعلّمنا كيف نواجهها بشرف.',text:'بعد ساعة، جاء أول قرش. شمّ الدم في الماء، وهاجم السمكة وأخذ منها قطعة كبيرة. قاتله العجوز بحربته وقتله، لكنه خسر الحربة.\nقال: الإنسان قد يُدمَّر، لكنه لا يُهزم.\nثم جاءت قروش أخرى. ربط سكينه في مجداف وقاتل بها، حتى انكسرت. ثم قاتل بالهراوة. ثم بقطعة من دفة القارب. كان يعرف أنه لا يستطيع حماية السمكة كلها، لكنه لم يتوقف.\nمع الليل، صارت القروش تأتي جماعات. وفي النهاية، لم يبق من السمكة الجميلة إلا هيكلها العظمي الطويل.',hook:'فهل كانت الرحلة كلها بلا فائدة؟',new_characters:[]},
  {short:'يعود العجوز في الظلام وينام منهكا. يرى الصيادون الهيكل فيفهمون أنه لم يكن منحوسا.\nيعود مانولين ليصطاد معه، وينام العجوز ويحلم بالأسود.',deep:'وراء المشهد: الأسود في الحلم رمز للشباب والقوة الهادئة. العجوز خسر السمكة لكنه استعاد احترام القرية ووفاء الصبي، وهذا ما يجعل النهاية حزينة ومطمئنة في آن.\nوالهيكل العظمي الذي بقي على الشاطئ صار دليلا على ما حدث: لم يعد العجوز بالسمكة، لكنه عاد بالقصة والاحترام.\nوالرواية تنتهي بهدوء لا بانتصار كبير، لأن همنغواي يريد أن يقول إن الإنسان يُقاس بشجاعته في الطريق، لا بما يحمله في يده عند الوصول.',text:'وصل العجوز إلى الشاطئ في الظلام. حمل الصاري على كتفه وصعد إلى كوخه، يسقط ويقوم، ونام على بطنه من التعب.\nفي الصباح، تجمع الصيادون حول القارب. قاسوا هيكل السمكة، فكان أطول من أي سمكة رأوها في حياتهم. فهموا أن العجوز لم يكن منحوسا.\nجاء مانولين إلى الكوخ، فرأى يدي العجوز الجريحتين، وبكى. ثم جلس بجانبه وقال: من الآن سأصطاد معك. ما زال عندي الكثير لأتعلمه منك.\nونام العجوز، وحلم بالأسود على شاطئ إفريقيا، كما كان يحلم وهو شاب.\nالفكرة التي تبقى: قيمة الإنسان ليست فيما يعود به، بل في الطريقة التي يقاتل بها.',hook:'',new_characters:[]}
 ]};
const LIBART_S={'lib-alchemist':'<path d="M10 78 Q50 64 90 78" stroke="#FBF3E0" stroke-width="1.4" fill="none" opacity=".55"/><path d="M28 78 L50 40 L72 78Z" fill="none" stroke="#FBF3E0" stroke-width="1.8"/><path d="M50 40 L60 78" stroke="#FBF3E0" stroke-width="1" opacity=".5"/><circle cx="74" cy="26" r="7" fill="#E9B949"/><path d="M20 30l1.2 2.6 2.8.3-2.1 1.9.6 2.8-2.5-1.4-2.5 1.4.6-2.8-2.1-1.9 2.8-.3z" fill="#FBF3E0" opacity=".8"/>','lib-oldsea':'<circle cx="70" cy="28" r="9" fill="#E9B949"/><path d="M8 62 Q20 56 32 62 T56 62 T80 62 T104 62" stroke="#FBF3E0" stroke-width="1.6" fill="none" opacity=".8"/><path d="M8 72 Q20 66 32 72 T56 72 T80 72 T104 72" stroke="#FBF3E0" stroke-width="1.2" fill="none" opacity=".5"/><path d="M30 58 L56 58 L52 64 L34 64Z" fill="#FBF3E0"/><path d="M43 58 V40 L54 56Z" fill="#FBF3E0" opacity=".85"/>'};

Object.assign(LIBART,LIBART_S);
/* كتب جديدة: ديسمبر 2026 */
const LIB_FRANKL=mk({id:'lib-frankl',month:'2026-12-24',cc:['#D0662A','#1B1B1D'],title:'الإنسان يبحث عن المعنى',orig:"Man's Search for Meaning",author:'فيكتور فرانكل',genre:'علم النفس',icon:'compass',
 blurb:'طبيب نفسي نجا من معسكرات الاعتقال النازية، ويحكي ما تعلّمه هناك: من يجد معنى لحياته يستطيع أن يتحمل أقسى الظروف.',
 one:'يمكن أن يُؤخذ منك كل شيء، إلا حريتك في اختيار موقفك.',
 L:[
  {title:'ما لا يستطيع أحد أن يأخذه',obj:'الحرية الأخيرة التي تبقى للإنسان',sum:'في المعسكر فقد فرانكل عائلته وعمله وكل ما يملك. واكتشف أن شيئا واحدا بقي له: حريته في اختيار طريقة تعامله مع ما يحدث.',kw:['Frankl','Auschwitz','last freedom','فرانكل','المعسكر'],
   s:[[1,'فكرة الدرس','فيكتور فرانكل طبيب نفسي من فيينا. سنة 1942 أُخذ مع عائلته إلى معسكرات الاعتقال النازية، وقضى فيها قرابة ثلاث سنوات.'],[1,'كل شيء ضاع','فقد زوجته ووالديه وأخاه. وأُخذت منه ملابسه واسمه، وصار مجرد رقم.'],[2,'ثلاث مراحل','لاحظ فرانكل أن السجين يمر بثلاث مراحل: صدمة في الأيام الأولى، ثم برود يحمي به نفسه من الألم، ثم صعوبة كبيرة في العودة إلى الحياة بعد التحرير.'],[2,'الحرية الأخيرة','رأى سجناء يعطون آخر قطعة خبز لغيرهم. فهم أن الظروف تستطيع أن تأخذ كل شيء، إلا حرية واحدة: أن تختار موقفك مما يحدث لك.'],[3,'بين المثير والاستجابة','الفكرة التي اشتهرت بعده: بين ما يحدث لك وبين ردة فعلك مسافة صغيرة. في تلك المسافة تكمن حريتك. لا تستطيع دائما أن تختار ما يقع، لكنك تستطيع أن تختار كيف تقف أمامه. لهذا لم يكن كل السجناء متشابهين، رغم أن الظروف كانت واحدة. بعضهم صار قاسيا، وبعضهم بقي إنسانا حتى النهاية.'],[3,'ليس كلاما نظريا','قيمة هذا الكتاب أن صاحبه لم يكتب من مكتب مريح. كتب من داخل الجوع والبرد والخوف. ولذلك حين يقول إن للإنسان حرية داخلية، فهو يقولها كشاهد عاشها، لا كفيلسوف يتخيلها.'],[1,'الخلاصة','قد لا تختار ظروفك، لكنك تختار دائما كيف تقف أمامها.']],
   kp:['الظروف لا تستطيع أن تأخذ حريتك في اختيار موقفك','بين ما يحدث وردة فعلك مسافة فيها حريتك','الكتاب شهادة من عاش التجربة'],ex:'موظفان يُرفض طلبهما للترقية. الأول يقضي أسابيع في الغضب. والثاني يسأل: ماذا أتعلم من هذا؟ الحدث واحد، والموقف مختلف.',
   exo:['اكتب موقفا أزعجك اليوم، ثم اكتب ردتين ممكنتين عليه','قبل أن ترد على أي شيء مزعج اليوم، خذ نفسا عميقا واحدا','اكتب شيئا لا يستطيع أحد أن يأخذه منك'],
   q:[['ما «الحرية الأخيرة» عند فرانكل؟',['حرية الهروب من المعسكر','حرية اختيار موقفك مما يحدث','حرية الكلام'],1,'هي الحرية الداخلية التي تبقى حين يضيع كل شيء.'],['لماذا اختلف السجناء رغم أن الظروف واحدة؟',['لأن بعضهم كان أقوى جسديا فقط','لأن كل واحد اختار موقفه','لأنهم كانوا في معسكرات مختلفة'],1,'الظروف واحدة، والاختيار الداخلي مختلف.']],
   c:[['ما الذي لا تستطيع الظروف أن تأخذه منك؟','حريتك في اختيار موقفك.'],['أين تكمن حريتك؟','في المسافة بين ما يحدث وبين ردة فعلك.']]},
  {title:'من يملك «لماذا»',obj:'كيف يحمي المعنى الإنسان في أقسى الظروف',sum:'لاحظ فرانكل أن من كان عنده سبب ليعيش، شخص ينتظره أو عمل يريد إكماله، صمد أكثر من غيره.',kw:['why','meaning','hope','المعنى','الأمل'],
   s:[[1,'فكرة الدرس','كان فرانكل يردد فكرة للفيلسوف نيتشه: من يملك سببا ليعيش، يستطيع أن يتحمل أي طريقة للعيش.'],[1,'ماذا رأى؟','السجناء الذين فقدوا كل أمل كانوا ينهارون بسرعة. أما من كان ينتظره شيء، فكان يجد قوة لا يفهمها أحد.'],[2,'سببه هو','فرانكل كان قد كتب كتابا قبل الاعتقال، وصودرت مخطوطته. فصار يعيد كتابة أفكاره على قصاصات صغيرة، ويتخيل نفسه يومًا يلقي محاضرة عن هذه التجربة.'],[2,'صورة زوجته','في البرد وأثناء العمل الشاق، كان يحدّث زوجته في خياله. لم يكن يعرف هل هي حية، لكن هذا الحب كان يعطيه سببا ليقاوم.'],[3,'حين يموت الأمل','يحكي فرانكل أن الوفيات في المعسكر ارتفعت كثيرا بين عيد الميلاد سنة 1944 ورأس السنة. لم يتغير الطعام ولا العمل. الذي تغيّر أن كثيرا من السجناء كانوا يأملون العودة إلى بيوتهم قبل العيد، فلما لم يحدث ذلك انهاروا. الأمل ليس كلاما جميلا فقط، بل قوة تحمي الجسد نفسه.'],[3,'السؤال الصحيح','كان فرانكل يقول لمن يريد الاستسلام: لا تسأل ماذا أنتظر من الحياة، بل اسأل ماذا تنتظر الحياة مني. هذا السؤال يحوّل الإنسان من ضحية تنتظر، إلى شخص مسؤول عن شيء أو شخص ما.'],[1,'الخلاصة','حين تعرف لماذا تعيش، يصبح كل تعب أخف.']],
   kp:['المعنى يعطي قوة على الصبر','فقدان الأمل يضعف الجسد نفسه','اسأل ماذا تنتظر الحياة منك'],ex:'أم تعمل ساعات طويلة بلا شكوى، لأنها تعرف أن تعبها يصنع مستقبل أولادها. السبب هو الذي يحمل التعب.',
   exo:['اكتب ثلاثة أسباب تجعلك تستيقظ كل صباح','اكتب اسم شخص ينتظر منك شيئا مهما','اكتب عملا تريد أن تكمله قبل نهاية السنة'],
   q:[['ما الذي ساعد بعض السجناء على الصمود؟',['الطعام الإضافي','وجود سبب ليعيشوا من أجله','العمل الخفيف'],1,'المعنى كان مصدر قوتهم.'],['ما السؤال الذي كان فرانكل يقترحه؟',['ماذا أنتظر من الحياة؟','ماذا تنتظر الحياة مني؟','متى تنتهي المعاناة؟'],1,'السؤال الذي يجعلك مسؤولا لا منتظرا.']],
   c:[['ماذا قال نيتشه عن «لماذا»؟','من يملك سببا ليعيش يتحمل أي طريقة للعيش.'],['ماذا حدث حين ضاع الأمل بعد العيد؟','ارتفعت الوفيات رغم أن الظروف لم تتغير.']]},
  {title:'ثلاث طرق إلى المعنى',obj:'أين يجد الإنسان معنى حياته',sum:'بعد الحرب أسس فرانكل العلاج بالمعنى. ويرى أن المعنى يأتي من عمل نصنعه، أو حب نعيشه، أو موقف نختاره أمام ألم لا يمكن تجنبه.',kw:['logotherapy','work','love','suffering','العلاج بالمعنى'],
   s:[[1,'فكرة الدرس','فرانكل لا يرى أن الإنسان يبحث أولا عن اللذة أو السلطة. يرى أن أعمق ما يحركه هو البحث عن معنى.'],[1,'الطريق الأول: العمل','أن تصنع شيئا أو تقدم عملا للناس. حين تعرف أن عملك يفيد أحدا، يصبح له معنى.'],[1,'الطريق الثاني: الحب','أن تعيش تجربة جميلة، أو تحب إنسانا وترى أفضل ما فيه. الحب عند فرانكل طريقة لفهم الآخر بعمق.'],[2,'الطريق الثالث: الموقف','حين يأتي ألم لا يمكن تغييره، بقي لك أن تختار كيف تحمله. وهنا يمكن أن يصير الألم نفسه سببا للنمو.'],[3,'قصة الطبيب العجوز','زاره طبيب مسن حزين جدا بعد وفاة زوجته. سأله فرانكل: لو متّ أنت أولا، ماذا كان سيحدث لها؟ قال: كانت ستتألم كثيرا. فقال فرانكل: أنت الآن تحمل هذا الألم بدلا منها. لم يتغير الحزن، لكنه صار له معنى، فصار أخف. الألم الذي يجد معنى لا يختفي، لكنه يصبح قابلا للحمل.'],[3,'لا تبحث عن الألم','فرانكل لا يقول إن الألم جميل أو مطلوب. إن كان يمكن تجنب الألم فتجنّبه هو الصواب. الفكرة فقط أن الألم الذي لا مفر منه لا يجب أن يكون بلا معنى.'],[1,'الخلاصة','المعنى تجده في عمل تقدمه، وحب تعيشه، وشجاعة تحمل بها ما لا يتغير.']],
   kp:['العمل الذي يفيد غيرك يصنع معنى','الحب طريق إلى المعنى','الألم الذي لا مفر منه يمكن أن يكون له معنى'],ex:'لاعب أصيب ولن يعود للملاعب، فصار مدربا للصغار. الإصابة لم تتغير، لكن معناها تغيّر.',
   exo:['اكتب عملا قدمته هذا الشهر وأفاد شخصا آخر','اكتب رسالة شكر قصيرة لشخص تحبه','فكّر في ألم مررت به: ماذا علّمك؟'],
   q:[['ما الطرق الثلاث إلى المعنى عند فرانكل؟',['المال والشهرة والسلطة','العمل والحب والموقف من الألم','الدراسة والسفر والراحة'],1,'هذه هي الطرق الثلاث في العلاج بالمعنى.'],['هل يطلب فرانكل البحث عن الألم؟',['نعم، الألم مطلوب','لا، الألم الذي يمكن تجنبه نتجنبه','نعم، لأنه يقوّي'],1,'المعنى يخص الألم الذي لا مفر منه فقط.']],
   c:[['ما اسم مدرسة فرانكل في العلاج؟','العلاج بالمعنى.'],['كيف خفّ حزن الطبيب العجوز؟','حين فهم أنه يحمل الألم بدلا من زوجته.']]},
  {title:'المعنى في يومك العادي',obj:'كيف تطبق أفكار فرانكل في حياتك',sum:'الفراغ الداخلي والملل من علامات غياب المعنى. والحل ليس البحث عنه بعيدا، بل الإجابة عن ما تطلبه منك الحياة اليوم بمسؤولية.',kw:['responsibility','emptiness','boredom','المسؤولية','الفراغ'],
   s:[[1,'فكرة الدرس','لاحظ فرانكل أن كثيرا من الناس اليوم يعيشون في راحة، لكنهم يشعرون بفراغ داخلي. سماه «الفراغ الوجودي».'],[1,'علامات الفراغ','الملل الدائم، الهروب إلى الشاشات، والشعور بأن الأيام متشابهة بلا هدف.'],[2,'ملل يوم العطلة','لاحظ أن بعض الناس يشعرون بالفراغ في يوم العطلة أكثر من أيام العمل. حين يتوقف الانشغال، يظهر السؤال الذي كانوا يهربون منه: لماذا أعيش هكذا؟'],[2,'المسؤولية هي الجواب','المعنى عند فرانكل ليس فكرة تجدها مرة واحدة. هو جواب يومي على ما تطلبه منك اللحظة: عمل تتقنه، شخص تساعده، كلمة طيبة تقولها.'],[3,'الحرية والمسؤولية معا','كان فرانكل يقول إن أمريكا عندها تمثال للحرية على ساحلها الشرقي، واقترح أن يُبنى تمثال للمسؤولية على ساحلها الغربي. لأن الحرية بلا مسؤولية تتحول إلى فوضى وفراغ. أن تكون حرا يعني أن تختار، وأن تختار يعني أن تتحمل نتيجة اختيارك.'],[3,'التفاؤل رغم كل شيء','في آخر الكتاب يتحدث عن تفاؤل لا ينكر الألم والذنب والموت، لكنه يبحث عن أفضل ما يمكن فعله رغمها. أن تحوّل الألم إلى إنجاز، والذنب إلى تغيير نحو الأفضل، وقصر الحياة إلى دافع لتفعل شيئا مسؤولا اليوم.'],[1,'الخلاصة','لا تنتظر أن تجد المعنى. اصنعه كل يوم بما تفعله بمسؤولية.']],
   kp:['الفراغ الداخلي علامة على غياب المعنى','المعنى جواب يومي لا اكتشاف واحد','الحرية تحتاج مسؤولية'],ex:'شاب يشعر بالملل كل مساء. بدأ يعلّم أخاه الصغير القراءة نصف ساعة كل يوم، فصار لمسائه سبب.',
   exo:['اكتب شيئا واحدا تطلبه منك الحياة اليوم','حدّد ساعة من يومك تكون فيها نافعا لغيرك','اكتب اختيارا اتخذته هذا الأسبوع وتتحمل نتيجته'],
   q:[['ماذا سمى فرانكل الشعور بالفراغ رغم الراحة؟',['الاكتئاب','الفراغ الوجودي','التعب'],1,'هو غياب المعنى لا غياب الراحة.'],['لماذا اقترح تمثالا للمسؤولية؟',['لأن الحرية تحتاج مسؤولية','لأنه يحب التماثيل','ليكون بجانب تمثال الحرية فقط'],0,'الحرية بلا مسؤولية تصير فراغا.']],
   c:[['ما الفراغ الوجودي؟','شعور بأن الحياة بلا معنى رغم وجود الراحة.'],['كيف تصنع المعنى يوميا؟','بالإجابة بمسؤولية عما تطلبه منك اللحظة.']]}
 ]});
const LIB_BATTUTA=mk({id:'lib-battuta',month:'2026-12-24',cc:['#C9A24B','#1F4E5A'],title:'رحلة ابن بطوطة',orig:'تحفة النظار في غرائب الأمصار',author:'ابن بطوطة',genre:'رحلات',icon:'globe',
 blurb:'شاب من طنجة يخرج ليحج وهو في الحادية والعشرين، فيعود بعد قرابة ثلاثين سنة، وقد رأى أغلب العالم الإسلامي في زمانه وأبعد منه.',
 one:'خرج ليحج، فعاد بعد ثلاثين عاما ومعه أشهر رحلة في التاريخ.',
 L:[
  {title:'من طنجة إلى مكة',obj:'كيف بدأت الرحلة',sum:'سنة 1325 خرج ابن بطوطة وحده من طنجة يريد الحج. مر بالمغرب الأوسط وتونس ومصر والشام، ووصل مكة بعد أكثر من سنة.',kw:['Tangier','Hajj','Ibn Battuta','طنجة','الحج'],
   s:[[1,'فكرة الدرس','محمد بن عبد الله اللواتي، المعروف بابن بطوطة، وُلد في طنجة سنة 1304، في عائلة من الفقهاء.'],[1,'الخروج وحيدا','سنة 1325، وعمره 21 سنة، خرج وحده يريد الحج. يحكي أنه بكى وهو يودّع والديه، ولم يكن يعرف أنه لن يرى أمه مرة أخرى.'],[2,'طريق الشمال الإفريقي','سار عبر تلمسان وبجاية وتونس، وكان ينضم إلى القوافل ليحتمي بها. في الطريق مرض، وتزوج، وصار قاضيا لقافلة الحجاج.'],[2,'الإسكندرية والقاهرة','في مصر رأى منارة الإسكندرية، وأعجبته القاهرة وكثرة ناسها ومدارسها. وهناك بدأ يحب السفر نفسه، لا الوصول فقط.'],[3,'قاعدة عجيبة','يذكر أنه وضع لنفسه قاعدة: ألا يسلك طريقا مرتين ما استطاع. لهذا كانت رحلته تتسع كل مرة بدل أن تعود. ومن الشام دخل الحجاز مع ركب الحجاج، فوصل مكة سنة 1326. كان يمكن أن تنتهي الرحلة هنا ويعود إلى أهله، لكنه اختار أن يكمل.'],[3,'كيف كان يعيش؟','لم يكن تاجرا غنيا. كان يعيش من كرم الناس والسلاطين، ومن عمله قاضيا وفقيها. في ذلك الزمن كان العالِم المسلم يجد من يستقبله في أغلب مدن العالم الإسلامي، لأن اللغة العربية والفقه كانا يجمعان الناس من المغرب إلى الهند.'],[1,'الخلاصة','الحج كان البداية فقط. الفضول هو الذي صنع الرحلة.']],
   kp:['خرج من طنجة سنة 1325 وعمره 21 سنة','وصل مكة سنة 1326','قرر ألا يسلك طريقا مرتين'],ex:'كثير منا يسافر ليصل إلى مكان واحد ثم يعود. ابن بطوطة جعل كل محطة بداية لطريق جديد.',
   exo:['اكتب مكانا تحلم بزيارته ولماذا','اسأل شخصا كبيرا في عائلتك عن أبعد رحلة قام بها','اقرأ عن مدينة لم تزرها، واكتب ثلاث معلومات عنها'],
   q:[['كم كان عمر ابن بطوطة حين خرج من طنجة؟',['15 سنة','21 سنة','35 سنة'],1,'خرج سنة 1325 وعمره 21 سنة.'],['ما القاعدة التي وضعها لنفسه؟',['أن يسافر ليلا فقط','ألا يسلك طريقا مرتين','أن يعود كل سنة'],1,'لهذا اتسعت رحلته كثيرا.']],
   c:[['متى وصل ابن بطوطة مكة أول مرة؟','سنة 1326.'],['كيف كان يعيش أثناء الرحلة؟','من كرم الناس ومن عمله قاضيا وفقيها.']]},
  {title:'من العراق إلى سواحل إفريقيا',obj:'سنوات التجوال في الشرق والشمال',sum:'بعد الحج زار العراق وفارس، ثم سواحل شرق إفريقيا، ثم الأناضول وبلاد القبيلة الذهبية والقسطنطينية، ثم آسيا الوسطى حتى وصل الهند.',kw:['Iraq','East Africa','Constantinople','العراق','إفريقيا'],
   s:[[1,'فكرة الدرس','بعد الحج لم يعد. ذهب مع قافلة إلى العراق وفارس، وزار بغداد وتبريز، ثم رجع إلى مكة وأقام بها مدة.'],[1,'شرق إفريقيا','ركب البحر من اليمن نحو مقديشو ومومباسا وكلوة. وصف مدنا تجارية غنية، وتجارا يتعاملون مع الهند والعرب.'],[2,'الأناضول','في بلاد الأتراك استقبله شبان سماهم «الأخية»، كانوا يتنافسون على ضيافة المسافرين. أعجبه كرمهم كثيرا.'],[2,'بلاد السلطان أوزبك','وصل إلى أرض القبيلة الذهبية قرب نهر الفولغا، ووصف عربات ضخمة يسكنها الناس وهم يتنقلون، وبرد الشمال الذي لم يعرفه أهل المغرب.'],[3,'إلى القسطنطينية','رافق أميرة بيزنطية متزوجة من السلطان أوزبك في زيارتها لأبيها، فدخل القسطنطينية، عاصمة البيزنطيين، ووصف كنائسها وأسواقها. وكان من القلائل في زمانه الذين رأوا العالم المسيحي والعالم الإسلامي من الداخل، ونقلوا ما رأوه.'],[3,'نحو الهند','عبر آسيا الوسطى، فزار بخارى وسمرقند، ثم عبر جبال أفغانستان الثلجية حتى وصل نهر السند حوالي سنة 1333. وكان يسمع أن سلطان دلهي يكرم العلماء الغرباء كرما كبيرا، فقرر أن يذهب إليه.'],[1,'الخلاصة','كل مدينة كانت تقوده إلى أخرى، حتى صار العالم كله طريقه.']],
   kp:['زار العراق وفارس بعد الحج','وصل سواحل شرق إفريقيا','دخل القسطنطينية ثم آسيا الوسطى والهند'],ex:'خريطة رحلته في هذه السنوات وحدها تغطي ثلاث قارات: آسيا وإفريقيا وأوروبا.',
   exo:['افتح خريطة وتتبّع الطريق من مكة إلى بغداد ثم القسطنطينية','اكتب شيئا تعلّمته من ضيافة أهل الأناضول','قارن بين السفر في زمنه والسفر اليوم في ثلاث نقاط'],
   q:[['أي مدينة بيزنطية دخلها ابن بطوطة؟',['روما','القسطنطينية','أثينا'],1,'دخلها مرافقا لأميرة بيزنطية.'],['لماذا ذهب إلى الهند؟',['ليتاجر في التوابل','لأنه سمع أن سلطان دلهي يكرم العلماء','لأنه ضل الطريق'],1,'كان يبحث عن مكانة ورزق عند السلطان.']],
   c:[['من هم «الأخية»؟','شبان في الأناضول يتنافسون على ضيافة المسافرين.'],['ما المدن التي زارها في آسيا الوسطى؟','بخارى وسمرقند.']]},
  {title:'قاض في دلهي وغريق في البحر',obj:'سنوات الهند والمالديف والصين',sum:'عيّنه سلطان دلهي قاضيا، ثم أرسله سفيرا إلى الصين. غرقت السفن، فعاش في جزر المالديف، ثم وصل الصين بعد رحلة طويلة.',kw:['Delhi','Maldives','China','دلهي','المالديف','الصين'],
   s:[[1,'فكرة الدرس','في دلهي استقبله السلطان محمد بن تغلق، وعيّنه قاضيا براتب كبير. بقي في الهند قرابة ثماني سنوات.'],[1,'سلطان صعب','كان السلطان كريما جدا، وقاسيا جدا في الوقت نفسه. وعاش ابن بطوطة سنوات بين العطايا والخوف.'],[2,'سفير إلى الصين','سنة 1342 تقريبا اختاره السلطان سفيرا إلى إمبراطور الصين، ومعه هدايا كثيرة وسفن.'],[2,'العاصفة','قرب كاليكوت على ساحل الهند، ضربت العاصفة السفن، فغرق بعضها بما فيه من هدايا. ونجا ابن بطوطة لأنه كان على البر.'],[3,'قاضي جزر المالديف','خاف أن يعود إلى السلطان بعد ضياع الهدايا، فذهب إلى جزر المالديف. هناك عرف الناس أنه فقيه، فجعلوه قاضيا، وتزوج منهم. وحاول أن يطبق أحكاما صارمة لم يتعودوا عليها، فوقعت بينه وبين حكامها مشاكل، فغادر بعد قرابة سنة ونصف.'],[3,'أبعد نقطة','زار سيلان وصعد جبلا مقدسا عند أهلها، ثم مر بالبنغال وجنوب شرق آسيا، حتى وصل ميناء الزيتون في الصين. وصف الحرير والخزف والعملة الورقية، وتعجب من نظام البلد وأمنه، لكنه شعر بالغربة لأن عاداتهم بعيدة عنه.'],[1,'الخلاصة','الخسارة الكبيرة في البحر فتحت له أبعد أبواب رحلته.']],
   kp:['عمل قاضيا في دلهي قرابة ثماني سنوات','غرقت سفن السفارة قرب كاليكوت','وصل الصين بعد المالديف وسيلان'],ex:'كثير من الناس تتوقف خطتهم حين تفشل أول مرة. ابن بطوطة غرقت سفنه، فوجد طريقا آخر ووصل أبعد مما خطط له.',
   exo:['اكتب خطة لك فشلت، وماذا فتحت لك من أبواب','ابحث عن جزر المالديف على الخريطة وقدّر بعدها عن طنجة','اكتب سؤالا واحدا كنت ستسأله لابن بطوطة لو قابلته'],
   q:[['ما المنصب الذي أعطاه سلطان دلهي لابن بطوطة؟',['وزير','قاض','قائد جيش'],1,'عيّنه قاضيا براتب كبير.'],['لماذا ذهب إلى المالديف؟',['ليتاجر','لأنه خاف العودة بعد ضياع الهدايا','لأنها كانت في طريق مكة'],1,'غرقت سفن السفارة وضاعت الهدايا.']],
   c:[['ما اسم سلطان دلهي في زمن ابن بطوطة؟','محمد بن تغلق.'],['ما الميناء الصيني الذي وصله؟','الزيتون.']]},
  {title:'العودة وكتاب الرحلة',obj:'كيف وصلتنا الرحلة',sum:'عاد إلى المغرب سنة 1349، ثم زار الأندلس ومملكة مالي. وأمر السلطان المريني أبو عنان بتدوين رحلته، فأملاها على ابن جزي.',kw:['Fez','Mali','Ibn Juzayy','فاس','مالي','ابن جزي'],
   s:[[1,'فكرة الدرس','في طريق العودة مر بالشام والحجاز، وكان الطاعون الأسود ينتشر في كل مكان. وهناك عرف أن أمه ماتت به قبل أن يصل.'],[1,'فاس','وصل فاس سنة 1349، بعد حوالي أربع وعشرين سنة من خروجه. وقف أمام السلطان المريني أبي عنان، وحكى له ما رأى.'],[2,'الأندلس','لم يبق طويلا. عبر إلى الأندلس وزار غرناطة، آخر ممالك المسلمين هناك.'],[2,'مملكة مالي','سنة 1352 عبر الصحراء الكبرى مع القوافل إلى مملكة مالي، وزار تنبكتو ونهر النيجر، ثم رجع إلى المغرب سنة 1354.'],[3,'من الكلام إلى الكتاب','أمر السلطان أبو عنان كاتبه ابن جزي أن يدوّن ما يحكيه ابن بطوطة. فأملى عليه ذكرياته، وكتبها ابن جزي بأسلوب أدبي، وانتهى الكتاب سنة 1356 تقريبا باسم «تحفة النظار في غرائب الأمصار وعجائب الأسفار». ولأنه كتب من الذاكرة بعد سنوات، يرى المؤرخون أن فيه أخطاء وأشياء أخذها عن غيره، لكنه يبقى مصدرا ثمينا لحياة الناس في القرن الرابع عشر.'],[3,'كم سافر؟','يقدّر الباحثون أنه قطع أكثر من مئة ألف كيلومتر في قرابة ثلاثين سنة، بالمشي والجِمال والسفن. وهذه مسافة لم يقطعها أحد قبل عصر الآلات تقريبا. ولهذا يسميه كثيرون أمير الرحالين.'],[1,'الخلاصة','لولا أن الرحلة كُتبت، لضاع ما رآه. القصة تعيش حين تُروى.']],
   kp:['عاد إلى فاس سنة 1349','زار الأندلس ومملكة مالي بعد عودته','أملى رحلته على ابن جزي بأمر أبي عنان'],ex:'كثير من التجارب العظيمة تضيع لأن أصحابها لم يكتبوها. ابن بطوطة عاش الرحلة، وابن جزي حفظها لنا.',
   exo:['اكتب صفحة عن أجمل رحلة قمت بها قبل أن تنساها','اسأل جدك أو جدتك عن قصة قديمة واكتبها','قارن بين رحلة ابن بطوطة وأي رحلة حديثة تعرفها'],
   q:[['لمن أملى ابن بطوطة رحلته؟',['ابن خلدون','ابن جزي','ابن رشد'],1,'كتبها ابن جزي بأمر السلطان أبي عنان.'],['ما المملكة الإفريقية التي زارها بعد عودته؟',['مالي','الحبشة','مصر'],0,'عبر الصحراء إلى مالي وتنبكتو.']],
   c:[['ما الاسم الكامل لكتاب الرحلة؟','تحفة النظار في غرائب الأمصار وعجائب الأسفار.'],['كم قطع ابن بطوطة تقريبا؟','أكثر من مئة ألف كيلومتر في قرابة ثلاثين سنة.']]}
 ]});
const LIB_SHOEDOG=mk({id:'lib-shoedog',month:'2026-12-24',cc:['#E8662B','#1C1C1C'],title:'صانع الأحذية',orig:'Shoe Dog',author:'فيل نايت',genre:'سير ذاتية',icon:'rocket',
 blurb:'مؤسس نايكي يحكي كيف بدأ ببيع أحذية يابانية من صندوق سيارته، وكيف كادت الشركة تموت مرات كثيرة قبل أن تصبح من أشهر العلامات في العالم.',
 one:'فكرة يسميها الناس جنونا، وصبر لا يتوقف.',
 L:[
  {title:'فكرة مجنونة',obj:'كيف تبدأ شركة من فكرة صغيرة',sum:'سنة 1962 كان فيل نايت شابا عاديا. آمن بفكرة كتبها في الجامعة: أحذية الجري اليابانية يمكن أن تنافس الأحذية الألمانية. فسافر إلى اليابان ليجرب.',kw:['Nike','Onitsuka','Japan','نايكي','اليابان'],
   s:[[1,'فكرة الدرس','فيل نايت كان عداءً متوسطا في جامعة أوريغون. لم يكن نجما، لكنه أحب الجري كثيرا.'],[1,'بحث جامعي','في دراسة الإدارة كتب بحثا يقول: كما نجحت الكاميرات اليابانية أمام الألمانية، يمكن أن تنجح أحذية الجري اليابانية أيضا.'],[2,'السفر إلى اليابان','سنة 1962، وعمره 24 سنة، سافر إلى اليابان. زار شركة أونيتسوكا التي تصنع أحذية «تايغر»، وطلب أن يصير موزعها في أمريكا.'],[2,'اسم من لا شيء','سألوه عن اسم شركته، ولم تكن عنده شركة أصلا. فاخترع اسما في اللحظة: «بلو ريبون». وطلب عينات ليبدأ.'],[3,'شريك غير متوقع','أرسل العينات إلى مدربه القديم في الجامعة، بيل باورمان، أشهر مدرب جري في أمريكا. لم يكتف باورمان بالإعجاب، بل عرض أن يصير شريكا. وضع كل واحد منهما 500 دولار، وبدأت الشركة سنة 1964. باورمان كان يرى في كل حذاء شيئا يمكن تحسينه، ونايت كان يرى فيه شيئا يمكن بيعه.'],[3,'لماذا لم ينتظر؟','كان نايت يعمل محاسبا ويدرّس في الجامعة. كان يمكن أن يبقى في وظيفة آمنة. لكنه كان يقول لنفسه إنه لا يريد أن يعيش حياة عادية دون أن يجرب شيئا يحبه. ولهذا بدأ صغيرا جدا، وهو ما زال يعمل.'],[1,'الخلاصة','لم ينتظر الظروف المثالية. بدأ بما عنده، وهو مؤمن بالفكرة.']],
   kp:['الفكرة بدأت من بحث جامعي','سافر إلى اليابان وعمره 24 سنة','بدأ مع مدربه باورمان بـ500 دولار لكل واحد'],ex:'كثير من الناس ينتظرون المال الكافي ليبدأوا. نايت بدأ بعينات قليلة ووظيفة جانبية.',
   exo:['اكتب فكرة مشروع تؤمن بها في جملة واحدة','حدّد أصغر خطوة يمكن أن تختبر بها هذه الفكرة هذا الأسبوع','اكتب اسم شخص يمكن أن يكون شريكك أو مرشدك'],
   q:[['ما الفكرة التي آمن بها نايت؟',['أن الأحذية الألمانية هي الأفضل','أن أحذية الجري اليابانية يمكن أن تنافس','أن الجري رياضة بلا مستقبل'],1,'كتبها في بحث جامعي ثم جربها.'],['من كان شريكه الأول؟',['مدربه بيل باورمان','صديق من اليابان','أخوه'],0,'وضع كل واحد منهما 500 دولار.']],
   c:[['ما الاسم الأول لشركة نايت؟','بلو ريبون.'],['متى سافر نايت إلى اليابان؟','سنة 1962.']]},
  {title:'البيع من صندوق السيارة',obj:'لماذا ينجح البيع حين تؤمن بما تبيع',sum:'كان نايت يبيع الأحذية في مسابقات الجري من صندوق سيارته. فشل قبلها في بيع الموسوعات، لكنه نجح هنا لأنه كان يؤمن بالجري نفسه.',kw:['sales','belief','runners','البيع','الإيمان'],
   s:[[1,'فكرة الدرس','وصلت أول الأحذية، فوضعها نايت في صندوق سيارته، وصار يذهب إلى مسابقات الجري ويبيعها للعدائين مباشرة.'],[1,'سر البيع','يقول إنه فشل من قبل في بيع الموسوعات، وكان يكره البيع. لكن الأحذية كانت تُباع بسهولة.'],[2,'لماذا؟','لأنه لم يكن يبيع حذاء فقط. كان يؤمن أن الجري يجعل العالم أفضل، وأن هذا الحذاء يجعل الجري أفضل. والناس يشعرون بالإيمان الحقيقي.'],[2,'أول موظف','جيف جونسون، أول موظف بدوام كامل، كان يكتب رسائل لكل زبون، ويسجل مقاساتهم وأسماءهم. كان يعامل العدائين كأصدقاء، لا كزبائن.'],[3,'المدرب المخترع','باورمان كان يفك الأحذية ويعيد صنعها لعدائيه. وذات صباح، وهو يأكل مع زوجته، نظر إلى آلة الوافل، فخطرت له فكرة: نعل بنتوءات صغيرة يمسك الأرض جيدا. صب المطاط في آلة الوافل وأفسدها، لكنه صنع النعل الذي سيشتهر لاحقا. الابتكار عنده كان يأتي من الملاحظة والتجريب، لا من المختبرات الكبيرة.'],[3,'النمو بلا مال','كانت المبيعات تتضاعف كل سنة تقريبا، ومع ذلك كان المال ناقصا دائما. لأن كل ربح كان يذهب لطلب أحذية أكثر. هذه مشكلة يعرفها كل صاحب مشروع: النمو السريع يحتاج مالا أكثر مما يتوقعه.'],[1,'الخلاصة','حين تؤمن بما تبيعه حقا، يصبح البيع حديثا صادقا لا إقناعا.']],
   kp:['الإيمان بالمنتج يجعل البيع صادقا','العلاقة مع الزبون أهم من الصفقة','النمو السريع يحتاج مالا كثيرا'],ex:'بائع يحب الكتب يقنعك بكتاب في دقيقة، لأنه يحكي عنه بحماس. وبائع لا يهتم يحتاج ساعة ولا يقنعك.',
   exo:['اكتب ثلاثة أسباب حقيقية تجعلك تؤمن بمنتجك أو خدمتك','اكتب رسالة شكر قصيرة لآخر زبون تعاملت معه','احسب: إذا تضاعفت مبيعاتك، كم مالا تحتاج لتغطي الطلب؟'],
   q:[['لماذا نجح نايت في بيع الأحذية بعد فشله في الموسوعات؟',['لأن الأحذية رخيصة','لأنه كان يؤمن بالجري وبالمنتج','لأن العدائين كانوا أصدقاءه'],1,'الإيمان الحقيقي يُرى ويُحس.'],['من أين جاءت فكرة نعل الوافل؟',['من مختبر كبير','من آلة الوافل في مطبخ باورمان','من شركة يابانية'],1,'صب المطاط في آلة الوافل.']],
   c:[['من هو جيف جونسون؟','أول موظف بدوام كامل في الشركة.'],['لماذا كان المال ناقصا رغم النمو؟','لأن كل ربح يذهب لطلب أحذية أكثر.']]},
  {title:'نايكي تولد من أزمة',obj:'كيف تتحول الأزمة إلى بداية جديدة',sum:'حين حاولت أونيتسوكا أن تتخلى عنهم، صنعوا علامتهم الخاصة: نايكي، بشعار رسمته طالبة مقابل 35 دولارا. ثم ربحوا القضية في المحكمة.',kw:['swoosh','brand','crisis','الشعار','الأزمة'],
   s:[[1,'فكرة الدرس','بعد سنوات من العمل، اكتشف نايت أن أونيتسوكا تبحث عن موزع آخر في أمريكا. كل ما بناه كان مهددا.'],[1,'قرار صعب','بدل أن ينتظر، قرر أن يصنع أحذية تحمل اسما خاصا بهم، في مصانع أخرى.'],[2,'الشعار بـ35 دولارا','طلب من طالبة في الجامعة، كارولين ديفيدسون، أن ترسم شعارا. رسمت علامة تشبه الحركة، وأخذت 35 دولارا. لم يعجب نايت كثيرا، لكنه قال: ربما يعجبني مع الوقت.'],[2,'الاسم من حلم','جيف جونسون رأى في حلمه اسم «نايكي»، إلهة النصر عند الإغريق. اختاروه في آخر لحظة قبل الطباعة.'],[3,'المحكمة','رفعت أونيتسوكا قضية، ورفعت بلو ريبون قضية مضادة. سنة 1974 ربحت شركة نايت القضية. يحكي نايت أن الصدق كان سلاحهم: قالوا الحقيقة كما هي، وصدّقهم القاضي. كانت هذه نهاية الاعتماد على شريك واحد، وبداية علامة مستقلة.'],[3,'البنك يغلق الباب','في أزمة أخرى، أغلق البنك حسابهم وظنوا أنهم سيفلسون. أنقذتهم شركة تجارية يابانية اسمها نيشو إيواي، وثقت بهم وقدمت لهم التمويل. يقول نايت إن الشركة كانت على حافة الموت مرات كثيرة، وكل مرة كان ينقذها شخص آمن بهم في الوقت المناسب.'],[1,'الخلاصة','الأزمة التي أخافتهم أكثر، هي التي جعلتهم يصنعون نايكي.']],
   kp:['حين تعتمد على شريك واحد، أنت في خطر','الشعار رُسم بـ35 دولارا','الصدق ساعدهم في ربح القضية'],ex:'محل صغير يبيع منتجات مورّد واحد. حين يرفع المورّد الأسعار، يتوقف كل شيء. لو كان عنده منتجه الخاص، لما كان رهينة لغيره.',
   exo:['اكتب أكبر خطر يهدد مشروعك إن اختفى شخص أو مورّد واحد','اكتب خطة بديلة لهذا الخطر في ثلاثة أسطر','فكّر في علامة خاصة بك: ما اسمها؟'],
   q:[['كم كلف شعار نايكي في البداية؟',['35 دولارا','مليون دولار','5000 دولار'],0,'رسمته طالبة مقابل 35 دولارا.'],['من أنقذ الشركة حين أغلق البنك حسابها؟',['الحكومة','شركة تجارية يابانية','أونيتسوكا'],1,'نيشو إيواي قدمت لهم التمويل.']],
   c:[['من أين جاء اسم نايكي؟','من إلهة النصر عند الإغريق، رآه جيف جونسون في حلم.'],['متى ربحت الشركة قضيتها ضد أونيتسوكا؟','سنة 1974.']]},
  {title:'لا تتوقف',obj:'الدروس التي يتركها نايت لكل من يبدأ',sum:'وصلت نايكي إلى البورصة سنة 1980. ونصيحة نايت الأهم: دع الناس يسمون فكرتك جنونا، واستمر.',kw:['persistence','team','IPO','الاستمرار','الفريق'],
   s:[[1,'فكرة الدرس','سنة 1980 دخلت نايكي البورصة، وصار نايت مليونيرا. لكنه يقول إن المال لم يكن الهدف أبدا.'],[1,'فريق غريب','كان فريقه الأول مجموعة من الناس غير العاديين: محاسبون ومحامون ومدربون، لا أحد منهم يشبه رجال الأعمال. لكنهم كانوا يحبون ما يفعلونه.'],[2,'العدّاء بريفونتين','ستيف بريفونتين، عداء موهوب، كان من أوائل الرياضيين الذين لبسوا نايكي. موته في حادث سنة 1975 أحزن الفريق كثيرا، لكنه بقي رمزا لروح الشركة: الجري بكل ما فيك.'],[2,'الثمن الشخصي','يعترف نايت أنه قضى وقتا قليلا مع ابنيه. ويحكي هذا بندم، ليقول إن النجاح له ثمن يجب أن تعرفه قبل أن تدفعه.'],[3,'النصيحة الكبرى','يقول نايت ما معناه: إلى الشباب الذين يريدون أن يبدأوا، لا تتوقفوا. حتى حين يسمي الناس فكرتكم جنونا، استمروا. لا تفكروا في التوقف حتى تصلوا، ولا تفكروا كثيرا أين ستصلون. ويضيف أن العمل يجب أن يكون شيئا تحبه، حتى يصبح التعب نفسه ممتعا.'],[3,'ما معنى «شو دوغ»؟','هو اسم يطلقه نايت على من يعيش للأحذية: صانعوها وبائعوها ومصمموها، ممن يفكرون فيها ليلا ونهارا. ويقصد أن النجاح الكبير يأتي حين تهتم بشيء أكثر مما يهتم به أي أحد آخر.'],[1,'الخلاصة','ابدأ بما تحبه، وكن مستعدا للأزمات، ولا تتوقف.']],
   kp:['الفريق الذي يحب العمل يتفوق على الفريق التقليدي','النجاح له ثمن شخصي','الاستمرار رغم الشك هو السر'],ex:'مشروع صغير يبيع أقل مما توقع صاحبه في أول سنة. من يتوقف هنا يخسر كل شيء، ومن يتعلم ويستمر قد يصل.',
   exo:['اكتب سببا يجعلك تحب العمل الذي تقوم به','اكتب ثمنا شخصيا مستعدا أن تدفعه، وآخر لن تدفعه أبدا','اكتب أكبر شك عندك في مشروعك، ثم خطوة تتجاوزه بها'],
   q:[['ما نصيحة نايت الأهم للشباب؟',['ابحثوا عن وظيفة آمنة','لا تتوقفوا حتى لو سموا فكرتكم جنونا','لا تأخذوا قروضا أبدا'],1,'الاستمرار هو جوهر الكتاب.'],['ماذا يعني «شو دوغ»؟',['كلب يحرس المصنع','شخص يعيش للأحذية ويفكر فيها دائما','اسم أول حذاء'],1,'من يهتم بالأحذية أكثر من أي أحد.']],
   c:[['متى دخلت نايكي البورصة؟','سنة 1980.'],['ما الثمن الذي يندم عليه نايت؟','الوقت القليل الذي قضاه مع ابنيه.']]}
 ]});
const LIB_CARNEGIE=mk({id:'lib-carnegie',month:'2026-12-24',cc:['#E2B33C','#23306B'],title:'كيف تكسب الأصدقاء وتؤثر في الناس',orig:'How to Win Friends and Influence People',author:'ديل كارنيغي',genre:'التواصل',icon:'user',
 blurb:'من أشهر كتب العلاقات في العالم. قواعد بسيطة لتجعل الناس يحبونك، ويقتنعون بفكرتك، ويتغيرون دون أن تجرحهم.',
 one:'الناس لا يتحركون بالمنطق وحده، بل بما يشعرون به.',
 L:[
  {title:'لا تنتقد ولا تلم',obj:'لماذا لا ينجح النقد في تغيير الناس',sum:'النقد يجعل الناس يدافعون عن أنفسهم ولا يغيرون شيئا. بدله، أعط تقديرا صادقا، وتحدث عما يريده الآخر.',kw:['criticism','appreciation','Carnegie','النقد','التقدير'],
   s:[[1,'فكرة الدرس','نشر ديل كارنيغي هذا الكتاب سنة 1936، بعد سنوات من تدريب الناس على الكلام والعلاقات. وبيعت منه ملايين النسخ.'],[1,'القاعدة الأولى','لا تنتقد، ولا تدِن، ولا تشتكِ. لأن الإنسان حين يُنتقد يدافع عن نفسه، ويبحث عن أعذار، ولا يتغير.'],[2,'الرسالة التي لم تُرسل','يحكي أن الرئيس الأمريكي لينكولن كتب رسالة غاضبة لقائد في الجيش، ثم لم يرسلها. فهم أن الغضب لن يصلح شيئا، وسيخسر الرجل.'],[2,'التقدير الصادق','أقوى رغبة عند الإنسان أن يشعر بأنه مهم. حين تمدح عملا حقيقيا بصدق، يتغير الناس أسرع من أي نقد.'],[3,'الطُّعم الذي يحبه السمك','يقول كارنيغي: حين تصطاد، لا تضع في السنارة الحلوى التي تحبها أنت، بل الدودة التي يحبها السمك. كذلك الناس: إن أردت أن يفعل أحد شيئا، تحدث عما يريده هو، لا عما تريده أنت. الطفل لا يأكل ليرضي أمه، لكنه قد يأكل ليصير قويا مثل لاعبه المفضل.'],[3,'فرق مهم','التقدير ليس نفاقا. النفاق مدح كاذب يخرج من الفم ليأخذ شيئا. والتقدير صادق، يخرج من القلب، ويرى شيئا جيدا موجودا فعلا. الناس يعرفون الفرق بسرعة.'],[1,'الخلاصة','بدل أن تبحث عن الخطأ في الناس، ابحث عن الجيد فيهم وقله لهم.']],
   kp:['النقد يصنع دفاعا لا تغييرا','التقدير الصادق يحرك الناس','تحدث عما يريده الآخر'],ex:'مدير يقول لموظف: تقريرك متأخر كالعادة. وآخر يقول: عملك دقيق دائما، وأحتاجه قبل الخميس. الثاني يحصل على التقرير أسرع.',
   exo:['امدح اليوم ثلاثة أشخاص بشيء حقيقي فيهم','قبل أن تنتقد أحدا اليوم، اسأل: ماذا يريد هو؟','اكتب رسالة غاضبة ولا ترسلها، ثم اكتب واحدة هادئة'],
   q:[['لماذا لا ينجح النقد غالبا؟',['لأن الناس لا يسمعون','لأنه يجعل الإنسان يدافع عن نفسه','لأنه مضيعة للوقت فقط'],1,'النقد يحرك الدفاع لا التغيير.'],['ما الفرق بين التقدير والنفاق؟',['لا فرق','التقدير صادق والنفاق كاذب','النفاق أقوى'],1,'الناس يشعرون بالفرق بسرعة.']],
   c:[['ما أقوى رغبة عند الإنسان حسب كارنيغي؟','أن يشعر بأنه مهم.'],['ماذا يعني مثال السمك والدودة؟','تحدث عما يريده الآخر، لا عما تريده أنت.']]},
  {title:'ست طرق ليحبك الناس',obj:'كيف تبني علاقة طيبة مع أي شخص',sum:'اهتم بالناس اهتماما حقيقيا، وابتسم، وتذكر أسماءهم، واستمع إليهم، وتحدث عما يهمهم، واجعلهم يشعرون بأهميتهم بصدق.',kw:['interest','smile','names','listening','الابتسامة','الاستماع'],
   s:[[1,'فكرة الدرس','يقول كارنيغي إنك تكسب أصدقاء في شهرين باهتمامك بهم، أكثر مما تكسبه في سنتين وأنت تحاول أن تجعلهم يهتمون بك.'],[1,'الابتسامة','الابتسامة الصادقة تقول للآخر: أنا سعيد برؤيتك. وهي لا تكلف شيئا.'],[2,'الاسم','اسم الإنسان أجمل صوت يسمعه. حين تتذكر اسم شخص قابلته مرة، يشعر بأنه مهم عندك.'],[2,'الاستماع','أكثر الناس يحبون من يستمع إليهم، أكثر ممن يتكلم جيدا. اسأل أسئلة يحب الآخر أن يجيب عنها، ودعه يتحدث عن نفسه.'],[3,'تحدث عما يهمه','يحكي كارنيغي عن رئيس أمريكي كان يقرأ ليلة قبل كل زيارة عن الموضوع الذي يحبه ضيفه. فكان كل ضيف يخرج وهو يشعر أنه وجد صديقا. لم يكن ذلك خداعا، بل احتراما: أن تبذل جهدا لتفهم ما يحبه الآخر.'],[3,'اجعله يشعر بأهميته','في كل إنسان شيء يمكن أن تُعجب به بصدق. ابحث عنه، وقله. القاعدة الذهبية بسيطة: عامل الناس كما تحب أن يعاملوك، وأعطهم الاحترام الذي تريده لنفسك.'],[1,'الخلاصة','الناس يحبون من يهتم بهم حقا، لا من يحاول أن يبهرهم.']],
   kp:['الاهتمام الحقيقي يكسب الناس','الاسم والابتسامة لا يكلفان شيئا','المستمع الجيد يكسب أكثر من المتكلم الجيد'],ex:'زبون يدخل محلا، فيناديه البائع باسمه ويسأله عن ابنه المريض. هذا الزبون لن يذهب إلى محل آخر.',
   exo:['تذكّر اسم كل شخص تقابله اليوم وناده به','في محادثتك القادمة، اسأل ثلاثة أسئلة قبل أن تتحدث عن نفسك','ابتسم لعشرة أشخاص اليوم ولاحظ ردة فعلهم'],
   q:[['ما الذي يكسب الأصدقاء أسرع حسب كارنيغي؟',['أن تبهرهم بإنجازاتك','أن تهتم بهم اهتماما حقيقيا','أن تهديهم'],1,'الاهتمام بالآخر يكسبه أسرع.'],['ما أجمل صوت عند الإنسان؟',['الموسيقى','اسمه','صوت المطر'],1,'تذكّر الاسم يجعل الشخص يشعر بأهميته.']],
   c:[['كيف تكون محادثا جيدا؟','كن مستمعا جيدا وشجّع الآخر على الحديث عن نفسه.'],['ما القاعدة الذهبية؟','عامل الناس كما تحب أن يعاملوك.']]},
  {title:'كيف تقنع دون جدال',obj:'طرق تجعل الناس يقتنعون بفكرتك',sum:'لا أحد يربح الجدال. احترم رأي الآخر، واعترف بخطئك بسرعة، وابدأ بلطف، واجعله يقول «نعم» من البداية، ودعه يشعر أن الفكرة فكرته.',kw:['argument','persuasion','yes','الإقناع','الجدال'],
   s:[[1,'فكرة الدرس','يقول كارنيغي: الطريقة الوحيدة لتربح الجدال هي أن تتجنبه. لأنك إن خسرت فقد خسرت، وإن ربحت جرحت الآخر فلن يقتنع.'],[1,'لا تقل له إنه مخطئ','حين تقول لأحد «أنت مخطئ»، يغلق أذنيه. قل بدلها: ربما أكون مخطئا، دعنا نرى معا.'],[2,'اعترف بسرعة','إن أخطأت، اعترف قبل أن يقولها غيرك. الاعتراف السريع يطفئ الغضب، ويجعل الآخر أكثر لطفا معك.'],[2,'ابدأ بلطف','الكلمة الطيبة تفتح الباب، والغضب يغلقه. ابدأ دائما بما تتفقان عليه.'],[3,'طريقة «نعم، نعم»','يذكر كارنيغي طريقة تنسب إلى سقراط: ابدأ بأسئلة يجيب عنها الآخر بنعم. كل «نعم» تجعله أقرب إليك، وتجعل قول «لا» في النهاية أصعب. أما إن بدأ بـ«لا»، فكبرياؤه سيجعله يتمسك بها حتى لو اقتنع داخليا.'],[3,'اجعلها فكرته','الناس يحبون أفكارهم أكثر من أفكار غيرهم. بدل أن تفرض فكرتك، اسأل أسئلة تقود الآخر إليها، واتركه يصل إليها بنفسه. وحين يقولها، دعه يأخذ الفضل. المهم أن تتحقق الفكرة، لا أن يُذكر اسمك.'],[1,'الخلاصة','الإقناع ليس معركة. هو أن تساعد الآخر على أن يرى ما تراه، وهو يشعر بالاحترام.']],
   kp:['لا أحد يربح الجدال','الاعتراف السريع بالخطأ يطفئ الغضب','الناس يحبون الأفكار التي يصلون إليها بأنفسهم'],ex:'بائع يسأل الزبون: تحب هاتفا تدوم بطاريته طويلا؟ نعم. وكاميرا جيدة؟ نعم. وسعر مناسب؟ نعم. ثم يريه الهاتف الذي يجمع الثلاثة.',
   exo:['في نقاشك القادم، ابدأ بنقطة تتفقان عليها','اعترف بخطأ صغير اليوم قبل أن يذكره أحد','حوّل طلبا تريده إلى سؤال يقود الآخر إليه'],
   q:[['ما الطريقة الوحيدة لربح الجدال؟',['أن ترفع صوتك','أن تتجنبه','أن تجمع أدلة كثيرة'],1,'الجدال يجرح حتى حين تربحه.'],['لماذا تبدأ بأسئلة جوابها «نعم»؟',['لأنها أسرع','لأنها تقرب الآخر منك وتصعب عليه الرفض','لأنها لطيفة فقط'],1,'كل «نعم» تبني الاتفاق.']],
   c:[['ماذا تقول بدل «أنت مخطئ»؟','ربما أكون مخطئا، دعنا نرى معا.'],['لماذا تترك الآخر يأخذ الفضل؟','لأن الناس يحبون أفكارهم أكثر، والمهم أن تتحقق الفكرة.']]},
  {title:'كيف تقود الناس دون أن تجرحهم',obj:'طرق القائد لتغيير الآخرين',sum:'ابدأ بالمدح، وأشر إلى الخطأ بلطف، وتحدث عن أخطائك أولا، واسأل بدل أن تأمر، واحفظ كرامة الآخر، وامدح كل تحسن صغير.',kw:['leadership','feedback','respect','القيادة','الملاحظة'],
   s:[[1,'فكرة الدرس','القائد الحقيقي يغيّر الناس دون أن يجعلهم يشعرون بالإهانة. وهذا ممكن بقواعد بسيطة.'],[1,'ابدأ بالمدح','كما يبدأ الحلاق بالصابون قبل الموس، ابدأ بشيء جيد قبل أن تطلب التغيير.'],[2,'أشر إلى الخطأ بلطف','بدل «لكن»، استعمل «و». مثال: عملك ممتاز، وسيصبح أفضل إن رتبنا الأرقام. كلمة «لكن» تمحو كل المدح الذي قبلها.'],[2,'تحدث عن أخطائك أولا','حين تقول: أنا أيضا كنت أخطئ في هذا، يصبح الآخر مستعدا ليسمعك.'],[3,'اسأل بدل أن تأمر','الأمر يصنع مقاومة، والسؤال يصنع مشاركة. «هل تظن أننا نستطيع أن ننهيه اليوم؟» أفضل من «أنهه اليوم». السؤال يجعل الآخر شريكا في القرار، فيعمل بحماس أكبر. واحفظ دائما كرامته: لا تصحح أحدا أمام الناس، فالإنسان ينسى الخطأ ولا ينسى الإهانة.'],[3,'سمعة يعيش لها','أعط الآخر سمعة طيبة ليحافظ عليها. قل لموظف: أعرف أنك دقيق دائما. فيحاول أن يبقى دقيقا ليستحق هذه الكلمة. وامدح كل تحسن صغير، فالتشجيع يجعل الخطأ يبدو سهل الإصلاح.'],[1,'الخلاصة','غيّر الناس بالاحترام والتشجيع، لا بالأوامر والإهانة.']],
   kp:['ابدأ بالمدح قبل الملاحظة','اسأل بدل أن تأمر','لا تصحح أحدا أمام الناس'],ex:'أب يرى ابنه يرتب غرفته نصف ترتيب. بدل أن يقول: ما زالت فوضى، يقول: أحسنت في السرير، وغدا نرتب المكتب معا.',
   exo:['حوّل أمرا واحدا تقوله كل يوم إلى سؤال','امدح تحسنا صغيرا عند شخص قريب منك','استبدل كلمة «لكن» بـ«و» في ملاحظتك القادمة'],
   q:[['لماذا تتجنب كلمة «لكن» بعد المدح؟',['لأنها طويلة','لأنها تمحو المدح الذي قبلها','لأنها غير مهذبة'],1,'استعمل «و» بدلها.'],['ما الذي ينساه الإنسان وما الذي لا ينساه؟',['ينسى الإهانة ولا ينسى الخطأ','ينسى الخطأ ولا ينسى الإهانة','لا ينسى شيئا'],1,'لهذا لا تصحح أحدا أمام الناس.']],
   c:[['لماذا تسأل بدل أن تأمر؟','لأن السؤال يجعل الآخر شريكا فيعمل بحماس.'],['ماذا يعني أن تعطي سمعة طيبة؟','أن تصف الآخر بصفة جيدة ليحاول أن يستحقها.']]}
 ]});
const LIB_INFLUENCE=mk({id:'lib-influence',month:'2026-12-24',cc:['#C8372D','#1A1A2E'],title:'التأثير: علم نفس الإقناع',orig:'Influence',author:'روبرت تشالديني',genre:'التسويق والإقناع',icon:'chart',
 blurb:'لماذا نقول «نعم» دون أن نفكر؟ عالم نفس قضى سنوات يدرس البائعين والمعلنين، واكتشف ستة مبادئ تحرك قراراتنا.',
 one:'نحن لا نقرر بالمنطق فقط. هناك اختصارات في عقولنا يعرفها البائع الماهر.',
 L:[
  {title:'رد الجميل والالتزام',obj:'مبدآن يجعلانك تقول «نعم»',sum:'نشعر بأننا مدينون لمن أعطانا شيئا، فنرد الجميل. ونحب أن نبقى متسقين مع ما قلناه أو فعلناه من قبل.',kw:['reciprocity','commitment','consistency','رد الجميل','الالتزام'],
   s:[[1,'فكرة الدرس','روبرت تشالديني عالم نفس أمريكي. ليفهم الإقناع، اشتغل متدربا عند بائعين ومعلنين وجامعي تبرعات، ونشر كتابه سنة 1984.'],[1,'اختصارات العقل','عقولنا تأخذ اختصارات لتقرر بسرعة. هذه الاختصارات مفيدة غالبا، لكن من يعرفها يستطيع أن يستعملها ضدنا.'],[2,'رد الجميل','حين يعطيك أحد هدية صغيرة، تشعر أنك مدين له. لهذا يعطيك البائع تذوقا مجانيا قبل أن يعرض عليك الشراء.'],[2,'الوردة في المطار','يذكر الكتاب جماعة كانت توزع وردة على المسافرين ثم تطلب تبرعا. كثيرون كانوا يتبرعون رغم أنهم لا يريدون الوردة، لأن رد الجميل أقوى من رغبتهم.'],[3,'الالتزام والاتساق','نحب أن نكون متسقين مع ما قلناه. لهذا يطلب منك البعض «نعم» صغيرة أولا، ثم طلبا أكبر. في تجربة مشهورة، قبل الناس وضع لافتة كبيرة في حديقتهم بعد أن قبلوا قبلها بأسابيع لافتة صغيرة جدا. الخطوة الصغيرة غيرت صورتهم عن أنفسهم، فصار الطلب الكبير متسقا معها.'],[3,'اكتبها','الالتزام المكتوب أقوى من الكلام. من يكتب هدفه بيده يلتزم به أكثر. وهذا مفيد لك: اكتب وعودك لنفسك، وستفي بها أكثر.'],[1,'الخلاصة','أعط قبل أن تطلب، وابدأ بخطوة صغيرة.']],
   kp:['نرد الجميل لمن أعطانا أولا','«نعم» صغيرة تقود إلى «نعم» كبيرة','الالتزام المكتوب أقوى'],ex:'محل حلويات يعطي كل زبون قطعة صغيرة يتذوقها. كثير منهم يشترون، ليس لأنهم جائعون، بل لأنهم أخذوا شيئا.',
   exo:['فكّر: ماذا يمكن أن تعطي زبونك مجانا قبل أن تطلب منه؟','اكتب هدفا لك بخط يدك وعلقه أمامك','لاحظ اليوم موقفا قلت فيه «نعم» لأنك أخذت شيئا'],
   q:[['لماذا يعطي البائع تذوقا مجانيا؟',['ليتخلص من البضاعة','ليشعرك بأنك مدين له','لأنه كريم فقط'],1,'هذا مبدأ رد الجميل.'],['ما فائدة «نعم» الصغيرة؟',['تجعل الطلب الكبير متسقا معها','لا فائدة لها','تنهي الحوار'],0,'نحب أن نبقى متسقين مع ما قبلناه.']],
   c:[['ما مبدأ رد الجميل؟','نشعر بأننا مدينون لمن أعطانا شيئا.'],['لماذا الالتزام المكتوب أقوى؟','لأننا نحب أن نبقى متسقين مع ما كتبناه بأيدينا.']]},
  {title:'الدليل الاجتماعي والإعجاب',obj:'لماذا نتبع الناس ومن نحب',sum:'حين لا نعرف ماذا نفعل، ننظر إلى ما يفعله الآخرون. ونقول «نعم» بسهولة لمن نحبه ويشبهنا.',kw:['social proof','liking','similarity','الدليل الاجتماعي','الإعجاب'],
   s:[[1,'فكرة الدرس','حين لا نكون متأكدين، ننظر إلى الناس حولنا لنعرف الصواب. يسمي تشالديني هذا «الدليل الاجتماعي».'],[1,'الضحك المسجل','لهذا تضع البرامج الكوميدية ضحكا مسجلا. نعرف أنه مزيف، ومع ذلك نضحك أكثر حين نسمعه.'],[2,'الأكثر مبيعا','حين يقول البائع «هذا الأكثر مبيعا»، يصبح المنتج أسهل في الشراء. لأننا نفكر: كل هؤلاء لا يمكن أن يكونوا مخطئين.'],[2,'من يشبهنا','الدليل الاجتماعي يصبح أقوى حين يأتي من أناس يشبهوننا: نفس العمر، أو المدينة، أو الحياة. لهذا تنجح شهادات الزبائن الحقيقيين.'],[3,'الإعجاب','نقول «نعم» بسهولة لمن نحبه. ونحب من يشبهنا، ومن يمدحنا، ومن نعرفه ونتعاون معه. يذكر الكتاب حفلات البيع في البيوت: المرأة تشتري من صديقتها التي استضافتها، لا من شركة لا تعرفها. الصداقة هنا هي التي تبيع، لا المنتج وحده.'],[3,'انتبه لنفسك','إن شعرت أنك تحب البائع أكثر من المنتج، فافصل بينهما. اسأل نفسك: لو باعه لي شخص لا أعرفه، هل كنت سأشتريه؟ هذا السؤال يحميك من قرار تندم عليه.'],[1,'الخلاصة','الناس يتبعون الناس، ويشترون ممن يحبون.']],
   kp:['نتبع الآخرين حين لا نكون متأكدين','الدليل من أناس يشبهوننا أقوى','نقول «نعم» لمن نحبه'],ex:'مطعمان متجاوران: واحد فارغ وواحد مليء. أغلب الناس يدخلون المليء دون أن يعرفوا طعم الأكل.',
   exo:['اجمع ثلاث شهادات حقيقية من زبائن أو أصدقاء عن عملك','اكتب ثلاثة أشياء تشترك فيها مع زبونك المثالي','قبل شرائك القادم، اسأل: هل أحب المنتج أم البائع؟'],
   q:[['لماذا ينجح الضحك المسجل؟',['لأنه مضحك','لأنه دليل اجتماعي يجعلنا نضحك أكثر','لأن الناس لا يلاحظونه'],1,'نتبع رد فعل الآخرين حتى لو عرفنا أنه مسجل.'],['متى يكون الدليل الاجتماعي أقوى؟',['حين يأتي من أناس يشبهوننا','حين يأتي من الإعلانات','حين يكون مكتوبا بالإنجليزية'],0,'التشابه يقوي التأثير.']],
   c:[['ما الدليل الاجتماعي؟','أن ننظر إلى ما يفعله الناس لنعرف الصواب.'],['كيف تحمي نفسك من مبدأ الإعجاب؟','افصل بين حبك للبائع وقيمة المنتج.']]},
  {title:'السلطة والندرة',obj:'لماذا نطيع الخبير ونطلب النادر',sum:'نثق بمن يبدو خبيرا أو صاحب سلطة، حتى دون دليل. ونريد الشيء أكثر حين يكون نادرا أو قليل الوقت.',kw:['authority','scarcity','الخبرة','الندرة'],
   s:[[1,'فكرة الدرس','تربينا على احترام الخبير وصاحب السلطة. وهذا مفيد غالبا، لكنه يجعلنا نطيع أحيانا دون أن نفكر.'],[1,'رموز السلطة','اللقب والزي الرسمي والسيارة الفاخرة تجعلنا نثق بالشخص بسرعة، حتى قبل أن نعرف ما يقوله.'],[2,'تجربة ميلغرام','يذكر الكتاب تجربة مشهورة: طلب باحث من متطوعين أن يعطوا صدمات كهربائية لشخص آخر. لم تكن الصدمات حقيقية، لكن المتطوعين لم يعرفوا ذلك. وكثيرون استمروا لأن رجلا في معطف أبيض قال لهم: استمروا.'],[2,'الندرة','نريد الشيء أكثر حين نخاف أن نخسره. «كمية محدودة» و«العرض ينتهي اليوم» تجعلنا نتحرك بسرعة.'],[3,'تجربة البسكويت','في تجربة، أعطى باحثون الناس بسكويتا من وعاء فيه قطعتان، ومن وعاء آخر فيه عشر قطع. فقال الناس إن بسكويت الوعاء شبه الفارغ أطيب، رغم أنه نفس البسكويت. وحين صار الوعاء فارغا فجأة أمامهم، أعجبهم أكثر. الندرة تغير طعم الأشياء في عقولنا.'],[3,'الحرية المهددة','الندرة تعمل لأن الإنسان يكره أن تُؤخذ منه حرية الاختيار. حين يقال لك «لن تستطيع الحصول عليه بعد اليوم»، تريده فجأة أكثر. والحل أن تسأل: هل أريده لأنه مفيد لي، أم لأنني أخاف أن يفوتني فقط؟'],[1,'الخلاصة','تأكد أن الخبير خبير فعلا، وأن الندرة لا تقرر بدلا منك.']],
   kp:['رموز السلطة تجعلنا نثق بسرعة','الندرة تجعل الشيء أثمن في عقولنا','اسأل: هل أريده أم أخاف أن يفوتني؟'],ex:'إعلان يقول «بقيت 3 قطع فقط». كثير من الناس يشترون في دقائق، ولو قيل «المخزون كبير» لانتظروا أياما.',
   exo:['لاحظ اليوم ثلاثة إعلانات تستعمل الندرة','اكتب خبرة حقيقية عندك يمكن أن يثق بها زبونك','قبل أي شراء سريع، انتظر ساعة واحدة'],
   q:[['ماذا أظهرت تجربة البسكويت؟',['أن البسكويت النادر يبدو أطيب','أن الناس لا يحبون البسكويت','أن الوعاء الكبير أفضل'],0,'الندرة غيرت الطعم في عقولهم.'],['لماذا تعمل الندرة؟',['لأننا نكره أن تُؤخذ منا حرية الاختيار','لأن الأشياء النادرة أجود دائما','لأن البائعين صادقون'],0,'نريد ما نخاف أن نخسره.']],
   c:[['ما رموز السلطة؟','اللقب والزي والمظهر التي تجعلنا نثق بسرعة.'],['ما السؤال الذي يحميك من الندرة؟','هل أريده لأنه مفيد، أم أخاف أن يفوتني فقط؟']]},
  {title:'استعملها بصدق',obj:'كيف تحمي نفسك وتقنع بشرف',sum:'هذه المبادئ ليست شرا في ذاتها. الخطر حين تستعمل بالكذب. والطريقة الصحيحة أن تستعملها بأدلة حقيقية، وأن تحمي نفسك ممن يزيفها.',kw:['ethics','defense','الصدق','الحماية'],
   s:[[1,'فكرة الدرس','المبادئ الستة: رد الجميل، الالتزام، الدليل الاجتماعي، الإعجاب، السلطة، الندرة. كلها تعمل لأنها تساعدنا غالبا على قرارات سريعة وجيدة.'],[1,'الفرق المهم','تشالديني لا يقول إن الإقناع سيئ. يقول: المشكلة حين يُزيف الدليل، لا حين يُستعمل.'],[2,'أمثلة على التزييف','شهادات زبائن مخترعة، أو «عرض ينتهي اليوم» يتكرر كل يوم، أو خبير مزيف بمعطف أبيض. هذه كلها خداع.'],[2,'كيف تحمي نفسك','حين تشعر بالضغط لتقرر بسرعة، توقف. اسأل: أي مبدأ يُستعمل معي الآن؟ وهل الدليل حقيقي؟'],[3,'للتاجر الصادق','إن كان عندك منتج جيد، استعمل المبادئ بصدق: أعط قيمة حقيقية قبل البيع، واعرض شهادات زبائن حقيقيين، وأظهر خبرتك الفعلية، وقل الندرة الحقيقية فقط إن كانت موجودة. هكذا تبيع أكثر، ويرجع إليك الزبون، لأنه لم يشعر بأنه خُدع.'],[3,'المبدأ السابع','في طبعة لاحقة أضاف تشالديني مبدأ الوحدة: نتأثر أكثر بمن نشعر أنه منا، من عائلتنا أو بلدنا أو جماعتنا. لهذا تنجح كلمة «نحن» حين تكون صادقة.'],[1,'الخلاصة','اعرف المبادئ لتحمي نفسك، واستعملها بصدق لتقنع غيرك.']],
   kp:['المبادئ مفيدة حين تكون صادقة','التزييف هو الخطر','توقف حين تشعر بالضغط واسأل عن الدليل'],ex:'متجر إلكتروني يعرض تقييمات حقيقية بأسماء وصور الزبائن، وينهي العرض فعلا في موعده. يبيع أقل في يوم، لكنه يكسب ثقة سنوات.',
   exo:['راجع إعلانك أو صفحتك: أي مبدأ تستعمل؟ وهل هو صادق؟','اكتب المبادئ الستة من ذاكرتك','لاحظ موقفا ضغطك فيه أحد لتقرر بسرعة، وماذا كان المبدأ؟'],
   q:[['متى يصبح الإقناع خداعا؟',['حين يُستعمل','حين يُزيف الدليل','حين يكون المنتج غاليا'],1,'المشكلة في التزييف لا في المبدأ.'],['ما المبدأ الذي أضافه تشالديني لاحقا؟',['الوحدة','السرعة','الجمال'],0,'نتأثر بمن نشعر أنه منا.']],
   c:[['ما المبادئ الستة؟','رد الجميل، الالتزام، الدليل الاجتماعي، الإعجاب، السلطة، الندرة.'],['ماذا تفعل حين تشعر بضغط لتقرر بسرعة؟','توقف واسأل: أي مبدأ يُستعمل، وهل الدليل حقيقي؟']]}
 ]});
const LIB_BODY=mk({id:'lib-body',month:'2026-12-24',cc:['#3F7F8C','#1D2B3A'],title:'جسمك يتذكر كل شيء',orig:'The Body Keeps the Score',author:'بيسل فان دير كولك',genre:'الصحة النفسية',icon:'heart',
 blurb:'طبيب نفسي قضى أكثر من ثلاثين سنة مع ناجين من الحروب والعنف، يشرح كيف تبقى الصدمة في الجسد لا في الذاكرة فقط، وكيف يمكن التعافي منها.',
 one:'الصدمة لا تبقى في الماضي. الجسد يعيشها من جديد، والجسد أيضا طريق للشفاء.',
 L:[
  {title:'الماضي الذي لا يمضي',obj:'ما الصدمة وكيف تبقى في الحاضر',sum:'الصدمة ليست ما حدث فقط، بل ما بقي في الجسد بعده. الدماغ والجسد يتصرفان كأن الخطر ما زال موجودا.',kw:['trauma','veterans','PTSD','الصدمة','الذاكرة'],
   s:[[1,'فكرة الدرس','بيسل فان دير كولك طبيب نفسي. في السبعينيات بدأ يعمل مع جنود عادوا من حرب فيتنام، وكانوا يعيشون الحرب في أحلامهم كل ليلة.'],[1,'ماذا لاحظ؟','الحرب انتهت، لكن أجسادهم لم تعرف ذلك. صوت عادي أو رائحة كانت تكفي ليعودوا إلى ساحة القتال في لحظة.'],[2,'ليست ذكرى عادية','الذكرى العادية نتذكرها كقصة لها بداية ونهاية. أما ذكرى الصدمة فتعود كقطع: صورة، صوت، إحساس في الجسد، كأنها تحدث الآن.'],[2,'لا تخص الحروب فقط','الصدمة يمكن أن تأتي من حادث، أو عنف، أو إهمال في الطفولة، أو فقدان مفاجئ. والكتاب يقول إنها أكثر انتشارا مما نظن.'],[3,'الجسد يدفع الثمن','يشرح الكاتب أن الجسد الذي عاش خطرا كبيرا قد يبقى في حالة استنفار: قلب يدق بسرعة، عضلات مشدودة، نوم متقطع، أو العكس تماما: خدر وغياب، كأن الإنسان انفصل عن نفسه. وكثير من الناس لا يربطون هذه الأعراض بما حدث لهم قبل سنوات.'],[3,'تنبيه مهم','هذا ملخص لفهم الأفكار، وليس علاجا ولا تشخيصا. إن كنت تحمل ألما قديما يؤثر في حياتك، فالحديث مع طبيب أو معالج نفسي مختص خطوة شجاعة وصحيحة.'],[1,'الخلاصة','الصدمة تعيش في الحاضر، لا في الماضي فقط. وفهم هذا أول خطوة للتعافي.']],
   kp:['الصدمة تبقى في الجسد بعد انتهاء الحدث','ذكرى الصدمة تعود كقطع لا كقصة','أعراض الجسد قد تكون مرتبطة بأحداث قديمة'],ex:'شخص نجا من حادث سير قبل سنوات. ما زال قلبه يدق بقوة كلما سمع صوت فرامل، رغم أنه يعرف أنه بأمان.',
   exo:['لاحظ اليوم متى يتوتر جسمك، وماذا حدث قبلها','اكتب ثلاثة أشياء تجعلك تشعر بالأمان','إن كنت تحمل ألما قديما، اكتب اسم مختص أو شخص تثق به يمكن أن تتحدث معه'],
   q:[['كيف تختلف ذكرى الصدمة عن الذكرى العادية؟',['هي أوضح وأجمل','تعود كقطع كأنها تحدث الآن','لا تختلف'],1,'الذكرى العادية قصة، وذكرى الصدمة إحساس حاضر.'],['هل الكتاب بديل عن العلاج؟',['نعم','لا، الحديث مع مختص خطوة مهمة','فقط للأطفال'],1,'الفهم مفيد، لكن المختص يساعد في العلاج.']],
   c:[['مع من بدأ الكاتب عمله؟','مع جنود عائدين من حرب فيتنام.'],['لماذا يتوتر الجسد بعد الصدمة؟','لأنه يتصرف كأن الخطر ما زال موجودا.']]},
  {title:'ماذا يحدث في الدماغ',obj:'جهاز الإنذار وبرج المراقبة',sum:'في الدماغ جهاز إنذار سريع يكتشف الخطر، وجزء أهدأ يحكم على الموقف. الصدمة تجعل الإنذار حساسا جدا، وتضعف المراقبة.',kw:['amygdala','prefrontal','alarm','الدماغ','الإنذار'],
   s:[[1,'فكرة الدرس','يشبّه الكاتب جزءا عميقا من الدماغ اسمه اللوزة بجهاز كشف الدخان: يرن بسرعة حين يشم خطرا، قبل أن نفكر.'],[1,'برج المراقبة','وفي مقدمة الدماغ جزء يشبه برج المراقبة: ينظر إلى الموقف بهدوء ويقول: هذا ليس خطرا حقيقيا، اهدأ.'],[2,'بعد الصدمة','يصبح جهاز الإنذار حساسا جدا، يرن لأتفه سبب. ويضعف برج المراقبة، فلا يستطيع إطفاءه. فيعيش الإنسان في خوف دون سبب واضح.'],[2,'الرعب بلا كلمات','في دراسات صور الدماغ، لاحظ الباحثون أن منطقة الكلام تقل حركتها حين يعيش الناجي ذكرى الصدمة. لهذا يقول كثيرون: لا أجد كلمات لأصف ما حدث.'],[3,'لماذا لا ينفع المنطق وحده؟','لهذا لا يكفي أن تقول لشخص مصدوم: أنت بأمان الآن، فكّر بهدوء. الجزء الذي يفكر ليس هو الذي يتحكم في تلك اللحظة. التغيير يحتاج أن يشعر الجسد نفسه بالأمان، لا أن يفهم العقل فقط. ولهذا يهتم الكتاب بطرق تبدأ من الجسد: التنفس والحركة والإيقاع.'],[3,'الوقت يتجمد','يقول الكاتب إن الدماغ المصدوم يفقد أحيانا الإحساس بأن الحدث انتهى. الجزء الذي يرتب الذكريات في الزمن لا يعمل جيدا، فتبقى الذكرى بلا تاريخ، كأنها تحدث الآن دائما.'],[1,'الخلاصة','الخوف بعد الصدمة ليس ضعفا. هو جهاز إنذار يحتاج أن يتعلم الهدوء من جديد.']],
   kp:['اللوزة جهاز إنذار سريع','مقدمة الدماغ برج مراقبة يهدئ','الصدمة تقوي الإنذار وتضعف المراقبة'],ex:'كمن يعيش في بيت جهاز إنذار الحريق فيه يرن كلما طبخ أحد. ليس هناك حريق، لكن البيت كله متوتر دائما.',
   exo:['حين تشعر بخوف مفاجئ، سمّ ما تشعر به بصوت منخفض','جرّب أن تنظر حولك وتسمّي خمسة أشياء تراها','اكتب ما تعلمته عن جهاز الإنذار في دماغك بكلماتك'],
   q:[['بماذا يشبّه الكاتب اللوزة في الدماغ؟',['بالحاسوب','بجهاز كشف الدخان','بالقلب'],1,'ترن بسرعة حين تشم خطرا.'],['لماذا يصعب على الناجي أن يصف ما حدث؟',['لأنه نسي','لأن منطقة الكلام تقل حركتها أثناء الذكرى','لأنه لا يريد'],1,'لاحظت الدراسات ذلك في صور الدماغ.']],
   c:[['ما دور برج المراقبة في الدماغ؟','ينظر إلى الموقف بهدوء ويطفئ الإنذار حين لا يكون هناك خطر.'],['لماذا لا يكفي المنطق وحده؟','لأن الجسد يحتاج أن يشعر بالأمان، لا أن يفهم العقل فقط.']]},
  {title:'الانفصال عن الجسد',obj:'لماذا يبتعد الناجي عن نفسه',sum:'بعض الناجين يتعاملون مع الألم بالابتعاد عن أجسادهم: خدر وغياب وصعوبة في الشعور. والطفولة الصعبة تترك أثرا عميقا لأن الطفل لا يستطيع أن يهرب.',kw:['numbness','childhood','attachment','الطفولة','الخدر'],
   s:[[1,'فكرة الدرس','حين يكون الألم أكبر من أن يُحتمل، قد يختار العقل أن يطفئ الإحساس. يصبح الإنسان مخدرا، كأنه يرى حياته من بعيد.'],[1,'الثمن','هذا الخدر يحمي من الألم، لكنه يطفئ الفرح أيضا. فيقول الناجي: لا أشعر بشيء، لا حزن ولا سعادة.'],[2,'الإحساس الداخلي','يتحدث الكاتب عن قدرتنا على الشعور بما يحدث داخل أجسامنا: الجوع، التعب، التوتر. الصدمة تضعف هذه القدرة، فلا يعرف الإنسان ماذا يحتاج.'],[2,'الطفل الذي لا يهرب','الكبير قد يهرب من الخطر. أما الطفل الذي يعيش العنف أو الإهمال في بيته، فلا مكان له يهرب إليه. لهذا تترك صدمات الطفولة أثرا أعمق.'],[3,'دراسة كبيرة','يذكر الكتاب دراسة شملت آلاف البالغين في أمريكا، سألتهم عن تجارب صعبة في طفولتهم. وجدت أن من عاش تجارب صعبة أكثر، كان أكثر عرضة لمشاكل صحية ونفسية في الكبر. الرسالة ليست أن الماضي يحكم علينا، بل أن الطفولة الآمنة استثمار عظيم في صحة الإنسان كلها.'],[3,'العلاقة تشفي','الأطفال الذين وجدوا على الأقل شخصا واحدا يحبهم ويحميهم، كانوا أقدر على التعافي. الأمان مع إنسان آخر هو أساس الشفاء عند الكبير والصغير.'],[1,'الخلاصة','الخدر حماية مؤقتة. الشفاء يبدأ حين نعود للشعور بأجسادنا بأمان، ومع أناس نثق بهم.']],
   kp:['الخدر يحمي من الألم ويطفئ الفرح','الصدمة تضعف الإحساس بحاجات الجسد','العلاقة الآمنة أساس التعافي'],ex:'معلّم لاحظ أن تلميذا هادئا جدا لا يضحك ولا يغضب. بدل أن يعاقبه، صار يحييه كل صباح باسمه. بعد أسابيع بدأ التلميذ يبتسم.',
   exo:['توقف ثلاث مرات اليوم واسأل: ماذا يشعر جسمي الآن؟','اكتب اسم شخص تشعر معه بالأمان','إن كان عندك أطفال، خصص لهم عشر دقائق من الانتباه الكامل اليوم'],
   q:[['لماذا تترك صدمات الطفولة أثرا أعمق؟',['لأن الأطفال ينسون بسرعة','لأن الطفل لا يستطيع أن يهرب','لأن الأطفال أضعف ذكاء'],1,'الطفل يعيش الخطر بلا مخرج.'],['ما الذي يساعد الطفل على التعافي؟',['أن ينسى','وجود شخص واحد على الأقل يحبه ويحميه','المال'],1,'العلاقة الآمنة أساس الشفاء.']],
   c:[['ما ثمن الخدر بعد الصدمة؟','يطفئ الألم، ويطفئ الفرح أيضا.'],['ماذا وجدت الدراسة الكبيرة عن الطفولة؟','التجارب الصعبة في الطفولة ترتبط بمشاكل صحية ونفسية في الكبر.']]},
  {title:'طرق التعافي',obj:'كيف يمكن للجسد والعقل أن يتعافيا',sum:'يقترح الكتاب طرقا كثيرة: الحديث مع مختص، والتنفس الهادئ، واليوغا، والإيقاع والمسرح، وعلاجات حديثة. كلها تهدف لأن يشعر الإنسان بالأمان في جسده من جديد.',kw:['healing','breathing','yoga','therapy','التعافي','التنفس'],
   s:[[1,'فكرة الدرس','التعافي عند الكاتب ليس نسيان ما حدث. هو أن يعود الإنسان سيدا على نفسه، يعيش الحاضر دون أن يسحبه الماضي كل مرة.'],[1,'الأمان أولا','أول خطوة أن يجد الإنسان مكانا وأشخاصا يشعر معهم بالأمان. بدون أمان، لا يمكن أن يبدأ أي علاج.'],[2,'التنفس','التنفس البطيء العميق يرسل للجسد رسالة: أنت بأمان. وهو أداة بسيطة يمكن أن تستعملها في أي وقت.'],[2,'الحركة والإيقاع','وجد الكاتب أن اليوغا والرقص والغناء الجماعي والمسرح ساعدت كثيرا من الناجين. لأنها تعيدهم إلى أجسادهم بطريقة آمنة وممتعة.'],[3,'علاجات مع مختصين','يتحدث الكتاب عن علاجات حديثة يقدمها مختصون مدرَّبون، منها علاج يستعمل حركات العين أثناء استرجاع الذكرى، وعلاجات تساعد الإنسان على فهم الأجزاء المختلفة داخله ومصالحتها. هذه العلاجات تحتاج مختصا، ولا تُجرب وحدك. والكاتب يرى أن الحديث وحده لا يكفي دائما، لكنه يبقى جزءا مهما، خاصة حين تجد الكلمات أخيرا لما حدث.'],[3,'الكتابة','من الطرق البسيطة التي يذكرها: أن تكتب عما حدث لنفسك فقط، دون أن يقرأه أحد. الكتابة تساعد على تحويل القطع المتفرقة إلى قصة لها بداية ونهاية. وإن شعرت أن الكتابة تفتح ألما كبيرا، فتوقف واطلب مساعدة مختص.'],[1,'الخلاصة','الجسد الذي حمل الألم يمكن أن يتعلم الأمان من جديد، خطوة بعد خطوة، ومع من يساعده.']],
   kp:['الأمان أول خطوة في التعافي','التنفس والحركة يعيدان الإنسان إلى جسده','بعض العلاجات تحتاج مختصا مدرَّبا'],ex:'امرأة تعيش قلقا دائما بدأت تمشي كل صباح عشرين دقيقة وتتنفس ببطء، وتحدثت مع معالجة مرة في الأسبوع. بعد أشهر صارت تنام أفضل.',
   exo:['جرّب التنفس: شهيق في 4 ثوان، وزفير في 6 ثوان، لمدة دقيقتين','امش عشر دقائق اليوم وانتبه لخطواتك','اكتب صفحة لنفسك فقط عن شيء يثقل قلبك'],
   q:[['ما أول خطوة في التعافي حسب الكتاب؟',['النسيان','الشعور بالأمان','الحديث مع الجميع'],1,'بدون أمان لا يبدأ أي علاج.'],['لماذا تساعد اليوغا والرقص والمسرح؟',['لأنها رياضة فقط','لأنها تعيد الناجي إلى جسده بأمان','لأنها تنسيه الماضي'],1,'الجسد طريق للشفاء.']],
   c:[['ما معنى التعافي عند الكاتب؟','أن يعيش الإنسان الحاضر دون أن يسحبه الماضي كل مرة.'],['لماذا تساعد الكتابة؟','لأنها تحول القطع المتفرقة إلى قصة لها بداية ونهاية.']]}
 ]});
const LIB_SUGAR=mk({id:'lib-sugar',month:'2026-12-24',cc:['#C77A3A','#3A1F0F'],title:'الحلاوة والسلطة: تاريخ السكر',orig:'Sweetness and Power',author:'سيدني مينتز',genre:'التاريخ',icon:'columns',
 blurb:'كيف تحول السكر من دواء نادر في خزائن الملوك إلى شيء في كل كأس شاي؟ عالم أنثروبولوجيا يحكي كيف صنع السكر إمبراطوريات، وعبودية، وعادات أكل نعيشها إلى اليوم.',
 one:'في كل ملعقة سكر، قصة قرون من التجارة والسلطة والتعب.',
 L:[
  {title:'من نبتة نادرة إلى دواء الملوك',obj:'كيف خرج السكر من آسيا',sum:'قصب السكر نبتة من جنوب شرق آسيا. في الهند تعلموا صنع بلورات السكر، ونقله العرب إلى البحر المتوسط. وفي أوروبا القديمة كان السكر نادرا، يُستعمل دواء وتابلا للأغنياء.',kw:['sugarcane','India','Arabs','medicine','قصب السكر','الهند'],
   s:[[1,'فكرة الدرس','سيدني مينتز عالم أنثروبولوجيا أمريكي، عاش سنوات بين عمال قصب السكر في بورتو ريكو. ونشر هذا الكتاب سنة 1985 ليسأل: كيف صار السكر جزءا من حياة كل الناس؟'],[1,'البداية','قصب السكر نبتة زُرعت أول مرة قبل آلاف السنين في جنوب شرق آسيا. ثم انتقلت إلى الهند.'],[2,'سر البلورات','في الهند تعلم الناس كيف يغلون عصير القصب حتى يصير بلورات صلبة. وهذا جعل السكر قابلا للنقل والتخزين والتجارة.'],[2,'دور العرب','مع توسع الدولة الإسلامية، انتقلت زراعة القصب وصناعة السكر إلى العراق ومصر والشام، ثم إلى صقلية والأندلس. فعرفت أوروبا السكر عن طريق العالم الإسلامي.'],[3,'دواء وتابل','في أوروبا العصور الوسطى، كان السكر غاليا جدا. يباع عند العطارين مع الفلفل والزعفران، ويستعمله الأطباء دواء. وكان الأغنياء يصنعون منه تماثيل مزينة في الولائم ليظهروا ثروتهم. السكر لم يكن طعاما بعد، بل علامة على المكانة والسلطة.'],[3,'معنى أول','يرى مينتز أن الأشياء تأخذ معناها من استعمالنا لها. في هذه المرحلة كان معنى السكر: «أنا غني ومهم». وهذا المعنى سيتغير تماما بعد قرون.'],[1,'الخلاصة','السكر بدأ رحلته نادرا وغاليا، علامة للأغنياء لا طعاما للناس.']],
   kp:['قصب السكر بدأ في جنوب شرق آسيا','الهند اكتشفت صنع البلورات','العرب نقلوا السكر إلى البحر المتوسط'],ex:'تخيل أن ملعقة السكر في كأسك كانت يوما تُباع عند العطار بثمن التوابل الغالية، ولا يشتريها إلا الأغنياء.',
   exo:['اكتب ثلاثة أطعمة في بيتك فيها سكر لم تكن تنتبه له','ابحث عن أصل كلمة «سكر» في لغات أخرى','اسأل كبيرا في عائلتك: كيف كان الشاي والسكر في صغره؟'],
   q:[['من أين بدأت زراعة قصب السكر؟',['أوروبا','جنوب شرق آسيا','أمريكا'],1,'ثم انتقلت إلى الهند.'],['كيف كان السكر يُستعمل في أوروبا العصور الوسطى؟',['طعاما يوميا للجميع','دواء وتابلا وعلامة على الثروة','وقودا'],1,'كان غاليا ونادرا.']],
   c:[['ماذا اكتشف أهل الهند في صناعة السكر؟','كيف يحولون عصير القصب إلى بلورات صلبة.'],['كيف وصل السكر إلى أوروبا؟','عن طريق العالم الإسلامي، عبر صقلية والأندلس.']]},
  {title:'المزارع والعبودية',obj:'الوجه المظلم لقصة السكر',sum:'لتزرع أوروبا السكر بكميات كبيرة، أنشأت مزارع ضخمة في الجزر الأطلسية ثم الكاريبي والبرازيل، وجلبت ملايين الأفارقة المستعبدين ليعملوا فيها.',kw:['plantation','slavery','Caribbean','Brazil','العبودية','المزارع'],
   s:[[1,'فكرة الدرس','في القرن الخامس عشر بدأ البرتغاليون والإسبان يزرعون القصب في جزر الأطلسي، مثل ماديرا وجزر الكناري.'],[1,'إلى العالم الجديد','بعدها انتقلت الزراعة إلى البرازيل، ثم إلى جزر الكاريبي التي سيطرت عليها إنجلترا وفرنسا، مثل باربادوس وجامايكا.'],[2,'عمل قاس جدا','قطع القصب وعصره وغليه عمل متعب وخطير، يحتاج عددا كبيرا من العمال في وقت قصير قبل أن يفسد القصب.'],[2,'ملايين المستعبدين','لهذا جلب الأوروبيون ملايين الأفارقة بالقوة، وأجبروهم على العمل في المزارع في ظروف قاتلة. السكر الحلو صُنع بألم إنساني عظيم.'],[3,'مصنع قبل المصانع','يرى مينتز أن مزرعة السكر كانت تشبه المصنع الحديث قبل الثورة الصناعية بزمن طويل: عمل منظم بالساعة، كل عامل له مهمة محددة، والحقل والمعصرة في مكان واحد. أي أن طريقة العمل الصناعي الحديثة جُربت أولا على المستعبدين في المستعمرات، ثم انتقلت إلى مصانع أوروبا.'],[3,'ثروة أوروبا','الأرباح الضخمة من السكر ساعدت على بناء موانئ وبنوك وثروات في أوروبا. ولهذا لا يمكن فهم تاريخ أوروبا الحديث دون فهم ما حدث في مزارع السكر البعيدة.'],[1,'الخلاصة','حلاوة السكر في أوروبا كانت مبنية على مرارة العبودية في المستعمرات.']],
   kp:['المزارع الكبيرة بدأت في جزر الأطلسي ثم الكاريبي والبرازيل','ملايين الأفارقة استُعبدوا للعمل فيها','مزرعة السكر كانت تشبه المصنع قبل عصر المصانع'],ex:'كأس شاي محلى في لندن سنة 1750 كان يجمع ثلاث قارات: شاي من آسيا، وسكر من الكاريبي، وأيد إفريقية مستعبدة صنعته.',
   exo:['اكتب في جملة واحدة لماذا احتاجت مزارع السكر عمالا كثيرين','ابحث على الخريطة عن باربادوس وجامايكا','فكّر في منتج تستعمله اليوم: من صنعه؟ وفي أي ظروف؟'],
   q:[['أين أنشئت أولى مزارع السكر الأوروبية الكبيرة؟',['في جزر الأطلسي مثل ماديرا','في فرنسا','في الصين'],0,'ثم انتقلت إلى البرازيل والكاريبي.'],['لماذا يشبّه مينتز المزرعة بالمصنع؟',['لأنها كانت فيها آلات حديثة','لأن العمل كان منظما بالساعة ومقسما بين العمال','لأنها كانت في المدن'],1,'طريقة العمل الصناعي جُربت هناك أولا.']],
   c:[['ما الجزر التي سيطرت عليها إنجلترا وزرعت فيها السكر؟','باربادوس وجامايكا.'],['من عمل في مزارع السكر؟','ملايين الأفارقة المستعبدين.']]},
  {title:'من ترف الملوك إلى شاي العمال',obj:'كيف صار السكر طعام الجميع',sum:'مع كثرة الإنتاج نزل الثمن، فانتشر السكر في إنجلترا بين كل الطبقات. ومع الشاي صار مصدر طاقة رخيصا للعمال في عصر المصانع.',kw:['tea','workers','consumption','الشاي','العمال'],
   s:[[1,'فكرة الدرس','كلما زادت المزارع، زاد السكر ونزل ثمنه. وبدأ يخرج من موائد الأغنياء إلى بيوت الناس العاديين.'],[1,'أرقام مدهشة','حسب الأرقام التي يذكرها المؤرخون، كان الإنجليزي يستهلك بضعة أرطال من السكر في السنة حوالي 1700، ثم تضاعف ذلك مرات كثيرة في القرن التالي.'],[2,'الشاي والسكر','انتشر شرب الشاي في إنجلترا في نفس الوقت. والشاي المحلى صار مشروبا يوميا في كل بيت.'],[2,'طاقة رخيصة للعمال','في عصر المصانع، كان العامل يعمل ساعات طويلة. كأس شاي ساخن محلى وقطعة خبز بالمربى كانت وجبة سريعة رخيصة تعطيه طاقة ليكمل يومه.'],[3,'من الكماليات إلى الضروريات','هنا يرى مينتز تحولا مهما: ما كان ترفا صار حاجة يومية. ولم يحدث هذا صدفة. التجار والمستعمرات والدولة كلهم ربحوا من انتشار السكر، فشجعوا عليه. وهكذا تغيرت عادات أكل أمة كاملة لأن جهات قوية استفادت من هذا التغيير. الناس شعروا أنهم اختاروا السكر بحرية، لكن الخيارات التي أمامهم صنعها غيرهم.'],[3,'العادة صارت هوية','مع الوقت لم يعد الشاي المحلى مجرد طاقة. صار جزءا من الحياة الاجتماعية: استراحة الظهيرة، وضيافة الزوار، ولحظات الراحة. وهكذا صار للسكر معنى جديد غير معنى الثروة القديم.'],[1,'الخلاصة','السكر انتقل من رمز للثروة إلى طاقة رخيصة للفقراء، ومن الكماليات إلى الضروريات.']],
   kp:['كثرة الإنتاج جعلت السكر رخيصا','الشاي المحلى صار طاقة يومية للعمال','من يربح يشجع على تغيير عادات الناس'],ex:'مثل المشروبات الغازية اليوم: كانت شيئا للمناسبات، ثم صارت في كل وجبة، بعد إعلانات كثيرة وأسعار رخيصة.',
   exo:['احسب كم ملعقة سكر تضع في الشاي أو القهوة في يوم كامل','لاحظ إعلانا لمنتج حلو، واكتب كيف يحاول أن يجعله «ضروريا»','جرّب يوما واحدا بسكر أقل، ولاحظ الفرق'],
   q:[['لماذا انتشر السكر بين الناس العاديين؟',['لأن ثمنه نزل مع كثرة الإنتاج','لأن الأطباء نصحوا به','لأنه صار ممنوعا على الأغنياء'],0,'المزارع الكبيرة جعلته رخيصا.'],['ماذا كان الشاي المحلى للعامل في عصر المصانع؟',['مشروبا فاخرا','طاقة رخيصة وسريعة','دواء'],1,'ساعده على العمل ساعات طويلة.']],
   c:[['ما التحول الذي يصفه مينتز؟','تحول السكر من الكماليات إلى الضروريات.'],['من استفاد من انتشار السكر؟','التجار والمستعمرات والدولة.']]},
  {title:'السكر والسلطة',obj:'ما الذي يعلمه السكر عن العالم',sum:'قصة السكر تكشف أن ما نأكله تصنعه السلطة والتجارة بقدر ما يصنعه الذوق. وعادات الأكل التي نظنها شخصية لها تاريخ طويل.',kw:['power','meaning','culture','السلطة','الثقافة'],
   s:[[1,'فكرة الدرس','عنوان الكتاب يجمع كلمتين: الحلاوة والسلطة. لأن قصة السكر ليست قصة طعم، بل قصة من يملك القرار.'],[1,'معنيان','يفرق مينتز بين معنى السكر عند من يأكله: لذة وراحة وضيافة، ومعناه عند من يبيعه: ربح وسيطرة وتجارة.'],[2,'الأكل ليس شخصيا تماما','نظن أننا نختار طعامنا بحرية كاملة. لكن ما هو متوفر ورخيص وموجود في الإعلانات يصنعه أشخاص وشركات ودول.'],[2,'سؤال لكل عصر','نفس السؤال يصلح اليوم: لماذا صار السكر في الخبز والصلصات والمشروبات؟ من يربح من ذلك؟'],[3,'وفي تاريخنا نحن','هذه الفقرة ليست من الكتاب، بل إضافة من هامش: المغرب كان له نصيب من هذه القصة. في عهد السعديين في القرن السادس عشر، كانت في سوس وغيرها معاصر للسكر، وكان السكر المغربي يُباع لأوروبا، ومنها إنجلترا. واليوم صار الشاي المحلى بالنعناع رمزا للضيافة المغربية. السكر نفسه الذي كان علامة للملوك، صار علامة الكرم في كل بيت.'],[3,'كيف تقرأ طعامك','الدرس الأكبر من الكتاب: كل عادة أكل لها تاريخ. حين تفهم من أين جاءت عاداتك، تستطيع أن تختار بوعي أكبر، فتحافظ على ما تحبه، وتغير ما يضرك.'],[1,'الخلاصة','وراء كل ملعقة سكر تاريخ من القوة والتجارة. ومعرفة هذا التاريخ تجعلك أكثر حرية في اختيارك.']],
   kp:['قصة السكر قصة سلطة وتجارة','للسكر معنى عند من يأكله ومعنى آخر عند من يبيعه','فهم تاريخ عاداتك يعطيك حرية الاختيار'],ex:'كأس أتاي في بيت مغربي يحمل قرونا من التاريخ: سكر كان يوما للملوك، وشاي جاء من آسيا، وكرم صار هوية.',
   exo:['اكتب عادة أكل في عائلتك واسأل: من أين جاءت؟','اقرأ مكونات ثلاثة منتجات في مطبخك وابحث عن السكر فيها','اكتب في جملتين ماذا تعلمت من قصة السكر'],
   q:[['لماذا جمع الكاتب كلمتي الحلاوة والسلطة؟',['لأن السكر كان للملوك فقط','لأن قصة السكر قصة من يملك القرار والتجارة','لأن السكر يقوي الجسد'],1,'الطعم جزء صغير من القصة.'],['ما الدرس الأكبر من الكتاب؟',['أن السكر ممنوع','أن كل عادة أكل لها تاريخ','أن الشاي أفضل من القهوة'],1,'فهم التاريخ يعطيك وعيا في الاختيار.']],
   c:[['ما المعنيان للسكر عند مينتز؟','لذة وضيافة عند من يأكله، وربح وسيطرة عند من يبيعه.'],['متى كان المغرب يصدّر السكر إلى أوروبا؟','في عهد السعديين في القرن السادس عشر، وهي إضافة من هامش لا من الكتاب.']]}
 ]});
const LIB_SIRA=mk({id:'lib-sira',month:'2026-12-24',cc:['#2E7D5B','#123B2C'],title:'السيرة النبوية',orig:'سيرة ابن هشام',author:'ابن هشام عن ابن إسحاق',genre:'السيرة النبوية',icon:'moon',
 blurb:'أشهر كتاب في سيرة النبي ﷺ، من مولده في مكة إلى وفاته في المدينة. هذّبه ابن هشام عن سيرة ابن إسحاق، وصار مرجعا لكل من كتب بعده.',
 one:'حياة كاملة: يتيم في مكة، ثم نبي ورحمة، ثم قائد أمة.',
 L:[
  {title:'قبل البعثة',obj:'نشأة النبي ﷺ في مكة',sum:'وُلد النبي ﷺ يتيما في مكة عام الفيل، وكفله جده ثم عمه أبو طالب. عمل في التجارة، وتزوج خديجة، وعُرف بين قومه بالصادق الأمين.',kw:['Mecca','Khadija','orphan','مكة','خديجة','الأمين'],
   s:[[1,'فكرة الدرس','كتب محمد بن إسحاق أقدم سيرة كاملة وصلتنا عن النبي ﷺ. ثم جاء ابن هشام فهذّبها واختصرها، وبه وصلت إلينا. لهذا تسمى «سيرة ابن هشام».'],[1,'يتيم منذ البداية','وُلد ﷺ في مكة في العام الذي سمي «عام الفيل». مات أبوه عبد الله قبل أن يولد، وماتت أمه آمنة وهو في السادسة.'],[2,'في البادية','أرضعته حليمة السعدية في بادية بني سعد، فنشأ في الهواء النقي وتعلم فصاحة العرب.'],[2,'الجد ثم العم','كفله جده عبد المطلب، فلما مات وهو في الثامنة، كفله عمه أبو طالب، وأحبه كأولاده.'],[3,'التاجر الأمين','اشتغل في رعي الغنم، ثم في التجارة. وعرفت خديجة بنت خويلد، وهي امرأة شريفة صاحبة تجارة، صدقه وأمانته، فأرسلته في تجارتها إلى الشام. ثم تزوجها وهو في الخامسة والعشرين. وكانت أول من آمن به بعد ذلك، وأكبر سند له في أصعب أيامه.'],[3,'الحجر الأسود','حين أعادت قريش بناء الكعبة، اختلفت القبائل: من يضع الحجر الأسود في مكانه؟ وكادوا يقتتلون. فاتفقوا أن يحكم بينهم أول داخل، فكان هو ﷺ. فوضع الحجر في ثوب، وأمر كل قبيلة أن تمسك طرفا، ثم وضعه بيده. حل الخلاف بحكمة، دون أن يُغضب أحدا.'],[1,'الخلاصة','قبل أن يكون نبيا، كان معروفا بين قومه بالصدق والأمانة والحكمة.']],
   kp:['وُلد يتيما في مكة عام الفيل','تزوج خديجة وكانت سنده','حل خلاف الحجر الأسود بحكمة'],ex:'الثقة تُبنى بسنوات من الصدق. لهذا حين جاء الأمر الكبير، كان الناس يعرفون أنه لا يكذب.',
   exo:['اكتب صفة تحب أن يعرفك الناس بها بعد سنوات','فكّر في خلاف بين اثنين تعرفهما: كيف تحله دون أن يغضب أحد؟','اقرأ عن حليمة السعدية واكتب معلومة جديدة'],
   q:[['من كفل النبي ﷺ بعد وفاة جده؟',['عمه أبو طالب','عمه العباس','خديجة'],0,'أحبه أبو طالب كأولاده.'],['كيف حل خلاف الحجر الأسود؟',['وضعه وحده دون استشارة','جعل كل قبيلة تمسك طرف الثوب','أجّل القرار'],1,'شارك الجميع في الشرف فانتهى الخلاف.']],
   c:[['ما اللقب الذي عرفته به قريش قبل البعثة؟','الصادق الأمين.'],['من كتب السيرة قبل ابن هشام؟','محمد بن إسحاق.']]},
  {title:'البعثة والصبر في مكة',obj:'بداية الدعوة وسنوات الأذى',sum:'نزل الوحي على النبي ﷺ في غار حراء وهو في الأربعين. دعا قومه سرا ثم جهرا، فلقي هو وأصحابه أذى شديدا وحصارا، حتى جاء عام الحزن.',kw:['Hira','revelation','persecution','حراء','الوحي','الصبر'],
   s:[[1,'فكرة الدرس','كان ﷺ يحب الخلوة في غار حراء قرب مكة. وهناك، وهو في الأربعين، نزل عليه الوحي.'],[1,'أول المؤمنين','آمنت به خديجة أولا، ثم علي بن أبي طالب وزيد بن حارثة وأبو بكر الصديق. وكانت الدعوة سرا في البداية.'],[2,'الجهر بالدعوة','حين بدأ يدعو قريشا علنا، رفض كثير منهم أن يتركوا أصنامهم ومكانتهم. وبدأ الأذى.'],[2,'ثبات المستضعفين','عُذب بلال بن رباح تحت الصخر في حر مكة، وعُذبت عائلة ياسر، وماتت سمية فكانت أول شهيدة. ومع ذلك ثبتوا.'],[3,'الهجرة إلى الحبشة','حين اشتد الأذى، أذن النبي ﷺ لبعض أصحابه أن يهاجروا إلى الحبشة، عند ملك عادل اسمه النجاشي. أرسلت قريش رجالا يطلبون إعادتهم، فسمع النجاشي من المسلمين، وأبى أن يسلمهم، وحماهم. ثم حاصرت قريش بني هاشم في شِعب أبي طالب قرابة ثلاث سنوات، لا يبيعونهم ولا يشترون منهم، حتى أكلوا ورق الشجر.'],[3,'عام الحزن','بعد الحصار بقليل، ماتت خديجة، ثم مات أبو طالب. فقد ﷺ زوجته وسنده في البيت، وعمه وحاميه في المجتمع، في عام واحد. فسُمي «عام الحزن». وذهب إلى الطائف يدعو أهلها، فردوه وآذوه، فرجع صابرا يدعو لهم لا عليهم.'],[1,'الخلاصة','سنوات مكة كانت سنوات صبر طويل، ثبت فيها القليلون أمام الكثيرين.']],
   kp:['نزل الوحي في غار حراء في الأربعين','لقي المسلمون أذى وحصارا شديدا','هاجر بعضهم إلى الحبشة عند النجاشي'],ex:'حين رُدّ في الطائف وأوذي، لم يدع على أهلها، بل رجا أن يخرج من ذريتهم من يؤمن. الصبر هنا كان رحمة لا ضعفا.',
   exo:['اكتب موقفا صعبا صبرت فيه، وماذا تعلمت منه','اقرأ عن قصة النجاشي واكتب لماذا حمى المسلمين','فكّر في شخص كان سندك في وقت صعب، واشكره اليوم'],
   q:[['أين نزل الوحي أول مرة؟',['في المسجد الحرام','في غار حراء','في المدينة'],1,'كان يتعبد في الغار قرب مكة.'],['لماذا سُمي «عام الحزن»؟',['لأن قريشا انتصرت','لوفاة خديجة وأبي طالب في عام واحد','لأن الجفاف أصاب مكة'],1,'فقد سنده في البيت والمجتمع.']],
   c:[['من أول شهيدة في الإسلام؟','سمية، أم عمار بن ياسر.'],['من حمى المهاجرين في الحبشة؟','النجاشي، ملك الحبشة.']]},
  {title:'الهجرة وبناء المدينة',obj:'كيف بدأت الأمة الجديدة',sum:'بايع أهل يثرب النبي ﷺ في العقبة، فهاجر مع أبي بكر سرا واختبأ في غار ثور، ثم وصل المدينة. هناك بنى المسجد، وآخى بين المهاجرين والأنصار.',kw:['Hijra','Medina','Salman','الهجرة','المدينة','سلمان'],
   s:[[1,'فكرة الدرس','في موسم الحج، التقى النبي ﷺ برجال من يثرب، فآمنوا وبايعوه عند العقبة، ثم جاء عدد أكبر في العام التالي ووعدوا أن يحموه.'],[1,'الخروج سرا','أذن لأصحابه بالهجرة إلى يثرب. وحين قررت قريش قتله، خرج ليلا مع صاحبه أبي بكر.'],[2,'غار ثور','اختبآ ثلاث ليال في غار ثور، وقريش تبحث عنهما في كل مكان. ثم سارا في طريق غير معتاد نحو يثرب.'],[2,'الاستقبال','خرج أهل يثرب كل يوم ينتظرونه. وحين وصل، فرحوا فرحا كبيرا. وصارت يثرب تُعرف بالمدينة.'],[3,'المسجد والأخوة','أول ما فعله أن بنى المسجد، وعمل فيه بيده مع أصحابه. ثم آخى بين المهاجرين الذين تركوا كل شيء في مكة، وبين الأنصار أهل المدينة. فكان الأنصاري يقاسم أخاه المهاجر بيته وماله. هكذا بُني مجتمع جديد على الأخوة لا على القبيلة.'],[3,'قصة سلمان الفارسي','من أجمل قصص هذه المرحلة في الكتاب: سلمان، شاب من قرية قرب أصفهان في فارس، ترك دين قومه يبحث عن الحق، وتنقل بين الرهبان في الشام والعراق. أخبره آخرهم أن نبيا سيظهر في أرض ذات نخل. فسافر، فغدر به قوم وباعوه عبدا، حتى انتهى إلى المدينة. وهناك لقي النبي ﷺ وآمن به. ثم ساعده النبي ﷺ والصحابة على أن يشتري حريته، بثلاثمئة نخلة غرسها بنفسه، ومقدار من الذهب.'],[1,'الخلاصة','الهجرة كانت بداية دولة قامت على الإيمان والأخوة.']],
   kp:['بايع أهل يثرب في العقبة','اختبأ مع أبي بكر في غار ثور','بنى المسجد وآخى بين المهاجرين والأنصار'],ex:'المؤاخاة جعلت الغريب الذي ترك كل شيء يجد في المدينة أخا وبيتا. المجتمع القوي يبدأ حين يحمل الناس بعضهم بعضا.',
   exo:['اكتب اسم شخص جديد في حيك أو عملك يمكن أن تساعده','اقرأ قصة سلمان الفارسي كاملة واكتب ما أثر فيك','فكّر: ماذا تركت أو يمكن أن تترك من أجل هدف كبير؟'],
   q:[['أين اختبأ النبي ﷺ وأبو بكر أثناء الهجرة؟',['غار حراء','غار ثور','بيت أبي بكر'],1,'بقيا فيه ثلاث ليال.'],['ما أول ما فعله في المدينة؟',['بنى السوق','بنى المسجد','بنى السور'],1,'ثم آخى بين المهاجرين والأنصار.']],
   c:[['من هم الأنصار؟','أهل المدينة الذين نصروا النبي ﷺ والمهاجرين.'],['كيف اشترى سلمان حريته؟','بثلاثمئة نخلة غرسها ومقدار من الذهب، بمساعدة النبي ﷺ والصحابة.']]},
  {title:'من بدر إلى فتح مكة',obj:'سنوات المدينة حتى الوفاة',sum:'واجه المسلمون قريشا في بدر وأحد والخندق، ثم عقدوا صلح الحديبية. وفتحوا مكة سنة 8 هـ وعفا النبي ﷺ عن أهلها، ثم حج حجة الوداع وتوفي في المدينة سنة 11 هـ.',kw:['Badr','Uhud','Conquest','بدر','الخندق','فتح مكة'],
   s:[[1,'فكرة الدرس','في المدينة لم تترك قريش المسلمين. فكانت معارك كبيرة غيرت تاريخ العرب.'],[1,'بدر','في السنة الثانية للهجرة، التقى قرابة ثلاثمئة مسلم بجيش أكبر منهم بثلاث مرات تقريبا، وانتصروا. فكانت بدر أول انتصار كبير.'],[2,'أحد','في السنة الثالثة، كاد المسلمون ينتصرون، لكن بعض الرماة تركوا أماكنهم على الجبل، فانقلبت المعركة. وكان الدرس: الطاعة والانضباط جزء من النصر.'],[2,'الخندق','في السنة الخامسة، جاءت قبائل كثيرة لتحاصر المدينة. فأشار سلمان الفارسي بحفر خندق حولها، وهي فكرة لم يعرفها العرب. فحفروه جميعا، وعمل النبي ﷺ معهم، وفشل الحصار.'],[3,'الحديبية ثم الفتح','في السنة السادسة خرج يريد العمرة، فمنعته قريش، وكُتب صلح الحديبية. رأى بعض الصحابة أن شروطه صعبة، لكنه كان بداية سلام انتشر فيه الإسلام كثيرا. ثم نقضت قريش الصلح، فخرج إلى مكة سنة 8 للهجرة بجيش كبير، ودخلها دون قتال يُذكر. وقف أمام من آذوه سنوات، فعفا عنهم.'],[3,'الوداع','في السنة العاشرة حج حجة الوداع، وخطب في الناس يوصيهم بحرمة الدماء والأموال، وبالنساء خيرا. ثم مرض في المدينة، وتوفي سنة 11 للهجرة. ويختم الكتاب بحزن الصحابة الكبير، وبثبات أبي بكر الذي جمع الناس.'],[1,'الخلاصة','من يتيم في مكة إلى نبي فتح مكة بالعفو: سيرة تعلّم الصبر والحكمة والرحمة.']],
   kp:['انتصر المسلمون في بدر رغم قلتهم','الخندق كان فكرة سلمان الفارسي','فتح مكة انتهى بالعفو عن أهلها'],ex:'في أحد، ترك بعض الرماة مكانهم ظنا أن المعركة انتهت. درس يصلح في كل عمل: لا تترك مكانك قبل أن ينتهي العمل حقا.',
   exo:['اكتب درسا من معركة أحد تطبقه في عملك أو دراستك','فكّر في شخص آذاك: هل تستطيع أن تعفو عنه؟','اقرأ عن صلح الحديبية واكتب لماذا كان نصرا'],
   q:[['من أشار بحفر الخندق؟',['أبو بكر','سلمان الفارسي','عمر بن الخطاب'],1,'فكرة عرفها من بلاد فارس.'],['كيف عامل النبي ﷺ أهل مكة يوم الفتح؟',['عاقبهم جميعا','عفا عنهم','طردهم منها'],1,'عفا عمن آذوه سنوات.']],
   c:[['ما الدرس من معركة أحد؟','الطاعة والانضباط جزء من النصر.'],['متى توفي النبي ﷺ؟','سنة 11 للهجرة في المدينة.']]}
 ]});
const LIB_SUN={id:'lib-sun',month:'2026-12-24',kind:'idea',lang:'ar',type:'story',title:'رجال في الشمس',orig:'رجال في الشمس',author:'غسان كنفاني',genre:'روايات',icon:'feather',cc:['#E0A030','#5A2E0E'],note:NOTE_S,
 blurb:'ثلاثة رجال فلسطينيين من ثلاثة أجيال، يحلمون بالوصول إلى الكويت ليبدأوا حياة جديدة. والطريق الوحيد: خزان ماء فارغ تحت شمس الصحراء.',
 one:'ثلاثة أحلام في خزان واحد، تحت شمس لا ترحم.',
 chars:[{name:'أبو قيس',role:'الشيخ',desc:'فلاح كبير السن فقد أرضه وزيتونه، ويريد حياة كريمة لأسرته.',first_scene:0},{name:'أسعد',role:'الشاب',desc:'شاب غاضب خدعه مهرّب من قبل، ويحمل دينا لعمه.',first_scene:1},{name:'مروان',role:'الفتى',desc:'فتى في السادسة عشرة ترك المدرسة ليعيل أمه وإخوته.',first_scene:1},{name:'أبو الخيزران',role:'السائق',desc:'سائق صهريج ماء يعرف طرق الصحراء ونقاط الحدود.',first_scene:2}],
 sections:[{summary:'أبو قيس على ضفة شط العرب، يتذكر أرضه.'},{summary:'أسعد ومروان: كل واحد يحمل حكايته.'},{summary:'أبو الخيزران يعرض طريقا غريبا.'},{summary:'الحدود الأولى في حر الصحراء.'},{summary:'الحدود الأخيرة.'}],
 list:[{title:'الأرض الرطبة',part:0,minutes:4},{title:'ثلاث حكايات',part:1,minutes:4},{title:'الصهريج',part:2,minutes:4},{title:'سبع دقائق في الجحيم',part:3,minutes:4},{title:'لماذا لم تدقوا الجدار؟',part:4,minutes:5}],
 items:[
  {short:'أبو قيس، فلاح فلسطيني عجوز، يستلقي على الأرض قرب شط العرب في البصرة.\nيتذكر أرضه وزيتونه، ويفكر في الطريق إلى الكويت ليعيش أولاده حياة أفضل.',deep:'وراء المشهد: نُشرت الرواية سنة 1963، بعد سنوات من فقدان الفلسطينيين أرضهم سنة 1948. أبو قيس يمثل جيل الآباء الذين خسروا كل شيء وانتظروا طويلا.\nوالأرض الرطبة التي يلمسها بصدره هي أول صورة في الرواية: حنين إلى أرض بعيدة، وإحساس بأن قلب الأرض يخفق تحته كما يخفق قلبه.\nلاحظ كيف يستعمل كنفاني الذكريات: الحاضر قاس وثابت، والماضي يأتي فجأة في وسطه، كأن الإنسان يعيش في زمنين.',text:'استلقى أبو قيس على الأرض الرطبة، فشعر كأن قلبها يخفق تحت صدره. كان ذلك على ضفة شط العرب، قرب البصرة.\nمرت عشر سنوات منذ ترك أرضه وأشجار الزيتون في فلسطين. عشر سنوات من الانتظار في المخيم، لم يتغير فيها شيء.\nسمع أن صاحبه سعد ذهب إلى الكويت، ورجع بمال يكفي ليبني بيتا. والكويت ليست بعيدة: الصحراء فقط تفصل بينه وبينها.\nذهب أبو قيس إلى مكتب رجل سمين يهرّب الناس عبر الحدود. طلب منه الرجل خمسة عشر دينارا. وكان هذا كل ما معه تقريبا.\nخرج أبو قيس من المكتب حزينا. وفكر في زوجته وأولاده، وفي بيت صغير بسقف من الإسمنت.',hook:'لكنه لم يكن الوحيد الذي يبحث عن طريق إلى الكويت…',new_characters:[{name:'أبو قيس',desc:'فلاح فلسطيني عجوز يبحث عن حياة جديدة'}]},
  {short:'أسعد شاب خدعه مهرّب من قبل وتركه وحده في الصحراء. ومروان فتى في السادسة عشرة يحمل عبء أسرته كلها.\nالثلاثة يلتقون في البصرة، وكل واحد يحمل حكايته الثقيلة.',deep:'وراء المشهد: كنفاني يختار ثلاثة أعمار: الشيخ والشاب والفتى. كأنه يقول إن المأساة لم تترك جيلا واحدا، بل كل الأجيال.\nأسعد يمثل الغضب: شاب يشعر بأن الجميع يستغلونه، حتى عمه الذي يقرضه المال وينتظر أن يتزوج ابنته.\nومروان يمثل البراءة التي كبرت قبل وقتها: فتى كان يحلم بالدراسة، فوجد نفسه رجل البيت. وغياب أخيه وأبيه يظهر كيف تتفكك العائلات حين يضغط الفقر.',text:'أسعد شاب في العشرين. جرّب من قبل أن يذهب إلى الكويت مع مهرّب، فأخذ المهرّب ماله وتركه وحده في الصحراء. مشى ساعات تحت الشمس حتى نجا.\nأقرضه عمه خمسين دينارا ليسافر، وكان العم ينتظر أن يرجع أسعد غنيا ويتزوج ابنته. شعر أسعد أن هذا المال قيد في يديه، لا هدية.\nأما مروان، فكان في السادسة عشرة. أخوه الكبير ذهب إلى الكويت وتزوج، ثم توقف عن إرسال المال. وأبوه ترك أمه ليتزوج امرأة تملك بيتا من ثلاث غرف.\nترك مروان المدرسة، وحمل رسالة إلى أمه يعدها فيها أن يرسل لها المال.\nفي البصرة، كانت طرق الثلاثة تقترب، دون أن يعرفوا أن مصيرهم سيكون واحدا.',hook:'ثم ظهر رجل يعرض عليهم طريقا أرخص… وأغرب.',new_characters:[{name:'أسعد',desc:'شاب غاضب خُدع من قبل'},{name:'مروان',desc:'فتى يعيل أسرته'}]},
  {short:'أبو الخيزران سائق صهريج ماء يعمل عند رجل كويتي. يعرض أن يأخذهم معه، بشرط أن يختبئوا داخل الخزان الفارغ عند كل نقطة حدود.\nبضع دقائق فقط في الخزان، يقول لهم. ويقبل الثلاثة.',deep:'وراء المشهد: أبو الخيزران أيضا فلسطيني، وأصيب في حرب 1948 إصابة أخذت منه أشياء كثيرة. صار يعيش للمال فقط، كأنه يعوض به ما خسره.\nوالخزان من أقوى الصور في الأدب العربي: مكان مغلق ومظلم وحار، يدخله الرجال بإرادتهم ليصلوا إلى حلمهم. كثير من النقاد قرأوه رمزا لحال الفلسطينيين في ذلك الزمن.\nولاحظ أن الثلاثة يقبلون لأنهم لا يملكون خيارا أفضل، لا لأنهم يثقون بالسائق. الحاجة هي التي تقرر عنهم.',text:'كان أبو الخيزران يقود صهريج ماء كبيرا لرجل كويتي اسمه الحاج رضا. يذهب إلى البصرة ويعود إلى الكويت، والحراس على الحدود يعرفونه.\nقال لهم: أنا آخذكم معي إلى الكويت. وأرخص من المهرّب. لكن عند كل نقطة حدود، تدخلون الخزان الفارغ، وأغلق عليكم الغطاء. بضع دقائق فقط، ثم تخرجون.\nنظر الثلاثة إلى الخزان الحديدي. في شهر آب، تحت شمس الصحراء، يصير الحديد كالنار.\nسأله أسعد: وإن تأخرت؟ ضحك أبو الخيزران وقال: لن أتأخر. أنا أعرف الجميع هناك.\nفكر أبو قيس في زيتونه، وأسعد في دينه، ومروان في أمه. وقبلوا.',hook:'وفي الصباح، انطلق الصهريج نحو الصحراء…',new_characters:[{name:'أبو الخيزران',desc:'سائق صهريج يعرض طريقا خطيرا'}]},
  {short:'عند الحدود العراقية يدخل الرجال الخزان. الحر لا يُحتمل، والعرق يغمرهم.\nبعد دقائق يخرجون وهم يلهثون، لكنهم نجحوا. بقيت نقطة واحدة.',deep:'وراء المشهد: هذا المشهد يحضّر القارئ للنهاية. الدقائق القليلة كانت قاسية جدا، والجميع يعرف أن النقطة الثانية قد تكون أصعب.\nوالصحراء في الرواية ليست مكانا فقط، بل قوة صامتة: شمس عالية، وطريق طويل، ولا مكان للظل. كنفاني يجعل القارئ يشعر بالعطش والحر مع الشخصيات.\nولاحظ الصمت بين الرجال بعد الخروج: كل واحد يخفي خوفه، لأن الكلام عنه قد يجعلهم يتراجعون.',text:'سار الصهريج ساعات في الصحراء. كانت الشمس في وسط السماء، والهواء نفسه حار كأنه يخرج من فرن.\nقرب نقطة الحدود الأولى، أوقف أبو الخيزران الشاحنة. صعد الثلاثة ونزلوا في الخزان واحدا بعد الآخر، وأُغلق الغطاء فوقهم.\nفي الداخل، ظلام وحرارة لا تُوصف. التصقت ملابسهم بأجسادهم، وصار كل نفس ثقيلا.\nفي الخارج، أنهى أبو الخيزران أوراقه بسرعة. وبعد دقائق قليلة، فتح الغطاء.\nخرج الرجال وهم يلهثون، ووجوههم حمراء، وأجسادهم مبللة بالعرق. لم يتكلم أحد كثيرا. لكنهم ابتسموا: لقد نجحوا.\nبقيت نقطة حدود واحدة. ثم الكويت.',hook:'لكن النقطة الأخيرة لم تكن مثل الأولى…',new_characters:[]},
  {short:'عند الحدود الكويتية، يحبس الموظفون أبا الخيزران بأحاديث ومزاح، والدقائق تطول.\nحين يفتح الخزان أخيرا، يجد الرجال الثلاثة قد ماتوا. ويصرخ في الليل: لماذا لم تدقوا جدران الخزان؟',deep:'وراء المشهد: سؤال «لماذا لم تدقوا جدران الخزان؟» صار من أشهر الجمل في الأدب العربي. كثير من النقاد قرأوه دعوة للفلسطينيين أن يرفعوا صوتهم، وألا يموتوا بصمت وهم ينتظرون أن ينقذهم غيرهم.\nوالمفارقة أن الموت جاء بسبب أحاديث فارغة ومزاح في مكتب. التأخير التافه في الخارج كان موتا في الداخل.\nوالرواية لا تقول لماذا لم يدقوا: هل خافوا أن يُكشفوا؟ هل فقدوا القوة؟ كنفاني يترك السؤال مفتوحا، ليبقى في ذهن القارئ.',text:'وصلوا إلى النقطة الكويتية في عز الظهيرة. دخل الرجال الخزان من جديد، وأُغلق الغطاء.\nدخل أبو الخيزران المكتب بأوراقه. لكن الموظفين كانوا في مزاج للمزاح. سألوه عن قصصه في البصرة، وضحكوا، وأخّروا توقيع الأوراق.\nكان أبو الخيزران يتعرق ويرد بسرعة، وعيناه على الساعة. دقيقة، ثم خمس، ثم أكثر من عشر.\nحين خرج أخيرا، قاد الشاحنة بسرعة إلى مكان بعيد، وصعد إلى الخزان وفتحه.\nلم يخرج أحد. كان الثلاثة قد ماتوا في الظلام والحر.\nفي الليل، ترك أبو الخيزران الجثث قرب مكان للنفايات، وابتعد. ثم توقف، وصرخ كأنه يسأل الصحراء كلها:\nلماذا لم تدقوا جدران الخزان؟ لماذا لم تقرعوا جدران الخزان؟\nوردت الصحراء بصمتها.',hook:'',new_characters:[]}
 ]};

const LIB_VAGUS=mk({id:'lib-vagus',month:'2026-12-24',cc:['#7FA88C','#24443A'],title:'إعادة برمجة جهازك العصبي',orig:'The Vagus Nerve Reset',author:'آنا فيرجسون',genre:'الصحة النفسية',icon:'wave',
 blurb:'معالجة أسترالية متخصصة في القلق تشرح كيف يعمل جهازك العصبي، ولماذا يبقى أحيانا في حالة إنذار، وكيف تهدئه بأدوات بسيطة: التنفس، واللمس، والحركة، والنية.',
 one:'جسمك يستطيع أن يعود إلى الأمان، إن علّمته الطريق.',
 L:[
  {title:'جهاز عصبي في حالة إنذار',obj:'لماذا نشعر بالقلق دون سبب واضح',sum:'ترى الكاتبة أن كثيرا من القلق والتعب والتشتت علامة على جهاز عصبي غير متوازن. حتى رسالة قصيرة من المدير قد يقرأها الجسد كتهديد.',kw:['nervous system','anxiety','stress','الجهاز العصبي','القلق'],
   s:[[1,'فكرة الدرس','آنا فيرجسون معالجة أسترالية تعمل مع الجسد لعلاج القلق والصدمة. نشرت هذا الكتاب حديثا، وتشارك أدواتها مع جمهور كبير على الإنترنت.'],[1,'الجسد يقرأ الخطر','جهازك العصبي يفحص ما حولك طوال الوقت: هل أنا بأمان؟ وهو يفعل هذا دون أن تفكر.'],[2,'خطر حديث','في الماضي كان الخطر حيوانا مفترسا. اليوم قد يكون رسالة باردة من المدير، أو إشعارا مزعجا، أو زحمة. والجسد يرد بنفس الطريقة: قلب سريع، ونفس قصير، وعضلات مشدودة.'],[2,'علامات عدم التوازن','تذكر الكاتبة علامات كثيرة قد ترتبط بجهاز عصبي متعب: قلق دائم، وتشتت في التفكير، ونوم سيئ، ومشاكل في الهضم، وإحساس بأنك لست كافيا.'],[3,'قصتها هي','تحكي الكاتبة أنها تعرضت لحادث سير وهي في العاشرة، وتقول إنه غيّر طريقة عمل جهازها العصبي لسنوات. ثم مرت بفترة صعبة في شبابها، فبحثت عن طرق تعمل مع الجسد لا مع العقل وحده، وبنت منها أدواتها. ولهذا تكتب من تجربة شخصية، لا من النظرية فقط.'],[3,'تنبيه مهم','هذا ملخص لفهم الأفكار، وليس تشخيصا ولا علاجا. إن كان القلق أو الألم يؤثر كثيرا في حياتك، فالحديث مع طبيب أو معالج مختص خطوة صحيحة. الأدوات البسيطة تساعد، لكنها لا تعوض المختص.'],[1,'الخلاصة','القلق ليس ضعفا في شخصيتك. أحيانا هو جهاز إنذار يرن أكثر من اللازم.']],
   kp:['الجهاز العصبي يفحص الأمان دون أن نفكر','ضغوط الحياة الحديثة تُقرأ كخطر','الكتاب للفهم، والمختص للعلاج'],ex:'تصلك رسالة «نحتاج أن نتكلم» من مديرك، فيدق قلبك بسرعة قبل أن تعرف الموضوع. جسمك قرر أنه خطر قبل عقلك.',
   exo:['لاحظ اليوم ثلاث لحظات توتر فيها جسمك، وماذا حدث قبلها','اكتب أين تشعر بالتوتر في جسمك: الكتفين، البطن، الصدر؟','اكتب شيئا واحدا يجعلك تشعر بالأمان فورا'],
   q:[['ماذا يفعل الجهاز العصبي طوال الوقت؟',['ينام','يفحص هل أنت بأمان','يحسب السعرات'],1,'يفعل ذلك دون تفكير منك.'],['هل الكتاب بديل عن المختص؟',['نعم','لا، هو للفهم والأدوات البسيطة','فقط للأطفال'],1,'المختص يبقى ضروريا حين يكون الألم كبيرا.']],
   c:[['لماذا يدق قلبك بسرعة أمام رسالة مزعجة؟','لأن الجهاز العصبي يقرأها كخطر.'],['ما قصة الكاتبة؟','حادث في طفولتها غيّر جهازها العصبي، فبنت أدوات تعمل مع الجسد.']]},
  {title:'ثلاث حالات وعصب واحد',obj:'نظرية العصب المبهم ببساطة',sum:'تشرح الكاتبة نظرية تقول إن الجهاز العصبي يتنقل بين ثلاث حالات: الأمان والتواصل، والقتال أو الهروب، والانطفاء. والعصب المبهم يلعب دورا مهما في العودة إلى الأمان.',kw:['polyvagal','vagus nerve','safety','العصب المبهم','الأمان'],
   s:[[1,'فكرة الدرس','العصب المبهم عصب طويل يخرج من الدماغ وينزل إلى الصدر والبطن، ويتصل بالقلب والرئتين والجهاز الهضمي.'],[1,'سلم من ثلاث درجات','تعتمد الكاتبة على نظرية طورها الباحث ستيفن بورجس. وتشبه حالات الجسد بسلم: في الأعلى الأمان، وفي الوسط الاستنفار، وفي الأسفل الانطفاء.'],[2,'الأمان والتواصل','في هذه الحالة تشعر بالهدوء، وتتكلم بسهولة، وتضحك، وتهضم طعامك جيدا. هنا يعمل جزء من العصب المبهم.'],[2,'القتال أو الهروب','حين يشعر الجسد بالخطر، يصعد التوتر: قلب سريع، وغضب، وقلق. هذه حالة مفيدة لتحميك، لكنها متعبة إن بقيت طويلا.'],[3,'الانطفاء','إن كان الخطر أكبر من أن تقاتله أو تهرب منه، قد ينطفئ الجسد: تعب شديد، وخدر، وفقدان الرغبة في كل شيء. ليس كسلا، بل حماية قديمة في الجسد. والمهم أننا نتنقل بين هذه الحالات كل يوم، وهذا طبيعي. المشكلة حين نبقى عالقين في الوسط أو في الأسفل مدة طويلة.'],[3,'الإحساس بالخطر قبل الوعي','تذكر النظرية أن الجسد يقرر هل المكان آمن قبل أن نفكر، من نبرة الصوت وتعابير الوجه والأصوات حولنا. لهذا يهدئنا صوت دافئ، ويوترنا صوت حاد، حتى لو كانت الكلمات نفسها.'],[1,'الخلاصة','اعرف في أي درجة من السلم أنت الآن، تعرف ماذا يحتاج جسمك.']],
   kp:['العصب المبهم يربط الدماغ بالقلب والبطن','ثلاث حالات: أمان، استنفار، انطفاء','التنقل بين الحالات طبيعي، والمشكلة في البقاء عالقا'],ex:'بعد يوم متعب، يتكلم معك صديق بصوت هادئ فتشعر أن كتفيك نزلا. صوته ساعد جسمك على الصعود إلى درجة الأمان.',
   exo:['ارسم سلما من ثلاث درجات، وضع علامة: أين أنت الآن؟','اكتب ما يدفعك عادة إلى حالة الاستنفار','اكتب شخصا أو مكانا يعيدك إلى الأمان'],
   q:[['ما الحالات الثلاث في النظرية؟',['الجوع والعطش والنوم','الأمان، القتال أو الهروب، الانطفاء','الفرح والحزن والغضب'],1,'هذا هو السلم الذي تشرحه الكاتبة.'],['هل الانطفاء كسل؟',['نعم','لا، هو حماية قديمة في الجسد','أحيانا فقط'],1,'الجسد ينطفئ حين يكون الخطر أكبر من طاقته.']],
   c:[['أين يمتد العصب المبهم؟','من الدماغ إلى الصدر والبطن.'],['متى تصبح حالة الاستنفار مشكلة؟','حين نبقى فيها مدة طويلة.']]},
  {title:'التنفس واللمس',obj:'أداتان لتهدئة الجسد',sum:'من أعمدة برنامج الكاتبة الأربعة: التنفس واللمس. الزفير الطويل يرسل للجسد رسالة أمان، واللمس الهادئ يساعده على الشعور بالدعم.',kw:['breath','touch','exhale','التنفس','اللمس'],
   s:[[1,'فكرة الدرس','يقوم برنامج الكاتبة على أربعة أعمدة: التنفس، واللمس، والحركة، والنية. في هذا الدرس نبدأ بالأول والثاني.'],[1,'لماذا التنفس؟','التنفس من الأشياء القليلة في الجسد التي تعمل وحدها، ونستطيع أيضا أن نتحكم فيها. لهذا هو باب سهل إلى الجهاز العصبي.'],[2,'الزفير الأطول','حين يكون الزفير أطول من الشهيق، يهدأ القلب قليلا. جرّب: شهيق في أربع ثوان، وزفير في ست أو ثمان.'],[2,'الصوت مع الزفير','الدندنة أو إصدار صوت هادئ مع الزفير يطيله بشكل طبيعي، ويهز الحلق والصدر بلطف. كثيرون يشعرون بالهدوء بعده.'],[3,'اللمس','الجسد يهدأ حين يشعر بالدعم. وضع يد على القلب ويد على البطن، والتنفس ببطء دقيقة واحدة، طريقة بسيطة لتقول لجسمك: أنا هنا. ويمكن أيضا أن تعانق نفسك بذراعيك، أو تضغط بلطف على كتفيك. ولمسة من شخص تثق به، مثل عناق صادق، لها نفس الأثر وأكثر.'],[3,'ابدأ صغيرا','الكاتبة لا تطلب ساعات من التمارين. دقيقة أو دقيقتان عدة مرات في اليوم أفضل من تمرين طويل مرة في الأسبوع. الجسد يتعلم بالتكرار، مثل أي عادة.'],[1,'الخلاصة','زفير طويل ويد على القلب: أبسط رسالة أمان تعطيها لجسمك.']],
   kp:['الزفير الأطول يهدئ الجسد','الدندنة تطيل الزفير بشكل طبيعي','اللمس الهادئ يعطي إحساس الدعم'],ex:'قبل مقابلة عمل، يدخل شاب إلى الحمام ويتنفس شهيقا في 4 وزفيرا في 8، خمس مرات. يخرج وقلبه أهدأ وصوته أثبت.',
   exo:['تنفس شهيقا في 4 ثوان وزفيرا في 6 ثوان لمدة دقيقتين','ضع يدا على قلبك ويدا على بطنك ودقيقة من التنفس الهادئ','دندن لحنا تحبه مع الزفير ثلاث مرات'],
   q:[['أي جزء من التنفس يهدئ أكثر؟',['الشهيق السريع','الزفير الأطول','حبس النفس طويلا'],1,'الزفير الطويل يرسل رسالة أمان.'],['ما الأعمدة الأربعة في برنامج الكاتبة؟',['النوم والأكل والعمل والرياضة','التنفس واللمس والحركة والنية','القراءة والكتابة والصمت والسفر'],1,'هذه هي أعمدة البرنامج.']],
   c:[['لماذا التنفس باب سهل للجهاز العصبي؟','لأنه يعمل وحده ونستطيع أيضا أن نتحكم فيه.'],['ما تمرين اليدين؟','يد على القلب ويد على البطن مع تنفس بطيء.']]},
  {title:'الحركة والنية',obj:'كيف تبني يوما أهدأ',sum:'الحركة تساعد الجسد على تفريغ التوتر المحبوس، والنية تجعل الأدوات عادة يومية. والهدف ليس ألا تتوتر أبدا، بل أن تعود إلى الأمان بسرعة أكبر.',kw:['movement','intention','resilience','الحركة','المرونة'],
   s:[[1,'فكرة الدرس','التوتر طاقة يجهزها الجسد ليقاتل أو يهرب. وحين لا نتحرك، تبقى هذه الطاقة محبوسة في العضلات.'],[1,'حرّك جسمك','المشي، والتمدد، وهز اليدين والكتفين، والرقص. حركات بسيطة تساعد الجسد على إخراج التوتر.'],[2,'انظر حولك','حين تشعر بالقلق، توقف وانظر ببطء حولك، وسمّ أشياء تراها. هذا يخبر الجسد أن المكان آمن الآن، وأن الخطر ليس هنا.'],[2,'النية','العمود الرابع هو النية: أن تختار بوعي أن تعتني بجهازك العصبي كل يوم، كما تعتني بأسنانك. أن تضع وقتا للأدوات، لا أن تنتظر الأزمة.'],[3,'المرونة لا الهدوء الدائم','تقول الكاتبة إن الهدف ليس أن تعيش هادئا دائما، فهذا مستحيل. الهدف أن يصبح جسمك مرنا: يتوتر حين يلزم، ثم يعود إلى الأمان بسرعة. كلما تدربت، قصرت المدة التي تبقى فيها عالقا في القلق.'],[3,'العالم الحديث','الشاشات، والأخبار، وقلة النوم، والجلوس الطويل، كلها تضغط على الجهاز العصبي. والكاتبة لا تطلب أن تترك حياتك، بل أن تضع لحظات صغيرة من التنفس والحركة والطبيعة والتواصل الحقيقي بين هذه الضغوط.'],[1,'الخلاصة','تحرّك لتفرغ التوتر، واجعل العناية بجسمك نية يومية، لا خطة طوارئ.']],
   kp:['الحركة تفرغ التوتر المحبوس','النظر حولك يخبر الجسد أن المكان آمن','الهدف المرونة لا الهدوء الدائم'],ex:'امرأة تقضي اليوم أمام الحاسوب. صارت تقوم كل ساعة دقيقتين: تمد ذراعيها، وتهز كتفيها، وتنظر من النافذة. في آخر اليوم صارت أقل تعبا.',
   exo:['قم الآن وهز يديك وكتفيك لمدة 30 ثانية','حين تقلق، انظر حولك وسمّ خمسة أشياء تراها','اختر وقتين ثابتين في يومك لدقيقة من التنفس'],
   q:[['لماذا تساعد الحركة؟',['لأنها تحرق السعرات فقط','لأنها تفرغ التوتر المحبوس في الجسد','لأنها تلهي العقل'],1,'التوتر طاقة يجهزها الجسد للحركة.'],['ما هدف الكتاب الحقيقي؟',['ألا تتوتر أبدا','أن تعود إلى الأمان بسرعة أكبر','أن تترك العمل'],1,'المرونة هي الهدف.']],
   c:[['ما العمود الرابع في البرنامج؟','النية: أن تعتني بجهازك العصبي كل يوم بوعي.'],['ماذا يفعل تمرين النظر حولك؟','يخبر الجسد أن المكان آمن الآن.']]}
 ]});
const LIBS=[LIB_AH,LIB_ALCH,LIB_RICH,LIB_SEA,LIB_DEEP,LIB_PSY,LIB_FRANKL,LIB_SUN,LIB_SHOEDOG,LIB_BATTUTA,LIB_CARNEGIE,LIB_INFLUENCE,LIB_BODY,LIB_VAGUS,LIB_SUGAR,LIB_SIRA];
[[LIB_ALCH,{1:['لقاء الملك','شيخ غريب يعرف أسرار سانتياغو، ويكشف له فكرة «الأسطورة الشخصية». من هنا تبدأ الرحلة الحقيقية.'],2:['سُرق كل شيء','في أول يوم بإفريقيا، يختفي المرشد ومعه كل المال. سانتياغو يختار: ضحية أم مغامر؟'],3:['فاطمة عند البئر','في الواحة يلتقي سانتياغو بالحب، فيصير أمام سؤال صعب: يبقى أم يكمل الحلم؟']}],
 [LIB_SUN,{2:['عرض غريب','سائق صهريج يعرض طريقا أرخص من المهرّب: الاختباء في خزان ماء فارغ عند كل حدود.'],4:['النقطة الأخيرة','عند الحدود الكويتية، الموظفون يمزحون ويؤخرون الأوراق، والدقائق تطول.']}],
 [LIB_SEA,{1:['السمكة تعلق','بعد 84 يوما، تعلق بالخيط سمكة ضخمة تسحب القارب كله إلى البحر المفتوح.'],3:['هجوم القروش','الدم في الماء يجلب القروش، والعجوز يقاتلها بكل ما بقي معه.']}]].forEach(([L,m])=>Object.entries(m).forEach(([k,v])=>{if(L.items[k])L.items[k].event={title:v[0],text:v[1]}}));
const isStoryL=L=>L.type==='story';
/* أقسام هامش: أقسام كبيرة وداخلها أقسام فرعية، مثل Headway وBlinkist وأخضر. الكتاب يمكن أن يكون في أكثر من قسم. */
const CATS=[
 {k:'self',n:'تطوير الذات',i:'sprout',subs:[['habits','العادات','sprout'],['focus','الإنتاجية والتركيز','clock'],['people','التواصل والعلاقات','user']]},
 {k:'biz',n:'المال والأعمال',i:'coin',subs:[['money','المال والاستثمار','coin'],['startup','ريادة الأعمال','rocket'],['market','التسويق والإقناع','chart'],['lead','القيادة','star']]},
 {k:'novels',n:'الروايات والقصص',i:'feather',subs:[['world','روايات عالمية','globe'],['arab','روايات عربية','feather']]},
 {k:'mind',n:'العقل والنفس',i:'brain',subs:[['psych','علم النفس','brain'],['heal','الصحة النفسية والجسد','heart'],['philo','الفلسفة والحكمة','bulb']]},
 {k:'hist',n:'التاريخ والسير',i:'columns',subs:[['history','التاريخ','columns'],['travel','الرحلات','compass'],['bio','سير ذاتية','book']]},
 {k:'islam',n:'الفكر الإسلامي',i:'moon',subs:[['sira','السيرة النبوية','moon'],['thought','الفكر والحضارة','book']]},
 {k:'sci',n:'العلوم والصحة',i:'flask',subs:[['science','العلوم','flask'],['health','الصحة والنوم','apple']]},
 {k:'family',n:'الأسرة والتربية',i:'house',subs:[['kids','تربية الأطفال','house'],['love','الحب والزواج','heart']]}];
const CATC={self:'#C9862B',biz:'#2E8B57',novels:'#6A4AF0',mind:'#C2477A',hist:'#9A6B3F',islam:'#1F7A6E',sci:'#2F6FB3',family:'#D0643C'};
const catStrip=(act,a)=>`<div class="cstrip">${CATS.map(c=>{const n=catBooks(c.k).length;return `<button class="cst ${act===c.k?'on':''} ${n?'':'soon'}" style="--cc:${CATC[c.k]||'#6A4AF0'}" data-a="${a}" data-k="${c.k}"><span class="csi">${U[c.i]}</span><b>${esc(c.n)}</b></button>`}).join('')}</div>`;
const SWIPE=['lib-atomic','lib-psymoney','lib-alchemist','lib-frankl','lib-battuta','lib-sira','lib-body','lib-deepwork','lib-sun','lib-richdad'];
const swDeck=()=>{const c=V.tc||myCats();const pool=LIBS.filter(L=>!c.length||(BOOKCAT[L.id]||[]).some(x=>c.includes(x.split('/')[0])));return [...SWIPE.map(id=>pool.find(L=>L.id===id)).filter(Boolean),...pool.filter(L=>!SWIPE.includes(L.id))].slice(0,10)};
const REV=()=>{S.set.rev=S.set.rev||{};const lk=S.set.likes||{};for(const k in lk)if(!(k in S.set.rev))S.set.rev[k]=lk[k]>0?'like':'no';return S.set.rev};
function recScore(L){const R=REV(),c=myCats(),bc=BOOKCAT[L.id]||[];let s=(!c.length||bc.some(x=>c.includes(x.split('/')[0])))?2:0;
 for(const id in R){const v=R[id];if(id===L.id){s+=v==='like'?6:-8;continue}const oc=BOOKCAT[id]||[];for(const x of bc){if(oc.includes(x))s+=v==='like'?2:v==='meh'?-2:0;else if(oc.some(y=>y.split('/')[0]===x.split('/')[0]))s+=v==='like'?1:v==='meh'?-1:0}}return s}
const REVN={like:'سنقترح عليك كتبا تشبهه',meh:'سنقلّل من هذا النوع في اقتراحاتك',no:'سنقترح عليك كتبا أخرى من نفس النوع'};
const revBox=L=>{const r=REV()[L.id],SL=isStoryL(L);return `<div class="rvb" data-id="${esc(L.id)}"><span class="rvt">${SL?'ما رأيك في هذه الرواية؟':'ما رأيك في هذا الكتاب؟'}</span><div class="rvr">${[['like',U.heart,'أعجبني'],['meh',U.minus,'لا يهمّني'],['no',U.x,'لم يعجبني']].map(([k,ic,t])=>`<button class="rvk ${k} ${r===k?'on':''}" data-a="rev" data-id="${esc(L.id)}" data-k="${k}" aria-pressed="${r===k}">${ic}<span>${t}</span></button>`).join('')}</div>${r?`<small class="rvn">${REVN[r]}</small>`:''}</div>`};
const forList=()=>{const R=REV();return LIBS.map(L=>[L,recScore(L)]).filter(([L,v])=>!R[L.id]||R[L.id]==='like'?v>0:false).sort((a,b)=>b[1]-a[1]).map(x=>x[0])};
const tb2=(t,sub,g)=>`<header class="tb2">${hav()}<div class="tb2t">${g?`<small>${sub}</small><h1>${t}</h1>`:`<h1>${t}</h1><small>${sub}</small>`}</div>${hsA()}</header>`;
const hav=()=>`<button class="tav hav" data-a="tab" data-tab="me" aria-label="حسابي">${USER?`<span class="av">${esc(userName()[0]||'م')}</span>`:`<span class="av g">${U.user}</span>`}</button>`;
const mineHead=()=>tb2('كتبي',S.books.length?nBooks(S.books.length)+' · خاصة بك وحدك':'كتبك وتقدّمك وملاحظاتك');
const likedIds=()=>Object.keys(REV()).filter(k=>REV()[k]==='like');
const BOOKCAT={'lib-vagus':['mind/heal','sci/health'],'lib-frankl':['mind/psych','mind/philo'],'lib-battuta':['hist/travel','hist/history'],'lib-shoedog':['hist/bio','biz/startup'],'lib-carnegie':['self/people','biz/lead'],'lib-influence':['biz/market','mind/psych'],'lib-body':['mind/heal','sci/health'],'lib-sugar':['hist/history'],'lib-sira':['islam/sira','hist/bio'],'lib-sun':['novels/arab'],'lib-atomic':['self/habits'],'lib-deepwork':['self/focus'],'lib-richdad':['biz/money'],'lib-psymoney':['biz/money','mind/psych'],'lib-alchemist':['novels/world'],'lib-oldsea':['novels/world']};
const inCat=(L,c,sub)=>(BOOKCAT[L.id]||[]).some(x=>sub?x===c+'/'+sub:x.split('/')[0]===c);
const catBooks=(c,sub)=>LIBS.filter(L=>inCat(L,c,sub));
const nBooks=n=>!n?'لا كتب بعد':n===1?'كتاب واحد':n===2?'كتابان':`${n} ${n<11?'كتب':'كتابا'}`;
let LASTCAT='self';
const bookCard=L=>`<button class="sb bkc" data-a="libv" data-id="${esc(L.id)}">${coverEl(L,'lg')}<b>${esc(L.title)}</b><small class="mute sm">${L.list.reduce((a,x)=>a+x.minutes,0)} دقيقة${inMine(L.id)?' · في كتبي':''}</small></button>`;
const soonCard=n=>`<div class="soonc">${U.clock}<span><b>قريبا</b><small>نختار الآن أفضل كتب «${esc(n)}» ونضيفها لهامش.</small></span></div>`;
const TRIAL=true; // test phase: everything free, prices shown for information only
const PAID=()=>TRIAL||['full_m','full_y'].includes(curPlan());
const libLocked=b=>!!(b&&b.lib&&!b.unlocked&&!PAID());
const LIB_NEW=LIBS.reduce((m,x)=>x.month>m?x.month:m,'');
const inMine=id=>S.books.some(b=>b.id===id);
const libOf=b=>b&&b.lib?LIBS.find(x=>x.id===b.id):null;
const isIdea=b=>!!(b&&b.lib&&b.kind==='idea');
const MINE={};
function mineOf(b){if(MINE[b.id])return MINE[b.id];try{const t=localStorage.getItem('midad.mine.'+b.id);if(t)return MINE[b.id]=JSON.parse(t)}catch(e){}return null}
const hasSrc=b=>!isIdea(b)||!!b.link||!!(b.mine&&mineOf(b));
function libItem(it,d){const mx=d==='simple'?1:d==='deep'?3:2;const j=JSON.parse(JSON.stringify(it));if(j.slides&&j.slides.some(x=>x.lv)){j.slides=j.slides.filter(x=>(x.lv||2)<=mx);if(d==='simple'){delete j.example;if(j.key_points)j.key_points=j.key_points.slice(0,2)}}if(typeof j.text==='string'){if(d==='simple'&&j.short)j.text=j.short;else if(d==='deep'&&j.deep)j.text+='\n'+j.deep}delete j.short;delete j.deep;return j}
function addLib(id){const L=LIBS.find(x=>x.id===id);if(!L)return null;let b=S.books.find(x=>x.id===id);if(b)return b;
 b={id:L.id,lib:1,kind:L.kind||'pd',title:L.title,orig:L.orig||'',author:L.author,type:L.type,genre:L.genre,icon:L.icon,pages:null,lang:'ar',depth:S.set.depth||'medium',engine:S.set.engine==='free'?'free':'claude',created:Date.now(),sections:L.sections.map(x=>({...x})),outline:null,items:{},done:[],at:Date.now(),cards:[],chars:(L.chars||[]).map(c=>({...c})),list:L.list.map(x=>({...x})),one:L.one,note:L.note||''};
 S.books.unshift(b);save();return b}
function chunkSlides(text){const out=[];const W=t=>t.split(/\s+/).filter(Boolean).length;
 for(const p of String(text||'').split(/\n+/).map(x=>x.trim()).filter(Boolean)){
  if(W(p)<=60){out.push(p);continue}
  let cur='';for(const se of p.split(/(?<=[.!?؟…])\s+/)){if(cur&&W(cur+' '+se)>55){out.push(cur);cur=se}else cur=cur?cur+' '+se:se}if(cur)out.push(cur)}
 const m=[];for(const x of out){const l=m[m.length-1];if(l&&W(l)<18&&W(l+' '+x)<=55)m[m.length-1]=l+'\n'+x;else m.push(x)}return m}
function slidesOf(b,j,i){const isS=b.type==='story';let s=[];
 if(j.slides)s=j.slides.map(x=>({h:x.h,t:x.t}));else s=chunkSlides(isS?j.text:j.content).map(t=>({t}));
 if(!isS){if(j.key_points?.length)s.push({k:'kp',h:'خذ معك',l:j.key_points});if(j.example)s.push({k:'ex',h:'مثال من الحياة',t:j.example})}
 if(j.quote&&hasSrc(b)&&!isIdea(b))s.push({k:'q',h:'من النص الأصلي',t:'«'+j.quote+'»'});
 if(isS&&j.event?.title)s.push({k:'ev',h:j.event.title,t:j.event.text||''});
 if(isS&&j.new_characters?.length)s.push({k:'ch',h:'تعرّفت على',l:j.new_characters});
 if(isS&&i>0&&recapDue(b,i)){const prev=[...b.done].filter(k=>k<i).sort((a,c)=>a-c);const parts=[...new Set(prev.map(k=>b.list[k].part))];const last=b.items?.[`${i-1}|${b.depth}|${b.lang}`]?.event;
  s.unshift({k:'rc',h:'أين وصلنا؟',l:parts.map(p=>b.sections[p]?.summary).filter(Boolean).slice(-3),last:last?.title?last:null,ch:b.chars.filter(c=>(+c.first_scene||0)<i).slice(0,4)})}
 s.push({k:'end'});return s}
function recapDue(b,i){if(!b.done.includes(i-1))return false;if(b.rcSeen===i)return true;const gap=Date.now()-(b.lastAt||0);if(b.lastAt&&gap>18*3600e3){b.rcSeen=i;return true}return false}
function findMine(b,part){const m=mineOf(b);if(!m||!m.c?.length)return null;const sec=b.sections[part]||{};const kw=(sec.kw||[]).map(x=>x.toLowerCase());const tw=toks(b.list.filter(x=>x.part===part).map(x=>x.title).join(' ')+' '+(sec.summary||''));
 let best=null,bs=-1;m.c.forEach((c,k)=>{const lo=c.t.toLowerCase();let sc=0;for(const w of kw)sc+=(lo.split(w).length-1)*3;const ct=new Set(toks(c.t));for(const w of tw)if(ct.has(w))sc++;if(sc>bs){bs=sc;best={...c,k}}});return bs>0?best:null}
function chunkMine(text,starts){text=text.replace(/[ \t]+/g,' ').replace(/\n{3,}/g,'\n\n').trim();const out=[];let i=0;const N=text.length,size=1800;
 const pf=x=>{if(!starts||!starts.length)return null;let k=0;while(k+1<starts.length&&starts[k+1]<=x)k++;return k+1};
 while(i<N&&out.length<700){let e=Math.min(N,i+size);if(e<N){const nb=text.lastIndexOf('\n',e);if(nb>i+size*.5)e=nb}const t=text.slice(i,e).trim();if(t.length>40)out.push({t,pg:pf(i)});i=e}return out}
async function attachFile(b,f){toast('أقرأ نسختك…');try{const r=await readFile(f);if(r.text.replace(/\s/g,'').length<300){toast('لم أجد نصا في هذا الملف');return}
 const c=chunkMine(r.text,r.starts);const m={name:f.name,c};MINE[b.id]=m;try{localStorage.setItem('midad.mine.'+b.id,JSON.stringify(m))}catch(e){toast('الملف كبير: سيبقى مربوطا حتى تغلق التطبيق')}
 b.mine={name:f.name,n:c.length};save();closeSheet();toast('رُبطت نسختك ✓ يمكنك الآن رؤية المقطع الأصلي');render()}catch(e){toast(errText(e))}}
const libRow=L=>{const on=inMine(L.id),n=L.list.length,isS=L.type==='story';return `<button class="bk" data-a="libv" data-id="${esc(L.id)}">${coverEl(L)}<span class="tx"><b>${esc(L.title)}${L.month===LIB_NEW?'<span class="lbadge">جديد</span>':''}</b><small>${esc(L.author)} · ${n} ${isS?'مشاهد':'دروس'} · ${L.list.reduce((a,x)=>a+x.minutes,0)} دقيقة${on?' · في مكتبتك':''}</small></span><span class="ch">${IC.chev}</span></button>`};
const LIBSHELF=()=>`<div class="sec"><h2>المكتبة</h2><button class="lk" data-a="store">الكل</button></div><div class="shelf">${LIBS.map(L=>`<button class="sb" data-a="libv" data-id="${esc(L.id)}">${coverEl(L,'lg')}<b>${esc(L.title)}</b><small class="mute sm">${esc(L.author)}</small></button>`).join('')}</div>`;

/* واجهة هامش: ترجمة الواجهة للفرنسية والإنجليزية. المفتاح نص عربي، والأرقام تصبح {n}. */
const TR={
'الرئيسية':['Accueil','Home'],'مكتبتي':['Bibliothèque','Library'],'كل كتاب يصبح رحلة قصيرة: رواية تعيشها في مشاهد، أو كتاب تعليمي يصبح دورة. لنجهّز التطبيق على مقاسك في 4 خطوات.':['Chaque livre devient un court voyage : un roman vécu en scènes, ou un livre pratique transformé en cours. Préparons l’app pour toi en 4 étapes.','Every book becomes a short journey: a novel lived in scenes, or a non-fiction book turned into a course. Let’s set up the app in 4 steps.'],'حُفظت صورة البوست ✓':['Image du post enregistrée ✓','Post image saved ✓'],'حُفظت صورة الستوري ✓':['Image de la story enregistrée ✓','Story image saved ✓'],'من أفكار «{t}»':['',''],'المكتبة الجاهزة · {n}':['',''],'أقل من كتاب في الشهر':['Moins d’un livre par mois','Less than a book a month'],'من 1 إلى 3 كتب':['De 1 à 3 livres','1 to 3 books'],'من 4 إلى 6 كتب':['De 4 à 6 livres','4 to 6 books'],'من 7 إلى 15 كتابا':['De 7 à 15 livres','7 to 15 books'],'أكثر من 15 كتابا':['Plus de 15 livres','More than 15 books'],'أقرأ أحيانا فقط':['Je lis de temps en temps','I read now and then'],'قارئ هادئ':['Lecteur tranquille','Calm reader'],'قارئ نشيط':['Lecteur actif','Active reader'],'قارئ نَهِم':['Lecteur avide','Avid reader'],'الكتب حياتي':['Les livres, c’est ma vie','Books are my life'],'مقترح':['Suggéré','Suggested'],'المكتبة الجاهزة كاملة + كتب جديدة كل شهر':['Toute la bibliothèque + nouveaux livres chaque mois','Full library + new books monthly'],'الاستماع بالصوت':['Écoute audio','Listen with audio'],'تبرّع إن أحببت':['Fais un don si tu veux','Donate if you like'],'كتاب كامل كل شهر':['Un livre complet par mois','One full book a month'],'اشتراك شهري':['Abonnement mensuel','Monthly'],'في الشهر':['par mois','per month'],'درهم':['MAD','MAD'],'{n} درهم':['{n} MAD','{n} MAD'],'+ أول درسين من أي كتاب':['+ 2 premières leçons de tout livre','+ first 2 lessons of any book'],'المحرك المجاني بلا حدود':['Moteur gratuit illimité','Unlimited free engine'],'مسار القصة والدورة واختيار العمق':['Parcours histoire et cours, choix de profondeur','Story & course paths, depth choice'],'سعر المؤسسين':['Prix fondateur','Founder price'],'{n} كتب في الشهر':['{n} livres par mois','{n} books a month'],'{n} كتابا في الشهر':['{n} livres par mois','{n} books a month'],'سنوي':['Annuel','Yearly'],'شهري':['Mensuel','Monthly'],'في السنة · {n} درهم للشهر':['par an · {n} MAD/mois','per year · {n} MAD/month'],'تدفع مرة واحدة ولا تنتهي صلاحيتها':['Paiement unique, sans expiration','Pay once, never expires'],'بلا تجديد تلقائي':['Sans renouvellement automatique','No auto-renewal'],'مناسبة لمن يقرأ في فترات':['Pour ceux qui lisent par périodes','For on-and-off readers'],'اسأل الكتاب':['Demande au livre','Ask the book'],'تعليق Claude على تمارينك':['Retour de Claude sur tes exercices','Claude feedback on your practice'],'قراءة الكتب الممسوحة ضوئيا':['Lecture des livres scannés','Scanned books'],'أولوية في التجهيز':['Préparation prioritaire','Priority processing'],'كل مزايا نشيط':['Tout Actif inclus','Everything in Active'],'ضمان هامش':['Garantie Hamish','Hamish guarantee'],'تقدّمي':['Progrès','Progress'],'الإعدادات':['Réglages','Settings'],
'صباح الخير':['Bonjour','Good morning'],'طاب يومك':['Bonne journée','Good afternoon'],'مساء الخير':['Bonsoir','Good evening'],
'فكرة اليوم':['Citation du jour','Quote of the day'],'مختار لك اليوم':['Choisi pour toi','Picked for you'],'جديد هذا الشهر':['Nouveau ce mois-ci','New this month'],'الكل':['Tout','All'],
'كتبي':['Mes livres','My books'],'عندك كتاب آخر؟':['Un autre livre ?','Have another book?'],'ارفعه (PDF أو EPUB) ونحوّله لك إلى دورة أو قصة':['Importe-le (PDF ou EPUB), on le transforme en cours ou en histoire','Upload it (PDF or EPUB) and we turn it into a course or a story'],
'أكمل الدورة':['Continuer le cours','Continue course'],'أكمل القصة':['Continuer l’histoire','Continue story'],'إلى الدرس التالي':['Leçon suivante','Next lesson'],'لنكمل القصة':['Continuons l’histoire','Continue the story'],
'أحسنت! حقّقت هدفك اليوم':['Bravo ! Objectif du jour atteint','Well done! Daily goal reached'],'اقرأ قليلا اليوم وحافظ على سلسلتك':['Termine une courte leçon et garde ta série','Finish a short lesson and keep your streak'],
'هدف اليوم: {n} من {n} دقائق':['Objectif du jour : {n} sur {n} min','Daily goal: {n} of {n} min'],'{n} دقيقة':['{n} min','{n} min'],'{n} نقطة':['{n} points','{n} points'],
'ابدأ القراءة · مجانا':['Commencer · 2 premières leçons gratuites','Start · first 2 lessons free'],'أكمل القراءة':['Continuer la lecture','Continue reading'],'ابدأ القراءة':['Commencer la lecture','Start reading'],
'المال':['Argent','Money'],'تطوير الذات':['Développement personnel','Self-growth'],'الإنتاجية':['Productivité','Productivity'],
'أضف كتابا جديدا':['Ajouter un livre','Add a new book'],'المكتبة الجاهزة':['Bibliothèque prête','Ready library'],'أقرأ الآن':['En cours','Reading now'],'أكملتها':['Terminés','Finished'],
'{n} كتب · {n} جديدة هذا الشهر · مجاني':['{n} livres · {n} nouveaux ce mois · 2 leçons gratuites','{n} books · {n} new this month · first 2 lessons free'],
'مكتبتك فارغة الآن. أضف أول كتاب، أو ابدأ بكتاب من المكتبة الجاهزة.':['Ta bibliothèque est vide. Ajoute un livre ou commence par la bibliothèque prête.','Your library is empty. Add a book or start with the ready library.'],
'كل الكتب':['Tous les livres','All books'],'مكتوبة بكلماتنا، ليست نص الكتاب. عندك الكتاب؟ اربطه لترى المقطع الأصلي.':['Écrits avec nos mots, pas le texte du livre. Tu as le livre ? Relie-le pour voir le passage original.','Written in our own words, not the book’s text. Have the book? Link it to see the original passage.'],
'ملخّصات بأسلوب هامش لكتب مشهورة. أول درسين من كل كتاب مجانا، والمكتبة كاملة داخل نشيط ونَهِم. نضيف كتبا جديدة كل شهر.':['Résumés Hamish de livres célèbres. Les 2 premières leçons sont gratuites ; toute la bibliothèque est incluse dans Actif et Avide. Nouveaux livres chaque mois.','Hamish summaries of famous books. First 2 lessons of each are free; the full library comes with Active and Avid. New books every month.'],
'دورة':['Cours','Course'],'قصة':['Histoire','Story'],'مسار القصة':['Parcours histoire','Story path'],'مسار الدورة':['Parcours cours','Course path'],'خطة الدورة':['Plan du cours','Course plan'],'الرحلة':['Le voyage','The journey'],
'الآن':['Maintenant','Now'],'خيارات':['Options','Options'],'خيارات الكتاب':['Options du livre','Book options'],'بطاقات المراجعة':['Cartes de révision','Review cards'],'اسأل الكتاب':['Demande au livre','Ask the book'],'الشخصيات':['Personnages','Characters'],'أين وصلنا؟':['Où en sommes-nous ?','Where were we?'],
'ابدأ · الدرس {n}':['Commencer · Leçon {n}','Start · Lesson {n}'],'أكمل · الدرس {n}':['Continuer · Leçon {n}','Continue · Lesson {n}'],'ابدأ · المشهد {n}':['Commencer · Scène {n}','Start · Scene {n}'],'أكمل · المشهد {n}':['Continuer · Scène {n}','Continue · Scene {n}'],
'{n} من {n}':['{n} sur {n}','{n} of {n}'],'{n} درس':['{n} leçons','{n} lessons'],'{n} دقائق':['{n} min','{n} min'],
'{n} دقائق · {n}':['{n} min · {n}','{n} min · {n}'],
'عندك الكتاب؟':['Tu as le livre ?','Have the book?'],'ملخّص بأسلوبنا، ليس نص الكتاب. اربط ملفك أو رابطه لترى المقطع الأصلي':['Résumé avec nos mots, pas le texte du livre. Relie ton fichier ou un lien pour voir le passage original','Our own summary, not the book’s text. Link your file or a link to see the original passage'],
'نسختك مربوطة ✓':['Ton exemplaire est relié ✓','Your copy is linked ✓'],'معاينة مجانية · {n} دروس':['Aperçu gratuit · {n} leçons','Free preview · {n} lessons'],'اضغط لتكمل الكتاب كاملا':['Touche pour lire le livre en entier','Tap to unlock the full book'],
'العمق':['Profondeur','Depth'],'مبسّط':['Simple','Simple'],'متوسط':['Moyen','Medium'],'مفصّل':['Détaillé','Detailed'],'حجم الخط':['Taille du texte','Text size'],'صغير':['Petit','Small'],'عادي':['Normal','Normal'],'كبير':['Grand','Large'],'كبير جدا':['Très grand','Extra large'],
'القراءة':['Lecture','Reading'],'الكتاب':['Le livre','Book'],'نسختك من الكتاب':['Ton exemplaire','Your copy'],'غير مربوطة':['Non relié','Not linked'],'مربوطة ✓':['Relié ✓','Linked ✓'],'لترى المقطع الأصلي':['Pour voir le passage original','To see the original passage'],'احذف الكتاب':['Supprimer le livre','Delete book'],
'الدرس {n} من {n}':['Leçon {n} sur {n}','Lesson {n} of {n}'],'المشهد {n} من {n}':['Scène {n} sur {n}','Scene {n} of {n}'],'{n}/{n}':['{n}/{n}','{n}/{n}'],
'التالي':['Suivant','Next'],'اضغط أو اسحب للبطاقة التالية':['Touche ou glisse pour la carte suivante','Tap or swipe for the next card'],'خذ معك':['À retenir','Takeaways'],'مثال من الحياة':['Exemple concret','Real-life example'],'من النص الأصلي':['Du texte original','From the original text'],
'نهاية الدرس':['Fin de la leçon','End of lesson'],'نهاية المشهد':['Fin de la scène','End of scene'],'اختبر نفسك':['Teste-toi','Quiz yourself'],'تمرين اليوم':['Exercice du jour','Today’s practice'],'اختر تمرينا وطبّقه':['Choisis un exercice et applique-le','Pick an exercise and do it'],
'أكملت الدرس ✓':['Leçon terminée ✓','Lesson done ✓'],'أكملت المشهد ✓':['Scène terminée ✓','Scene done ✓'],'أكملت الدورة':['Cours terminé','Course done'],'أكملت القصة':['Histoire terminée','Story done'],
'{n} أسئلة · +{n} نقاط لكل جواب صحيح':['{n} questions · +{n} points par bonne réponse','{n} questions · +{n} points per right answer'],
'درس رائع!':['Super leçon !','Great lesson!'],'مشهد رائع!':['Belle scène !','Great scene!'],'أكملت الدورة!':['Cours terminé !','Course complete!'],'أكملت القصة!':['Histoire terminée !','Story complete!'],'الدرس التالي':['Leçon suivante','Next lesson'],'العودة إلى الكتاب':['Retour au livre','Back to book'],'شارك إنجازك':['Partage ta réussite','Share your win'],
'كل دقيقة تُحتسب':['Chaque minute compte','Every minute counts'],'المستوى':['Niveau','Level'],'هذا الأسبوع':['Cette semaine','This week'],'الإنجازات':['Succès','Achievements'],'كتب أكملتها هذه السنة':['Livres finis cette année','Books finished this year'],'مشاهد ودروس':['Scènes et leçons','Scenes & lessons'],'دقيقة قراءة':['Minutes de lecture','Reading minutes'],'أجوبة صحيحة':['Bonnes réponses','Right answers'],
'لغة التطبيق':['Langue de l’app','App language'],'لغة الشرح':['Langue du contenu','Content language'],'العمق الافتراضي':['Profondeur par défaut','Default depth'],'من يقرأ الكتاب':['Qui lit le livre','Who reads the book'],'هدف اليوم':['Objectif du jour','Daily goal'],'خطتي':['Mon offre','My plan'],
'تطبيقاتي':['Mes apps','My apps'],'شارك':['Partager','Share'],'ادعُ صديقا':['Invite un ami','Invite a friend'],'كتاب مجاني له':['Un livre offert','A free book for them'],'حول':['À propos','About'],'حول هامش':['À propos de Hamish','About Hamish'],'نسخة تجريبية':['Version bêta','Beta'],'ابدأ من الصفر':['Tout réinitialiser','Start over'],'تبرّع':['Faire un don','Donate'],
'ضيف':['Invité','Guest'],'سجّل الدخول بـ Google للمزامنة · نفس الحساب في كل التطبيقات':['Connecte-toi avec Google pour synchroniser · même compte pour toutes les apps','Sign in with Google to sync · one account for all apps'],
'ساهم في استمرار هامش':['Aide Hamish à continuer','Help keep Hamish going'],'المجاني كتاب كامل كل شهر. تبرّعك يساعدنا على تغطية تكلفة الذكاء الاصطناعي والبقاء بلا إعلانات.':['Le gratuit, c’est un livre complet par mois. Ton don couvre le coût de l’IA et nous garde sans pub.','Free means one full book a month. Your donation covers AI costs and keeps us ad-free.'],
'مخطط النهار بالصلاة':['Planning rythmé par la prière','Prayer-based day planner'],'الديون والمال':['Dettes et argent','Debts & money'],'تطبيق الزوجين':['L’app du couple','Couples app'],'الكتب والدورات':['Livres et cours','Books & courses'],'افتح':['Ouvrir','Open'],'مفتوح':['Ouvert','Open'],
'المجاني':['Gratuit','Free'],'مجاني':['Gratuit','Free'],'نشيط':['Actif','Active'],'نَهِم':['Avide','Avid'],'باقات بلا اشتراك':['Packs sans abonnement','Packs, no subscription'],
'أضف كتابا':['Ajouter un livre','Add a book'],'اختر كتابا من هاتفك':['Choisis un livre sur ton téléphone','Pick a book from your phone'],'أو اسحبه إلى هنا':['ou glisse-le ici','or drop it here'],'الكتب التي ترفعها تبقى خاصة بك، ولا تُشارك مع أي أحد.':['Tes livres restent privés et ne sont partagés avec personne.','Your books stay private and are never shared.'],
'جرّب بكتاب تجريبي':['Essaie avec un livre démo','Try a demo book'],'نص قصير لترى كيف يعمل':['Un texte court pour voir comment ça marche','A short text to see how it works'],
'كيف تريد أن تقرأه؟':['Comment veux-tu le lire ?','How do you want to read it?'],'لنبدأ الرحلة':['Commençons','Let’s start'],'قابلة للتغيير في أي وقت':['Modifiable à tout moment','Change any time'],
'مرحبا بك في هامش':['Bienvenue sur Hamish','Welcome to Hamish'],'لنبدأ':['Commençons','Let’s start'],'متابعة':['Continuer','Continue'],'اختر خطتك':['Choisis ton offre','Choose your plan'],'مقترح لك':['Recommandé','Recommended'],
'كم كتابا تقرأ عادة في الشهر؟':['Combien de livres lis-tu par mois ?','How many books do you read a month?'],'لنقترح عليك هدفا وخطة تناسبك. لا يوجد جواب خاطئ.':['Pour te proposer un objectif et une offre. Pas de mauvaise réponse.','So we can suggest a goal and plan. No wrong answer.'],
'كم دقيقة تريد أن تقرأ يوميا؟':['Combien de minutes par jour ?','How many minutes a day?'],'أنت من يختار. اقترحنا لك هدفا حسب قراءتك، ويمكنك تغييره في أي وقت.':['C’est toi qui choisis. Objectif suggéré selon ta lecture, modifiable à tout moment.','You choose. We suggested a goal from your reading; change it any time.'],
'اختر لغة التطبيق':['Choisis la langue','Choose your language'],'يمكنك تغييرها لاحقا من الإعدادات.':['Tu pourras la changer dans les réglages.','You can change it later in Settings.'],
'شارك كستوري':['Partager en story','Share as story'],'شارك كبوست':['Partager en post','Share as post'],'اقتباس اليوم':['Citation du jour','Quote of the day'],'شاركه مع أصدقائك':['Partage-la','Share it'],'ستوري':['Story','Story'],'بوست':['Post','Post'],'اضغط للاقتباس التالي':['Touche pour la citation suivante','Tap for the next quote'],'أعجبك الاقتباس؟':['Cette idée te plaît ?','Like this idea?'],
'أكمل الكتاب كاملا':['Lire le livre en entier','Unlock the full book'],'اشترك في نشيط أو نَهِم':['Abonne-toi à Actif ou Avide','Subscribe to Active or Avid'],
'نعم، احذفه':['Oui, supprimer','Yes, delete'],'لا، أبقِه':['Non, garder','No, keep it'],'حذف الكتاب؟':['Supprimer le livre ?','Delete book?'],'تم ✓':['Fait ✓','Done ✓'],'لا':['Non','No'],'أعد':['Réessayer','Retry'],
'أدوات':['Outils','Tools'],'المقطع الأصلي':['Passage original','Original passage'],'أبلغ عن مشكلة':['Signaler un problème','Report a problem'],'بعد المراجعة: الكتاب + كتاب زائد':['Après vérification, on te rend le livre + un livre bonus','After review, we refund the book + one extra'],
'اربط نسختك من الكتاب':['Relie ton exemplaire','Link your copy'],'ارفع ملف الكتاب':['Importer le fichier','Upload the file'],'احفظ الرابط':['Enregistrer le lien','Save link'],'ألغِ الربط':['Retirer le lien','Unlink'],
'يوم':['jour','day'],'أيام':['jours','days'],'من صنعه؟':['Qui l’a fait ?','Who made it?']
};
for(const k in (window.TR_X||{}))if(!(k in TR))TR[k]=window.TR_X[k];const SG=x=>x.replace(/(^|[^\d])1 (jours|livres|leçons|cartes|questions|idées|scènes|minutes|days|books|lessons|cards|ideas|scenes|minutes)s?(?![a-zé])/g,(m,a,w)=>a+'1 '+w.replace(/s$/,''));
const PLA=[['أيام','يوما','يوم واحد','يومان'],['كتب','كتابا','كتاب واحد','كتابان'],['دروس','درسا','درس واحد','درسان'],['أسئلة','سؤالا','سؤال واحد','سؤالان'],['أفكار محفوظة','فكرة محفوظة','فكرة واحدة محفوظة','فكرتان محفوظتان'],['دقائق','دقيقة','',''],['بطاقات','بطاقة','بطاقة واحدة','بطاقتان']];
for(const k of Object.keys(TR))for(const [p,m,s1,s2] of PLA){const P='{n} '+p;if(!k.includes(P))continue;const v=TR[k];const a2=k.replace(P,'{n} '+m);if(!(a2 in TR))TR[a2]=v;if(s1&&k.split('{n}').length===2){for(const [w,d] of [[s1,'1'],[s2,'2']]){const a3=k.replace(P,w);if(!(a3 in TR))TR[a3]=v.map(x=>x&&SG(x.replace('{n}',d)))}}}
const AR_RE=/[؀-ۿ]/;
const TRRE=[[/^نقترح عليك «(.+)» · (.+)$/,'On te propose « $1 » · $2','We suggest “$1” · $2'],[/^نقترح عليك «(.+)»$/,'On te propose « $1 »','We suggest “$1”'],[/^أكملت (\d+) كتاب\. أحسنت!$/,'Tu as terminé $1 livre(s). Bravo !','You finished $1 book(s). Well done!']];
function trText(t,l){const k0=t.trim();if(!k0||!AR_RE.test(k0))return null;for(const [re,f,e] of TRRE){const m=k0.match(re);if(m){const r=(l==='fr'?f:e).replace(/\$(\d)/g,(_,i)=>trOne(m[i],l)??m[i]);return t.replace(k0,r)}}const k=k0.replace(/^[\s·]+|[\s·]+$/g,'');const one=trOne(k,l);if(one!=null)return t.replace(k,one);if(k.includes(' · ')){const ps=k.split(' · ');const tr=ps.map(p=>trOne(p,l)??p);if(tr.some((x,i)=>x!==ps[i]))return t.replace(k,tr.join(' · '))}return null}
function trOne(k,l){const i=l==='fr'?0:1;let v=TR[k];if(v&&v[i])return v[i];const nums=k.match(/\d+/g);if(nums){const kk=k.replace(/\d+/g,'{n}');v=TR[kk];if(v&&v[i]){let j=0;return SG(v[i].replace(/\{n\}/g,()=>nums[j++]??''))}}return null}
function trNode(root){const l=S.set.ui||'ar';if(l==='ar')return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;const todo=[];while((n=w.nextNode())){if(n.parentElement&&n.parentElement.closest('.prose,.st,.slide p,.dcard,.ct,.qtx,[data-notr],svg'))continue;const r=trText(n.nodeValue,l);if(r!=null)todo.push([n,r])}todo.forEach(([n,r])=>n.nodeValue=r);
 root.querySelectorAll?.('[placeholder],[aria-label]').forEach(e=>{for(const a of ['placeholder','aria-label']){const v=e.getAttribute(a);if(v){const r=trText(v,l);if(r!=null)e.setAttribute(a,r)}}})}

const VIEWS={
 onb(){
  const st=V.st||0;const dots=`<div class="odots">${[0,1,2,3,4].map(k=>`<i class="${k<=st?'on':''}"></i>`).join('')}</div>`;
  const top=V.re?`<div class="otop"><button class="ib" data-a="swskip" aria-label="رجوع">${IC.back}</button><span></span><span style="width:44px"></span></div>`:`<div class="otop">${st?`<button class="ib" data-a="ob" aria-label="رجوع">${IC.back}</button>`:'<span style="width:44px"></span>'}${dots}<span style="width:44px"></span></div>`;
  const osteps=n=>`<div class="otop">${n>1?`<button class="ib" data-a="ob" aria-label="رجوع">${IC.back}</button>`:`<button class="ib" data-a="ob" aria-label="رجوع">${IC.back}</button>`}<span class="osg">${[1,2,3,4].map(k=>`<i class="${k<=n?'on':''}"></i>`).join('')}</span><span class="sw3n">${n}/4</span></div>`;
  if(st===0)return `<div class="onb0">${UX('welcome')?'<div class="sp-pt"></div>':STARBG}<div class="obig"><img src="icons/icon.svg" alt=""></div><h1>مرحبا بك في هامش</h1><p>كل كتاب يصبح رحلة قصيرة: رواية تعيشها في مشاهد، أو كتاب تعليمي يصبح دورة. لنجهّز التطبيق على مقاسك في 4 خطوات.</p><div class="obtn"><button class="btn xl gold" data-a="on">لنبدأ ${IC.chev}</button><button class="lk ow" data-a="ologin">لديك حساب؟ سجّل الدخول</button></div>${(()=>{const th=S.set.theme||'auto',ui=S.set.ui||'ar';return `<div class="oset"><div class="osr" role="group" aria-label="لغة التطبيق">${[['ar','العربية'],['fr','Français'],['en','English']].map(([k,n])=>`<button class="${ui===k?'on':''}" data-a="pickui" data-k="${k}">${n}</button>`).join('')}</div><div class="osr osi" role="group" aria-label="المظهر">${[['auto',U.spark,'تلقائي'],['light',SUNI,'فاتح'],['dark',MOONI,'داكن']].map(([k,i,n])=>`<button class="${th===k?'on':''}" data-a="othm" data-k="${k}" aria-label="${n}" title="${n}">${i}</button>`).join('')}</div></div>`})()}</div>`;
  if(st===2&&V.tp!=='b'){const sel=V.tc||myCats(),cn=sel.length;
   return `<div class="tsbg">${STARBG}</div>${V.re?top:osteps(2)}<div class="wrap ofit tsw"><span class="tstep">${U.spark} ${V.re?'الخطوة 1 من 2':'الخطوة 2 من 4'}</span><h1 class="oh">ماذا تحب أن تقرأ؟</h1><p class="mute">اختر الأقسام التي تهمّك، ثم نريك كتبا منها فقط.</p><div class="tsg">${CATS.map(c=>{const n=catBooks(c.k).length,on=sel.includes(c.k);return `<button class="tsc ${on?'on':''} ${n?'':'soon'}" style="--cc:${CATC[c.k]||'#6A4AF0'}" data-a="tspick" data-k="${c.k}" ${n?'':'disabled'} aria-pressed="${on}"><span class="tsi">${U[c.i]}</span><span class="tsx"><b>${esc(c.n)}</b><small>${n?nBooks(n):'قريبا'}</small></span><span class="tsk">${U.check}</span></button>`}).join('')}</div><div class="tsbot"><button class="btn xl" data-a="tsnext" ${cn?'':'disabled'}>${cn?`متابعة · ${cn===1?'قسم واحد':cn===2?'قسمان':cn+' أقسام'}`:'اختر قسما واحدا على الأقل'}</button><button class="lk swk" data-a="swskip">${V.re?'رجوع للمكتبة':'تخطَّ هذه الخطوة'}</button></div></div>`}
  if(st===2){const D=swDeck();if(!D.length){V.tp=null;return VIEWS.onb()}const i=Math.min(V.si||0,D.length-1),L=D[i],N=D[i+1];
   const card=(B,k)=>{const m=(B.list||[]).reduce((a,x)=>a+(x.minutes||0),0),n=(B.list||[]).length;return `<div class="swc swc2 fe lpcard ${k}${k==='top'&&!i?' hint':''}" data-id="${esc(B.id)}" style="${coverStyle(B.title)}">${STARBG}<span class="swov y"></span><span class="swov n"></span><span class="sws ok">${U.heart}يعجبني</span><span class="sws no">${U.x}لا يعجبني</span><span class="lpcr"><span class="lpcv2">${coverEl(B,'')}</span><span class="lpct"><span class="lpg2">${U.star} ${esc(B.genre||'')}</span><b class="fet">${esc(B.title)}</b><span class="lpau">${esc(B.author||'')}</span></span></span><p class="swbl">${esc(B.blurb||'')}</p><span class="lpst">${m?`<span>${U.clock}${mn(m)}</span>`:''}${n?`<span>${U.book}${n} ${isStoryL(B)?'مشاهد':'دروس'}</span>`:''}</span></div>`};
   const tps=`<div class="otop"><button class="ib" data-a="tsback" aria-label="رجوع">${IC.back}</button><span class="sw3p"><i style="width:${(i/D.length*100).toFixed(1)}%"></i></span><span class="sw3n">${i+1}/${D.length}</span></div>`;
   return `<div class="swbg" style="${coverStyle(L.title)}">${STARBG}</div>${tps}<div class="wrap ofit swp sw4"><span class="tstep">${U.spark} ${V.re?'الخطوة 2 من 2':'الخطوة 3 من 4'}</span><h1 class="oh">هل يعجبك هذا الكتاب؟</h1><div class="swd" style="${coverStyle(L.title)}">${N?card(N,'nx'):''}${card(L,'top')}${!i?`<div class="swhand" aria-hidden="true"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V9.5a2 2 0 0 0-4 0V10M14 10V8.5a2 2 0 0 0-4 0V10M10 9.5V4a2 2 0 0 0-4 0v10"/><path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-6-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.83L6 15"/></svg></i><small>يمينا إن أعجبك، يسارا إن لم يعجبك</small></div>`:''}</div><div class="sw5a"><button class="swn" data-a="sw" data-v="-1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg><span>${U.x}لا يعجبني</span></button><button class="swy" data-a="sw" data-v="1"><span>${U.heart}يعجبني</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div><p class="sw3h">اسحب يمينا إن كان يهمّك، ويسارا إن لم يكن.</p><button class="lk swk" data-a="swskip">${V.re?'رجوع للمكتبة':'تخطَّ هذه الخطوة'}</button></div>`}
  if(st===1)return `<div class="tsbg">${STARBG}</div>${osteps(1)}<div class="wrap ofit tsw ost"><span class="tstep">${U.spark} الخطوة 1 من 4</span><h1 class="oh">كم كتابا تقرأ في الشهر؟</h1><p class="mute">اختر ما يشبهك فعلا، ونقترح عليك هدفا يوميا يناسبك. لا يوجد جواب خاطئ.</p><div class="list orl">${RATES.map(x=>`<button class="opt ${G.rate===x[0]?'on':''}" data-a="orate" data-k="${x[0]}"><span class="rtb">${RATEB[x[0]]}<small>كتب</small></span><span class="tx"><b>${x[1]}</b><small>${x[2]}</small></span><span class="dot"></span></button>`).join('')}</div></div>`;
  if(st===3){const cur=V.rt||G.remind?.t||'20:00';return `<div class="tsbg">${STARBG}</div>${osteps(4)}<div class="wrap ofit tsw ost"><span class="tstep">${U.spark} الخطوة 4 من 4</span><span class="obell">${U.bell}</span><h1 class="oh">تذكير لطيف كل يوم</h1><p class="mute">تنبيه واحد في اليوم، فقط إن لم تقرأ بعد. اختر الوقت الذي يناسبك.</p><div class="list orl">${RTIMES.map(([t,a,b])=>`<button class="opt ${cur===t?'on':''}" data-a="ortime" data-k="${t}"><span class="dot"></span><span class="tx"><b>${a} · ${t}</b><small>${b}</small></span></button>`).join('')}</div><div class="tsbot"><button class="btn xl" data-a="onotif">${U.bell} فعّل التذكير</button><button class="lk swk" data-a="onext">لاحقا</button></div></div>`}
  if(st===4)return `<div class="tsbg">${STARBG}</div><div class="otop"><button class="ib" data-a="ob" aria-label="رجوع">${IC.back}</button><span></span><span style="width:44px"></span></div><div class="wrap ofit tsw ost olog"><span class="obell og">${U.user}</span><h1 class="oh">احفظ ذوقك وتقدّمك</h1><p class="mute">سجّل الدخول ليبقى كل شيء محفوظا: كتبك، ملاحظاتك، وتقدّمك في الهاتف والحاسوب.</p><div class="olb">${[[U.book,'كتبك ومكتبتك'],[U.heart,'ذوقك واقتراحاتك'],[U.fire,'أيامك ونقاطك']].map(([i,t])=>`<span>${i}<b>${t}</b></span>`).join('')}</div><div class="tsbot"><button class="btn xl gold gbtn" data-a="ologin">${GLOGO} تابع بحساب Google</button><button class="lk swk" data-a="odone">تابع كضيف</button></div></div>`;
  if(TRIAL)return `${top}<div class="wrap"><h1 class="oh">كل شيء مجاني الآن</h1><p class="mute">أنت من أوائل من يجرّبون هامش. اقرأ كل الكتب وجرّب كل المزايا بلا حدود.</p>${TRIALBOX}${DONBOX}<button class="lk" data-a="plan" style="display:block;margin:6px auto 0">شاهد الباقات والأسعار</button><div class="sticky"><button class="btn" data-a="odone">لنبدأ القراءة</button></div></div>`;
  return `${top}<div class="wrap"><h1 class="oh">اختر خطتك</h1><p class="mute">اقترحنا لك خطة حسب قراءتك (${RATES.find(r=>r[0]===G.rate)?.[1]||''})، لكن الاختيار لك. يمكنك تغييرها في أي وقت.</p>${allPlans()}${GUAR}<div class="sticky"><button class="btn" data-a="odone">متابعة · ${PLAN_NAME[curPlan()]}</button></div></div>`;
 },
 home(){
  const HB=HBv(),NT=NTv();const d=new Date(),st=streak(),mt=G.days[today()]||0,c=cont(),q=quoteOfDay();const seen=G.seen||{};
  const h=c[0];let hero='';
  if(h){const b=h.b,isS=b.type==='story';hero=`<button class="hero${UX('home')?' hero2':''}" style="${UX('home')?coverStyle(b.title):''}" data-a="item" data-id="${esc(b.id)}" data-i="${h.nx}">${STARBG}<div class="hrow">${coverEl(b,'md')}<div class="htx"><span class="pill">${isS?'أكمل القصة':'أكمل الدورة'}</span><b>${esc(b.title)}</b><small>${isS?'المشهد':'الدرس'} ${h.nx+1} من ${b.list.length} · ${mn(b.list[h.nx].minutes)}</small></div></div><div class="hbar"><span style="width:${pct(b)*100}%"></span></div><div class="hgo">${isS?'لنكمل القصة':'إلى الدرس التالي'} ${IC.chev}</div></button>`}
  else{const F=LIBS[0],fm=F.list.reduce((a,x)=>a+x.minutes,0);hero=`<button class="hero first" data-a="libv" data-id="${esc(F.id)}">${STARBG}<div class="hrow">${coverEl(F,'md')}<div class="htx"><span class="pill">${U.spark} ابدأ رحلتك</span><b>اقرأ كتابك الأول</b><small>نقترح عليك «${esc(F.title)}» · ${F.list.length} ${F.type==='story'?'مشاهد':'دروس'} قصيرة · ${fm} دقيقة</small></div></div><div class="hsteps"><span><i>1</i>اختر كتابا</span><span><i>2</i>اقرأ 5 دقائق</span><span><i>3</i>اربح أول شارة</span></div><div class="hgo">ابدأ الآن مجانا ${IC.chev}</div></button>`}
  const stories=`<div class="stor">${LIBS.map(L=>`<button class="stc ${seen[L.id]?'seen':''}" data-a="story" data-id="${esc(L.id)}"><span class="rg">${coverEl(L,'st')}</span><small>${esc(L.title.split(' ').slice(0,2).join(' '))}</small></button>`).join('')}</div>`;
  const pick=LIBS.find(L=>!inMine(L.id))||LIBS[0];
  const pm=pick.list.reduce((a,x)=>a+x.minutes,0),pgo=inMine(pick.id)?'أكمل القراءة':'ابدأ القراءة · مجانا',pq=(QUOTES[pick.id]||[pick.blurb])[0],fv=window.FV||(UX('home')?'h':'c');
  const feat=`<div class="sec"><h2>مختار لك اليوم</h2></div>`+({
  a:`<button class="fa" data-a="libv" data-id="${esc(pick.id)}" style="${coverStyle(pick.title)}">${STARBG}<span class="fcv">${coverEl(pick,'lg')}</span><span class="ftx"><small>${esc(pick.genre)} · ${mn(pm)} · ${pl(pick.list.length,'درس واحد','درسان','دروس','درسا')}</small><b>${esc(pick.title)}</b><span class="au">${esc(pick.author)}</span><p>${esc(pick.blurb)}</p><span class="fgo">${pgo} ${IC.chev}</span></span></button>`,
  b:`<button class="fb" data-a="libv" data-id="${esc(pick.id)}"><span class="fart" style="${coverStyle(pick.title)}">${STARBG}<span class="fcv">${coverEl(pick,'hx')}</span><span class="fov"><small>${esc(pick.genre)}</small><b>${esc(pick.title)}</b><span>${esc(pick.author)}</span></span></span><span class="ftx"><p>${esc(pick.blurb)}</p><span class="frow"><span class="chip">${U.star} ${mn(pm)}</span><span class="chip">${U.book} ${pl(pick.list.length,'درس واحد','درسان','دروس','درسا')}</span><span class="fgo">${pgo} ${IC.chev}</span></span></span></button>`,
  c:`<button class="fpc" data-a="libv" data-id="${esc(pick.id)}"><span class="fcv" style="${coverStyle(pick.title)}">${coverEl(pick,'lg')}</span><span class="ftx"><span class="pill">${U.star} مختار لك</span><b>${esc(pick.title)}</b><span class="au">${esc(pick.author)}</span><p>${esc(pick.blurb)}</p><span class="fmeta">${mn(pm)} · ${pl(pick.list.length,'درس واحد','درسان','دروس','درسا')} · مجاني</span><span class="fgo">${inMine(pick.id)?'أكمل':'ابدأ الآن'} ${IC.chev}</span></span></button>`,
  e:`<button class="fe lpcard" data-a="libv" data-id="${esc(pick.id)}" style="${coverStyle(pick.title)}">${STARBG}<span class="lpcr"><span class="lpcv2">${coverEl(pick,'')}</span><span class="lpct"><span class="lpg2">${U.star} مختار لك</span><b class="fet">${esc(pick.title)}</b><span class="lpau">${esc(pick.author)}</span>${pick.orig&&pick.orig!==pick.title?`<span class="lpor" dir="ltr">${esc(pick.orig)}</span>`:''}</span></span><span class="lpst"><span>${U.clock}${mn(pm)}</span><span>${U.book}${pick.list.length} ${isStoryL(pick)?'مشاهد':'دروس'}</span><span>${U.gift||U.star}مجاني</span></span><span class="lpbtn"><span class="btn lpgo">${IC.book} ${inMine(pick.id)?'أكمل القراءة':'ابدأ القراءة'}</span></span></button>`,
  h:`<button class="fe fh lpcard" data-a="libv" data-id="${esc(pick.id)}" style="${coverStyle(pick.title)}">${STARBG}<span class="lpcr"><span class="lpcv2">${coverEl(pick,'')}</span><span class="lpct"><span class="lpg2">${U.star} مختار لك</span><b class="fet">${esc(pick.title)}</b><span class="lpau">${esc(pick.author)}</span>${pick.orig&&pick.orig!==pick.title?`<span class="lpor" dir="ltr">${esc(pick.orig)}</span>`:''}</span></span><p class="fhp">${esc(pick.blurb)}</p><span class="lpst"><span>${U.clock}${mn(pm)}</span><span>${U.book}${pick.list.length} ${isStoryL(pick)?'مشاهد':'دروس'}</span><span>${U.gift||U.star}مجاني</span></span><span class="lpbtn"><span class="btn lpgo">${IC.book} ${inMine(pick.id)?'أكمل القراءة':'ابدأ القراءة'}</span></span></button>`,
  f:`<button class="ff" data-a="libv" data-id="${esc(pick.id)}" style="${coverStyle(pick.title)}">${STARBG}<span class="ffc lpcv2">${coverEl(pick,'')}</span><span class="fft"><span class="lpg2">${U.star} مختار لك · ${esc(pick.genre)}</span><b>${esc(pick.title)}</b><span class="lpau">${esc(pick.author)}</span><p>${esc(pick.blurb)}</p><span class="lpst"><span>${U.clock}${mn(pm)}</span><span>${U.book}${pick.list.length} ${isStoryL(pick)?'مشاهد':'دروس'}</span></span><span class="btn lpgo">${IC.book} ${inMine(pick.id)?'أكمل القراءة':'ابدأ القراءة'}</span></span></button>`,
  g:`<button class="fg" data-a="libv" data-id="${esc(pick.id)}" style="${coverStyle(pick.title)}">${STARBG}<span class="fgr"><span class="fgt"><span class="lpg2">${U.star} مختار لك</span><b>${esc(pick.title)}</b><span class="lpau">${esc(pick.author)}</span></span><span class="lpcv2">${coverEl(pick,'')}</span></span><span class="fgq"><span class="qm">”</span>${esc(pq)}</span><span class="fgb"><span class="fgm">${mn(pm)} · ${pick.list.length} ${isStoryL(pick)?'مشاهد':'دروس'} · مجاني</span><span class="fgo2">${inMine(pick.id)?'أكمل':'ابدأ'} ${IC.chev}</span></span></button>`,
  d:`<button class="fd" data-a="libv" data-id="${esc(pick.id)}"><span class="qm">”</span><p>${esc(pq)}</p><span class="fbot"><span class="fcv">${coverEl(pick,'st')}</span><span class="ftx"><b>${esc(pick.title)}</b><small>${esc(pick.author)} · ${mn(pm)}</small></span><span class="fgo">${IC.chev}</span></span></button>`}[fv]);
  const genres=[...new Set(LIBS.map(L=>L.genre))];
  const shelf=(t,arr)=>`<div class="sec"><h2>${t}</h2><button class="lk" data-a="tab" data-tab="lib">الكل</button></div><div class="shelf">${arr.map(L=>`<button class="sb big" data-a="libv" data-id="${esc(L.id)}">${coverEl(L,'xl')}<b>${esc(L.title)}</b><small class="mute sm">${L.list.reduce((a,x)=>a+x.minutes,0)} دقيقة</small></button>`).join('')}</div>`;
  return `${NT?tb2(USER?esc((userName()||'').split(' ')[0]||'هامش'):'هامش',greet(),1):`<header class="hdr"><div><h1>${greet()}</h1><div class="sub">${(S.set.ui||'ar')==='ar'?`${AR_DAYS[d.getDay()]} ${d.getDate()} ${AR_MON[d.getMonth()]}`:d.toLocaleDateString(S.set.ui==='fr'?'fr-FR':'en-GB',{weekday:'long',day:'numeric',month:'long'})}</div></div>${HB==='old'?`<div class="hpills"><button class="lvp" data-tab="me" data-a="tab">${IC.star}<span><b>${level()}</b><small>${lvName(level())}</small></span></button><button class="streak ${mt?'on':''}" data-tab="me" data-a="tab">${U.fire} ${st}</button></div>`:HB==='a'?hsA():''}</header>`}
  <div class="wrap">
   ${V.err?`<div class="err">${esc(V.err)}</div>`:''}
   ${HB==='b'?hsB():HB==='c'?hsC():''}
   ${hero}
   ${NT&&(window.NV||'a')==='b'?`<div class="hsc2"><button data-a="tab" data-tab="lib">${LIBI}<span><b>المكتبة</b><small>${pl(LIBS.length,'كتاب واحد','كتابان','كتب','كتابا')}</small></span></button><button data-a="mine">${U.book}<span><b>مكتبتي</b><small>${S.books.length} ${S.books.length===1?'كتاب':'كتب'}</small></span></button></div>`:''}
   ${HB==='old'?`<button class="goal" data-a="sg"><span class="rg">${(()=>{const g=goalNow();return ring(g.cur/g.target,40)})()}</span><span class="tx"><b>${(()=>{const g=goalNow();return `هدف اليوم: ${g.cur} من ${g.target} ${g.unit}`})()}</b><small>${goalNow().cur>=goalNow().target?'أحسنت! حقّقت هدفك اليوم':'اقرأ قليلا اليوم وحافظ على سلسلتك'} · ${U.star} ${G.xp} نقطة</small></span></button>`:''}
   <div class="sec"><h2>اقتباس اليوم</h2><small>شاركه مع أصدقائك</small></div>
   <div class="qcs">${qOrder().map(L=>{const qs=QUOTES[L.id]||[L.one];const k=(d.getDate()+hash(L.id))%qs.length;return `<div class="qc qcw" style="${coverStyle(L.title)}"><span class="qcv">${coverEl(L,'')}</span><div class="qm">“</div><p class="qtx" dir="auto">${esc(qs[k])}</p><div class="qby">${esc(L.title)} · ${esc(L.author)}</div><div class="qrow"><button class="qb" data-a="qshare" data-id="${esc(L.id)}" data-k="${k}" data-f="story">${U.spark}<span>ستوري</span></button><button class="qb" data-a="qshare" data-id="${esc(L.id)}" data-k="${k}" data-f="post">${IC.cards}<span>بوست</span></button><button class="qb go" data-a="libv" data-id="${esc(L.id)}">${IC.book}<span>الكتاب</span></button></div></div>`}).join('')}</div><div class="qdots">${qOrder().map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div>
   ${feat}
   ${NT?`<div class="sec"><h2>تصفّح حسب القسم</h2></div>${catStrip('','catv')}<div class="sec"><h2>جديد هذا الأسبوع</h2><button class="lk" data-a="tab" data-tab="lib">الكل</button></div><div class="lgrid hgrid">${LIBS.filter(L=>L.month===LIB_NEW).slice(0,6).map(L=>`<button class="sb" data-a="libv" data-id="${esc(L.id)}">${coverEl(L,'xl')}<b>${esc(L.title)}</b><small class="mute sm">${L.list.reduce((a,x)=>a+x.minutes,0)} دقيقة</small></button>`).join('')}</div>`:shelf('جديد هذا الأسبوع',LIBS.filter(L=>L.month===LIB_NEW))}
   ${UX('home')?'':genres.map(g=>{const arr=LIBS.filter(L=>L.genre===g);return arr.length>1?shelf(g,arr):''}).join('')}
   ${NT?(S.books.length?`<div class="sec"><h2>تابع القراءة</h2><button class="lk" data-a="tab" data-tab="mine">الكل</button></div><div class="lgrid hgrid">${S.books.slice(0,6).map(b=>`<button class="sb" data-a="open" data-id="${esc(b.id)}">${coverEl(b,'xl')}<b>${esc(b.title)}</b><div class="mini"><span style="width:${pct(b)*100}%"></span></div></button>`).join('')}</div>`:''):''}
   ${NT?'':`<div class="sec"><h2>كتبي</h2>${!NT&&S.books.length?'<button class="lk" data-a="mine">الكل</button>':''}</div>${NT?`<div class="lgrid hgrid">${S.books.slice(0,5).map(b=>`<button class="sb" data-a="open" data-id="${esc(b.id)}">${coverEl(b,'xl')}<b>${esc(b.title)}</b><div class="mini"><span style="width:${pct(b)*100}%"></span></div></button>`).join('')}${ADDT}</div>${hlink('mine','',U.book,'افتح مكتبتي',`${nBooks(S.books.length)} · ملاحظاتك وتقدّمك`)}`:`<div class="shelf">${ADDT}${S.books.map(b=>`<button class="sb" data-a="open" data-id="${esc(b.id)}">${coverEl(b,'lg')}<b>${esc(b.title)}</b><div class="mini"><span style="width:${pct(b)*100}%"></span></div></button>`).join('')}</div>`}`}
  </div>`;
 },
 libp(){const L=LIBS.find(x=>x.id===V.id);if(!L)return VIEWS.home();const X=LIBX[L.id]||{},on=inMine(L.id),mins=L.list.reduce((a,x)=>a+x.minutes,0),free=!PAID();const q=(QUOTES[L.id]||[])[0];
  const sim=LIBS.filter(x=>x.id!==L.id).map((x,i)=>[x,(BOOKCAT[x.id]||[]).some(c=>(BOOKCAT[L.id]||[]).includes(c))?0:(BOOKCAT[x.id]||[]).some(c=>(BOOKCAT[L.id]||[]).some(d=>d.split('/')[0]===c.split('/')[0]))?1:2,i]).sort((a,b)=>a[1]-b[1]||a[2]-b[2]).map(x=>x[0]);const SL=isStoryL(L);
  return `<div class="lp"><div class="lptop"><button class="ib" data-a="lpback" aria-label="رجوع">${IC.back}</button><span>${isStoryL(L)?'قصة':'ملخص كتاب'}</span><button class="ib" data-a="qshare" data-f="post" data-k="0" data-id="${esc(L.id)}" aria-label="شارك">${SHI}</button></div>
  <div class="wrap lpb"><div class="lpcard" style="${coverStyle(L.title)}">${STARBG}<div class="lpcr"><div class="lpcv2">${coverEl(L,'')}</div><div class="lpct"><span class="lpg2">${esc(L.genre||'')}</span><h1>${esc(L.title)}</h1><div class="lpau">${esc(L.author)}</div>${L.orig&&L.orig!==L.title?`<div class="lpor" dir="ltr">${esc(L.orig)}</div>`:''}</div></div>
  <div class="lpst"><span>${U.clock}${mn(mins)}</span><span>${U.book}${L.list.length} ${isStoryL(L)?'مشاهد':'دروس'}</span><span>${isStoryL(L)?U.mask:U.bulb}${isStoryL(L)?(L.chars||[]).length+' شخصيات':((X.learn||[]).length||L.list.length)+' أفكار'}</span></div>
  <div class="lpbtn"><button class="btn lpgo" data-a="addlib" data-id="${esc(L.id)}">${IC.book} ${on?(SL?'أكمل القصة':'أكمل القراءة'):free?(SL?'اقرأ الرواية · مجانا':'اقرأ الكتاب · مجانا'):(SL?'ابدأ القصة':'ابدأ القراءة')}</button></div></div>
  <h2 class="lph">${SL?'عن ماذا تدور القصة؟':'عن ماذا يتحدث الكتاب؟'}</h2><p class="lpp">${esc(X.about||L.blurb)}</p>
  ${SL&&(L.chars||[]).length?`<h2 class="lph">أبطال القصة</h2><div class="lpch">${L.chars.filter(c=>(c.first_scene||0)<=1).slice(0,4).map(c=>`<div><span class="av">${esc(c.name.trim()[0]||'')}</span><span><b>${esc(c.name)}</b><small>${esc(c.role||'')}</small><em>${esc(c.desc||'')}</em></span></div>`).join('')}</div><p class="mute sm lpns">بقية الشخصيات تلتقيها داخل القصة، بلا حرق للأحداث.</p>`:''}
  ${X.learn?`<h2 class="lph">${SL?'ما الذي ستأخذه من الرواية':'ماذا ستتعلّم'}</h2><div class="lpl">${X.learn.map(t=>`<div><span class="ck">${SL?U.star:CKI}</span><span>${esc(t)}</span></div>`).join('')}</div>`:''}
  ${X.who?`<h2 class="lph">${SL?'لمن هذه الرواية؟':'لمن هذا الكتاب؟'}</h2><div class="lpw">${X.who.map(t=>`<div>${U.heart}<span>${esc(t)}</span></div>`).join('')}</div>`:''}
  ${q?`<div class="lpq" style="${coverStyle(L.title)}"><span class="qm">”</span><p>${esc(q)}</p><small>${SL?'من الرواية':'من أفكار الكتاب'}</small><div class="lpqs"><button data-a="qshare" data-f="story" data-id="${esc(L.id)}" data-k="0">${U.spark}<span>ستوري</span></button><button data-a="qshare" data-f="post" data-id="${esc(L.id)}" data-k="0">${IC.cards}<span>بوست</span></button></div></div>`:''}
  <h2 class="lph">${SL?'مشاهد القصة':'ما في داخل الكتاب'}</h2><div class="lpi">${L.list.map((x,k)=>{const lk=free&&!on&&k>=PREVIEW||(on&&isLockedPreview(S.books.find(b=>b.id===L.id),k));return `<div class="${lk?'lk':''}"><span class="n">${k+1}</span><span class="tx"><b>${esc(x.title)}</b><small>${mn(x.minutes)}</small></span>${lk?`<span class="lki">${U.lock}</span>`:k<PREVIEW?'<span class="fr">مجاني</span>':TRIAL?`<span class="gft">${U.gift} هدية</span>`:''}</div>`}).join('')}</div>
  ${X.bio?`<h2 class="lph">عن المؤلف</h2><div class="lpa"><span class="av">${esc(L.author.trim()[0]||'')}</span><p>${esc(X.bio)}</p></div>`:''}
  <p class="lnote">${esc(L.note||'ملخص بأسلوب هامش، بكلماتنا. ليس نص الكتاب.')}</p>
  <div class="sec"><h2>${SL?'قصص وكتب قد تعجبك':'كتب قد تعجبك'}</h2></div><div class="shelf">${sim.map(x=>`<button class="sb big" data-a="libv" data-id="${esc(x.id)}">${coverEl(x,'xl')}<b>${esc(x.title)}</b><span class="mute sm">${x.list.reduce((a,y)=>a+y.minutes,0)} دقيقة</span></button>`).join('')}</div>
  </div></div>`},
 cat(){const c=CATS.find(x=>x.k===(V.k||LASTCAT))||CATS[0];LASTCAT=c.k;
  const all=catBooks(c.k),sub=c.subs.some(x=>x[0]===V.sub)?V.sub:'all';
  const cur=sub==='all'?null:c.subs.find(x=>x[0]===sub),bs=cur?catBooks(c.k,sub):all;
  const tile=(k,n,i,cnt)=>`<button class="cst ${sub===k?'on':''} ${cnt?'':'soon'}" data-a="catsub" data-k="${k}"><span class="cti">${U[i]}</span><span class="tx"><b>${esc(n)}</b><small>${cnt?nBooks(cnt):'<i class="soonb">قريبا</i>'}</small></span></button>`;
  return `<div class="fit">${back('libsec',c.n)}<div class="wrap fitb">
   <div class="cth"><span class="cti">${U[c.i]}</span><span><b>${esc(c.n)}</b><small>${all.length?nBooks(all.length)+' · '+c.subs.length+' أقسام فرعية':'نضيف كتب هذا القسم قريبا'}</small></span></div>
   <div class="csg">${tile('all','الكل',c.i,all.length)}${c.subs.map(([k,n,i])=>tile(k,n,i,catBooks(c.k,k).length)).join('')}</div>
   <div class="fits">${bs.length?`<div class="lgrid">${bs.map(bookCard).join('')}</div>`:soonCard(cur?cur[1]:c.n)}</div>
  </div></div>`;
 },
 store(){
  const nw=LIBS.filter(L=>L.month===LIB_NEW),idea=LIBS;
  return `${back('lib','كل الكتب')}<div class="wrap">
   <p class="lnote">ملخّصات بأسلوب هامش لكتب مشهورة. كلها مجانية في فترة التجربة. نضيف كتابا جديدا كل أسبوع.</p>
   <div class="sec"><h2>جديد هذا الأسبوع</h2><small>${nw.length}</small></div><div class="shelf">${nw.map(L=>`<button class="sb" data-a="libv" data-id="${esc(L.id)}">${coverEl(L,'lg')}<b>${esc(L.title)}</b><small class="mute sm">${esc(L.author)}</small></button>`).join('')}</div>
   ${idea.length?`<div class="sec"><h2>كل الكتب</h2></div><p class="lnote">مكتوبة بكلماتنا، ليست نص الكتاب. عندك الكتاب؟ اربطه لترى المقطع الأصلي.</p><div class="list">${idea.map(libRow).join('')}</div>`:''}
  </div>`;
 },
 lib(){
  const my=myCats(),lk=V.lk||null,q=(V.q||'').trim();
  const mins=L=>L.list.reduce((a,x)=>a+x.minutes,0);
  const bcard=L=>`<button class="lbk" data-a="libv" data-id="${esc(L.id)}">${coverEl(L,'lg')}<b>${esc(L.title)}</b><small>${esc(L.author||'')}</small><span class="lbm">${U.clock}${mins(L)} د${inMine(L.id)?`<i>${U.check}</i>`:''}</span></button>`;
  const grid=bs=>bs.length?`<div class="lbg">${bs.map(bcard).join('')}</div>`:`<div class="lbsoon">${U.clock}<b>قريبا</b><small>نختار الآن أفضل الكتب لهذا القسم</small></div>`;
  const srch=`<label class="lsr">${U.search}<input id="lq" type="search" placeholder="ابحث عن كتاب أو كاتب" value="${esc(V.q||'')}" autocomplete="off">${q?`<button class="ib lsx" data-a="lqx" aria-label="مسح">${U.x}</button>`:''}</label>`;
  const head=(t,sub,bk)=>!bk?tb2(esc(t),sub):`<header class="hdr lhdr">${bk?`<button class="ib hbk" data-a="lhome" aria-label="رجوع">${IC.back}</button>`:''}<div style="flex:1;min-width:0"><h1>${esc(t)}</h1><div class="sub">${sub}</div></div>${bk?'':hav()}</header>`;
  let top,body;
  if(q){const n=q.toLowerCase(),r=LIBS.filter(L=>[L.title,L.author,L.orig,L.genre].some(x=>(x||'').toLowerCase().includes(n)));
   top=head('اكتشف',`${nBooks(LIBS.length)} · ${CATS.length} أقسام`)+srch;
   body=r.length?`<div class="lsres">${r.map(L=>`<button class="lrow" data-a="libv" data-id="${esc(L.id)}">${coverEl(L)}<span class="tx"><b>${esc(L.title)}</b><small>${esc(L.author||'')} · ${esc(L.genre||'')}</small></span><span class="lbm">${mins(L)} د</span></button>`).join('')}</div>`:`<div class="lbsoon">${U.search}<b>لا نتائج</b><small>جرّب اسما آخر أو تصفّح الأقسام</small></div>`}
  else if(!lk){
   const lv=likedIds(),forB=forList();
   const ctile=c=>{const bs=catBooks(c.k);return `<button class="lct ${bs.length?'':'soon'}" style="--cc:${CATC[c.k]||'#6A4AF0'}" data-a="lktab" data-k="${c.k}"><span class="lci">${U[c.i]}</span><b>${esc(c.n)}</b><small>${bs.length?nBooks(bs.length):'قريبا'}</small>${bs[0]?`<span class="lcv">${coverEl(bs[0],'fn')}</span>`:''}</button>`};
   top=head('اكتشف',`${nBooks(LIBS.length)} · ${CATS.length} أقسام`)+srch;
   body=`${(my.length||lv.length)?`<button class="lfor" data-a="lktab" data-k="for"><span class="lfi">${U.spark}</span><span class="tx"><b>مختار لك</b><small>${nBooks(forB.length)} حسب ذوقك</small></span><span class="fan">${forB.slice(0,3).map(L=>coverEl(L,'fn')).join('')}</span></button>`:''}<div class="sec lsec"><h2>تصفّح الأقسام</h2><button class="lk" data-a="lktab" data-k="all">كل الكتب</button></div><div class="lcg">${CATS.map(ctile).join('')}</div>`}
  else if(lk==='for'||lk==='all'){
   const bs=lk==='all'?LIBS:forList();
   top=head(lk==='all'?'كل الكتب':'مختار لك',lk==='all'?nBooks(bs.length):`حسب ذوقك · ${nBooks(bs.length)}`,1);
   body=grid(bs)+(lk==='for'?`<button class="lk shedit" data-a="retaste">غيّر ذوقك</button>`:`<div class="shadd">${ADDT}</div>`)}
  else{const c=CATS.find(x=>x.k===lk)||CATS[0],sub=V.sub||'',all=catBooks(c.k),bs=sub?catBooks(c.k,sub):all;
   top=head(c.n,all.length?`${nBooks(all.length)} · ${c.subs.length} أقسام فرعية`:'نضيف كتب هذا القسم قريبا',1)+catStrip(c.k,'lktab')+`<div class="lchips" style="--cc:${CATC[c.k]}"><button class="${sub?'':'on'}" data-a="lsub" data-s="">الكل</button>${c.subs.map(([k,n,i])=>{const m=catBooks(c.k,k).length;return `<button class="${sub===k?'on':''}" data-a="lsub" data-s="${k}">${U[i]}${esc(n)}${m?`<i>${m}</i>`:''}</button>`}).join('')}</div>`;
   body=grid(bs)}
  return `<div class="fit lib2">${top}<div class="wrap fitb"><div class="fits shs">${body}</div></div></div>`;
 },
 mine(){
  if(UX('mine'))return mine2();
  const reading=S.books.filter(b=>b.list&&pct(b)<1),done=S.books.filter(b=>b.list&&pct(b)>=1);
  const row=b=>`<button class="bk" data-a="open" data-id="${esc(b.id)}">${coverEl(b)}<span class="tx"><b>${esc(b.title)}</b><small>${b.type==='story'?'مسار القصة':'دورة'} · ${b.done.length} من ${b.list.length} · ${b.lib?'من المكتبة':b.engine==='free'?'مجاني':'Claude'}</small><div class="mini"><span style="width:${pct(b)*100}%"></span></div></span><span class="pc">${Math.round(pct(b)*100)}%</span></button>`;
  return `${mineHead()}<div class="wrap"><p class="mute sm" style="margin:0 0 12px">${nBooks(S.books.length)} · خاصة بك وحدك</p>
   <button class="btn" data-a="add">${IC.up.replace('<svg','<svg width="20" height="20"')} أضف كتابا جديدا</button>
   ${reading.length?`<div class="sec"><h2>أقرأ الآن</h2><small>${reading.length}</small></div><div class="list">${reading.map(row).join('')}</div>`:''}
   ${done.length?`<div class="sec"><h2>أكملتها</h2><small>${done.length}</small></div><div class="list">${done.map(row).join('')}</div>`:''}
   ${S.books.length?'':`<div class="empty">${IC.book}<p>مكتبتك فارغة الآن. أضف أول كتاب، أو ابدأ بكتاب من المكتبة.</p></div>`}
  </div>`;
 },
 me(){
  const p=VIEWS.prog();const body=p.slice(p.indexOf('<div class="wrap">')+18);
  const nd=S.books.filter(b=>b.list&&pct(b)>=1).length;const sh=`<button class="mylib" data-a="mine"><span class="mlc">${S.books.slice(0,3).map(b=>`<span>${coverEl(b,'')}</span>`).join('')||`<span class="emp">${U.book}</span>`}</span><span class="mlt"><b>مكتبتي</b><small>${S.books.length?`${nBooks(S.books.length)} · أكملت ${nd}`:'أضف أول كتاب لك'}</small></span>${IC.chev}</button>`;
  const i=body.indexOf('<div class="card"><h3>هذا الأسبوع');
  return `<header class="hdr mehdr"><div><h1>حسابي</h1><div class="sub">كتبك وتقدّمك في مكان واحد</div></div><span class="hact">${(window.PV||'a')==='old'?'':USER?`<button class="hav" data-a="acctp" aria-label="الحساب"><span class="av">${esc(userName()[0]||'م')}</span>${syncState==='err'?'<i class="sdot err"></i>':'<i class="sdot"></i>'}</button>`:`<button class="hav guest" data-a="login" aria-label="دخول">${U.user}<small>دخول</small></button>`}<button class="hgear" data-a="tab" data-tab="set" aria-label="الإعدادات">${IC.gear}</button></span></header><div class="wrap mev">${(window.PV||'a')!=='old'?'':USER?`<div class="acct"><span class="av" style="background:linear-gradient(160deg,var(--a1),var(--a2))">${esc(userName()[0]||'م')}</span><div class="tx"><b>${esc(userName())}</b><small>${esc(USER.email||'')} · ${syncState==='err'?'تعذّرت المزامنة':syncState==='busy'?'أزامن…':'متزامن'}</small></div><button class="lk" data-a="logout">خروج</button></div>`:`<button class="acct" data-a="login"><span class="av" style="background:linear-gradient(160deg,var(--a1),var(--a2))">${U.user}</span><div class="tx"><b>أنت تتصفّح كضيف</b><small>اضغط للدخول أو إنشاء حساب</small></div><span class="lk2">دخول ${IC.chev}</span></button>`}`+body.slice(0,i)+body.slice(i);
 },
 prog(){
  const st=streak(),lv=level();const week=[...Array(7)].map((_,k)=>{const d=dayAdd(k-6);return {d,m:G.days[dk(d)]||0}});const mx=Math.max(G.goal,...week.map(w=>w.m));
  const items=S.books.reduce((a,b)=>a+b.done.length,0),mins=Object.values(G.days).reduce((a,x)=>a+x,0),booksDone=S.books.filter(b=>b.list&&pct(b)>=1).length;
  return `<header class="hdr"><div><h1>تقدّمي</h1><div class="sub">كل دقيقة تُحتسب</div></div></header><div class="wrap">
   <div class="hero lvl">${STARBG}<div class="hrow"><div class="lvn"><small>المستوى</small><b>${lv}</b></div><div class="htx"><b>${lvName(lv)} · ${G.xp} نقطة</b><small>${100-G.xp%100} نقطة باقية للمستوى ${lv+1}</small></div><div class="fl">${U.fire}<b>${st}</b><small>يوم</small></div></div><div class="hbar"><span style="width:${G.xp%100}%"></span></div></div>
   <div class="card"><h3>هذا الأسبوع</h3><div class="week">${week.map(w=>`<div class="wd ${w.m>=G.goal?'full':w.m?'some':''}"><div class="wb"><span style="height:${Math.max(6,w.m/mx*100)}%"></span></div><small>${(({fr:['Dim','Lun','Mar','Mer','Jeu','Ven','Sam'],en:['Sun','Mon','Tue','Wed','Thu','Fri','Sat']})[S.set.ui]||['أحد','إثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت'])[w.d.getDay()]}</small></div>`).join('')}</div><p class="note" style="margin:8px 0 0">الهدف: ${mn(G.goal)} في اليوم · يمكنك تغييره من الإعدادات</p></div>
   ${(()=>{if(curPlan()==='free'||!G.planAt)return '';const st=G.planAt,end=st+14*864e5;if(Date.now()>st+30*864e5)return '';const n=Object.keys(G.days).filter(k=>{const t=new Date(k).getTime();return t>=st-864e5&&t<=end&&G.days[k]>0}).length;const left=Math.max(0,Math.ceil((end-Date.now())/864e5));const fin=S.books.some(b=>b.fin&&b.fin>=st);return `<div class="card"><h3>${U.medal} ضمان أول 14 يوما</h3><p class="mute sm" style="margin:0 0 8px">${fin?'أكملت كتابا، أحسنت! الضمان حقّق هدفه.':`اقرأ 10 أيام من أول 14. إن لم تكمل كتابا، الشهر التالي علينا. ${left?`باقي ${pl(left,'يوم واحد','يومان','أيام','يوما')}.`:''}`}</p><div class="mini"><span style="width:${Math.min(1,n/10)*100}%"></span></div><small class="mute">${n} من 10 أيام</small></div>`})()}
   <div class="tiles four"><div class="tile"><div class="big">${S.books.filter(b=>b.fin&&new Date(b.fin).getFullYear()===new Date().getFullYear()).length}</div><span>كتب أكملتها هذه السنة</span></div><div class="tile"><div class="big">${items}</div><span>مشاهد ودروس</span></div><div class="tile"><div class="big">${mins}</div><span>دقيقة قراءة</span></div><div class="tile"><div class="big">${G.quiz}</div><span>أجوبة صحيحة</span></div></div>
   <div class="sec"><h2>الإنجازات</h2><small>${G.badges.length} من ${BADGES.length}</small></div>
   ${UX('badge')?`<div class="bgrid">${BADGES.map((b,k)=>{const on=G.badges.includes(b[0]);const ic={first:U.spark,streak3:U.fire,book1:U.book,quiz5:U.bulb,xp200:U.star,streak7:U.fire,books3:U.trophy}[b[0]]||U.medal;return `<div class="bdg ${on?'on':''}" style="--b1:${['#F5B942','#FF7A45','#6A4AF0','#2E9E6A','#E9B949','#E4405C','#3A6FC4'][k%7]}"><span class="bm"><span class="bmi">${on?ic:U.lock}</span></span><b>${b[1]}</b><small>${b[2]}</small></div>`}).join('')}</div>`:''}<div class="list" ${UX('badge')?'hidden':''}>${BADGES.map(b=>{const on=G.badges.includes(b[0]);return `<div class="row ${on?'':'off'}"><span class="ic badge ${on?'on':''}">${on?U.medal:U.lock}</span><span class="tx"><b>${b[1]}</b><small>${b[2]}</small></span>${on?'<span class="okk">✓</span>':''}</div>`}).join('')}</div>
   ${booksDone?`<p class="note">أكملت ${booksDone} كتاب. أحسنت!</p>`:''}
  </div>`;
 },
 clubs(){
  const sk=(w)=>`<i class="sk" style="width:${w}"></i>`;
  const club=(n,b,m,c)=>`<div class="clc"><span class="clcv" style="--cc:${c}">${U.book}</span><span class="tx"><b>${n}</b><small>${b}</small><span class="clm">${[0,1,2].map(i=>`<i style="--k:${i}"></i>`).join('')}<em>${m}</em></span></span><span class="clsoon">قريبا</span></div>`;
  return `${tb2('نوادي القراءة','اقرأ مع غيرك وناقش كل فصل')}<div class="wrap clubs">
   <div class="clhero"><span class="clbadge">${U.clock}قريبا</span><b>اقرأ كتابا واحدا مع أصدقائك</b><p>أنشئ ناديا، ادعُ أصدقاءك، واقرأوا نفس الكتاب في نفس الأسبوع. لكل فصل نقاش صغير، وتقدّم الجميع ظاهر.</p><button class="btn gold" data-a="clubnotify">${G.clubN?'سنخبرك عند الإطلاق':'نبّهني عند الإطلاق'}</button></div>
   <div class="sec"><h2>ما الذي ستجده</h2></div>
   <div class="clfl">${[[IC.users,'نوادي خاصة وعامة','ادعُ أصدقاءك أو انضم لنادٍ مفتوح'],[U.book,'كتاب واحد كل شهر','الكل يقرأ نفس الكتاب في نفس الوقت'],[U.bulb,'نقاش لكل فصل','شارك فكرتك واقرأ آراء الآخرين'],[U.chart,'تقدّم كل عضو','ترى أين وصل كل واحد'],[U.trophy,'تحدّيات شهرية','شارات خاصة لمن يكمل']].map(([i,t,d])=>`<div class="clf"><span class="clfi">${i}</span><span class="tx"><b>${t}</b><small>${d}</small></span></div>`).join('')}<div class="clmore">${U.spark||U.star}<span>والمزيد قريبا</span></div></div>
  </div>`;
 },
 notes(){return notesV()},
 set(){
  const grp=(t,rows)=>`<div class="gt">${t}</div><div class="grp">${rows.join('')}</div>`;
  const r=(a,ic,t,v)=>`<button class="gr" data-a="${a}"><span class="gi">${ic}</span><span class="tx">${t}</span><span class="gv">${v||''}</span><span class="ch">${IC.chev}</span></button>`;
  return `<header class="hdr"><div><h1>الإعدادات</h1></div></header><div class="wrap">
   ${USER?`<div class="acct"><span class="av" style="background:linear-gradient(160deg,var(--a1),var(--a2))">${esc(userName()[0]||'م')}</span><div class="tx"><b>${esc(userName())}</b><small>${esc(USER.email||'')} · ${syncState==='err'?'تعذّرت المزامنة':syncState==='busy'?'أزامن…':'متزامن'}</small></div><button class="lk" data-a="logout">خروج</button></div>`:`<button class="acct" data-a="login"><span class="av" style="background:linear-gradient(160deg,var(--a1),var(--a2))">${U.user}</span><div class="tx"><b>أنت تتصفّح كضيف</b><small>اضغط للدخول أو إنشاء حساب</small></div><span class="lk2">دخول ${IC.chev}</span></button>`}
   ${grp('القراءة',[r('staste',U.book,'ماذا تحب أن تقرأ؟',tasteLbl()),r('sui',U.globe,'لغة التطبيق',(UILANGS.find(x=>x[0]===(S.set.ui||'ar'))||UILANGS[0])[1]),r('sl',IC.chat,'لغة الشرح',langOf(S.set.lang)[1]),r('sd',IC.doc,'العمق الافتراضي',depthOf(S.set.depth)[1]),r('se',IC.star,'من يقرأ الكتاب',S.set.engine==='free'?'مجاني':'Claude'),r('sg',IC.rew,'هدف اليوم',goalLbl()),r('rmind',BELLI,'تذكير يومي',G.remind?.t||'متوقف'),r('smode',IC.cards,'طريقة القراءة',S.set.mode==='full'?'نص كامل':'بطاقات قصيرة'),r('slink',IC.up,'الكتب الموجودة في هامش',G.autolink===0?'اسألني':'ربط تلقائي')])}
   ${grp('المحتوى',[r('sadult',U.lock,'كتب للكبار (+18)',S.set.adult?'تظهر':'مخفية'),r('ssoft',U.mask,'المشاهد الجنسية',S.set.soft===false?'كما في الكتاب':'مخفّفة')])}
   ${grp('الشكل',[r('sf',IC.book,'حجم الخط',{17:'صغير',18:'عادي',20:'كبير',22:'كبير جدا'}[S.set.fs]||'عادي'),r('sth',S.set.theme==='dark'?MOONI:SUNI,'المظهر',{light:'فاتح',dark:'داكن'}[S.set.theme]||'تلقائي')])}
   ${grp('الاشتراك والدعم',[r('plan',IC.star,TRIAL?'الباقات والأسعار':'خطتي',TRIAL?(/^pack/.test(curPlan())?PLAN_NAME[curPlan()]:'مجاني الآن'):PLAN_NAME[curPlan()]),r('invite',U.heart,'ادعُ صديقا','كتاب مجاني له')])}
   <div class="donate"><b>${U.hand} ساهم في استمرار هامش</b><p>المجاني فيه أول درسين من كل كتاب. تبرّعك يساعدنا على تغطية تكلفة الذكاء الاصطناعي والبقاء بلا إعلانات.</p><button class="btn gold" data-a="donate">تبرّع</button></div>
   ${grp('رأيك',[r('fb',IC.chat,'أرسل ملاحظة',(G.fb||[]).length?`أرسلت ${(G.fb||[]).length}`:'اقتراح أو مشكلة')])}
   ${grp('تطبيقاتي',[['ميقات','miqat','مخطط النهار بالصلاة'],['دين','dayn','الديون والمال'],['حب','hob','تطبيق الزوجين'],['هامش','','الكتب والدورات']].map(a=>{const u=a[1]&&(CFG.APPS||{})[a[1]];const img=`<span class="gi"><img src="icons/app-${a[1]||'midad'}.png" alt="" width="34" height="34" style="border-radius:9px;display:block"></span><span class="tx">${a[0]}<small>${a[2]}</small></span>`;return u?`<a class="gr" href="${u}">${img}<span class="gv">افتح</span><span class="ch">${IC.chev}</span></a>`:`<div class="gr">${img}<span class="gv">مفتوح</span></div>`}))}
   ${grp('حول',[r('about',IC.doc,'حول هامش','نسخة تجريبية'),r('reset',IC.trash,'ابدأ من الصفر','')])}
  </div>`;
 },
 add(){
  return `${back('home','أضف كتابا')}<div class="wrap">
   <button class="drop" id="drop" data-a="pick"><div class="ico">${IC.up}</div><b>اختر كتابا من هاتفك</b><span class="mute sm">PDF · EPUB · TXT</span><span class="mute sm">أو اسحبه إلى هنا</span></button>
   <button class="row drv" data-a="gdrive"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M8.5 3h7l6 10.5-3.5 6h-12L2.5 13.5z"/><path d="M8.5 3l6.5 11.5M15.5 3L9 14.5M2.5 13.5h13M6 19.5l3.5-6"/></svg></span><span class="tx"><b>من Google Drive</b><small>إن كان الكتاب في مكتبة هامش، نربطه بملفك مباشرة</small></span><span class="ch">${IC.chev}</span></button>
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
  return `${back('home','',`<button class="ib" data-a="bopts" aria-label="خيارات">${IC.sliders}</button>`)}<div class="wrap">
   <div class="bhero" style="${coverStyle(b.title)}">${STARBG}<div class="hrow">${coverEl(b,'lg')}<div class="htx"><span class="pill">${isS?'مسار القصة':'دورة'} · ${b.lib?'المكتبة':b.engine==='free'?'مجاني':'Claude'}</span><b>${esc(b.title)}</b>${b.author?`<small>${esc(b.author)}</small>`:''}</div></div>${b.one?`<p dir="auto">${esc(b.one)}</p>`:''}
   <div class="meta"><span>${n} ${isS?(n>2&&n<11?'مشاهد':'مشهدا'):(n>2&&n<11?'دروس':'درسا')}</span><span>${b.list.reduce((a,x)=>a+x.minutes,0)} دقيقة</span><span>${depthOf(b.depth)[1]}</span></div><div class="hbar"><span style="width:${d/n*100}%"></span></div></div>
   ${isIdea(b)?`<button class="srcb" data-a="linksrc"><span class="ai">${IC.doc}</span><span class="tx"><b>${hasSrc(b)?'نسختك مربوطة ✓':'عندك الكتاب؟'}</b><small>${hasSrc(b)?esc(b.mine?.name||b.link||''):'ملخّص بأسلوبنا، ليس نص الكتاب. اربط ملفك أو رابطه لترى المقطع الأصلي'}</small></span><span class="ch">${IC.chev}</span></button>`:''}
   ${b.preview||libLocked(b)?`<button class="pvb" data-a="unl"><span class="ai">${U.lock}</span><span class="tx"><b>معاينة مجانية · ${PREVIEW} ${isS?'مشاهد':'دروس'}</b><small>اضغط لتكمل الكتاب كاملا</small></span><span class="ch">${IC.chev}</span></button>`:''}
   ${next>=0?`<button class="btn xl" data-a="item" data-i="${next}">${d?'أكمل':'ابدأ'} · ${isS?'المشهد':'الدرس'} ${next+1}</button>`:`<div class="card fin"><div class="big">${U.trophy}</div><h2>${isS?'أكملت القصة!':'أكملت الدورة!'}</h2><p class="mute">${isS?'الآن يمكنك أن تسأل الكتاب عن أي شيء دون خوف من حرق الأحداث.':'راجع البطاقات لتبقى المعلومات في ذهنك.'}</p></div>`}
   <div class="tbar">
    ${isS?tile('chars',IC.users,'الشخصيات',`${b.chars.filter(c=>(+c.first_scene||0)<=Math.max(...b.done,-1)+1).length} لحد الآن`)+tile('recap',IC.rew,'أين وصلنا؟',d?'ملخص 30 ثانية':'من بعد أول مشهد',!d):tile('cards',IC.cards,'بطاقات المراجعة',`${b.cards.length} بطاقة`)+tile('askb',IC.chat,'اسأل الكتاب','مع رقم الجزء')}
    ${isS?tile('askb',IC.chat,'اسأل الكتاب','بلا حرق'):''}
    ${tile('bopts',IC.sliders,'خيارات','')}
   </div>
   ${!isS&&d>=n&&bookQuiz(b).length?`<button class="bqcard ${(G.mastered||{})[b.id]?'won':''}" data-a="bquiz"><span class="bqi">${U.spark}</span><span class="tx"><b>${(G.mastered||{})[b.id]?'أتقنت هذا الكتاب':'اختبار الكتاب'}</b><small>${(G.mastered||{})[b.id]?`نتيجتك ${(G.mastered||{})[b.id]} من 5 · أعد الاختبار متى شئت`:'5 أسئلة من كل الدروس · اربح وسام «أتقنته»'}</small></span><span class="ch">${IC.chev}</span></button>`:''}
   <div class="sec"><h2>${isS?'الرحلة':'خطة الدورة'}</h2><small>${d} من ${n}</small></div>
   <div class="path">${b.list.map((x,i)=>{const done=b.done.includes(i),pv=isLockedPreview(b,i),now=i===next&&!pv,lock=pv||(isS&&!done&&!now);return `<button class="pn ${done?'done':''} ${now?'now':''} ${lock?'lock':''}" data-a="item" data-i="${i}"><span class="nd">${done?'✓':lock?U.lock:i+1}</span><span class="tx"><b>${esc(x.title)}</b><small>${pv?'بعد المعاينة: أكمل الكتاب كاملا':lock?'مخفيّ حتى لا تُحرق عليك الأحداث':`${mn(x.minutes)}${x.objective?' · '+esc(x.objective):''}`}</small></span>${now?'<span class="nowt">الآن</span>':isGift(b,i)&&!done?`<span class="gft">${U.gift} هدية</span>`:''}</button>`}).join('')}</div>
  </div>`;
 },
 item(){
  const b=book();const i=V.i,it=b.list[i],isS=b.type==='story';
  const j=b.items[`${i}|${b.depth}|${b.lang}`];
  const head=`<div class="rtop"><button class="ib" data-a="book" aria-label="رجوع">${IC.x}</button><div class="rbar"><span style="width:${(i+(j?.5:0))/b.list.length*100}%"></span></div><span class="rc">${i+1}/${b.list.length}</span>${j?`${('speechSynthesis' in window)?`<button class="ib sm" id="speak" data-a="speak" aria-label="اسمع">${speakLabel(b)}</button>`:''}<button class="ib sm" data-a="more" aria-label="أدوات">⋯</button>`:''}</div><div class="rhead"><small>${isS?'المشهد':'الدرس'} ${i+1} · ${mn(it.minutes)} · ${depthOf(b.depth)[1]}</small><h1>${esc(it.title)}</h1></div>`;
  if(V.err)return `${head}<div class="wrap"><div class="err">${esc(V.err)}</div><button class="btn" data-a="item" data-i="${i}">أعد</button></div>`;
  if(!j)return `${head}<div class="wrap"><div class="mute sm" style="display:flex;gap:8px;align-items:center;margin-bottom:8px">${IC.star} ${b.engine==='free'?'أختار أهم الجمل…':isS?'Claude يكتب مشهدك…':'Claude يحضّر درسك…'}</div>${[100,92,96,70,88,94,60].map(w=>`<div class="shim" style="width:${w}%"></div>`).join('')}</div>`;
  const sec=b.sections[it.part];const pg=sec?.pg?` · ص ${sec.pg[0]}–${sec.pg[1]}`:'';
  const og=hasSrc(b)?`<button class="ogl" data-a="orig">${IC.doc} ${isIdea(b)?'المقطع الأصلي من نسختك':'اقرأ المقطع الأصلي من الكتاب'}${isIdea(b)?'':pg}</button>`:'';
  if(S.set.mode!=='full')return cardView(b,i,it,j,head,og);
  const fin=`${og}<div class="endbox"><button class="btn xl" data-a="finish">${i<b.list.length-1?(isS?'أكملت المشهد ✓':'أكملت الدرس ✓'):(isS?'أكملت القصة':'أكملت الدورة')}</button></div>`;
  if(isS){
   return `${head}<div class="wrap"><div class="prose" style="font-size:${S.set.fs}px" dir="auto">${paras(j.text)}</div>${j.hook?`<div class="hook"><small>${U.lock} المشهد التالي</small>${esc(j.hook)}</div>`:''}
   ${j.quote?`<div class="quote" dir="auto">«${esc(j.quote)}»<small>من النص الأصلي</small></div>`:''}
   ${j.new_characters?.length?`<div class="sec"><h2>تعرّفت على</h2></div><div class="chips">${j.new_characters.map(c=>charRow(c)).join('')}</div>`:''}
   ${fin}</div>`;
  }
  const q=V.q||0,quiz=j.quiz||[];const cur=quiz[q];
  return `${head}<div class="wrap"><div class="prose" style="font-size:${S.set.fs}px" dir="auto">${j.slides?.length?j.slides.map(x=>`${x.h?`<h3 class="ph">${esc(x.h)}</h3>`:''}<p>${esc(x.t)}</p>`).join(''):paras(j.content)}</div><button class="hlfull" data-a="hl">${HLI}<span>حدّد جملة ثم اضغط هنا لتعلّمها</span></button>
   ${j.key_points?.length?`<div class="kpc"><h3>${IC.star} خذ معك</h3><ol>${j.key_points.map(k=>`<li dir="auto">${esc(k)}</li>`).join('')}</ol></div>`:''}
   ${j.example?`<div class="card"><h3>${U.bulb} مثال من الحياة</h3><p style="margin:0" dir="auto">${esc(j.example)}</p></div>`:''}
   ${j.quote?`<div class="quote" dir="auto">«${esc(j.quote)}»<small>من النص الأصلي</small></div>`:''}
   <div class="acts">${quiz.length?`<button class="act" data-a="oquiz"><span class="ai">${U.spark}</span><span class="tx"><b>اختبر نفسك</b><small>${pl(quiz.length,'سؤال واحد','سؤالان','أسئلة','سؤالا')} · +5 نقاط لكل جواب صحيح${V.qd?` · ${V.qd} صحيحة`:''}</small></span><span class="ch">${IC.chev}</span></button>`:''}${j.exercise?`<button class="act" data-a="oex"><span class="ai">${U.pen}</span><span class="tx"><b>تمرين اليوم</b><small>${(()=>{const e=(G.ex||{})[`${b.id}|${i}`];return e?.a?'سجّلت نتيجتك ✓':e?'اخترت تمرينك · اكتب النتيجة':'اختر تمرينا من الكتاب وطبّقه'})()}</small></span><span class="ch">${IC.chev}</span></button>`:''}</div>
   ${fin}</div>`;
 },
 yay(){
  const b=book(),i=V.i,isS=b.type==='story',last=i>=b.list.length-1,st=streak(),mt=G.days[today()]||0;
  const j=b.items[`${i}|${b.depth}|${b.lang}`];
  return `<div class="yay">${STARBG}<div class="conf">${[...Array(22)].map((_,k)=>`<i style="--x:${(k*37)%100}%;--d:${(k%7)*.12}s;--c:${['#E9B949','#FBF3E0','#B6A3FF','#fff'][k%4]}"></i>`).join('')}</div>
   <div class="burst">${last?U.trophy:U.star}</div><h1>${last?(isS?'أكملت القصة!':'أكملت الدورة!'):(isS?'مشهد رائع!':'درس رائع!')}</h1>
   <div class="gain"><span>${Math.round(pct(b)*100)}% من الكتاب</span><span>+${V.xp} نقطة</span><span>${U.fire} ${st} ${st===1?'يوم':'أيام'}</span><span>${mt}/${mn(G.goal)}</span></div>
   ${V.gift?`<div class="nb">${U.medal} هدية: كتاب مجاني أُضيف لرصيدك</div>`:''}${V.nb?.length?V.nb.map(x=>`<div class="nb">${U.medal} إنجاز جديد: <b>${x[1]}</b></div>`).join(''):''}
   ${!last?`<div class="next"><small>${isS?'المشهد التالي':'الدرس التالي'} · ${mn(b.list[i+1].minutes)}</small><b>${isS?esc(j?.hook||'الأحداث ستنقلب… وليس هناك إلا طريقة واحدة لتعرف.'):esc(b.list[i+1].title)}</b></div><button class="btn xl gold" data-a="gonext">${isS?'أكمل القصة':'الدرس التالي'} ${IC.chev}</button>`:`<div class="next"><b>${isS?'الآن يمكنك أن تسأل الكتاب عن أي شيء دون خوف من حرق الأحداث.':'راجع البطاقات من حين لآخر حتى لا تنسى.'}</b></div><button class="btn xl gold" data-a="sharefin">شارك إنجازك</button>`}
   <button class="btn ghostw" data-a="book">العودة إلى الكتاب</button></div>`;
 }
};
const AVC=['#6A4AF0','#3A6FC4','#1B8A63','#E4405C','#7A58CC','#9C7420'];
const charRow=c=>`<div class="char"><span class="av" style="background:${AVC[hash(c.name)%AVC.length]}">${esc(initial(c.name))}</span><div><b>${esc(c.name)}</b>${c.role?` <span class="mute sm">· ${esc(c.role)}</span>`:''}<div class="mute sm" dir="auto">${esc(c.desc||'')}</div></div></div>`;
const speakLabel=()=>speaking?IC.stop:IC.ear;

async function loadItem(){
 const b=book(),i=V.i;V.loading=false;
 try{await genItem(b,i)}catch(e){if(V.name==='item'&&V.i===i){V.err=errText(e)}}
 if(V.name==='item'&&V.i===i){$('#scr').innerHTML=VIEWS.item()}
 if(b.engine!=='free'&&i+1<b.list.length&&!isLockedPreview(b,i+1)&&!b.items[`${i+1}|${b.depth}|${b.lang}`])genItem(b,i+1).catch(()=>{});
}

function cardView(b,i,it,j,head,og){const isS=b.type==='story';const sl=slidesOf(b,j,i);const c=Math.min(V.c||0,sl.length-1);V.c=c;const x=sl[c];
 const cc=coverCol(b.title);const left=Math.max(1,Math.round((it.minutes||5)*(sl.length-1-c)/Math.max(1,sl.length-1)));
 const tools=`${('speechSynthesis' in window)?`<button class="ib sm" id="speak" data-a="speak" aria-label="اسمع">${speakLabel(b)}</button>`:''}<button class="ib sm" data-a="more" aria-label="أدوات">⋯</button>`;
 const top=`<div class="rtop"><button class="ib" data-a="book" aria-label="رجوع">${IC.x}</button><div class="segs">${sl.map((_,k)=>`<i class="${k<c?'on':k===c?'on cur':''}"></i>`).join('')}</div>${tools}</div>
  <div class="rstrip">${coverEl(b,'rmini')}<div class="rsx"><small>${isS?'المشهد':'الدرس'} ${i+1} من ${b.list.length} · ${esc(b.title)}</small><b dir="auto">${esc(it.title)}</b></div><span class="rtime">${U.clock}${x.k==='end'?'انتهى':left+' د'}</span></div>`;
 const fs=`--sfs:${S.set.fs}px;--c1:${cc[0]};--c2:${cc[1]}`;let body;
 const KT={p:[isS?U.feather:U.bulb,isS?'مشهد':'فكرة'],kp:[CKI,'خذ معك'],ex:[U.bulb,'مثال من الحياة'],q:[U.book,'من النص الأصلي'],ch:[U.mask,'شخصيات'],ev:[U.spark,'حدث مهم'],rc:[U.book,'أين وصلنا؟']};
 if(x.k==='end'){const quiz=j.quiz||[];
  body=`<div class="slide end" style="${fs}"><div class="endhd">${STARBG}<span class="endic">${U.trophy}</span><small>${isS?'نهاية المشهد':'نهاية الدرس'}</small><b dir="auto">${esc(it.title)}</b><div class="endst"><span>${cn(sl.length-1)}</span><span>+${isS?10:15} نقطة</span><span>${mn(it.minutes||5)}</span></div></div>
   ${isS&&j.hook?`<div class="hook"><small>${U.lock} المشهد التالي</small>${esc(j.hook)}</div>`:''}
   ${!isS?`<div class="acts">${quiz.length?`<button class="act" data-a="oquiz"><span class="ai">${U.spark}</span><span class="tx"><b>اختبر نفسك</b><small>${pl(quiz.length,'سؤال واحد','سؤالان','أسئلة','سؤالا')} · +5 نقاط لكل جواب صحيح${V.qd?` · ${V.qd} صحيحة`:''}</small></span><span class="ch">${IC.chev}</span></button>`:''}${j.exercise?`<button class="act" data-a="oex"><span class="ai">${U.pen}</span><span class="tx"><b>تمرين اليوم</b><small>${(()=>{const e=(G.ex||{})[`${b.id}|${i}`];return e?.a?'سجّلت نتيجتك ✓':e?'اخترت تمرينك · اكتب النتيجة':'اختر تمرينا وطبّقه'})()}</small></span><span class="ch">${IC.chev}</span></button>`:''}</div>`:''}
   ${og}<div class="endbox"><button class="btn xl" data-a="finish">${i<b.list.length-1?(isS?'أكملت المشهد ✓':'أكملت الدرس ✓'):(isS?'أكملت القصة':'أكملت الدورة')}</button></div></div>`}
 else{const first=x.k==='rc'?false:(c===0||(c===1&&sl[0].k==='rc'));const kt=KT[x.k]||KT.p;const num=sl.slice(0,c+1).filter(y=>!y.k).length;
  const inner=x.k==='kp'?`<div class="kpl">${x.l.map((k,n)=>`<div class="kpr" style="--d:${n*.07}s"><span class="kck">${CKI}</span><span dir="auto">${esc(k)}</span></div>`).join('')}</div>`:x.k==='ch'?`<div class="chips">${x.l.map(charRow).join('')}</div>`:x.k==='rc'?`<div class="rcbox"><b class="rch">أين وصلنا؟</b><p class="rcs">مرّ وقت منذ آخر مرة. هذا ما حدث حتى الآن، باختصار:</p><div class="rcl">${x.l.map((t,n)=>`<div class="rci"><span>${n+1}</span><p dir="auto">${esc(t)}</p></div>`).join('')}</div>${x.last?`<div class="rclast"><small>${U.spark} آخر لحظة مهمة</small><b dir="auto">${esc(x.last.title)}</b></div>`:''}${x.ch.length?`<div class="rcch">${x.ch.map(c=>`<span><i style="background:${AVC[hash(c.name)%AVC.length]}">${esc(initial(c.name))}</i>${esc(c.name)}</span>`).join('')}</div>`:''}</div>`:x.k==='ev'?`<div class="evbox"><span class="evic">${U.spark}</span><b dir="auto">${esc(x.h)}</b><p dir="auto">${esc(x.t)}</p></div>`:x.k==='ex'?`<div class="exbox"><p class="st" dir="auto">${esc(x.t).replace(/\n/g,'<br>')}</p></div>`:`<p class="st" dir="auto">${esc(x.t).replace(/\n/g,'<br>')}</p>`;
  const hero=first?`<div class="shero">${STARBG}<div class="shcv">${coverEl(b,'')}</div><div class="shtx"><small>${isS?'المشهد':'الدرس'} ${i+1}</small><p class="tt" dir="auto">${esc(it.title)}</p><span>${cn(sl.length-1)} · ${mn(it.minutes||5)}</span></div></div>`:'';
  body=`<div class="slide k-${x.k||'p'} ${x.k==='q'?'q':''} ${first?'first':''} ${V.cb?'back':''}" data-a="snext" style="${fs}">${hero}<div class="sbar"><span class="kb">${kt[0]}${kt[1]}${!x.k?` <i>${num}</i>`:''}</span><span class="cn">${c+1}<small>/${sl.length}</small></span></div>${x.k==='q'?'<span class="bq">”</span>':!x.k&&!first?`<span class="bnum">${String(num).padStart(2,'0')}</span>`:''}${x.h&&x.k!=='kp'&&x.k!=='ex'&&x.k!=='q'&&x.k!=='ch'&&x.k!=='ev'&&x.k!=='rc'?`<h3 class="sh" dir="auto">${esc(x.h)}</h3>`:''}<div class="sbody" style="--k:${(S.set.fs||18)/18}">${inner}</div><div class="sfoot"><span>${esc(b.title)}</span>${first?'<span class="tap">اضغط أو اسحب للمتابعة</span>':`<span>${c+1} من ${sl.length}</span>`}</div></div>`}
 V.cb=false;const rem=sl.length-1-c;
 return `${top}<div class="deck ${isS?'sto':'crs'} rs-${window.RS||(isS?(x.k==='ch'||x.k==='end'||x.k==='ev'||x.k==='rc'?'b':'c'):({kp:'d',ex:'d',q:'b',end:'x'}[x.k]||'x'))}" id="deck" style="--c1:${cc[0]};--c2:${cc[1]}">${body}</div><div class="dnav">${x.k!=='end'&&x.k!=='rc'&&x.k!=='ch'?`<button class="ib nvb hlb2 ${(G.notes||[]).some(n=>n.b===b.id&&n.i===i)?'on':''}" data-a="hl" aria-label="علّم فكرة">${HLI}</button>`:''}${c>0?`<button class="ib nvb" data-a="sprev" aria-label="السابق">${IC.chev.replace('<svg','<svg style="transform:scaleX(-1)"')}</button>`:''}${x.k!=='end'?`<button class="btn nxt" data-a="snext"><span>${rem===1?'إلى نهاية '+(isS?'المشهد':'الدرس'):'التالي'}</span>${rem>1?`<small>بقيت ${cn(rem-1)}</small>`:''}${IC.chev}</button>`:''}</div>`}
const SHI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/></svg>',CKI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
function qOrder(){const d=new Date(),seed=d.getFullYear()*400+d.getMonth()*32+d.getDate();const mine=LIBS.filter(L=>inMine(L.id)),rest=LIBS.filter(L=>!inMine(L.id));const sh=a=>a.map(x=>[hash(x.id+seed),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);const k=S.set.libk||'all',tk=L=>k==='all'||(k==='story')===isStoryL(L);const r=sh(rest);return [...sh(mine),...r.filter(tk),...r.filter(L=>!tk(L))].slice(0,3)}
const ADDT=`<button class="sb addt" data-a="add"><span class="cover lg addc"><i>+</i><small>PDF · EPUB</small></span><b>أضف كتابك</b><small class="mute sm">بالذكاء الاصطناعي</small></button>`;
const LIBX={
'lib-vagus':{about:'معالجة متخصصة في القلق تشرح بلغة بسيطة كيف يعمل جهازك العصبي، ولماذا يبقى أحيانا في حالة إنذار، ثم تعطيك برنامجا عمليا من أربعة أعمدة: التنفس، واللمس، والحركة، والنية. ملخص للفهم، وليس بديلا عن مختص.',learn:['لماذا نقلق دون سبب واضح','الحالات الثلاث للجهاز العصبي','تمارين التنفس واللمس','كيف تبني يوما أهدأ وجسدا أكثر مرونة'],who:['من يعيش قلقا أو توترا يوميا','من يحب الأدوات العملية القصيرة','من قرأ «جسمك يتذكر كل شيء» ويريد تمارين'],bio:'آنا فيرجسون معالجة أسترالية متخصصة في القلق والعلاج بالجسد، ومتحدثة وكاتبة، تشارك أدواتها مع جمهور كبير على الإنترنت.'},
'lib-frankl':{about:'طبيب نفسي من فيينا قضى قرابة ثلاث سنوات في معسكرات الاعتقال النازية، وفقد فيها أغلب عائلته. يحكي ما رآه هناك، ثم يشرح مدرسته في العلاج: الإنسان يستطيع أن يتحمل أي شيء حين يجد لحياته معنى.',learn:['الحرية الأخيرة التي لا يأخذها أحد منك','لماذا صمد من يملك سببا ليعيش','ثلاث طرق تجد بها معنى حياتك','كيف تحوّل الفراغ والملل إلى مسؤولية'],who:['من يمر بفترة صعبة ويبحث عن قوة','من يشعر بفراغ رغم أن حياته مريحة','من يحب الكتب القصيرة العميقة'],bio:'فيكتور فرانكل طبيب أعصاب ونفس نمساوي، نجا من معسكرات الاعتقال ونشر هذا الكتاب سنة 1946، فصار من أكثر الكتب تأثيرا في القرن العشرين.'},
'lib-battuta':{about:'أشهر رحلة في التاريخ الإسلامي. شاب من طنجة خرج ليحج سنة 1325، فطاف قرابة ثلاثين سنة بين إفريقيا وآسيا وأوروبا، ثم أملى ما رآه بأمر السلطان المريني، فصار كتابه نافذة على العالم في القرن الرابع عشر.',learn:['كيف بدأت رحلة من طنجة إلى مكة','ماذا رأى في الهند والمالديف والصين','كيف عاش رحالة بلا مال كثير','كيف وصلتنا الرحلة مكتوبة'],who:['من يحب التاريخ والسفر','من يريد أن يعرف العالم الإسلامي في القرون الوسطى','كل مغربي يحب أن يعرف ابن بلده الأشهر'],bio:'ابن بطوطة رحالة مغربي من طنجة (1304 إلى حوالي 1369). أملى رحلته على ابن جزي سنة 1355 تقريبا، بأمر السلطان أبي عنان المريني.'},
'lib-shoedog':{about:'مذكرات مؤسس نايكي. يحكي فيها بصدق كيف بدأ ببيع أحذية يابانية من صندوق سيارته، وكيف واجه البنوك والمحاكم والشركاء، وكادت الشركة تموت مرات كثيرة قبل أن تصبح علامة عالمية.',learn:['كيف تبدأ مشروعا من فكرة صغيرة','لماذا ينجح البيع حين تؤمن بما تبيع','كيف تتحول الأزمة إلى علامة جديدة','ثمن النجاح الذي لا يحكيه أحد'],who:['من يحلم بمشروعه الخاص','من يحب قصص المؤسسين الحقيقية','من يحتاج دفعة ليستمر رغم الصعوبات'],bio:'فيل نايت رجل أعمال أمريكي، أسس مع مدربه بيل باورمان الشركة التي صارت نايكي. نُشرت مذكراته سنة 2016.'},
'lib-carnegie':{about:'من أكثر كتب العلاقات مبيعا في التاريخ. قواعد بسيطة وعملية، مع قصص كثيرة، لتجعل الناس يحبونك، ويقتنعون بفكرتك دون جدال، ويتغيرون دون أن تجرحهم.',learn:['لماذا لا ينجح النقد في تغيير الناس','ست طرق ليحبك الناس','كيف تقنع دون أن تجادل','كيف تقود وتصحح دون أن تجرح'],who:['من يعمل مع الناس كل يوم','البائع وصاحب المشروع والمدير','من يريد علاقات أهدأ في البيت والعمل'],bio:'ديل كارنيغي كاتب ومدرب أمريكي في فن الكلام والعلاقات. نُشر هذا الكتاب سنة 1936 وبيعت منه ملايين النسخ.'},
'lib-influence':{about:'عالم نفس عمل متدربا عند بائعين ومعلنين ليفهم سر الإقناع. يشرح المبادئ التي تجعلنا نقول «نعم» دون تفكير، وكيف تحمي نفسك منها، وكيف تستعملها بصدق في عملك.',learn:['المبادئ الستة للإقناع','لماذا نتبع الناس ونطيع الخبير','كيف تعمل الندرة في عقلك','كيف تقنع بصدق دون خداع'],who:['صاحب المتجر والمسوّق والبائع','من يريد أن يحمي نفسه من الإعلانات','من يحب علم النفس العملي'],bio:'روبرت تشالديني أستاذ علم نفس أمريكي. نُشر كتابه سنة 1984، وصار مرجعا في التسويق والإقناع.'},
'lib-body':{about:'طبيب نفسي قضى أكثر من ثلاثين سنة مع ناجين من الحروب والعنف والطفولة الصعبة. يشرح بلغة بسيطة كيف تبقى الصدمة في الدماغ والجسد، وما الطرق التي تساعد على التعافي. ملخص للفهم، وليس بديلا عن مختص.',learn:['لماذا تعيش الصدمة في الحاضر','ماذا يحدث في الدماغ بعد الصدمة','لماذا يبتعد الناجي عن جسده','طرق التعافي بالجسد والعلاقات'],who:['من يريد أن يفهم نفسه أو شخصا يحبه','الأهل والمعلمون','من يهتم بالصحة النفسية'],bio:'بيسل فان دير كولك طبيب نفسي هولندي أمريكي، من أشهر الباحثين في الصدمة. نُشر كتابه سنة 2014 وبقي سنوات بين الأكثر مبيعا.'},
'lib-sugar':{about:'عالم أنثروبولوجيا يتتبع السكر من نبتة نادرة في آسيا، إلى مزارع العبودية في الكاريبي، إلى كأس شاي العامل في إنجلترا. ويكشف كيف تصنع السلطة والتجارة ما نأكله كل يوم.',learn:['كيف انتقل السكر من آسيا إلى العالم','الوجه المظلم لمزارع السكر','كيف صار الترف ضرورة يومية','كيف تقرأ تاريخ عاداتك في الأكل'],who:['من يحب التاريخ الذي يشرح الحاضر','من يهتم بالأكل والصحة','من يريد أن يفهم الاقتصاد بقصة بسيطة'],bio:'سيدني مينتز عالم أنثروبولوجيا أمريكي، درس حياة عمال القصب في الكاريبي، ونشر «الحلاوة والسلطة» سنة 1985.'},
'lib-sira':{about:'أشهر كتب السيرة النبوية. يحكي حياة النبي ﷺ من مولده يتيما في مكة، إلى البعثة والصبر، إلى الهجرة وبناء المدينة، إلى فتح مكة بالعفو والوفاة. كتبه ابن إسحاق، وهذّبه ابن هشام.',learn:['حياة النبي ﷺ قبل البعثة','سنوات الصبر في مكة','الهجرة وبناء المجتمع الجديد','من بدر إلى فتح مكة'],who:['كل مسلم يريد أن يعرف سيرة نبيه','من يبحث عن قدوة في الصبر والحكمة','من يحب التاريخ الإسلامي'],bio:'ابن هشام عالم من البصرة عاش في مصر، توفي سنة 218 للهجرة. هذّب سيرة محمد بن إسحاق، فعُرفت باسمه.'},
'lib-sun':{about:'رواية قصيرة من أهم روايات الأدب العربي. ثلاثة رجال فلسطينيين من ثلاثة أجيال يحاولون الوصول إلى الكويت داخل خزان ماء فارغ، تحت شمس آب. قصة عن الحلم والحاجة والصمت.',learn:['كيف عاش الفلسطينيون بعد 1948','لماذا صار سؤال «جدران الخزان» رمزا','كيف يبني كنفاني الشخصيات في صفحات قليلة','قيمة أن ترفع صوتك قبل فوات الأوان'],who:['من يحب الروايات القصيرة القوية','من يريد أن يقرأ الأدب العربي الحديث','من يحب القصص التي تبقى في الذهن'],bio:'غسان كنفاني كاتب وصحفي فلسطيني (1936 إلى 1972). نُشرت «رجال في الشمس» سنة 1963، وتحولت إلى فيلم «المخدوعون».'},
'lib-alchemist':{about:'رواية قصيرة عن راعٍ شاب يترك حياته الهادئة ليتبع حلما رآه مرتين. في الطريق يتعلم أن يقرأ العلامات، وأن ينصت إلى قلبه، وأن الرحلة نفسها هي أعظم ما يحصل عليه. من أكثر الروايات قراءة في العالم.',learn:['معنى «الأسطورة الشخصية» وكيف تكتشف حلمك','لماذا نخاف أحيانا من تحقيق أحلامنا','كيف تحوّل خسارة إلى بداية جديدة','أن الرحلة تصنعك أكثر من الوصول'],who:['من يحب القصص القصيرة الملهمة','من يقف أمام قرار كبير في حياته','من يبحث عن رواية سهلة لبداية عادة القراءة'],bio:'باولو كويلو كاتب برازيلي، نُشرت «الخيميائي» سنة 1988 وتُرجمت إلى عشرات اللغات وبيعت منها ملايين النسخ.'},
'lib-oldsea':{about:'رواية قصيرة عن صياد كوبي عجوز يخرج وحده إلى البحر بعد 84 يوما بلا صيد، فيخوض أطول معركة في حياته. قصة بسيطة عن الصبر والكرامة، وعن رجل يرفض أن يُهزم.',learn:['معنى الصمود حين يكون كل شيء ضدك','كيف تحترم خصمك وأنت تقاتله','قيمة الوفاء بين العجوز والصبي','أن قيمة الإنسان في محاولته لا في نتيجتها'],who:['من يحب القصص القوية القصيرة','من يمر بفترة صعبة ويحتاج دفعة','من يريد أن يعرف لماذا صارت هذه الرواية كلاسيكية'],bio:'إرنست همنغواي كاتب أمريكي، نُشرت «الشيخ والبحر» سنة 1952، وحصل بعدها على جائزة نوبل للأدب سنة 1954.'},
'lib-atomic':{about:'لماذا تفشل أغلب محاولاتنا للتغيير؟ لأننا نركّز على الأهداف الكبيرة وننسى الأنظمة الصغيرة. يشرح الكتاب كيف تتراكم تحسينات بنسبة ⁦1%⁩ حتى تصنع فرقا ضخما، ويعطيك 4 قوانين بسيطة لبناء أي عادة جيدة والتخلص من أي عادة سيئة.',learn:['لماذا تحسّن ⁦1%⁩ يوميا يغيّر حياتك خلال سنة','القوانين الأربعة لبناء أي عادة','كيف تجعل العادة السيئة صعبة وغير جذابة','كيف تغيّر هويتك، لا أهدافك فقط'],who:['من يبدأ عادات جديدة ثم يتوقف بعد أيام','من يريد نظاما بسيطا بدل الحماس المؤقت','الطلاب والموظفون وكل من يريد تحسين يومه'],bio:'جيمس كلير كاتب ومتحدث أمريكي، يكتب عن العادات واتخاذ القرار والتحسّن المستمر. «العادات الذرية» من أكثر كتب تطوير الذات مبيعا في العالم.'},
'lib-richdad':{about:'قصة الكاتب مع أبوين: أبوه المتعلّم الذي يعمل بجد من أجل المال، ووالد صديقه الذي لم يكمل دراسته لكنه صار غنيا. من خلال المقارنة بينهما يشرح الكتاب أفكارا بسيطة عن المال لا تُدرَّس في المدرسة.',learn:['الفرق الحقيقي بين الأصل والخصم','لماذا لا يكفي الراتب وحده','لماذا تدفع لنفسك أولا قبل أي مصروف','كيف تتعامل مع الخوف من الخسارة'],who:['من يشعر أن راتبه يختفي كل شهر','الشباب في بداية حياتهم المهنية','من يريد أن يفهم المال بلغة سهلة'],bio:'روبرت كيوساكي رجل أعمال ومستثمر وكاتب أمريكي. نُشر «الأب الغني والأب الفقير» سنة 1997 وصار من أشهر كتب المال الشخصي.'},
'lib-deepwork':{about:'العمل العميق هو التركيز الكامل على مهمة صعبة دون تشتيت. في زمن الإشعارات صارت هذه القدرة نادرة، ولهذا صارت ثمينة. يشرح الكتاب لماذا يهم التركيز، ويقدّم طرقا عملية لتدريبه وحمايته.',learn:['لماذا صار التركيز مهارة نادرة وثمينة','كيف تختار طريقة تركيز تناسب حياتك','كيف تدرّب عقلك على تحمّل الملل','كيف تقلّل الأعمال السطحية في يومك'],who:['من يتشتت بالهاتف والإشعارات','الطلاب في فترة المراجعة','كل من يعمل بعقله ويريد نتائج أفضل'],bio:'كال نيوبورت أستاذ علوم الحاسوب في جامعة جورجتاون، يكتب عن التركيز والعمل في العصر الرقمي.'},
'lib-psymoney':{about:'النجاح المالي لا يعتمد على الذكاء أو المعادلات، بل على السلوك. عبر قصص قصيرة يشرح الكتاب كيف يفكر الناس في المال، ولماذا يتخذون قرارات تبدو غريبة، وكيف تبني علاقة هادئة مع المال.',learn:['لماذا لا أحد «مجنون» في قراراته المالية','قوة الوقت والتراكم','لماذا الثروة هي ما لا تراه','كيف تعرف متى تكتفي'],who:['من يريد أن يفهم نفسه مع المال','من يقارن نفسه بالآخرين دائما','من يبحث عن هدوء مالي، لا عن ثراء سريع'],bio:'مورغان هاوسل كاتب ومستثمر، كتب لسنوات عن المال والسلوك. «سيكولوجية المال» من أكثر كتب المال قراءة في السنوات الأخيرة.'}};
const QUOTES={'lib-vagus':['القلق ليس ضعفا، أحيانا هو جهاز إنذار يرن أكثر من اللازم.','زفير طويل ويد على القلب: أبسط رسالة أمان لجسمك.','الهدف ليس ألا تتوتر أبدا، بل أن تعود إلى الأمان بسرعة.'],
 'lib-frankl':['يمكن أن يُؤخذ منك كل شيء، إلا حريتك في اختيار موقفك.','من يملك سببا ليعيش، يتحمل أي طريقة للعيش.','لا تسأل ماذا تنتظر من الحياة، بل ماذا تنتظر الحياة منك.','الألم الذي يجد معنى يصبح قابلا للحمل.'],
 'lib-battuta':['خرج ليحج، فصار العالم كله طريقه.','الخسارة في البحر فتحت له أبعد أبواب الرحلة.','القصة تعيش حين تُروى.'],
 'lib-shoedog':['دع الناس يسمون فكرتك جنونا، واستمر.','حين تؤمن بما تبيعه، يصبح البيع حديثا صادقا.','الأزمة التي تخيفك قد تكون بداية علامتك.'],
 'lib-carnegie':['ابحث عن الجيد في الناس وقله لهم.','الطريقة الوحيدة لتربح الجدال أن تتجنبه.','اسم الإنسان أجمل صوت يسمعه.','اسأل بدل أن تأمر.'],
 'lib-influence':['أعط قبل أن تطلب.','الناس يتبعون الناس.','اسأل: هل أريده، أم أخاف أن يفوتني؟'],
 'lib-body':['الصدمة تعيش في الحاضر، لا في الماضي فقط.','الأمان أول خطوة في كل شفاء.','الجسد الذي حمل الألم يمكن أن يتعلم الأمان من جديد.'],
 'lib-sugar':['في كل ملعقة سكر، قصة قرون من التجارة والسلطة.','كل عادة أكل لها تاريخ.','ما كان ترفا للملوك صار كرما في كل بيت.'],
 'lib-sira':['قبل أن يكون نبيا، عرفه قومه بالصادق الأمين.','المجتمع القوي يبدأ حين يحمل الناس بعضهم بعضا.','دخل مكة منتصرا، فعفا عمن آذوه.'],
 'lib-sun':['لماذا لم تدقوا جدران الخزان؟','ثلاثة أحلام في خزان واحد، تحت شمس لا ترحم.','التأخير التافه في الخارج قد يكون موتا في الداخل.'],
'lib-alchemist':['حين تريد شيئا بصدق، تبدأ الطريق إليه خطوة بعد خطوة.','الرحلة نفسها هي التي تصنعك، لا الكنز وحده.','الخوف من الفشل يوقف أحلاما أكثر مما يوقفها الفشل نفسه.'],'lib-oldsea':['الإنسان قد يُدمَّر، لكنه لا يُهزم.','قيمتك ليست فيما تعود به، بل في الطريقة التي تقاتل بها.','كل يوم جديد فرصة جديدة.'],'lib-atomic':['تحسّن صغير كل يوم يصنع فرقا كبيرا مع الوقت.','كل فعل صغير صوتٌ للشخص الذي تريد أن تكونه.','لا تعتمد على الإرادة، رتّب المكان.','ابدأ صغيرا جدا حتى لا تجد عذرا.','يوم واحد صدفة، يومان بداية عادة جديدة.'],
 'lib-richdad':['الثراء لا يأتي من الراتب الكبير، بل مما تفعله بالمال الذي يبقى.','اسأل «كيف أستطيع؟» بدل «لا أستطيع».','الادخار ليس ما يتبقى، بل ما تأخذه أولا.','اختر عملك بما يعلّمك، لا بالراتب وحده.'],
 'lib-deepwork':['ساعة تركيز حقيقي تساوي يوما كاملا من العمل المشتّت.','الانشغال ليس إنتاجية.','لا تخف من الملل، فيه يتدرّب عقلك على التركيز.','خذ استراحات من التشتيت، لا من التركيز.'],
 'lib-psymoney':['طريقة تصرفك مع المال أهم بكثير مما تعرفه عنه.','أصعب مهارة مالية أن تعرف متى يكفي.','الصبر والاستمرار يتفوقان على الذكاء والسرعة.','الثروة هي المال الذي لم تصرفه.']};
function storySlides(id){const L=LIBS.find(x=>x.id===id);return [...(QUOTES[id]||[L.one]).map(t=>({q:t})),{end:1}]}
function storyRender(){const st=V.story;const L=LIBS.find(x=>x.id===st.id);const sl=storySlides(st.id),x=sl[st.k];$('#story')?.remove();const d=document.createElement('div');d.id='story';d.style.background=`linear-gradient(170deg,${coverCol(L.title).join(',')})`;
 d.innerHTML=`<div class="sseg">${sl.map((_,k)=>`<i class="${k<=st.k?'on':''}"></i>`).join('')}</div><div class="shd">${coverEl(L,'st')}<b>${esc(L.title)}<br><small style="opacity:.8;font-weight:400">فكرة اليوم</small></b><button class="x" data-a="stclose" aria-label="إغلاق">${IC.x}</button></div>
 ${x.end?`<div class="sbody" style="--k:${(S.set.fs||18)/18}"><div class="qmark">“</div><small>أعجبك الاقتباس؟</small><p class="qtx">${esc(L.one)}</p><span style="opacity:.85">${L.list.length} ${L.type==='story'?'مشاهد':'دروس'} · ${L.list.reduce((a,y)=>a+y.minutes,0)} دقيقة</span></div><button class="btn xl" data-a="stgo">${inMine(L.id)?'أكمل القراءة':'ابدأ القراءة · مجانا'}</button>`
 :`<div class="sbody" data-a="stnext"><div class="qmark">“</div><p class="qtx" dir="auto">${esc(x.q)}</p><div class="qby">من أفكار «${esc(L.title)}» · ${esc(L.author)}</div></div><div class="qact"><button class="qb" data-a="qshare" data-f="story">${U.spark} <span>شارك كستوري</span></button><button class="qb" data-a="qshare" data-f="post">${IC.cards} <span>شارك كبوست</span></button></div><p style="text-align:center;opacity:.7;font-size:12px;margin:8px 0 0">اضغط للاقتباس التالي</p>`}`;
 $('#app').appendChild(d)}
async function drawCoverC(g,id,x,y,w,h,ld){const raw=COVERART[id];try{await Promise.all(['800 40px Rubik','500 20px Rubik','700 20px Amiri'].map(f=>document.fonts.load(f)))}catch(e){}
 const sv=raw.replace(/<text[^>]*>[^<]*<\/text>/g,'').replace('<svg class="cv"','<svg xmlns="http://www.w3.org/2000/svg" width="400" height="600"').replace(/preserveAspectRatio="[^"]*"/,'');const im=await ld('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(sv));
 g.save();g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=60;g.shadowOffsetY=24;g.fillStyle='#000';g.beginPath();g.roundRect(x,y,w,h,26);g.fill();g.restore();
 g.save();g.beginPath();g.roundRect(x,y,w,h,26);g.clip();if(im)g.drawImage(im,x,y,w,h);const k=w/400;
 const doc=new DOMParser().parseFromString(raw.replace('<svg class="cv"','<svg xmlns="http://www.w3.org/2000/svg"'),'image/svg+xml');
 doc.querySelectorAll('text').forEach(t=>{const A=n=>t.getAttribute(n);g.globalAlpha=+(A('fill-opacity')||1);g.fillStyle=A('fill')||'#fff';g.font=`${A('font-weight')||400} ${(+A('font-size')||16)*k}px "${A('font-family')||'Rubik'}"`;g.textAlign=A('text-anchor')==='middle'?'center':A('text-anchor')==='end'?'right':'left';g.direction='rtl';g.fillText(t.textContent,x+(+A('x'))*k,y+(+A('y'))*k)});
 g.globalAlpha=1;g.restore();g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=2;g.beginPath();g.roundRect(x,y,w,h,26);g.stroke();g.direction=g.direction;}
const HLI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l4 4L9 19H5v-4z"/><path d="M13 7l4 4"/><path d="M4 22h16"/></svg>',BELLI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/></svg>';
/* floating card helper */
function fpop(title,html,cls=''){$('#pop')?.remove();const d=document.createElement('div');d.className='pop-bg tpbg';d.id='pop';d.innerHTML=`<div class="tpop ${cls}" role="dialog" aria-label="${esc(title)}"><div class="tph"><h3>${esc(title)}</h3><button class="ib tpx" data-a="tpclose" aria-label="إغلاق"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>${html}</div>`;d.addEventListener('click',e=>{if(e.target===d)A.tpclose()});$('#app').appendChild(d)}
/* ---------- daily reminder ---------- */
const GT={min:['وقت','دقيقة','دقائق',[5,10,15,20,30],'اقرأ عددا من الدقائق كل يوم'],les:['دروس ومشاهد','درس أو مشهد','دروس أو مشاهد',[1,2,3,5],'أكمل عددا من الدروس أو المشاهد كل يوم'],book:['كتب','كتاب','كتب',[1,2,3],'أنهِ كتابا كاملا أو أكثر كل يوم']};
function goalNow(){const t=G.gt||'min',d=today();const target=t==='min'?G.goal:((G.gn||{})[t]||1);const cur=t==='min'?Math.round(G.days[d]||0):t==='les'?((G.ld||{})[d]||0):((G.bd||{})[d]||0);const u=GT[t];return {t,cur,target,unit:gU(t,target)}}
function goalLbl(){const g=goalNow();return `${g.target} ${g.unit}`}
const RTIMES=[['07:30','الصباح','مع قهوة الصباح'],['13:00','الظهر','في استراحة الغداء'],['20:00','المساء','بعد العشاء'],['22:30','قبل النوم','آخر شيء في اليوم']];
async function remindSync(){try{const st={t:G.remind?.t||null,read:G.days[today()]?today():null,last:G.remind?.last||null};const c=await caches.open('hamish-state');await c.put('state',new Response(JSON.stringify(st)))}catch(e){}}
function remindTick(){clearTimeout(window.__rt);const t=G.remind?.t;if(!t)return;const [h,m]=t.split(':').map(Number);const d=new Date();d.setHours(h,m,0,0);let ms=d-Date.now();if(ms<0)ms+=864e5;window.__rt=setTimeout(async()=>{if(!G.days[today()]&&Notification?.permission==='granted'){const r=await navigator.serviceWorker?.ready;const b=S.books.filter(x=>x.list&&pct(x)<1).sort((x,y)=>(y.lastAt||0)-(x.lastAt||0))[0];r?.showNotification('هامش',{body:b?`درسك اليوم من «${b.title}»: 4 دقائق تكفي`:'4 دقائق من كتاب اليوم تكفي',icon:'icons/icon-192.png',badge:'icons/icon-192.png',tag:'daily',dir:'rtl'})}remindTick()},Math.min(ms,2147e6))}
async function setRemind(t){if(t){if(!('Notification' in window)){toast('التنبيهات غير متاحة في هذا المتصفح');return}let p=Notification.permission;if(p!=='granted')p=await Notification.requestPermission();if(p!=='granted'){toast('اسمح بالتنبيهات من إعدادات المتصفح');return}G.remind={t};try{const r=await navigator.serviceWorker.ready;if(r.periodicSync)await r.periodicSync.register('hamish-daily',{minInterval:12*36e5})}catch(e){}toast(`سنذكّرك كل يوم ${t}`)}else{G.remind=null;toast('أوقفنا التذكير')}save();remindSync();remindTick()}
const GST=[['مبتدئ','بداية هادئة تبني العادة'],['متوسط','وتيرة ثابتة كل يوم'],['متقدّم','للقارئ النهم']];
const GSV={min:[5,15,30],les:[1,3,5],book:[1,2,3]};
const GQ={min:'كم دقيقة تريد أن تقرأ كل يوم؟',les:'كم درسا أو مشهدا تريد أن تكمل كل يوم؟',book:'كم كتابا تريد أن تنهي كل يوم؟'};
function goalUI(t,cur,sug){const u=GT[t];const inS=GSV[t].includes(cur);return `<p class="gq">ماذا تريد أن تقيس؟</p><div class="gtiles">${Object.entries(GT).map(([k,x])=>`<button class="${k===t?'on':''}" data-a="gtab" data-k="${k}">${{min:U.clock,les:IC.cards,book:U.book}[k]}<b>${{min:'الوقت',les:'الدروس والمشاهد',book:'الكتب'}[k]}</b></button>`).join('')}</div><p class="gq">${GQ[t]}</p><div class="list gst ${inS?'':'cmode'}">${GSV[t].map((n,i)=>`<button class="opt ${cur===n?'on':''}" data-a="gstage" data-k="${n}"><span class="dot"></span><span class="tx"><b>${GST[i][0]}${sug===n?' <em class="sugg">مقترح لك</em>':''}</b><small>${GST[i][1]}</small></span><em>${n} ${gU(t,n)}</em></button>`).join('')}<div class="opt gcus ${inS?'':'on'}" data-a="gcus"><span class="dot"></span><span class="tx"><b>عدد آخر</b><small>حدّده بنفسك</small></span><div class="gsr"><button class="gsb" data-a="gstep" data-k="1" aria-label="زِد">+</button><span><input type="number" id="gmin" min="1" inputmode="numeric" value="${cur}" aria-label="العدد"><small>${u[2]}</small></span><button class="gsb" data-a="gstep" data-k="-1" aria-label="أنقص">−</button></div></div></div>`}
function goalPop(){const t=V.gtab||'min';const isT=(G.gt||'min')===t;const cur=isT?(t==='min'?G.goal:((G.gn||{})[t]||1)):GSV[t][0];
 fpop('هدف القراءة اليومي',`${goalUI(t,cur)}<button class="btn rmok" data-a="sgcustom">احفظ هذا الهدف</button>`,'gpop')}
function remindPop(){const cur=G.remind?.t||'';fpop('تذكير يومي',`<p>نذكّرك مرة واحدة في اليوم، فقط إن لم تقرأ بعد.</p><div class="list">${RTIMES.map(([t,a,b])=>`<button class="opt ${cur===t?'on':''}" data-a="rmset" data-k="${t}"><span class="dot"></span><span class="tx"><b>${a} · ${t}</b><small>${b}</small></span></button>`).join('')}${(()=>{const isC=cur&&!RTIMES.some(r=>r[0]===cur);return `<div class="opt rmc ${isC?'on':''}"><span class="dot"></span><span class="tx"><b>وقت آخر</b><small>اختر الساعة والدقيقة بالضبط</small></span><input type="time" id="rmt" value="${isC?cur:'21:00'}" aria-label="وقت التذكير"></div><button class="btn rmok" data-a="rmcustom">احفظ هذا الوقت</button>`})()}<button class="opt ${cur?'':'on'}" data-a="rmset" data-k=""><span class="dot"></span><span class="tx"><b>بدون تذكير</b></span></button></div>`)}
/* ---------- highlights + notes ---------- */
let selTxt='';document.addEventListener('selectionchange',()=>{const s=window.getSelection();const t=s?String(s):'';if(t.trim().length>8&&s.anchorNode&&s.anchorNode.parentElement?.closest('.sbody,.prose'))selTxt=t.trim()});
function curCardText(){const el=$('#deck .sbody');if(!el&&$('.prose'))return '';return el?el.innerText.trim().replace(/\n{2,}/g,'\n'):''}
function hlPop(){const b=book();const t=(selTxt||curCardText()).slice(0,600);selTxt='';if(!t){toast('لا يوجد نص في هذه البطاقة');return}V.hlt=t;
 fpop('علّم هذه الفكرة',`<div class="hlq" dir="auto">${esc(t)}</div><textarea id="hln" class="hln" rows="3" placeholder="أضف ملاحظتك (اختياري): لماذا أعجبتك؟ كيف ستطبّقها؟"></textarea><div class="hlb"><button class="btn" data-a="hlsave">احفظ في ملاحظاتي</button></div><p class="mute sm" style="margin:8px 2px 0">نصيحة: يمكنك تحديد جملة بإصبعك قبل الضغط، لتحفظها وحدها.</p>`,'hlpop')}
function shareTxt(fmt,id,txt){return shareQuote(fmt,id,0,txt)}
function notesV(){const N=G.notes||[];return `${back('mine','ملاحظاتي')}<div class="wrap">${N.length?`<p class="mute sm" style="margin:0 2px 12px">${N.length} ${N.length>2&&N.length<11?'أفكار':'فكرة'} حفظتها من كتبك</p><div class="nlist">${N.slice().reverse().map(n=>{const b=S.books.find(x=>x.id===n.b)||LIBS.find(x=>x.id===n.b)||{title:n.title,id:n.b};return `<div class="ncard"><div class="nh">${coverEl(b,'sm')}<span><b>${esc(b.title)}</b><small>${esc(n.where||'')}</small></span></div><div class="nq" dir="auto">${esc(n.t)}</div>${n.n?`<div class="nn" dir="auto"><i>${HLI}</i>${esc(n.n)}</div>`:''}<div class="nact"><button class="lk" data-a="nshare" data-f="story" data-id="${n.id}">${U.spark} ستوري</button><button class="lk" data-a="nshare" data-f="post" data-id="${n.id}">${IC.cards} بوست</button><button class="lk" data-a="nopen" data-id="${n.id}">افتح الدرس</button><button class="lk dim" data-a="ndel" data-id="${n.id}">${IC.trash}</button></div></div>`}).join('')}</div>`:`<div class="empty">${HLI}<p>لا ملاحظات بعد. أثناء القراءة، اضغط زر العلامة لتحفظ أي فكرة تعجبك مع ملاحظتك.</p></div>`}</div>`}
/* ---------- book quiz ---------- */
function bookQuiz(b){const L=LIBS.find(x=>x.id===b.id);if(!L||L.type==='story')return [];const all=[];L.items.forEach(it=>{const j=libItem(it,b.depth||'medium');(j.quiz||[]).forEach(q=>all.push(q))});for(let i=all.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[all[i],all[k]]=[all[k],all[i]]}return all.slice(0,5)}
function bqHTML(){const b=book(),Q=V.bq,q=V.bqi,cur=Q[q];if(!cur){const sc=V.bqs,ok=sc>=4;return `<div class="bqend ${ok?'win':''}"><div class="bqs"><b>${sc}</b><small>من ${Q.length}</small></div><h3>${ok?'أتقنت هذا الكتاب':'قريب جدا'}</h3><p>${ok?'حصلت على وسام «أتقنته». الأفكار ثابتة عندك الآن.':'راجع بطاقات الكتاب ثم أعد الاختبار. تحتاج 4 أجوبة صحيحة.'}</p>${ok?`<span class="bqbadge">${U.spark} أتقنته</span>`:''}<button class="btn" data-a="${ok?'tpclose':'bqagain'}">${ok?'رائع':'أعد الاختبار'}</button></div>`}
 return `<div class="qprog">${Q.map((_,k)=>`<i class="${k<q?'d':k===q?'c':''}"></i>`).join('')}</div><p class="mute sm">السؤال ${q+1} من ${Q.length}</p><h3 class="qq" dir="auto">${esc(cur.q)}</h3><div class="list">${cur.options.map((o,k)=>{let c='';if(V.bqp!=null){if(k===+cur.answer)c='ok';else if(k===V.bqp)c='no'}return `<button class="opt ${c}" data-a="bqans" data-k="${k}" ${V.bqp!=null?'disabled':''}><span class="dot"></span><span class="tx"><b dir="auto">${esc(o)}</b></span></button>`}).join('')}</div>${V.bqp!=null?`<div class="qfb ${V.bqp===+cur.answer?'good':''}" dir="auto">${V.bqp===+cur.answer?'أحسنت. ':'قريبة. '}${esc(cur.why||'')}</div><button class="btn" data-a="bqnext">${q<Q.length-1?'السؤال التالي':'النتيجة'}</button>`:''}`}
function bqOpen(){const b=book();V.bq=bookQuiz(b);V.bqi=0;V.bqs=0;V.bqp=null;if(!V.bq.length)return;fpop('اختبار الكتاب',`<div id="bqb">${bqHTML()}</div>`,'bqpop')}
function bqPaint(){const el=$('#bqb');if(el)el.innerHTML=bqHTML()}
async function drawStory(g,L,q,id,W,H,ff,ld){const V2=window.SQV||'b';const wrapT=(t,font,max)=>{g.font=font;const ws=t.split(/\s+/),ls=[];let c='';for(const w of ws){const x=c?c+' '+w:w;if(g.measureText(x).width>max&&c){ls.push(c);c=w}else c=x}if(c)ls.push(c);return ls};
 g.direction='rtl';
 // book chip
 const SQ=H<1500;const cw=SQ?760:820,ch=SQ?180:220,cx=(W-cw)/2,cy=SQ?60:290;g.save();g.fillStyle=V2==='b'?'rgba(255,255,255,.12)':'rgba(255,255,255,.14)';g.beginPath();g.roundRect(cx,cy,cw,ch,40);g.fill();g.strokeStyle='rgba(255,255,255,.22)';g.lineWidth=2;g.stroke();g.restore();
 const cvw=SQ?94:120;await drawCoverC(g,id,cx+cw-26-cvw,cy+(ch-cvw*1.5)/2,cvw,cvw*1.5,ld);
 g.textAlign='right';g.fillStyle='#fff';const tfs=SQ?44:52;let tl=wrapT(L.title,`800 ${tfs}px Rubik, ${ff}`,cw-230);if(tl.length>2)tl=tl.slice(0,2);const TX=cx+cw-(SQ?150:180);const ty=cy+(tl.length>1?(SQ?66:82):(SQ?84:100));tl.forEach((l,k)=>g.fillText(l,TX,ty+k*(tfs+6)));
 g.font=`500 ${SQ?28:32}px Rubik, ${ff}`;g.fillStyle='#F7D57A';g.fillText(L.author||'',TX,ty+tl.length*(tfs+6)+(SQ?4:12));
 // quote card
 const qx=90,qw=W-180;let fs=SQ?62:76,ls;do{ls=wrapT(q,`700 ${fs}px Amiri, ${ff}`,qw-(V2==='b'?260:180));fs-=4}while(ls.length>(SQ?4:6)&&fs>40);fs+=4;const lh=fs*1.55,tot=ls.length*lh;
 const NOTE=window.__SHNOTE||'';let nls=[],nfs=SQ?30:38;if(NOTE){do{nls=wrapT(NOTE,`500 ${nfs}px ${ff}`,qw-(V2==='b'?280:200));nfs-=2}while(nls.length>(SQ?2:4)&&nfs>24);nfs+=2;if(nls.length>(SQ?2:4)){nls=nls.slice(0,SQ?2:4);nls[nls.length-1]+='…'}}const nH=NOTE?(SQ?60:90)+nls.length*nfs*1.5:0;
 const qtop=SQ?275:cy+ch+60,qbot=SQ?H-125:H-480;const qh=SQ?Math.min(qbot-qtop,Math.max(470,175+tot+150+nH)):Math.min(qbot-qtop,Math.max(600,250+tot+190+nH)),qy=Math.round(qtop+((qbot)-qtop-qh)/2);
 if(V2==='b'){g.save();g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=50;g.shadowOffsetY=20;g.fillStyle='#FBF7EE';g.beginPath();g.roundRect(qx,qy,qw,qh,44);g.fill();g.restore();
  g.save();g.beginPath();g.roundRect(qx,qy,qw,qh,44);g.clip();g.strokeStyle='rgba(106,74,240,.10)';g.lineWidth=2;for(let y=qy+150;y<qy+qh-40;y+=86){g.beginPath();g.moveTo(qx,y);g.lineTo(qx+qw,y);g.stroke()}g.restore();
  g.fillStyle='#E9B949';g.fillRect(qx+qw-110,qy,6,qh);}
 else{g.save();g.fillStyle='rgba(255,255,255,.10)';g.beginPath();g.roundRect(qx,qy,qw,qh,44);g.fill();g.strokeStyle='rgba(233,185,73,.55)';g.lineWidth=3;g.stroke();g.restore()}
 g.textAlign='center';g.fillStyle='#E9B949';g.font=`700 ${SQ?170:240}px Georgia,serif`;g.fillText('“',W/2,qy+(SQ?165:230));
 const ty0=SQ?qy+175+((qh-175-150-nH)-tot)/2+fs*.8:qy+250+fs*.8;g.fillStyle=V2==='b'?'#1E1440':'#fff';g.font=`700 ${fs}px Amiri, ${ff}`;const mx=V2==='b'?W/2-30:W/2;ls.forEach((l,k)=>g.fillText(l,mx,ty0+k*lh));
 const uy=ty0+(ls.length-1)*lh+60;g.fillStyle='#E9B949';g.fillRect(mx-60,uy,120,6);
 g.font=`500 34px ${ff}`;g.fillStyle=V2==='b'?'rgba(30,20,64,.6)':'rgba(255,255,255,.75)';g.fillText(`من أفكار «${L.title}»`,mx,uy+70);
 if(NOTE){let ny=uy+70+(SQ?44:60);g.strokeStyle=V2==='b'?'rgba(106,74,240,.25)':'rgba(255,255,255,.3)';g.lineWidth=2;g.setLineDash([10,10]);g.beginPath();g.moveTo(qx+70,ny-(SQ?26:34));g.lineTo(qx+qw-140,ny-(SQ?26:34));g.stroke();g.setLineDash([]);g.textAlign='right';const NX=qx+qw-140;g.fillStyle=V2==='b'?'#6A4AF0':'#F7D57A';g.font=`700 ${SQ?26:32}px ${ff}`;g.fillText('ملاحظتي',NX,ny+(SQ?6:10));ny+=SQ?40:56;g.fillStyle=V2==='b'?'#3B2F63':'#fff';g.font=`500 ${nfs}px ${ff}`;nls.forEach((l,k)=>g.fillText(l,NX,ny+k*nfs*1.5));g.textAlign='center'}
 // footer
 const ic=await ld('icons/icon.svg');const s=SQ?60:80,yy=SQ?H-95:H-445;const ix=SQ?W/2+40:W/2-s/2;if(ic){g.save();g.beginPath();g.roundRect(ix,yy,s,s,s*.24);g.clip();g.drawImage(ic,ix,yy,s,s);g.restore()}
 if(SQ){g.textAlign='right';g.fillStyle='#fff';g.font=`700 40px ${ff}`;g.fillText('هامش',W/2+20,H-52)}else{g.textAlign='center';g.fillStyle='#fff';g.font=`700 48px ${ff}`;g.fillText('هامش',W/2,H-310);g.fillStyle='rgba(255,255,255,.7)';g.font=`400 30px ${ff}`;g.fillText('كل كتاب يصبح رحلة قصيرة',W/2,H-265)}
}
const SHAPPS=[['wa','واتساب','<path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9 9.5c.3 2 1.9 3.9 4.5 4.6l1.2-1.2 1.8.8"/>',t=>'https://wa.me/?text='+encodeURIComponent(t)],['tg','تيليغرام','<path d="M21 4L3 11l6 2 2 6 3-4 5 4z"/><path d="M9 13l8-6"/>',t=>'https://t.me/share/url?url='+encodeURIComponent(location.origin+location.pathname)+'&text='+encodeURIComponent(t)],['fb','فيسبوك','<path d="M14 21v-8h3l.5-3H14V8.5c0-1 .4-1.5 1.6-1.5H18V4.2A20 20 0 0 0 15.3 4C12.8 4 11 5.5 11 8.2V10H8v3h3v8"/>',t=>'https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(location.origin+location.pathname)+'&quote='+encodeURIComponent(t)],['x','X','<path d="M4 4l16 16M20 4L4 20"/>',t=>'https://twitter.com/intent/tweet?text='+encodeURIComponent(t)]];
function shText(){const x=window.__SHLAST;return x?`«${x.q}»\n— من «${x.L.title}» على هامش\n${location.origin+location.pathname}`:''}
function shareOut(){const x=window.__SHLAST;if(!x)return;const u=URL.createObjectURL(x.blob);const hasN=!!window.__SHNOTEALL;
 fpop(x.fmt==='story'?'شارك كستوري':'شارك كبوست',`<div class="shp ${x.fmt}"><img src="${u}" alt=""></div>${hasN?`<button class="opt shn ${window.__SHNOTE?'on':''}" data-a="shnote"><span class="dot"></span><span class="tx"><b>أضف ملاحظتي</b><small>تظهر ملاحظتك تحت الاقتباس</small></span></button>`:''}<button class="btn shgo" data-a="shimg">${SHI} شارك الصورة · كل التطبيقات</button><div class="shapps">${SHAPPS.map(([k,n,ic])=>`<button data-a="shapp" data-k="${k}"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ic}</svg></span><small>${n}</small></button>`).join('')}<button data-a="shsave"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg></span><small>حفظ</small></button><button data-a="shcopy"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M8 8h11v12H8z"/><path d="M5 16V4h11"/></svg></span><small>نسخ النص</small></button></div><p class="mute sm shhint">لإنستغرام وتيك توك: اختر «شارك الصورة» أو احفظها ثم انشرها من التطبيق.</p>`,'shpop')}
async function shareQuote(fmt,id,k,txt,note){window.__SHNOTE=note||'';window.__SHARGS=[fmt,id,k,txt];const L=LIBS.find(x=>x.id===id)||S.books.find(x=>x.id===id);if(!L)return;const q=txt||(QUOTES[id]||[L.one])[k]||L.one;
 const W=1080,H=fmt==='story'?1920:1080;const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');const [c1,c2]=coverCol(L.title);
 const gr=g.createLinearGradient(0,0,W*0.4,H);gr.addColorStop(0,c1);gr.addColorStop(1,c2);g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.fillStyle='rgba(255,255,255,.06)';g.beginPath();g.arc(W*0.85,H*0.12,W*0.35,0,7);g.fill();g.beginPath();g.arc(W*0.1,H*0.9,W*0.3,0,7);g.fill();
 const ff=getComputedStyle(document.body).fontFamily;const rtl=/[؀-ۿ]/.test(q);g.direction=rtl?'rtl':'ltr';g.textAlign=rtl?'right':'left';const X=rtl?W-110:110;
 const ld=src=>new Promise(r=>{const im=new Image();im.onload=()=>r(im);im.onerror=()=>r(null);im.src=src});
 if(UX('share')&&window.COVERART&&COVERART[id]){await drawStory(g,L,q,id,W,H,ff,ld)}else{
 const S2=UX('share');const CB=S2&&window.COVERART&&COVERART[id]?(fmt==='story'?{x:(W-480)/2,y:120,w:480,h:720}:{x:rtl?90:W-90-360,y:(H-540)/2-40,w:360,h:540}):null;
 if(CB){await drawCoverC(g,id,CB.x,CB.y,CB.w,CB.h,ld)}
 const TW=CB&&fmt!=='story'?W-180-CB.w-60:W-220;const PX=CB&&fmt!=='story'?(rtl?W-90:90):X;
 g.fillStyle='#E9B949';g.font=`700 ${fmt==='story'?260:200}px Georgia,serif`;g.fillText('“',PX,CB?(fmt==='story'?1010:300):fmt==='story'?620:330);
 let fs=CB?(fmt==='story'?66:52):fmt==='story'?84:70;g.fillStyle='#fff';const wrap=()=>{g.font=`700 ${fs}px ${ff}`;const words=q.split(/\s+/),lines=[];let cur='';for(const w of words){const t=cur?cur+' '+w:w;if(g.measureText(t).width>TW&&cur){lines.push(cur);cur=w}else cur=t}if(cur)lines.push(cur);return lines};
 let lines=wrap();while(lines.length>(CB?(fmt==='story'?5:7):fmt==='story'?8:6)&&fs>(CB?36:44)){fs-=6;lines=wrap()}
 const lh=fs*1.6,top=(CB?(fmt==='story'?1080:380):fmt==='story'?720:420);lines.forEach((l,k)=>g.fillText(l,PX,top+k*lh));
 const by=top+lines.length*lh+40;g.fillStyle='#E9B949';g.fillRect(rtl?PX-120:PX,by,120,6);g.fillStyle='rgba(255,255,255,.85)';g.font=`500 ${fmt==='story'?40:CB?28:34}px ${ff}`;g.fillText(CB&&fmt!=='story'?`«${L.title}»`:`من أفكار «${L.title}» · ${L.author}`,PX,by+(CB&&fmt!=='story'?56:70));
 g.textAlign='center';g.direction='rtl';if(UX('share')){const ic=await ld('icons/icon.svg');const s=fmt==='story'?96:64,yy=H-(fmt==='story'?300:CB?215:190);if(ic){g.save();g.beginPath();g.roundRect(W/2-s/2,yy,s,s,s*.24);g.clip();g.drawImage(ic,W/2-s/2,yy,s,s);g.restore()}}g.fillStyle='#fff';g.font=`700 ${fmt==='story'?48:40}px ${ff}`;g.fillText('هامش',W/2,H-(fmt==='story'?150:80));g.fillStyle='rgba(255,255,255,.7)';g.font=`400 ${fmt==='story'?32:26}px ${ff}`;g.fillText('كل كتاب يصبح رحلة قصيرة',W/2,H-(fmt==='story'?95:40));
 }
 const blob=await new Promise(r=>cv.toBlob(r,'image/png'));window.__SHLAST={blob,fmt,q,L};return shareOut()}

let tx0=null,ty0=null,drag=false;
const dslide=()=>$('#deck .slide');
document.addEventListener('touchstart',e=>{if(!e.target.closest('#deck'))return;tx0=e.touches[0].clientX;ty0=e.touches[0].clientY;drag=false;const sl=dslide();if(sl){sl.style.transition='none';sl.style.animation='none'}},{passive:true});
document.addEventListener('touchmove',e=>{if(tx0===null)return;const dx=e.touches[0].clientX-tx0,dy=e.touches[0].clientY-ty0;if(!drag&&Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy))drag=true;if(!drag)return;const sl=dslide();if(!sl)return;const sto=$('#deck').classList.contains('sto');
 if(sto){const a=Math.max(-75,Math.min(75,dx/4));sl.style.transformOrigin=dx>0?'left center':'right center';sl.style.transform=`perspective(1400px) rotateY(${a}deg)`;sl.style.boxShadow=`${-dx/12}px 10px 40px rgba(0,0,0,${Math.min(.35,Math.abs(dx)/600)})`}
 else sl.style.transform=`translateX(${dx}px) rotate(${dx/22}deg)`},{passive:true});
document.addEventListener('touchend',e=>{if(tx0===null)return;const dx=e.changedTouches[0].clientX-tx0,dy=e.changedTouches[0].clientY-ty0;tx0=null;const sl=dslide();const sto=$('#deck')?.classList.contains('sto');
 const go=drag&&Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.2;
 if(sl){sl.style.transition='transform .28s cubic-bezier(.2,.8,.3,1), box-shadow .28s';if(go){sl.style.transform=sto?`perspective(1400px) rotateY(${dx>0?100:-100}deg)`:`translateX(${dx>0?520:-520}px) rotate(${dx>0?14:-14}deg)`}else{sl.style.transform='';sl.style.boxShadow=''}}
 if(go){V.swiped=Date.now();V.pdir=dx>0?1:-1;setTimeout(()=>{if(dx>0)A.snext();else A.sprev()},sl?200:0)}else if(drag)V.swiped=Date.now();drag=false},{passive:true});
document.addEventListener('keydown',e=>{if(V.name!=='item'||$('#sh')||/input|textarea/i.test(e.target.tagName))return;if(e.key==='ArrowLeft')A.snext();else if(e.key==='ArrowRight')A.sprev()});

/* ---------- sheets ---------- */
function sheet(title,html){closeSheet();const d=document.createElement('div');d.className='sheet-bg';d.id='sh';d.innerHTML=`<div class="sheet" role="dialog" aria-label="${esc(title)}"><div class="grab"></div><div class="hd"><h2>${esc(title)}</h2><button class="x" data-a="close" aria-label="إغلاق">${IC.x}</button></div><div id="shb">${html}</div></div>`;d.addEventListener('click',e=>{if(e.target===d)closeSheet()});$('#app').appendChild(d)}
function closeSheet(){$('#sh')?.remove()}
const shb=h=>{const x=$('#shb');if(x)x.innerHTML=h};
function toast(t){$('.toast')?.remove();const d=document.createElement('div');d.className='toast';d.textContent=t;$('#app').appendChild(d);setTimeout(()=>d.remove(),2600)}
let chat=[];
function fbHTML(){return `<p class="mute sm">هامش في مرحلة التجربة. كل ملاحظة نقرؤها بأنفسنا ونحسّن بها التطبيق.</p>${optList('fbk',[['idea','اقتراح أو فكرة'],['bug','مشكلة أو خطأ'],['like','شيء أعجبني'],['book','كتاب أريده في المكتبة']],V.fbk)}<textarea id="fbt" rows="4" placeholder="اكتب هنا…" style="width:100%;margin-top:12px;border-radius:14px;border:1px solid var(--line);padding:12px;font:inherit;background:var(--card);color:var(--ink)"></textarea><div class="fbsh"><label class="fbadd"><input type="file" id="fbf" accept="image/*" multiple hidden><span><svg class="ui" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/></svg></span><b>أرفق صور شاشة</b><small>حتى 3 صور، تساعدنا نفهم المشكلة</small></label><div id="fbth" class="fbth">${fbThumbs()}</div></div><button class="btn" data-a="fbsend" style="margin-top:12px">أرسل</button>`}
function fbThumbs(){return (V.fbimg||[]).map((u,n)=>`<span class="fbt"><img src="${u}" alt=""><button data-a="fbrm" data-k="${n}" aria-label="حذف">${IC.x}</button></span>`).join('')}
function shrinkImg(file){return new Promise(r=>{const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,900/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);r(c.toDataURL('image/jpeg',.72))};im.onerror=()=>r(null);im.src=fr.result};fr.readAsDataURL(file)})}
document.addEventListener('change',async e=>{if(e.target.id!=='fbf')return;V.fbimg=V.fbimg||[];for(const f of [...e.target.files].slice(0,3-V.fbimg.length)){const u=await shrinkImg(f);if(u)V.fbimg.push(u)}e.target.value='';const t=$('#fbth');if(t)t.innerHTML=fbThumbs()});
function chatHTML(b){return `${chat.length?'':`<p class="mute sm">${b.type==='story'?'اسأل عن الشخصيات أو الأحداث أو معنى أي شيء. الجواب يبقى في حدود ما قرأته فقط.':'اسأل عن أي فكرة في الكتاب، أو كيف تطبّقها.'}</p>`}${chat.map(m=>`<div class="msg ${m.me?'me':'ai'}" dir="auto">${esc(m.t)}${m.ref?`<small>${esc(m.ref)}</small>`:''}</div>`).join('')}<div class="inrow"><textarea id="q" rows="2" placeholder="اكتب سؤالك…"></textarea><button class="send" data-a="sendq" aria-label="أرسل">${IC.send}</button></div>`}
const SUNI='<svg class="ui" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',MOONI='<svg class="ui" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
function applyTheme(){const t=S.set.theme;if(t)document.documentElement.dataset.theme=t;else delete document.documentElement.dataset.theme;const m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='dark'?'#0F1412':'#F7F5F0'}
const optList=(a,items,cur)=>`<div class="list">${items.map(x=>`<button class="opt ${cur===x[0]?'on':''}" data-a="${a}" data-k="${x[0]}"><span class="dot"></span><span class="tx"><b>${x[1]}</b>${x[2]?`<small>${x[2]}</small>`:''}</span></button>`).join('')}</div>`;
function stopSpeak(){if(speaking){try{TTS?.stop()}catch(e){}try{speechSynthesis.cancel()}catch(e){}speaking=false}}

/* ---------- actions ---------- */
const A={
 ptype(e){pending.type=e.dataset.k;render()},
 pdepth(e){pending.depth=e.dataset.k;S.set.depth=e.dataset.k;save();closeSheet();render()},
 plang(e){pending.lang=e.dataset.k;S.set.lang=e.dataset.k;save();closeSheet();render()},
 dd(){sheet('العمق',optList('pdepth',DEPTHS,pending.depth))},
 dl(){sheet('لغة الشرح',optList('plang',LANGS,pending.lang))},
 more(){const b=book(),s=b.sections[b.list[V.i].part];sheet('أدوات',`<div class="grp">${hasSrc(b)?`<button class="gr" data-a="orig"><span class="gi">${IC.doc}</span><span class="tx">المقطع الأصلي</span><span class="gv">${!isIdea(b)&&s?.pg?`ص ${s.pg[0]}–${s.pg[1]}`:''}</span><span class="ch">${IC.chev}</span></button>`:`<button class="gr" data-a="linksrc"><span class="gi">${IC.doc}</span><span class="tx">عندك الكتاب؟<small>اربطه لترى المقطع الأصلي</small></span><span class="ch">${IC.chev}</span></button>`}<button class="gr" data-a="smode"><span class="gi">${IC.cards}</span><span class="tx">طريقة القراءة</span><span class="gv">${S.set.mode==='full'?'نص كامل':'بطاقات'}</span><span class="ch">${IC.chev}</span></button><button class="gr" data-a="depth"><span class="gi">${IC.cap}</span><span class="tx">العمق</span><span class="gv">${depthOf(b.depth)[1]}</span><span class="ch">${IC.chev}</span></button><button class="gr" data-a="sf"><span class="gi" style="font-weight:700">Aa</span><span class="tx">حجم الخط</span><span class="gv"></span><span class="ch">${IC.chev}</span></button>${b.engine!=='free'?`<button class="gr" data-a="report"><span class="gi">${U.spark}</span><span class="tx">أبلغ عن مشكلة<small>بعد المراجعة: الكتاب + كتاب زائد</small></span><span class="gv">${b.reported?'تم ✓':''}</span><span class="ch">${IC.chev}</span></button>`:''}</div>`)},
 report(){const b=book();if(b.reported){toast('أبلغت عن هذا الكتاب سابقا، شكرا لك');return}sheet('ما المشكلة؟',`<p class="mute sm">رأيك يحسّن هامش. نراجع كل بلاغ بأنفسنا، وإذا تأكّدنا من المشكلة نرجع لك رصيد هذا الكتاب + كتابا زائدا.</p>${optList('reportok',[['wrong','معلومات غير موجودة في الكتاب أو خاطئة'],['missing','أجزاء مهمة ناقصة'],['lang','اللغة أو الأسلوب سيئ'],['other','مشكلة أخرى']],'')}`)},
 reportok(e){const b=book();if(b.reported)return;b.reported={why:e.dataset.k,i:V.i,at:Date.now(),status:'pending'};G.reports=G.reports||[];G.reports.push({id:b.id,title:b.title,why:e.dataset.k,i:V.i,at:Date.now(),status:'pending'});save();closeSheet();toast('شكرا! سنراجع البلاغ ونخبرك بالنتيجة')},
 unl(){unlockSheet(book())},
 unlock(e){const b=book();if(!b)return;if(e.dataset.k==='quota'&&(S.used||0)<quota())S.used=(S.used||0)+1;else if(e.dataset.k==='credit'&&(G.credits||0)>0)G.credits--;else{toast('لا يوجد رصيد كاف');return}b.preview=false;if(b.lib)b.unlocked=true;save();closeSheet();toast('الكتاب مفتوح كاملا الآن ✓');render()},
 async invite(){const code=G.code||(G.code=Math.random().toString(36).slice(2,8));save();const url=location.origin+location.pathname+'?ref='+code;const text='جرّب هامش: يحوّل أي كتاب إلى رحلة قصة أو دورة قصيرة. بهذا الرابط تحصل على كتاب مجاني:';try{if(navigator.share){await navigator.share({title:'هامش',text,url});return}}catch(e){return}try{await navigator.clipboard.writeText(text+' '+url);toast('نُسخ رابط الدعوة ✓')}catch(e){toast(url)}},
 async sharefin(){const b=book();const days=Object.keys(G.days).length;const text=`أكملت «${b.title}» على هامش 🎉 ${b.list.length} ${b.type==='story'?'مشاهد':'دروس'}، ${G.xp} نقطة.`;try{if(navigator.share){await navigator.share({title:'هامش',text,url:location.origin+location.pathname});return}}catch(e){return}try{await navigator.clipboard.writeText(text);toast('نُسخ ✓ ألصقه في الستوري')}catch(e){toast(text)}},

 snext(){if(V.name!=='item')return;if(V.swiped&&Date.now()-V.swiped<350&&event?.type==='click')return;const b=book();const j=b.items[`${V.i}|${b.depth}|${b.lang}`];if(!j)return;const n=slidesOf(b,j,V.i).length;if((V.c||0)<n-1){stopSpeak();V.c=(V.c||0)+1;rerenderItem();$('#scr').scrollTop=0}},
 sprev(){if(V.name!=='item'||!(V.c>0))return;stopSpeak();V.c--;V.cb=true;rerenderItem();$('#scr').scrollTop=0},
 bopts(){const b=book();const r=(a,ic,t,v,sm)=>`<button class="gr" data-a="${a}"><span class="gi">${ic}</span><span class="tx">${t}${sm?`<small>${sm}</small>`:''}</span><span class="gv">${v||''}</span><span class="ch">${IC.chev}</span></button>`;
  sheet('خيارات الكتاب',`<div class="gt">القراءة</div><div class="grp">${r('depth',IC.cap,'العمق',depthOf(b.depth)[1])}${r('smode',IC.cards,'طريقة القراءة',S.set.mode==='full'?'نص كامل':'بطاقات')}${r('sf',`<span style="font-weight:700">Aa</span>`,'حجم الخط',{17:'صغير',18:'عادي',20:'كبير',22:'كبير جدا'}[S.set.fs]||'عادي')}</div>
  <div class="gt">الكتاب</div><div class="grp">${isIdea(b)?r('linksrc',IC.doc,'نسختك من الكتاب',hasSrc(b)?'مربوطة ✓':'غير مربوطة','لترى المقطع الأصلي'):''}${b.type==='story'?'':r('cards',IC.cards,'بطاقات المراجعة',b.cards.length+' بطاقة')}${r('askb',IC.chat,'اسأل الكتاب','')}${!b.lib&&b.engine!=='free'?r('report',U.spark,'أبلغ عن مشكلة','','بعد المراجعة: الكتاب + كتاب زائد'):''}</div>
  <div class="grp" style="margin-top:14px"><button class="gr" data-a="del" style="color:var(--bad)"><span class="gi" style="color:var(--bad)">${IC.trash}</span><span class="tx">احذف الكتاب</span><span class="gv"></span></button></div>`)},
 smode(){sheet('طريقة القراءة',optList('setmode',[['cards','بطاقات قصيرة','فكرة واحدة في كل شاشة، بحال القصص'],['full','نص كامل','كل الدرس في صفحة واحدة']],S.set.mode==='full'?'full':'cards'))},
 setmode(e){S.set.mode=e.dataset.k;save();closeSheet();if(V.name==='item'){V.c=0;rerenderItem()}else{const y=$('#scr').scrollTop;render();$('#scr').scrollTop=y}},
 store(){V={name:'store'};render()},
 lib(){V={name:'lib'};render()},
 libsec(){V={name:'lib',lk:LASTCAT};render()},
 libv(e){const L=LIBS.find(x=>x.id===e.dataset.id);if(!L)return;closeSheet();V={name:'libp',id:L.id,from:V.name==='libp'?V.from:V.name};render();$('#scr').scrollTop=0},
 mine(){V={name:'mine',from:TABS.includes(V.name)?V.name:'me'};render()},
 lpback2(){V={name:V.from||'me'};render()},
 catsub(e){V.sub=e.dataset.k;render()},
 catv(e){V={name:'lib',lk:e.dataset.k,sub:''};LASTCAT=e.dataset.k;render()},
 lktab(e){V.lk=e.dataset.k;V.sub='';V.q='';if(CATS.some(c=>c.k===V.lk))LASTCAT=V.lk;render();const f=$('.shs');if(f)f.scrollTop=0},
 lhome(){V={name:'lib'};render()},
 lsub(e){V.sub=e.dataset.s;render()},
 lqx(){V.q='';render();$('#lq')?.focus()},
 retaste(){V={name:'onb',st:2,re:1,tp:null,tc:myCats()};render()},
 catsubv(e){V={name:'lib',lk:e.dataset.k,sub:e.dataset.s};LASTCAT=e.dataset.k;render()},

 libk(e){S.set.libk=e.dataset.k;save();const y=$('#scr').scrollTop;render();$('#scr').scrollTop=y},
 lpback(){V={name:V.from&&VIEWS[V.from]&&V.from!=='book'?V.from:'home'};render()},
 addlib(e){const b=addLib(e.dataset.id);if(!b)return;closeSheet();chat=[];V={name:'book',id:b.id};render()},
 linksrc(){const b=book();sheet('اربط نسختك من الكتاب',`<p class="mute sm">هذا ملخّص بأسلوب هامش. إن كان عندك الكتاب، اربطه لترى المقطع الأصلي في كل درس. الملف يبقى في هاتفك ولا يُرفع لأي مكان.</p><div class="grp"><button class="gr" data-a="pick2"><span class="gi">${IC.up}</span><span class="tx">ارفع ملف الكتاب<small>PDF · EPUB · TXT</small></span><span class="gv">${b.mine?esc(b.mine.name):''}</span><span class="ch">${IC.chev}</span></button></div><p class="mute sm" style="margin:14px 0 0">أو ضع رابط الكتاب (متجر، Google Books، مكتبتك…)</p><input class="urlin" id="lurl" type="url" placeholder="https://" value="${esc(b.link||'')}"><button class="btn" data-a="savelink">احفظ الرابط</button>${b.mine||b.link?`<button class="btn line" style="margin-top:8px" data-a="unlink">ألغِ الربط</button>`:''}`)},
 pick2(){$('#file2').click()},
 savelink(){const b=book();const u=($('#lurl')?.value||'').trim();if(!/^https?:\/\/\S+\.\S+/.test(u)){toast('اكتب رابطا صحيحا يبدأ بـ https://');return}b.link=u;save();closeSheet();toast('حُفظ الرابط ✓');render()},
 unlink(){const b=book();b.link='';b.mine=null;delete MINE[b.id];try{localStorage.removeItem('midad.mine.'+b.id)}catch(e){}save();closeSheet();toast('أُلغي الربط');render()},

 story(e){const L=LIBS.find(x=>x.id===e.dataset.id);if(!L)return;G.seen=G.seen||{};G.seen[L.id]=1;save();V.story={id:L.id,k:0};storyRender()},
 stnext(){const st=V.story;if(!st)return;const n=storySlides(st.id).length;if(st.k<n-1){st.k++;storyRender()}},
 stprev(){const st=V.story;if(st&&st.k>0){st.k--;storyRender()}},
 stclose(){$('#story')?.remove();V.story=null;if(V.name==='home'){const y=$('#scr').scrollTop;render();$('#scr').scrollTop=y}},
 stgo(){const id=V.story?.id;$('#story')?.remove();V.story=null;const b=addLib(id);if(b){chat=[];V={name:'book',id:b.id};render()}},

 pickui(e){const was=S.set.ui;S.set.ui=e.dataset.k;if(V.name==='onb'){G.obst=V.st||0;save()}if(was!==e.dataset.k){if(!S.set.lang||V.name==='onb')S.set.lang=e.dataset.k;save();location.reload();return}if(!S.set.lang||V.name==='onb')S.set.lang=e.dataset.k;save();if($('#sh'))closeSheet();applyLang();render()},
 sadult(){sheet('كتب للكبار (+18)',optList('pickadult',[['0','مخفية','لا تظهر الكتب الموجّهة للكبار فقط'],['1','تظهر','أؤكد أن عمري 18 سنة أو أكثر']],S.set.adult?'1':'0'))},
 pickadult(e){S.set.adult=e.dataset.k==='1';save();closeSheet();location.reload()},
 ssoft(){sheet('المشاهد الجنسية',optList('picksoft',[['1','مخفّفة','نختصرها أو نلمّح إليها فقط في الملخصات'],['0','كما في الكتاب','نحكيها كما هي في الكتاب، بلا تفاصيل فاضحة']],S.set.soft===false?'0':'1'))},
 picksoft(e){S.set.soft=e.dataset.k==='1';save();closeSheet();render()},
 sui(){sheet('لغة التطبيق',optList('pickui',UILANGS,S.set.ui||'ar').replace(/<span class="tx">/g,'<span class="tx" data-notr>'))},
 qshare(e){window.__SHNOTEALL='';shareQuote(e.dataset.f,e.dataset.id,+e.dataset.k)},
 build(){build()},
 nextq(){const j=book().items[`${V.i}|${book().depth}|${book().lang}`];if(V.q>=j.quiz.length-1){V.q=0;V.pick=null;closeSheet();V.sh=null;toast(`أنهيت الاختبار · ${V.qd||0} من ${j.quiz.length} صحيحة`);rerenderItem();return}V.q++;V.pick=null;refreshAct()},
 oquiz(){V.sh='quiz';V.q=0;V.pick=null;V.qd=0;sheet('اختبر نفسك',quizHTML())},
 expick(e){const b=book();G.ex=G.ex||{};G.ex[`${b.id}|${V.i}`]={pick:+e.dataset.k};save();refreshAct()},
 exre(){const b=book();delete G.ex[`${b.id}|${V.i}`];V.exa='';V.exfb='';save();refreshAct()},
 oex(){V.sh='ex';sheet('تمرين اليوم',exHTML())},
 async exfb(){const b=book(),j=b.items[`${V.i}|${b.depth}|${b.lang}`];const a=$('#ex').value.trim();if(!a){toast('اكتب ما حدث أولا');return}V.exa=a;const key=`${b.id}|${V.i}`;G.ex=G.ex||{};const st=G.ex[key]||{pick:-1};const first=!st.a;st.a=a;G.ex[key]=st;if(first){G.xp+=10;checkBadges();toast('+10 نقاط على التطبيق')}save();const task=st.pick>=0?exOpts(j)[st.pick]:'an action of their own choice from the lesson';
  if(b.engine==='free'){V.exfb='أحسنت على التطبيق! الكتابة عن النتيجة تثبّت العادة. مع Claude ستحصل على تعليق شخصي وخطوة للغد.';refreshAct();return}V.exfb='Claude يقرأ نتيجتك…';refreshAct();
  try{V.exfb=await ask(`A learner of the book "${b.title}" (lesson: "${b.list[V.i].title}") chose this practice: "${task}". They report what they did and the result: "${a}". Reply warmly in 2 to 4 sentences: acknowledge the result, link it to an idea from the book, and give ONE concrete next step for tomorrow. Write in ${langOf(b.lang)[2]}. Output only the reply.`,{tier:'quick',json:false})}catch(err){V.exfb=errText(err)}refreshAct()},
 orig(){const b=book(),it=b.list[V.i],s=b.sections[it.part];
  if(isIdea(b)){if(!hasSrc(b)){A.linksrc();return}const f=b.mine?findMine(b,it.part):null;
   if(f){sheet('من نسختك',`<p class="mute sm">أقرب مقطع لهذا الدرس في «${esc(b.mine.name)}»${f.pg?` · الصفحة ${f.pg}`:''}. البحث تلقائي، قد لا يكون دقيقا تماما.</p><div class="card prose" dir="auto">${paras(f.t)}</div>${b.link?`<a class="btn line" href="${esc(b.link)}" target="_blank" rel="noopener">افتح الرابط</a>`:''}`);return}
   if(b.link){sheet('الكتاب الأصلي',`<p class="mute sm">${b.mine?'لم نجد مقطعا واضحا في ملفك لهذا الدرس. ':''}افتح كتابك من الرابط الذي حفظته.</p><a class="btn" href="${esc(b.link)}" target="_blank" rel="noopener">افتح الكتاب</a>`);return}
   sheet('من نسختك',`<p class="mute sm">لم نجد مقطعا واضحا لهذا الدرس في ملفك. جرّب ملفا آخر أو ضع رابط الكتاب.</p><button class="btn" data-a="linksrc">غيّر الملف أو الرابط</button>`);return}const raw=RAW[b.id]?.[it.part];const t=(raw||s.excerpt||'').slice(0,3000);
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
 rmind(){remindPop()},
 async rmcustom(){const v=$('#rmt')?.value;if(!v){toast('اختر الوقت أولا');return}await setRemind(v);A.tpclose();render()},
 async rmset(e){await setRemind(e.dataset.k||null);A.tpclose();render()},
 hl(){hlPop()},
 hlsave(){const b=book();const it=b.list[V.i]||{};G.notes=G.notes||[];G.notes.push({id:Date.now().toString(36),b:b.id,title:b.title,i:V.i,where:`${b.type==='story'?'المشهد':'الدرس'} ${V.i+1}: ${it.title||''}`,t:V.hlt,n:($('#hln')?.value||'').trim(),at:Date.now()});save();A.tpclose();toast('حُفظت في ملاحظاتي');const y=$('#scr').scrollTop;render();$('#scr').scrollTop=y},
 notes(){V={name:'notes'};render()},
 nshare(e){const n=(G.notes||[]).find(x=>x.id===e.dataset.id);if(n){window.__SHNOTEALL=n.n||'';shareQuote(e.dataset.f||'story',n.b,0,n.t,n.n||'')}},
 nopen(e){const n=(G.notes||[]).find(x=>x.id===e.dataset.id);if(!n)return;if(!S.books.find(x=>x.id===n.b))return;V={name:'item',id:n.b,i:n.i,loading:true};render()},
 ndel(e){G.notes=(G.notes||[]).filter(x=>x.id!==e.dataset.id);save();render()},
 bquiz(){bqOpen()},
 bqans(e){const cur=V.bq[V.bqi];V.bqp=+e.dataset.k;if(V.bqp===+cur.answer)V.bqs++;bqPaint()},
 bqnext(){V.bqi++;V.bqp=null;if(V.bqi>=V.bq.length&&V.bqs>=4){const b=book();G.mastered=G.mastered||{};G.mastered[b.id]=V.bqs;G.xp=(G.xp||0)+20;save()}bqPaint()},
 bqagain(){bqOpen()},
 mshare(e){G.shq=G.shq||{};G.shq[e.dataset.id]=1;save();shareQuote('story',e.dataset.id,0);render()},
 mrev(e){const b=S.books.find(x=>x.id===e.dataset.id);if(!b)return;V.id=b.id;G.rev=G.rev||{};G.rev[b.id]=Date.now();save();V.ci=0;V.cf=false;cardSheet(b)},
 flip(){V.cf=!V.cf;$('#fc')?.classList.toggle('f',V.cf)},
 cnext(){V.ci++;V.cf=false;cardSheet(book())},
 tab(e){V={name:e.dataset.tab};render()},
 add(){V={name:'add'};render()},
 pick(){$('#file').click()},
 gdrive(){drivePick()},
 mlclose(){mfile=null;A.tpclose()},
 mllink(){const m=mfile;if(!m)return;if($('#mauto')?.checked){G.autolink=1;save()}A.mlclose();linkLib(m.L,m.f)},
 mlopen(){const m=mfile;if(!m)return;if($('#mauto')?.checked){G.autolink=1;save()}A.mlclose();linkLib(m.L,null)},
 mlpick(e){const m=mfile;const L=LIBS.find(x=>x.id===e.dataset.id);if(!m||!L)return;A.mlclose();linkLib(L,m.f);toast(`ربطنا ملفك بـ«${L.title}»`)},
 mlnew(){const m=mfile;if(!m)return;A.mlclose();startFile(m.f)},
 slink(){sheet('الكتب الموجودة في هامش',optList('setlink',[['ask','اسألني كل مرة','حين يطابق ملفك كتابا في المكتبة'],['auto','اربط تلقائيا','نفتح ملخص هامش ونربط ملفك به']],G.autolink===0?'ask':'auto'))},
 setlink(e){G.autolink=e.dataset.k==='auto'?1:0;save();closeSheet();render()},
 demo(e){startDemo(e.dataset.k)},
 open(e){V={name:'book',id:e.dataset.id};chat=[];render()},
 home(){V={name:'home'};render()},
 book(){stopSpeak();V={name:'book',id:V.id};render()},
 item(e){const id=e.dataset.id||V.id;const i=+e.dataset.i;const b=S.books.find(x=>x.id===id);if(!b)return;if(isLockedPreview(b,i)){V.id=id;unlockSheet(b);return}if(b.type==='story'&&!b.done.includes(i)){const nx=b.list.findIndex((x,k)=>!b.done.includes(k));if(i>nx){toast('أكمل المشاهد السابقة حتى لا تُحرق عليك الأحداث');return}}stopSpeak();V={name:'item',id,i,loading:true,q:0,pick:null};render()},
 depth(){const b=book();sheet('العمق',`<p class="mute sm">إلى أي حد تريد التفاصيل؟ يُطبَّق على ${b.type==='story'?'المشاهد':'الدروس'} القادمة، وعلى الحالي إن كنت فيه.</p>${optList('setdepth',DEPTHS,b.depth)}`)},
 setdepth(e){const b=book();b.depth=e.dataset.k;save();closeSheet();if(V.name==='item'){V.loading=true;V.pick=null;V.q=0}render()},
 sf(){sheet('حجم الخط',optList('setfs',[['17','صغير'],['18','عادي'],['20','كبير'],['22','كبير جدا']],String(S.set.fs)))},
 sth(){sheet('المظهر',optList('setth',[['auto','تلقائي','حسب إعداد هاتفك'],['light','فاتح'],['dark','داكن','مريح للقراءة في الليل']],S.set.theme||'auto'))},
 setth(e){S.set.theme=e.dataset.k==='auto'?'':e.dataset.k;applyTheme();save();closeSheet();const s=$('#scr');const y=s.scrollTop;s.innerHTML=VIEWS[V.name]();s.scrollTop=y},
 setfs(e){S.set.fs=+e.dataset.k;save();closeSheet();const s=$('#scr');const y=s.scrollTop;s.innerHTML=VIEWS[V.name]();s.scrollTop=y},
 finish(){const b=book(),i=V.i;b.lastAt=Date.now();b.rcSeen=null;stopSpeak();const first=!b.done.includes(i);if(first){b.done.push(i);const td=today();G.ld=G.ld||{};G.ld[td]=(G.ld[td]||0)+1;if(b.done.length>=b.list.length){G.bd=G.bd||{};G.bd[td]=(G.bd[td]||0)+1}}let xp=0,nb=[],gift=false;if(first){xp=b.type==='story'?20:30;if(b.done.length>=b.list.length){xp+=50;b.fin=Date.now();if(!b.rewarded&&!b.lib&&b.engine!=='free'&&b.list.length>=5){b.rewarded=true;G.credits=(G.credits||0)+1;gift=true}}nb=award(b.list[i].minutes,xp)}save();V={name:'yay',id:b.id,i,xp,nb,gift};render()},
 gonext(){const b=book();if(isLockedPreview(b,V.i+1)){unlockSheet(b);return}V={name:'item',id:b.id,i:V.i+1,loading:true,q:0,pick:null};render()},
 ans(e){const b=book();V.pick=+e.dataset.k;const j=b.items[`${V.i}|${b.depth}|${b.lang}`];const cur=j.quiz[V.q||0];const key=`${b.id}|${V.i}|${V.q||0}`;if(V.pick===+cur.answer){V.qd=(V.qd||0)+1;G.ans=G.ans||{};if(!G.ans[key]){G.ans[key]=1;G.quiz++;G.xp+=5;const nb=checkBadges();save();toast(nb.length?`إنجاز جديد: ${nb[0][1]}`:'+5 نقاط')}}refreshAct()},
 sl(){sheet('لغة الشرح',optList('slang',LANGS,S.set.lang))},
 slang(e){S.set.lang=e.dataset.k;save();closeSheet();render()},
 sd(){sheet('العمق الافتراضي',optList('sdepth',DEPTHS,S.set.depth))},
 sdepth(e){S.set.depth=e.dataset.k;save();closeSheet();render()},
 se(){sheet('من يقرأ الكتاب',optList('eng2',[['claude','Claude · جودة عالية','يفهم ويعيد الحكي بلغتك'],['free','مجاني · داخل الهاتف','أهم الجمل من الكتاب، بلا تكلفة']],S.set.engine))},
 eng2(e){S.set.engine=e.dataset.k;save();closeSheet();render()},
 sg(){V.gtab=V.gtab||G.gt||'min';goalPop()},
 async shimg(){const x=window.__SHLAST;if(!x)return;const file=new File([x.blob],`hamish-${x.fmt}.png`,{type:'image/png'});try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file]});return}}catch(e){if(e&&e.name==='AbortError')return}A.shsave()},
 shsave(){const x=window.__SHLAST;if(!x)return;const u=URL.createObjectURL(x.blob);const a=document.createElement('a');a.href=u;a.download=`hamish-${x.fmt}.png`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast('حُفظت الصورة')},
 async shcopy(){try{await navigator.clipboard.writeText(shText());toast('نُسخ النص')}catch(e){toast('تعذّر النسخ')}},
 shapp(e){const a=SHAPPS.find(x=>x[0]===e.dataset.k);if(a)window.open(a[3](shText()),'_blank','noopener')},
 shnote(){const [f,id,k,t]=window.__SHARGS||[];shareQuote(f,id,k,t,window.__SHNOTE?'':window.__SHNOTEALL)},
 gtab(e){V.gtab=e.dataset.k;if(V.name==='onb'){render();return}goalPop()},
 gstage(e){const i=$('#gmin');if(i)i.value=e.dataset.k;document.querySelectorAll('.gst .opt').forEach(o=>o.classList.toggle('on',o===e));$('.gst')?.classList.remove('cmode')},
 gcus(e){if(e.classList.contains('on'))return;document.querySelectorAll('.gst .opt').forEach(o=>o.classList.toggle('on',o===e));$('.gst')?.classList.add('cmode')},
 gstep(e){const i=$('#gmin');if(!i)return;const t=V.gtab||'min',st=t==='min'?5:1,mx=t==='min'?240:t==='les'?30:5;let v=(+i.value||0)+(+e.dataset.k)*st;if(t==='min'&&+e.dataset.k>0&&v%5)v=Math.ceil(v/5)*5;v=Math.max(1,Math.min(mx,v));i.value=v},
 sgoal(e){const t=V.gtab||'min',v=+e.dataset.k;G.gt=t;if(t==='min')G.goal=v;else{G.gn=G.gn||{};G.gn[t]=v}save();A.tpclose();render()},
 sgcustom(){const t=V.gtab||'min',mx=t==='min'?240:t==='les'?30:5;const v=Math.round(+($('#gmin')?.value||0));if(!(v>=1&&v<=mx)){toast(`اكتب رقما بين 1 و${mx}`);return}G.gt=t;if(t==='min')G.goal=v;else{G.gn=G.gn||{};G.gn[t]=v}save();A.tpclose();render();toast(`هدفك اليوم: ${v} ${gU(t,v)}`)},

 fb(){V.fbk=V.fbk||'idea';sheet('رأيك يهمّنا',fbHTML())},
 fbk(e){V.fbk=e.dataset.k;const t=$('#fbt')?.value||'';shb(fbHTML());$('#fbt').value=t},
 fbrm(e){(V.fbimg||[]).splice(+e.dataset.k,1);const t=$('#fbth');if(t)t.innerHTML=fbThumbs()},
 fbsend(){const t=($('#fbt')?.value||'').trim();if(t.length<3){toast('اكتب ملاحظتك أولا');return}G.fb=G.fb||[];const first=!G.fb.length;G.fb.push({k:V.fbk,t,at:Date.now(),v:'proto',img:(V.fbimg||[]).slice(0,3)});V.fbimg=[];if(first)G.xp+=20;save();closeSheet();toast(first?'شكرا! وصلتنا ملاحظتك · +20 نقطة':'شكرا! وصلتنا ملاحظتك');if(V.name==='set'||V.name==='home')render()},
 about(){sheet('حول هامش',`<div class="card"><p>هامش يحوّل أي كتاب إلى رحلة قصيرة: رواية تعيشها في مشاهد دون حرق للأحداث، أو كتاب تعليمي يصبح دورة بدروس واختبارات.</p><p class="mute sm" style="margin:0">نسخة تجريبية · كتبك خاصة بك ولا تُشارَك مع أي أحد</p></div><div class="card"><h3>من صنعه؟</h3><p style="margin:0">صنعه مطوّر مغربي لأن عنده كتبا كثيرة لم يكملها. التطبيق ما زال في التجربة، ورأيك يصنع الفرق.</p></div>`)},
 donate(){sheet('شكرا على دعمك',donateHTML())},
 login(){signIn()},
 logout(){$('#pop')?.remove();signOut()},
 syncnow(){toast('أزامن…');sync().then(()=>{toast(syncState==='ok'?'تمت المزامنة':'تعذّرت المزامنة');A.acctp()})},
 acctp(){const st=syncState==='err'?'تعذّرت المزامنة، سنحاول مجددا':syncState==='busy'?'أزامن الآن…':'كتبك محفوظة ومتزامنة مع حسابك';fpop('حسابي',`<div class="apop"><span class="av">${esc(userName()[0]||'م')}</span><b>${esc(userName())}</b><small>${esc(USER?.email||'')}</small><p class="${syncState==='err'?'err':''}"><i class="sdot ${syncState==='err'?'err':''}"></i>${st}</p>${syncState==='err'&&window.SYNCERR?`<small class="aerr">${esc(window.SYNCERR)}</small>`:''}${syncState!=='ok'?`<button class="lk" data-a="syncnow">زامن الآن</button>`:''}</div><button class="btn ghost" data-a="logout" style="width:100%">تسجيل الخروج</button>`)},
 cpy(e){const v=e.dataset.v;(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(()=>toast('نُسخ ✓')).catch(()=>toast(v))},
 del(){const b=book();sheet('حذف الكتاب؟',`<p>«${esc(b.title)}» وتقدّمك سيُحذفان من هذا الجهاز.</p><button class="btn" style="background:var(--bad)" data-a="delok">نعم، احذفه</button><button class="btn line" data-a="close">لا، أبقِه</button>`)},
 delok(){S.books=S.books.filter(b=>b.id!==V.id);save();closeSheet();V={name:'lib'};render()},
 async ping(){toast('أتواصل مع Claude…');try{await ask('Reply with the single word OK.',{tier:'quick',json:false});S.ok=true;save();V.err=null;toast('Claude مربوط ✓ يمكنك رفع الكتاب الآن');render()}catch(e){S.ok=false;save();V.err=errText(e)+(e&&e.code==='not_granted'?' إذا رفضت سابقا، أغلق الصفحة وأعد فتحها.':'');render()}},
 eng(e){S.set.engine=e.dataset.k;save();V.err=null;render()},
 on(){const st=(V.st||0)+1;if(st===4&&USER){A.odone();return}V.st=st;G.obst=st;save();render()},
 onext(){A.on()},
 ortime(e){V.rt=e.dataset.k;render()},
 async onotif(){await setRemind(V.rt||'20:00');A.on()},
 ob(){if(V.name==='onb'&&V.st===2&&V.tp==='b'){V.tp=null;V.si=0;render();return}V.st=Math.max(0,(V.st||0)-1);G.obst=V.st;save();render()},
 othm(e){S.set.theme=e.dataset.k==='auto'?'':e.dataset.k;applyTheme();save();render()},
 async ormd(e){await setRemind(e.dataset.k);render()},
 sw(e){swGo(+e.dataset.v)},
 rev(e){const id=e.dataset.id,k=e.dataset.k,R=REV();R[id]===k?delete R[id]:R[id]=k;save();const L=LIBS.find(x=>x.id===id),bx=e.closest('.rvb');if(L&&bx)bx.outerHTML=revBox(L);if(R[id])toast(REVN[R[id]])},
 tspick(e){const k=e.dataset.k,c=[...(V.tc||myCats())];const i=c.indexOf(k);i<0?c.push(k):c.splice(i,1);V.tc=c;render()},
 tsnext(){const c=V.tc||myCats();if(!c.length)return;S.set.cats=c;delete S.set.libk;save();V.tp='b';V.si=0;render()},
 tsback(){V.tp=null;V.si=0;render()},
 clubnotify(){G.clubN=1;save();render();toast('تم، سنخبرك عند إطلاق النوادي')},
 swskip(){if(V.re){V={name:'lib',lk:'for'};render();return}V.st=3;G.obst=3;save();render()},
 otaste(e){const k=e.dataset.k,c=(V.cats||myCats()).slice();const i=c.indexOf(k);i<0?c.push(k):c.splice(i,1);V.cats=c;render()},
 staste(){$('#pop')?.remove();const d=document.createElement('div');d.className='pop-bg tpbg';d.id='pop';d.innerHTML=`<div class="tpop" role="dialog" aria-label="ماذا تحب أن تقرأ؟"><div class="tph"><h3>ماذا تحب أن تقرأ؟</h3><button class="ib tpx" data-a="tpclose" aria-label="إغلاق"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><p>اختر قسما أو أكثر، ويمكنك التغيير في أي وقت.</p><div id="tsbox">${tasteCards('setaste')}</div><button class="btn rmok" data-a="tsok">احفظ</button></div>`;d.addEventListener('click',e=>{if(e.target===d)A.tpclose()});$('#app').appendChild(d)},
 fpdon(){A.tpclose();setTimeout(()=>A.donate(),220)},
 rvp(e){const id=e.dataset.id,k=e.dataset.k;REV()[id]=k;save();A.tpclose();toast(REVN[k]);if(V.name==='yay')setTimeout(finPop,450)},
 tpclose(){const d=$('#pop');if(!d)return;d.classList.add('out');setTimeout(()=>d.remove(),200)},
 setaste(e){const k=e.dataset.k,c=(V.cats||myCats()).slice();const i=c.indexOf(k);i<0?c.push(k):c.splice(i,1);V.cats=c;$('#tsbox').innerHTML=tasteCards('setaste',c)},
 tsok(){S.set.cats=V.cats||myCats();delete S.set.libk;V.cats=null;save();A.tpclose();render();toast('تم: '+tasteLbl())},
 orate(e){G.rate=e.dataset.k;if(!G.gt){G.gt='min';G.goal=GSUG.min[G.rate]||15}V.st=2;V.tp=null;G.obst=2;save();render()},
 ogoal(e){V.g=e.dataset.k;const y=$('#scr').scrollTop;render();$('#scr').scrollTop=y},
 ologin(){G.wantLogin=true;G.obst=(V.st||0)>=4?4:1;save();if(typeof signIn==='function'){signIn();return}toast('تسجيل الدخول يعمل في التطبيق الحقيقي');if(G.obst>=4){A.odone();return}V={name:'onb',st:1};render()},
 login(){if(typeof signIn==='function'){signIn();return}toast('تسجيل الدخول بـ Google يعمل في التطبيق الحقيقي')},
 odone(){G.onb=true;delete G.obst;save();V={name:'home'};render()},
 plan(){sheet(TRIAL?'الباقات والأسعار':'الأسعار والخطط',TRIAL?trialPlans():`<p class="mute sm">خطتك الآن: <b>${PLAN_NAME[curPlan()]}</b>. اختر أي خطة أو باقة مباشرة.</p>${allPlans()}${GUAR}`)},
 pickplan(e){G.plan=e.dataset.k;G.planAt=G.plan==='free'?null:Date.now();save();if($('#sh')){shb(TRIAL?trialPlans():`<p class="mute sm">خطتك الآن: <b>${PLAN_NAME[curPlan()]}</b>. اختر أي خطة أو باقة مباشرة.</p>${allPlans()}${GUAR}`);toast(G.plan==='free'?'رجعت للمجاني ✓':`اخترت ${PLAN_NAME[G.plan]} ✓ (الدفع قريبا، استمتع مجانا خلال التجربة)`)}else{const y=$('#scr').scrollTop;render();$('#scr').scrollTop=y}if(V.name==='set'){const y=$('#scr').scrollTop;$('#scr').innerHTML=VIEWS.set();$('#scr').scrollTop=y}},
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
document.addEventListener('input',e=>{if(e.target.id==='ex')V.exa=e.target.value;if(e.target.id==='lq'){V.q=e.target.value;clearTimeout(window.__lq);window.__lq=setTimeout(()=>{if(V.name!=='lib')return;render();const i=$('#lq');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}},180)}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&e.target.id==='q'){e.preventDefault();A.sendq()}});
$('#file').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';if(f)pickFile(f)});

function applyLang(){const l=S.set.ui||'ar';document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';trNode(document.body);numFix(document.body)}
/* numbers with a percent sign always read "1%" (digit then sign), whatever the text direction */
const PCT_RE=/\d+(?:[.,]\d+)?\s?[%٪]/;
function numFix(root){if(!root||!root.ownerDocument&&root!==document)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;const todo=[];while((n=w.nextNode())){const v=n.nodeValue;if(!v||n.parentElement&&n.parentElement.closest('.pct,svg,script,style,textarea'))continue;if(/[\u2066\u2069]/.test(v)||PCT_RE.test(v))todo.push(n)}
 for(const n of todo){const v=n.nodeValue.replace(/[\u2066\u2069]/g,'').replace(/(\d)\s?٪/g,'$1%');if(!PCT_RE.test(v)){n.nodeValue=v;continue}const f=document.createDocumentFragment();let rest=v,m;while((m=rest.match(/\d+(?:[.,]\d+)?\s?%/))){f.appendChild(document.createTextNode(rest.slice(0,m.index)));const b=document.createElement('bdi');b.className='pct';b.dir='ltr';b.textContent=m[0].replace(/\s/,(S.set.ui==='fr'?'\u00a0':''));f.appendChild(b);rest=rest.slice(m.index+m[0].length)}f.appendChild(document.createTextNode(rest));n.replaceWith(f)}}
new MutationObserver(ms=>{const tr=(S.set.ui||'ar')!=='ar';for(const m of ms)for(const n of m.addedNodes){const el=n.nodeType===1?n:n.parentElement;if(!el)continue;if(tr)trNode(el);numFix(el)}}).observe(document.body,{childList:true,subtree:true});
$('#file2').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';const b=book();if(f&&b)attachFile(b,f)});
const app=$('#app');
app.addEventListener('dragover',e=>{e.preventDefault();$('#drop')?.classList.add('hot')});
app.addEventListener('dragleave',e=>{if(e.target===app)$('#drop')?.classList.remove('hot')});
app.addEventListener('drop',e=>{e.preventDefault();$('#drop')?.classList.remove('hot');const f=e.dataTransfer.files[0];if(f&&(V.name==='add'||V.name==='home'))pickFile(f)});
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


/* ---------- book content in the app language (i18n-books.js) ---------- */
function bookLang(){const l=S.set.ui||'ar';if(!window.BOOK_TR)return;const ix=l==='fr'?0:1;
 for(const b of S.books||[]){const M=window.BOOK_TR[b.id];if(!b.lib||!M)continue;const R={};for(const k in M){const t=l==='ar'?k:(M[k][ix]||k);R[k]=t;if(M[k][0])R[M[k][0]]=t;if(M[k][1])R[M[k][1]]=t}
  const rw=(o,d)=>{if(d>8||!o||typeof o!=='object')return;for(const k of Object.keys(o)){const v=o[k];if(k==='kw'||k==='raw'||(k==='orig'&&!/[\u0600-\u06FF]/.test(String(v))&&!(v in R)))continue;if(typeof v==='string'){if(v in R)o[k]=R[v]}else if(v&&typeof v==='object')rw(v,d+1)}};rw(b,0)}
 if(l==='ar')return;
 const tw=(o,M,depth)=>{if(depth>8||!o||typeof o!=='object')return;for(const k of Object.keys(o)){const v=o[k];if(k==='kw'||k==='raw'||(k==='orig'&&!/[\u0600-\u06FF]/.test(String(v))&&!(v in M)))continue;if(typeof v==='string'){const t=M[v];if(t&&t[ix])o[k]=t[ix]}else if(v&&typeof v==='object')tw(v,M,depth+1)}};
 for(const b of LIBS){const M=window.BOOK_TR[b.id];if(!M)continue;tw(b,M,0);b.lang=l;if(LIBX[b.id])tw(LIBX[b.id],M,0);const q=QUOTES[b.id];if(q)q.forEach((x,i)=>{if(typeof x==='string'&&M[x]&&M[x][ix])q[i]=M[x][ix];else if(x&&typeof x==='object')tw(x,M,0)})}}
if(!S.set.adult)for(let i=LIBS.length-1;i>=0;i--)if(LIBS[i].adult)LIBS.splice(i,1);
bookLang();
/* ---------- boot ---------- */
if(!G.onb){if(G.wantLogin&&(G.obst||0)>=4){G.onb=true;delete G.obst;G.wantLogin=false;save()}else V={name:'onb',st:G.obst||(G.wantLogin?1:0)}}
if(!['ar','fr','en'].includes(S.set.ui))S.set.ui='ar';applyLang();
{const rf=new URLSearchParams(location.search).get('ref');if(rf&&!G.refBy&&rf!==G.code){G.refBy=rf;G.credits=(G.credits||0)+1;save();setTimeout(()=>toast('مرحبا! دعاك صديق: كتاب مجاني أُضيف لرصيدك'),2600)}}
render();
setTimeout(()=>$('#splash').classList.add('out'),matchMedia('(prefers-reduced-motion:reduce)').matches?300:2300);
setTimeout(()=>$('#splash')?.remove(),3000);
function swDone(){const c=myCats();V.tp=null;save();if(V.re){V={name:'lib',lk:c.length?'for':null};render();toast(c.length?'رتّبنا المكتبة حسب ذوقك':'تم');return}V.st=3;V.si=0;G.obst=3;save();render()}
function swGo(v){const c=$('.swc.top');if(!c||c.dataset.busy)return;c.dataset.busy=1;const id=c.dataset.id;REV()[id]=v>0?'like':'meh';save();c.style.transition='transform .28s ease,opacity .28s';c.style.transform=v?`translateX(${v>0?130:-130}%) rotate(${v>0?18:-18}deg)`:'translateY(-120%) scale(.9)';c.style.opacity='0';setTimeout(()=>{V.si=(V.si||0)+1;if(V.si>=swDeck().length){V.si=0;swDone()}else render()},260)}
(()=>{let c=null,x0=0,y0=0,dx=0;
document.addEventListener('pointerdown',e=>{const t=e.target.closest('.swc.top');if(!t||e.target.closest('button'))return;c=t;x0=e.clientX;y0=e.clientY;dx=0;c.style.transition='none';c.setPointerCapture?.(e.pointerId)});
document.addEventListener('pointermove',e=>{if(!c)return;dx=e.clientX-x0;const dy=(e.clientY-y0)*.2;c.style.transform=`translate(${dx}px,${dy}px) rotate(${dx/18}deg)`;const fy=Math.max(0,Math.min(1,dx/90)),fn=Math.max(0,Math.min(1,-dx/90));c.style.setProperty('--swy',fy);c.style.setProperty('--swn',fn);const w=c.closest('.swp');if(w){w.style.setProperty('--swy',fy);w.style.setProperty('--swn',fn)}});
const up=()=>{if(!c)return;const t=c;c=null;if(Math.abs(dx)>90){swGo(dx>0?1:-1)}else{t.style.transition='transform .25s ease';t.style.transform='';t.style.setProperty('--swy',0);t.style.setProperty('--swn',0);const w=t.closest('.swp');if(w){w.style.setProperty('--swy',0);w.style.setProperty('--swn',0)}}};
document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up)})();
}
{const go=new URLSearchParams(location.search).get('go');if(go){history.replaceState(null,'',location.pathname);if(go==='add'&&G.onb){V={name:'add'};render()}}}
initCloud();
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});

;(()=>{try{const h=location.hostname;if(/-git-/.test(h)){const s=document.createElement('div');s.id='stgtag';s.textContent='STAGING · نسخة التجربة';document.body.appendChild(s)}}catch(e){}})();

;(()=>{const st=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone;const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
window.instShow=()=>{if(st()||G.instHide||!G.onb||$('#instbar'))return;if(!window.__bip&&!ios)return;const d=document.createElement('div');d.id='instbar';d.innerHTML=`<span class="ib1"><img src="icons/icon-192.png" alt=""></span><span class="ib2"><b>ثبّت هامش على هاتفك</b><small>يفتح بلمسة، ويعمل حتى بدون إنترنت</small></span><button class="ibgo" data-a="instgo">ثبّت</button><button class="ibx" data-a="instx" aria-label="إغلاق">×</button>`;$('#app').prepend(d);document.documentElement.classList.add('hasinst')};
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();window.__bip=e;instShow()});
window.addEventListener('appinstalled',()=>{$('#instbar')?.remove();document.documentElement.classList.remove('hasinst');toast('ثُبّت هامش على هاتفك')});
Object.assign(A,{async instgo(){if(window.__bip){window.__bip.prompt();const r=await window.__bip.userChoice.catch(()=>null);window.__bip=null;if(r&&r.outcome==='accepted')A.instx(true);return}fpop('ثبّت هامش على هاتفك',`<ol class="insts"><li>اضغط زر المشاركة في أسفل Safari</li><li>اختر «إضافة إلى الشاشة الرئيسية»</li><li>اضغط «إضافة»، وسيظهر هامش مع تطبيقاتك</li></ol>`)},instx(keep){$('#instbar')?.remove();document.documentElement.classList.remove('hasinst');if(keep!==true){G.instHide=true;save()}}});
/* ===== Book Clubs v1 (demo, stored on this device) ===== */
Object.assign(BI,{share:'<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',plus:'<path d="M12 5v14M5 12h14"/>',chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12z"/>',quote:'<path d="M7 7h4v4c0 3-2 5-4 6M14 7h4v4c0 3-2 5-4 6"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',crown:'<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>',send:'<path d="M4 12l16-8-6 16-2.5-6.5z"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>',globe2:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'});
const CBC=['#6A4AF0','#E4405C','#23B07F','#E9B949','#3A6FC4','#C9862B'];
const cbMine=L=>{const b=S.books.find(x=>x.id===L.id);return b&&b.done?b.done.length:0};
const cbN=L=>(L.list||[]).length||1;
const cbCode=()=>'HAM-'+Math.floor(1000+Math.random()*9000);
const cbRules={admin:'المدير يختار الكتاب',turn:'كل عضو يختار بدوره',vote:'تصويت بين 3 كتب'};
function cbSeed(){if(S.clubs)return;const L=LIBS[0],now=Date.now(),m=60000;S.clubs=[{id:'c1',name:'نادي آسفي للقراءة',code:'HAM-4821',priv:true,rule:'turn',book:L.id,cc:'#6A4AF0',admin:'أنت',
 members:[{n:'أنت',c:'#6A4AF0',me:1},{n:'يوسف',c:'#E4405C',p:5},{n:'سارة',c:'#23B07F',p:4},{n:'أمين',c:'#3A6FC4',p:2},{n:'هدى',c:'#C9862B',p:1}],
 rooms:{g:[{u:'يوسف',t:'مرحبا بالجميع! هاد السيمانة نقراو الفصل 2 و3',ts:now-180*m},{u:'سارة',t:'تمام، بديت البارح. الفكرة ديال 1% كل نهار عجباتني بزاف',ts:now-95*m},{u:'أمين',t:'أنا مازال فالأول، غادي نلحقكم نهار السبت',ts:now-40*m}],
  r0:[{u:'سارة',t:'الفصل الأول بيّن ليا علاش التغيير الصغير كيبان بطيء فالأول',ts:now-300*m},{u:'يوسف',t:'بالضبط، والنتيجة كتجي من بعد بزاف',ts:now-280*m}],
  r1:[{u:'يوسف',t:'الهوية قبل النتيجة: هادي أقوى فكرة فالكتاب بالنسبة ليا',ts:now-120*m}]},
 quotes:[{u:'سارة',q:'ابدأ صغيرا جدا حتى لا تجد عذرا.',ch:1,h:4},{u:'يوسف',q:'كل فعل تقوم به هو صوت لنوع الشخص الذي تريد أن تكونه.',ch:2,h:6},{u:'هدى',q:'العادات هي الفائدة المركّبة لتطوير الذات.',ch:1,h:3}]}];save()}
const cbAv=(m,s='')=>`<span class="cbav ${s}" style="--ac:${m.c}">${esc((m.n||'؟')[0])}</span>`;
function cbProgOf(c,m,L){return m.me?cbMine(L):Math.min(m.p||0,cbN(L))}
function cbWeek(c,L){const n=cbN(L),a=Math.min(n,Math.max(1,(cbMine(L)||0)+1)),b=Math.min(n,a+1);return a===b?`الفصل ${a}`:`الفصل ${a} و${b}`}
function clubsV(){cbSeed();const c=V.club&&S.clubs.find(x=>x.id===V.club);if(c)return clubV(c);
 const card=c=>{const L=LIBS.find(x=>x.id===c.book)||LIBS[0],n=cbN(L),me=cbMine(L);return `<button class="cbcard" data-a="clopen" data-k="${c.id}" style="${coverStyle(L.title)}"><span class="cbcv">${coverEl(L,'')}</span><span class="tx"><b>${esc(c.name)}</b><small>${c.priv?'خاص':'عام'} · ${c.members.length} أعضاء</small><span class="cbstk">${c.members.slice(0,4).map(m=>cbAv(m,'sm')).join('')}</span><span class="cbbar"><i style="width:${Math.round(me/n*100)}%"></i></span><small class="cbwk">هذا الأسبوع: ${cbWeek(c,L)}</small></span></button>`};
 return `${tb2('نوادي القراءة','اقرأ مع غيرك وناقش كل فصل')}<div class="wrap cbw"><div class="cbact"><button class="btn" data-a="clnew">${U.plus} أنشئ ناديا</button><button class="btn ghost" data-a="cljoin">${U.key} انضم بكود</button></div><div class="sec"><h2>نواديك</h2></div><div class="cblist">${S.clubs.map(card).join('')}</div><p class="cbsoon">${U.globe2} النوادي العامة حسب القسم واللغة: قريبا</p></div>`}
function clubV(c){const L=LIBS.find(x=>x.id===c.book)||LIBS[0],n=cbN(L),me=cbMine(L),t=V.ct||'chat';
 const tiles=[['chat',U.chat,'النقاش'],['quotes',U.quote,'الاقتباسات'],['prog',U.users,'التقدم']].map(([k,i,l])=>`<button class="cbtile ${t===k?'on':''}" data-a="clt" data-k="${k}">${i}<span>${l}</span></button>`).join('');
 let pane='';
 if(t==='chat'){if(V.room){const k=V.room,msgs=c.rooms[k]||[],ttl=k==='g'?'النقاش العام':(L.list[+k.slice(1)]?.title||'');pane=`<div class="cbroom"><button class="cbrb" data-a="clroom" data-k="">${IC.back}<b>${esc(ttl)}</b></button><div class="cbmsgs">${msgs.length?msgs.map(m=>`<div class="cbmsg ${m.u==='أنت'?'me':''}">${m.u==='أنت'?'':cbAv(c.members.find(x=>x.n===m.u)||{n:m.u,c:'#6A4AF0'},'sm')}<span><small>${esc(m.u)}</small>${esc(m.t)}</span></div>`).join(''):'<p class="cbempty">كن أول من يكتب هنا</p>'}</div><div class="cbin"><input id="cbmsg" placeholder="اكتب رسالة..." autocomplete="off"><button class="cbsend" data-a="clsend" aria-label="إرسال">${U.send}</button></div></div>`}
  else{const rooms=[['g','النقاش العام','للنادي كله',true],...L.list.map((x,i)=>['r'+i,x.title||('الفصل '+(i+1)),'الفصل '+(i+1),i<=me])];
   pane=rooms.map(([k,ti,sub,open])=>{const ms=c.rooms[k]||[],last=ms[ms.length-1];return `<button class="cbrow ${open?'':'lock'}" data-a="${open?'clroom':'cllock'}" data-k="${k}"><span class="cbri">${open?U.chat:U.lock}</span><span class="tx"><b>${esc(ti)}</b><small>${open?(last?esc(last.u+': '+last.t):sub):'يفتح حين تصل إلى هذا الفصل'}</small></span>${open&&ms.length?`<em>${ms.length}</em>`:''}</button>`}).join('')}}
 if(t==='quotes')pane=`<button class="cbaddq" data-a="clq">${U.plus} شارك اقتباسا أو ملاحظة</button>${c.quotes.map((q,i)=>`<div class="cbq" style="--ac:${(c.members.find(m=>m.n===q.u)||{}).c||'#6A4AF0'}"><span class="cbqm">${U.quote}</span><p>${esc(q.q)}</p><div class="cbqf"><small>${esc(q.u)} · الفصل ${q.ch}</small><button class="cbh ${q.mine?'on':''}" data-a="clh" data-k="${i}">${U.heart}<span>${q.h}</span></button></div></div>`).join('')}`;
 if(t==='prog')pane=c.members.map(m=>{const p=cbProgOf(c,m,L);return `<div class="cbmem">${cbAv(m)}<span class="tx"><b>${esc(m.n)}${m.n===c.admin?` <i class="cbcr">${U.crown}</i>`:''}</b><span class="cbbar"><i style="width:${Math.round(p/n*100)}%;background:${m.c}"></i></span><small>${p>=n?'أكمل الكتاب':p?`الفصل ${p} من ${n}`:'لم يبدأ بعد'}</small></span></div>`}).join('')+`<p class="cbrule">${U.book} ${cbRules[c.rule]}</p>`;
 return `<header class="tb2 cbhd"><button class="ib" data-a="clback" aria-label="رجوع">${IC.back}</button><div class="tb2t"><h1>${esc(c.name)}</h1><small>${c.priv?'خاص':'عام'} · ${c.members.length} أعضاء</small></div><button class="ib" data-a="clshare" aria-label="دعوة">${U.share}</button></header>
 <div class="wrap cbv"><div class="cbbook" style="${coverStyle(L.title)}"><span class="cbcv">${coverEl(L,'')}</span><span class="tx"><small>الكتاب الحالي</small><b>${esc(L.title)}</b><span class="cbbar"><i style="width:${Math.round(me/n*100)}%"></i></span><small>أنت في الفصل ${Math.max(1,me)} من ${n} · هذا الأسبوع: ${cbWeek(c,L)}</small></span><button class="cbgo" data-a="open" data-id="${L.id}">اقرأ</button></div><div class="cbtiles">${tiles}</div><div class="cbpane">${pane}</div></div>`}
function cbPop(h,cls=''){const d=document.createElement('div');d.className='pop-bg tpbg';d.id='pop';d.innerHTML=`<div class="tpop cbpop ${cls}" role="dialog">${h}</div>`;document.body.appendChild(d);d.addEventListener('click',e=>{if(e.target===d)A.tpclose()})}
const cbOpt=(a,k,on,t,s)=>`<button class="opt ${on?'on':''}" data-a="${a}" data-k="${k}"><span class="dot"></span><span class="tx"><b>${t}</b>${s?`<small>${s}</small>`:''}</span></button>`;
function cbNewH(){const D=V.cn||(V.cn={priv:true,rule:'admin',book:LIBS[1].id});return `<div class="tph"><h3>نادٍ جديد</h3><button class="ib tpx" data-a="tpclose" aria-label="إغلاق">${IC.x}</button></div><input id="cbname" class="cbinp" placeholder="اسم النادي" value="${esc(D.name||'')}" maxlength="40"><div class="cblbl">من يدخل؟</div><div class="list">${cbOpt('clpv',1,D.priv,'خاص','بالرابط أو الكود فقط')}${cbOpt('clpv',0,!D.priv,'عام','يظهر لكل مستخدمي هامش')}</div><div class="cblbl">من يختار الكتاب؟</div><div class="list">${Object.entries(cbRules).map(([k,t])=>cbOpt('clrl',k,D.rule===k,t)).join('')}</div><div class="cblbl">أول كتاب</div><div class="list cbbk">${LIBS.slice(0,8).map(L=>cbOpt('clbk',L.id,D.book===L.id,esc(L.title),esc(L.author||''))).join('')}</div><button class="btn" data-a="clmake">أنشئ النادي</button>`}
function cbRe(){const p=$('#pop .cbpop');if(p){const nm=$('#cbname');if(nm&&V.cn)V.cn.name=nm.value;p.innerHTML=cbNewH()}}
Object.assign(A,{
 clopen(e){V.club=e.dataset.k;V.ct='chat';V.room='';render()},
 clback(){if(V.room){V.room='';render();return}V.club='';render()},
 clt(e){V.ct=e.dataset.k;V.room='';render()},
 clroom(e){V.room=e.dataset.k;render();const m=$('.cbmsgs');if(m)m.scrollTop=m.scrollHeight},
 cllock(){toast('يفتح هذا النقاش حين تصل إلى هذا الفصل، حتى لا يُحرق عليك الكتاب')},
 clsend(){const i=$('#cbmsg'),t=(i?.value||'').trim();if(!t)return;const c=S.clubs.find(x=>x.id===V.club);(c.rooms[V.room]=c.rooms[V.room]||[]).push({u:'أنت',t,ts:Date.now()});save();render();const m=$('.cbmsgs');if(m)m.scrollTop=m.scrollHeight},
 clh(e){const c=S.clubs.find(x=>x.id===V.club),q=c.quotes[+e.dataset.k];q.mine=!q.mine;q.h+=q.mine?1:-1;save();render()},
 clq(){cbPop(`<div class="tph"><h3>شارك مع النادي</h3><button class="ib tpx" data-a="tpclose" aria-label="إغلاق">${IC.x}</button></div><textarea id="cbqt" class="cbinp" rows="4" placeholder="جملة أعجبتك أو ملاحظتك على الفصل"></textarea><button class="btn" data-a="clqok">شارك</button>`)},
 clqok(){const t=($('#cbqt')?.value||'').trim();if(!t)return;const c=S.clubs.find(x=>x.id===V.club),L=LIBS.find(x=>x.id===c.book)||LIBS[0];c.quotes.unshift({u:'أنت',q:t,ch:Math.max(1,cbMine(L)),h:0});save();A.tpclose();render()},
 clshare(){const c=S.clubs.find(x=>x.id===V.club),url=location.origin+location.pathname+'?club='+c.code,txt=`انضم إلى «${c.name}» على هامش. الكود: ${c.code}`;cbPop(`<div class="tph"><h3>ادعُ أصدقاءك</h3><button class="ib tpx" data-a="tpclose" aria-label="إغلاق">${IC.x}</button></div><p class="cbsub">شارك الرابط أو الكود، وكل من يدخل ينضم إلى النادي.</p><div class="cbcode"><b>${c.code}</b><button class="ib" data-a="clcopy" data-k="${esc(txt+' '+url)}" aria-label="نسخ">${U.copy}</button></div><button class="btn" data-a="clsys" data-k="${esc(txt)}" data-u="${esc(url)}">${U.share} شارك الرابط · كل التطبيقات</button><a class="btn ghost" href="https://wa.me/?text=${encodeURIComponent(txt+' '+url)}" target="_blank" rel="noopener">واتساب</a>`)},
 async clsys(e){const text=e.dataset.k,url=e.dataset.u;try{if(navigator.share){await navigator.share({title:'هامش',text,url});return}}catch(x){return}A.clcopy({dataset:{k:text+' '+url}})},
 async clcopy(e){try{await navigator.clipboard.writeText(e.dataset.k);toast('نُسخ ✓')}catch(x){toast('لم يُنسخ، انسخ الكود يدويا')}},
 cljoin(){cbPop(`<div class="tph"><h3>انضم بكود</h3><button class="ib tpx" data-a="tpclose" aria-label="إغلاق">${IC.x}</button></div><p class="cbsub">اكتب الكود الذي وصلك من صاحب النادي.</p><input id="cbjc" class="cbinp cbjc" placeholder="HAM-0000" autocomplete="off" maxlength="8"><button class="btn" data-a="cljoinok">انضم</button>`)},
 cljoinok(){const v=($('#cbjc')?.value||'').trim().toUpperCase(),c=S.clubs.find(x=>x.code===v);A.tpclose();if(c){V.club=c.id;V.ct='chat';V.room='';render();toast('أنت في النادي ✓')}else toast('لم نجد ناديا بهذا الكود')},
 clnew(){V.cn={priv:true,rule:'admin',book:LIBS[1].id};cbPop(cbNewH(),'cbnew')},
 clpv(e){V.cn.priv=e.dataset.k==='1';cbRe()},clrl(e){V.cn.rule=e.dataset.k;cbRe()},clbk(e){V.cn.book=e.dataset.k;cbRe()},
 clmake(){const nm=($('#cbname')?.value||'').trim();if(!nm){toast('اكتب اسم النادي');return}const D=V.cn,c={id:'c'+Date.now(),name:nm,code:cbCode(),priv:D.priv,rule:D.rule,book:D.book,cc:CBC[S.clubs.length%CBC.length],admin:'أنت',members:[{n:'أنت',c:'#6A4AF0',me:1}],rooms:{g:[]},quotes:[]};S.clubs.unshift(c);save();A.tpclose();V.club=c.id;V.ct='chat';V.room='';render();setTimeout(()=>A.clshare(),350)}
});
VIEWS.clubs=clubsV;
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&e.target.id==='cbmsg'){e.preventDefault();A.clsend()}});

setTimeout(instShow,1500)})();

