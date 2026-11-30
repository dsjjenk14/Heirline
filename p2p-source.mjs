// Online play for the web version of HEIRLINE. Same room interface the game uses inside Claude,
// carried peer to peer over WebRTC (Trystero, signaling over public Nostr relays). No server, no accounts.
import {joinRoom} from 'trystero'
const APP='github.com/dsjjenk14/heirline'
const ICE=[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']},{urls:'stun:global.stun.twilio.com:3478'}]
async function join(name){
  const cfg={appId:APP,identity:'none',rtcConfig:{iceServers:ICE}};if(window.__p2pRelays)cfg.relayConfig={urls:window.__p2pRelays,redundancy:1};const room=joinRoom(cfg,name)
  const self=await room.getSelf();const me=self.userId
  const st=room.makeUserState('p',{},{maxBytes:16384})
  const seen=new Map();const subs=[];const csubs=[];let conn=false
  const snap=()=>{const all=st.getAll();const ids=new Set([me,...Object.keys(all),...seen.keys()]);
    return [...ids].map(id=>Object.freeze({peer:id,by:null,isMe:id===me,sameTab:id===me,kind:'viewer',guest:false,presence:(id===me?st.get():all[id])||{},updatedAt:Date.now()}))}
  const fire=(joined=[],left=[])=>{const ps=snap();subs.forEach(f=>{try{f({peers:ps,joined,left,updated:[]})}catch(e){console.error(e)}})}
  st.onChange((v,c)=>{if(c.self)return;if(c.removed){seen.delete(c.userId);const x={peer:c.userId,presence:{}};fire([],[x]);return}
    const nw=!seen.has(c.userId);seen.set(c.userId,1);fire(nw?snap().filter(p=>p.peer===c.userId):[])})
  room.onPeerJoin(()=>{if(!conn){conn=true;csubs.forEach(f=>f(true))}})
  room.onUserLeave&&room.onUserLeave(c=>{if(seen.has(c.userId)){seen.delete(c.userId);fire([],[{peer:c.userId,presence:{}}])}})
  let mine={}
  return{name,me,
    async presence(patch){mine=Object.assign({},mine,patch);Object.keys(mine).forEach(k=>mine[k]===null&&delete mine[k]);await st.set(mine);setTimeout(()=>fire(),0)},
    peers:snap,
    onPeers(f){subs.push(f);setTimeout(()=>f({peers:snap(),joined:snap(),left:[],updated:[]}),0);return()=>{const i=subs.indexOf(f);if(i>=0)subs.splice(i,1)}},
    connected:()=>true,onConnection(f){csubs.push(f);setTimeout(()=>f(true),0);return()=>{}},
    emit(){return Promise.resolve()},on(){return()=>{}},
    async leave(){try{await st.clear()}catch(e){}await room.leave()}}
}
if(!(window.claude&&window.claude.use)&&!/[?&]shim/.test(location.search))window.__roomShim={join,me:null}
