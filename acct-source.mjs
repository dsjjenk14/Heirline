// HEIRLINE accounts: Supabase email + password, progress saved to public.saves (one row per player).
import {createClient} from '@supabase/supabase-js'
const URL='https://srjcqtjlxqvclbjigcsm.supabase.co',KEY='sb_publishable_NYbE1i00qHb3yeSiYKM7yg_JrCElBmk'
let sb=null,user=null,subs=[],pushT=null
const SKIP=['hl-snd','hl-mus']
const snap=()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('hl-')&&!SKIP.includes(k))o[k]=localStorage.getItem(k)}return o}
const xpOf=o=>{try{return JSON.parse(o['hl-prog']||'{}').xp||0}catch(e){return 0}}
const apply=o=>{Object.keys(localStorage).filter(k=>k.startsWith('hl-')&&!SKIP.includes(k)).forEach(k=>localStorage.removeItem(k));Object.entries(o||{}).forEach(([k,v])=>{if(k.startsWith('hl-'))localStorage.setItem(k,v)})}
const fire=()=>subs.forEach(f=>{try{f(user)}catch(e){}})
async function pull(){if(!user)return null;const {data,error}=await sb.from('saves').select('data,updated_at').eq('user_id',user.id).maybeSingle();if(error)throw error;return data}
// merge: keys only in the cloud (like another game's save) are kept, so the card game and ELARION never erase each other
async function push(){if(!user)return;lbSoon();const c=await pull().catch(()=>null);const data=Object.assign({},(c&&c.data)||{},snap());const {error}=await sb.from('saves').upsert({user_id:user.id,data,updated_at:new Date().toISOString()});if(error)console.warn('save failed',error.message)}
async function fill(){if(!user)return[];const c=await pull().catch(()=>null);const got=[];if(c&&c.data)for(const [k,v] of Object.entries(c.data))if(k.startsWith('hl-')&&!SKIP.includes(k)&&localStorage.getItem(k)==null){localStorage.setItem(k,v);got.push(k)}return got}
function pushSoon(){clearTimeout(pushT);pushT=setTimeout(()=>push().catch(()=>{}),1500)}
// after sign-in: keep whichever save has more XP, then sync both ways
async function sync(){const cloud=await pull().catch(()=>null);const local=snap();
  if(cloud&&cloud.data&&xpOf(cloud.data)>xpOf(local)){apply(cloud.data);return 'loaded'}
  await push();return 'saved'}
// ---------- anonymous visit tracking (only the owner can read it) ----------
const vid=(()=>{try{let v=localStorage.getItem('hlv-id');if(!v){v=(crypto.randomUUID?crypto.randomUUID():String(Math.random()).slice(2));localStorage.setItem('hlv-id',v)}return v}catch(e){return 'x'}})()
const dev=()=>{const w=Math.min(screen.width,screen.height);return /Mobi|Android|iPhone/i.test(navigator.userAgent)?(w>=700?'tablet':'phone'):'desktop'}
const refHost=()=>{try{const h=document.referrer?new URL(document.referrer).hostname:'';return h&&h!==location.hostname?h.replace(/^www\./,''):''}catch(e){return ''}}
let owner=false,trackOn=false,tq=[]
async function track(ev,info){if(!sb||owner||navigator.doNotTrack==='1')return;const row={vid,ev:String(ev).slice(0,30),path:location.hostname.slice(0,60),ref:refHost().slice(0,80),dev:dev(),tz:(Intl.DateTimeFormat().resolvedOptions().timeZone||'').slice(0,40),lang:(navigator.language||'').slice(0,12),app:matchMedia('(display-mode: standalone)').matches,info:info||null,user_id:user?user.id:null}
  if(!trackOn){tq.push(row);return}try{await sb.from('visits').insert(row)}catch(e){}}
// ---------- leaderboard (signed-in players) ----------
const J=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
const rs=r=>r?(r.t||0)*100+(r.d||0)*10+(r.pip||0):0
let lbT=null
function lbSoon(){clearTimeout(lbT);lbT=setTimeout(()=>lbPush().catch(()=>{}),2500)}
async function lbPush(){if(!user||!sb)return;const nm=(user.user_metadata&&user.user_metadata.name||'').trim();if(!nm)return
  const p=J('hl-prog')||{},c=J('hl-rank'),b=J('hl-rank-rd'),d=new Date(),season=d.getFullYear()*100+d.getMonth()+1
  const rn=r=>{try{return r?window.rkName(r):'Unsworn'}catch(e){return ''}}
  const row={user_id:user.id,name:nm.slice(0,24),classic:c&&c.season===season?rs(c):0,classic_rank:c&&c.season===season?rn(c):'Unsworn',blind:b&&b.season===season?rs(b):0,blind_rank:b&&b.season===season?rn(b):'Unsworn',level:p.xp?Math.min(20,Math.floor(p.xp/1000)+1):1,xp:p.xp||0,wins:p.wins||0,games:p.games||0,season,updated_at:new Date().toISOString()}
  const {error}=await sb.from('leaderboard').upsert(row);if(error)console.warn('leaderboard',error.message)}
async function lbTop(col,season){if(!sb)throw new Error('offline');let q=sb.from('leaderboard').select('user_id,name,classic,classic_rank,blind,blind_rank,level,xp,wins,games,season').order(col,{ascending:false}).limit(100);if(season)q=q.eq('season',season);const {data,error}=await q;if(error)throw error;return data||[]}
// ---------- anonymous reviews ----------
async function reviewAdd(stars,body){if(!sb)throw new Error('offline');const {error}=await sb.from('reviews').insert({stars:Math.max(1,Math.min(5,stars|0)),body:String(body||'').trim().slice(0,600)});if(error)throw error}
async function reviewsList(all){if(!sb)throw new Error('offline');let q=sb.from('reviews').select('id,at,stars,body,approved').order('at',{ascending:false}).limit(200);if(!all)q=q.eq('approved',true);const {data,error}=await q;if(error)throw error;return data||[]}
async function reviewSet(id,approved){const {error}=await sb.from('reviews').update({approved}).eq('id',id);if(error)throw error}
async function reviewDel(id){const {error}=await sb.from('reviews').delete().eq('id',id);if(error)throw error}
async function signupsToday(){if(!owner)return null;const {data,error}=await sb.rpc('signups_today');if(error)throw error;return data}
async function ownerData(days){if(!owner)throw new Error('not owner');const since=new Date(Date.now()-days*864e5).toISOString();let all=[],from=0;for(;;){const {data,error}=await sb.from('visits').select('at,vid,ev,ref,dev,tz,app,info,user_id').gte('at',since).order('at',{ascending:false}).range(from,from+999);if(error)throw error;all=all.concat(data||[]);if(!data||data.length<1000||all.length>=20000)break;from+=1000}return all}
const A={
  ok:false,get user(){return user},get isOwner(){return owner},onChange(f){subs.push(f);f(user)},track,lbPush,lbTop,ownerData,reviewAdd,reviewsList,reviewSet,reviewDel,signupsToday,
  async init(){if(window.claude&&window.claude.use)return; // inside Claude: accounts live on the website version
    try{sb=createClient(URL,KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});A.ok=true}catch(e){return}
    const {data}=await sb.auth.getSession();user=data.session?data.session.user:null
    const chkOwner=async()=>{owner=false;if(user){try{const r=await sb.rpc('is_owner');owner=!!r.data}catch(e){}}}
    await chkOwner();fire();trackOn=true;if(!sessionStorage.getItem('hlv-open')){sessionStorage.setItem('hlv-open','1');track('open')}tq.splice(0).forEach(r=>owner||sb.from('visits').insert(r).then(()=>{},()=>{}))
    if(user)lbSoon()
    sb.auth.onAuthStateChange((ev,s)=>{if(ev==='PASSWORD_RECOVERY')setTimeout(()=>window.dispatchEvent(new Event('hl-recovery')),300);const was=user;user=s?s.user:null;(user?sb.rpc('is_owner').then(r=>{owner=!!r.data;fire()},()=>{}):(owner=false));fire();if(user)lbSoon();if(ev==='SIGNED_IN'&&!was)sync().then(r=>{if(r==='loaded')location.reload()}).catch(()=>{})})
    // save whenever progress changes or the app goes to the background
    const set=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){set.call(this,k,v);if(this===localStorage&&user&&String(k).startsWith('hl-')&&!SKIP.includes(k))pushSoon()}
    document.addEventListener('visibilitychange',()=>{if(document.hidden&&user)push().catch(()=>{})})},
  async signUp(email,pw,name){const {data,error}=await sb.auth.signUp({email,password:pw,options:{data:{name},emailRedirectTo:location.origin+location.pathname}});if(error)throw error;return data.session?'in':'confirm'},
  async signIn(email,pw){const {error}=await sb.auth.signInWithPassword({email,password:pw});if(error)throw error;const r=await sync();if(r==='loaded')location.reload();return r},
  async reset(email){const {error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});if(error)throw error},
  async newPassword(pw){const {error}=await sb.auth.updateUser({password:pw});if(error)throw error},
  async signOut(){await push().catch(()=>{});await sb.auth.signOut();user=null;fire()},
  push,sync,fill}
window.HLAcct=A;A.init()
