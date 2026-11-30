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
async function push(){if(!user)return;const {error}=await sb.from('saves').upsert({user_id:user.id,data:snap(),updated_at:new Date().toISOString()});if(error)console.warn('save failed',error.message)}
function pushSoon(){clearTimeout(pushT);pushT=setTimeout(()=>push().catch(()=>{}),1500)}
// after sign-in: keep whichever save has more XP, then sync both ways
async function sync(){const cloud=await pull().catch(()=>null);const local=snap();
  if(cloud&&cloud.data&&xpOf(cloud.data)>xpOf(local)){apply(cloud.data);return 'loaded'}
  await push();return 'saved'}
const A={
  ok:false,get user(){return user},onChange(f){subs.push(f);f(user)},
  async init(){if(window.claude&&window.claude.use)return; // inside Claude: accounts live on the website version
    try{sb=createClient(URL,KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});A.ok=true}catch(e){return}
    const {data}=await sb.auth.getSession();user=data.session?data.session.user:null;fire()
    sb.auth.onAuthStateChange((ev,s)=>{if(ev==='PASSWORD_RECOVERY')setTimeout(()=>window.dispatchEvent(new Event('hl-recovery')),300);const was=user;user=s?s.user:null;fire();if(ev==='SIGNED_IN'&&!was)sync().then(r=>{if(r==='loaded')location.reload()}).catch(()=>{})})
    // save whenever progress changes or the app goes to the background
    const set=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){set.call(this,k,v);if(this===localStorage&&user&&String(k).startsWith('hl-')&&!SKIP.includes(k))pushSoon()}
    document.addEventListener('visibilitychange',()=>{if(document.hidden&&user)push().catch(()=>{})})},
  async signUp(email,pw,name){const {data,error}=await sb.auth.signUp({email,password:pw,options:{data:{name},emailRedirectTo:location.origin+location.pathname}});if(error)throw error;return data.session?'in':'confirm'},
  async signIn(email,pw){const {error}=await sb.auth.signInWithPassword({email,password:pw});if(error)throw error;const r=await sync();if(r==='loaded')location.reload();return r},
  async reset(email){const {error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});if(error)throw error},
  async newPassword(pw){const {error}=await sb.auth.updateUser({password:pw});if(error)throw error},
  async signOut(){await push().catch(()=>{});await sb.auth.signOut();user=null;fire()},
  push,sync}
window.HLAcct=A;A.init()
