/* Local test stand-in for the room capability. Only active with ?shim in the URL. */
(function(){
if(!/[?&]shim/.test(location.search))return;
const me=Math.random().toString(36).slice(2,10);
function makeRoom(name){
  const bc=new BroadcastChannel('shim-'+name),peers=new Map(),subs=[];let mine={};
  const snap=()=>[...peers.entries()].map(([peer,p])=>Object.freeze({peer,by:null,isMe:peer===me,sameTab:peer===me,kind:'viewer',guest:false,presence:p,updatedAt:Date.now()}));
  const fire=(j=[],l=[])=>{const ps=snap();subs.forEach(f=>f({peers:ps,joined:j,left:l,updated:[]}))};
  peers.set(me,mine);
  bc.onmessage=e=>{const m=e.data;if(m.t==='p'){const nw=!peers.has(m.peer);peers.set(m.peer,m.s);fire(nw?snap().filter(x=>x.peer===m.peer):[])}
    else if(m.t==='hello'){bc.postMessage({t:'p',peer:me,s:mine})}
    else if(m.t==='bye'){const x=snap().find(p=>p.peer===m.peer);peers.delete(m.peer);fire([],x?[x]:[])}};
  addEventListener('beforeunload',()=>bc.postMessage({t:'bye',peer:me}));
  bc.postMessage({t:'hello'});
  return{name,
    presence(patch){mine=Object.assign({},mine,patch);Object.keys(mine).forEach(k=>mine[k]===null&&delete mine[k]);
      const n=new TextEncoder().encode(JSON.stringify(mine)).length;if(n>4096)return Promise.reject({code:'invalid_argument',message:'presence over 4 KiB: '+n});
      peers.set(me,mine);bc.postMessage({t:'p',peer:me,s:mine});setTimeout(()=>fire(),0);return Promise.resolve()},
    peers:snap,onPeers(f){subs.push(f);setTimeout(()=>f({peers:snap(),joined:snap(),left:[],updated:[]}),0);return()=>{}},
    connected:()=>true,onConnection(f){setTimeout(()=>f(true),0);return()=>{}},
    emit(){return Promise.resolve()},on(){return()=>{}},leave(){bc.postMessage({t:'bye',peer:me});bc.close();return Promise.resolve()}};
}
window.__roomShim={join:async n=>makeRoom(n),me};
})();
