/* HEIRLINE online play. The host's phone runs the game; every phone shares one small status object
   through the room capability. Host status = the table + the one prompt waiting on a player.
   Player status = name, Bloodline, last answer, last action. */
(function(){
const CK=Object.keys(C),CI={};CK.forEach((k,i)=>CI[k]=i);
const cd=i=>i>=0?C[CK[i]]:null,ci=c=>c?CI[c.id]:-1;
const bytes=o=>new TextEncoder().encode(JSON.stringify(o)).length;
const cut=(t,n)=>{t=String(t||'');return t.length>n?t.slice(0,n-1)+'…':t};
const BLS=['Nyra','Obsidian','Velo','Concord'];
const N=window.NET=Object.assign(window.NET||{},{client:false,host:false,myTurn:false,waiting:false});
let room=null,myPeer=null,myName='',myBl='',code='',hostPeer=null,started=false;
let lastSeq=-1,seenNote=0,answered=-1,showing=null,actN=0,queue=[],pumping=false,lobbyMode='full',lobbyAI=0,lobbyKind='cardroom';

/* ---------- screens ---------- */
document.body.insertAdjacentHTML('beforeend',`
<section id="onlineScr" class="screen"><div class="bar"><button onclick="NET.leave()">Back</button><span class="t">Play Online</span><span class="ph"></span></div><div class="page">
 <h2>Your name</h2><input class="search" id="olName" maxlength="16" placeholder="What your friends call you">
 <div class="olCard"><h2>Play with anyone</h2><p class="big" style="margin:0 0 12px">Find an open game with players you don't know, or host one for others to join.</p>
 <button class="btn pri" id="olFind">Find a game</button><button class="btn" id="olPub" style="margin-top:8px">Host a public game</button></div>
 <div class="olCard"><h2>Play with friends</h2><p class="big" style="margin:0 0 12px">Make a private room and send your friends the code.</p>
 <button class="btn" id="olCreate">Create a private room</button>
 <div style="display:flex;gap:8px;margin-top:10px"><input class="search" id="olCode" maxlength="4" placeholder="Code" style="text-transform:uppercase;letter-spacing:.3em;flex:1;margin:0"><button class="btn" id="olJoin" style="width:auto;padding:0 22px">Join</button></div></div>
 <p class="big" style="font-size:12px;color:var(--muted)">Online games with at least two people are ranked. Games against the computer are not.</p>
 <p class="big" id="olMsg" style="margin-top:12px;color:#ffb3bf"></p></div></section>
<section id="pubScr" class="screen"><div class="bar"><button onclick="NET.closePub()">Back</button><span class="t">Open games</span><span class="ph"></span></div><div class="page">
 <div id="pubMe"></div><div id="pubList"></div>
 <button class="btn" id="pubHost" style="margin-top:14px">Host a public game instead</button></div></section>
<section id="lobbyScr" class="screen"><div class="bar"><button onclick="NET.leave()">Leave</button><span class="t">Room <b id="lbCode"></b></span><span class="ph"></span></div><div class="page">
 <p class="big" id="lbInfo"></p><h2>Players</h2><div id="lbPlayers"></div>
 <h2 style="margin-top:18px">Your Bloodline</h2><div id="lbBl" class="seg"></div>
 <div id="lbHost"></div><p class="big" id="lbMsg" style="margin-top:12px"></p></div></section>`);
const $=s=>document.querySelector(s);
document.head.insertAdjacentHTML('beforeend',`<style>.olCard{background:rgba(20,18,22,.7);border:1px solid rgba(215,178,90,.18);border-radius:12px;padding:14px;margin:18px 0 0}.olCard h2{margin-top:0!important}
.pubG{display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;text-align:left;background:rgba(20,18,22,.75);border:1px solid rgba(215,178,90,.2);border-radius:12px;padding:12px 14px;margin:0 0 8px;color:#efe4c8;cursor:pointer}.pubG:hover{border-color:var(--gold2)}
.pg-l b{display:block;font:600 15px Cinzel,serif}.pg-l small,.pg-r small{color:var(--muted);font-size:11.5px}.pg-r{text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:5px}
.gkGrid{display:grid;grid-template-columns:1fr 1fr;gap:8px}.gkGrid button{text-align:left;padding:10px 12px;border-radius:10px;border:1px solid var(--line);background:rgba(20,18,22,.7);color:#e9dcbf;cursor:pointer}.gkGrid button b{display:block;font:600 14px Cinzel,serif}.gkGrid button small{color:var(--muted);font-size:11px}.gkGrid button.sel{border-color:var(--gold2);box-shadow:inset 0 0 0 1px var(--gold2)}.gkGrid button.sel b{color:var(--gold2)}
.gkTag{display:inline-block;font:700 9.5px Montserrat,sans-serif;letter-spacing:.1em;text-transform:uppercase;padding:2px 6px;border-radius:4px;background:#2a2520;color:#cfc4ad;margin-right:4px}.gkTag.comp{background:#3a2c12;color:var(--gold2)}
.olEmpty{border:1px dashed rgba(215,178,90,.3);border-radius:12px;padding:18px;text-align:center;color:#cfc4ad;font-size:13px;line-height:1.5}</style>`);
try{$('#olName').value=localStorage.getItem('hl-name')||''}catch(e){}

async function getRoom(){if(window.__roomShim)return window.__roomShim;if(!window.claude||!window.claude.use)return null;try{return await window.claude.use('room')}catch(e){return null}}
N.open=()=>{go('onlineScr');$('#olMsg').textContent=''};
function needName(){myName=$('#olName').value.trim().slice(0,16);if(!myName){$('#olMsg').textContent='Type your name first.';return false}try{localStorage.setItem('hl-name',myName)}catch(e){}return true}
const mkCode=()=>Array.from({length:4},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random()*24)]).join('');
$('#olCreate').onclick=async()=>{if(!needName())return;N.pub=false;lobbyKind='cardroom';code=Array.from({length:4},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random()*24)]).join('');N.host=true;await enter()};
$('#olJoin').onclick=async()=>{if(!needName())return;N.pub=false;code=$('#olCode').value.trim().toUpperCase().replace(/[^A-Z]/g,'');if(code.length!==4){$('#olMsg').textContent='Room codes are 4 letters.';return}N.host=false;await enter()};
async function enter(){$('#olMsg').textContent='Connecting…';const R=await getRoom();
 if(!R){$('#olMsg').textContent="Couldn't connect. Check your internet and try again.";return}
 try{room=await R.join('heirline-'+code.toLowerCase())}catch(e){console.error(e);$('#olMsg').textContent=(!window.isSecureContext)?"Online play needs the secure version of the site. Open https://heirline-game.com (with the lock icon) and try again.":"Couldn't open the room. Try again in a moment.";return}
 myBl='';autoPicked=false;bumpMsg='';room.onPeers(onPeers,()=>{});await room.presence({nm:myName+(window.hlBadge?hlBadge():''),role:N.host?'host':'player',bl:null,code});
 $('#lbCode').textContent=code;go('lobbyScr');drawLobby()}
N.leave=()=>{dirLeave();if(room){room.leave().catch(()=>{});room=null}N.host=N.client=false;N.pub=false;N.ranked=false;N.kind=null;window.HL_HARD=false;started=false;go('home')};
/* ---------- public lobby directory ---------- */
const DIR='heirline-open-games-v1';let dir=null,dirTimer=null;
const myRk=k=>{try{const r=rkGet(GK[k]&&GK[k].hard?'hard':'easy');return{t:r.t,n:rkName(r)}}catch(e){return{t:0,n:'Unsworn'}}};
async function dirJoin(pres){const R=await getRoom();if(!R)return null;if(!dir){try{dir=await R.join(DIR)}catch(e){dir=null;return null}}await dir.presence(pres);return dir}
function dirLeave(){if(dirTimer){clearInterval(dirTimer);dirTimer=null}if(dir){const d=dir;dir=null;d.leave().catch(()=>{})}}
function openGames(){if(!dir)return[];return dir.peers().filter(p=>!(p.isMe&&p.sameTab)&&p.presence&&p.presence.g&&p.presence.n<4&&Date.now()-(p.presence.at||0)<90000)}
function drawPub(){if(!dir)return;const me=myRk('ledger'),meH=myRk('reddoor'),dist=g=>Math.abs(g.rt-((GK[g.gk]||{}).hard?meH.t:me.t))+((GK[g.gk]||{}).comp?0:20),L=openGames().sort((a,b)=>dist(a.presence)-dist(b.presence)||b.presence.n-a.presence.n);
 $('#pubMe').innerHTML=`<p class="big" style="margin:0 0 12px">Classic ${rkBadge(rkGet('easy'))} &nbsp; Classic Blind ${rkBadge(rkGet('hard'))}<br>Classic games closest to your rank are listed first.</p>`;
 $('#pubList').innerHTML=L.length?L.map(p=>{const g=p.presence,K=GK[g.gk]||GK.ledger,close=K.comp&&dist(g)<=1;return `<button class="pubG" data-c="${esc(g.g)}"><span class="pg-l"><b>${esc(g.nm)}</b><small><span class="gkTag${K.comp?' comp':''}">${K.name}</span> ${g.md==='quick'?'Quick':'Full game'}${close?' · Near your rank':''}</small></span><span class="pg-r">${K.comp?`<span class="rk rk-t${g.rt|0}">${esc(g.rn||'')}</span>`:''}<small>${g.n}/4 players</small></span></button>`}).join(''):`<div class="olEmpty"><b>No open games right now.</b><br>Host one and it will show up here for everyone who is looking. Keep the screen open while you wait.</div>`;
 $('#pubList').onclick=e=>{const b=e.target.closest('.pubG');if(!b)return;code=b.dataset.c;N.host=false;N.pub=true;dirLeave();go('onlineScr');enter()}}
N.closePub=()=>{dirLeave();go('onlineScr')};
$('#olFind').onclick=async()=>{if(!needName())return;$('#olMsg').textContent='Looking for games…';const d=await dirJoin({look:1,nm:myName});
 if(!d){$('#olMsg').textContent=(!window.isSecureContext)?"Online play needs the secure version of the site. Open https://heirline-game.com (with the lock icon) and try again.":"Couldn't reach the lobby. Check your internet and try again.";return}
 $('#olMsg').textContent='';d.onPeers(()=>{if($('#pubScr').classList.contains('on'))drawPub()});go('pubScr');drawPub();dirTimer=setInterval(()=>{if($('#pubScr').classList.contains('on'))drawPub()},4000)};
const hostPub=async()=>{if(!needName())return;dirLeave();N.pub=true;lobbyKind='ledger';code=mkCode();N.host=true;go('onlineScr');await enter();if(room)advertise()};
$('#olPub').onclick=hostPub;$('#pubHost').onclick=hostPub;
async function advertise(){if(!N.pub||!N.host||!room||started)return;const r=myRk(lobbyKind),n=lobbyPeople().length;
 await dirJoin({g:code,nm:cut(myName,16),rt:r.t,rn:r.n,md:lobbyMode,gk:lobbyKind,n,at:Date.now()});
 if(!dirTimer)dirTimer=setInterval(()=>{if(started||!room){dirLeave();return}advertise()},20000)}
function me$(){return room?room.peers().find(p=>p.isMe&&p.sameTab):null}
function others(){return room?room.peers().filter(p=>!(p.isMe&&p.sameTab)&&p.presence&&p.presence.nm):[]}

/* ---------- lobby ---------- */
function lobbyPeople(){const all=room.peers().filter(p=>p.presence&&p.presence.nm);const h=all.find(p=>p.presence.role==='host');return(h?[h]:[]).concat(all.filter(p=>p!==h&&p.presence.role!=='host')).slice(0,4)}
/* Bloodline claims: first to pick keeps it (earliest pick time, then peer id) */
function claims(ppl){const own={};ppl.forEach(p=>{const b=p.presence.bl;if(!b)return;const t=p.presence.bt||9e15,o=own[b];if(!o||t<o.t||(t===o.t&&String(p.peer)<String(o.p.peer)))own[b]={t,p}});return own}
let autoPicked=false,bumpMsg='';
function drawLobby(){if(!room||started)return;const ppl=lobbyPeople();myPeer=(me$()||{}).peer;
 {const own=claims(ppl),meP=me$();if(myBl&&own[myBl]&&meP&&own[myBl].p.peer!==meP.peer){bumpMsg=`${own[myBl].p.presence.nm} picked ${myBl} first. Choose another Bloodline.`;myBl='';room.presence({bl:null,bt:null})}
  if(!myBl&&!autoPicked&&meP){autoPicked=true;const want=typeof pickBl!=='undefined'?pickBl:null;if(want&&!own[want]){myBl=want;room.presence({bl:want,bt:Date.now()})}}}
 if(N.host&&N.pub)advertise();if(N.host&&room){const me0=me$();if(me0&&(me0.presence||{}).gk!==lobbyKind)room.presence({gk:lobbyKind})}
 const hostP=(room.peers().find(p=>p.presence&&p.presence.role==='host')||{}).presence||{},KK=GK[N.host?lobbyKind:hostP.gk]||GK.cardroom;
 $('#lbInfo').textContent=(N.host&&N.pub?`Your game is listed in Open games. Players who are looking can join until you start. `:N.host?`Tell your friends to open HEIRLINE, tap Play Online and enter code ${code}. Empty seats are filled by the computer. `:`Waiting for the host to start. Pick your Bloodline below. `)+(N.host&&N.pub&&KK.comp?'Ranked games need at least one other person to start.':'');
 $('#lbPlayers').innerHTML=ppl.map(p=>`<div class="rank" style="--c:${p.presence.bl?BL[p.presence.bl]:'#555'}"><span class="n">${p.presence.role==='host'?'★':'•'}</span><span class="who">${esc(p.presence.nm)}${p.isMe&&p.sameTab?' (you)':''}<br><small style="color:var(--muted);font-weight:400">${p.presence.bl||'Choosing a Bloodline'}</small></span></div>`).join('')+(N.host&&lobbyAI?`<div class="rank" style="--c:#555"><span class="n">+${lobbyAI}</span><span class="who">Computer player${lobbyAI>1?'s':''}</span></div>`:'');
 const OWN=claims(ppl),taken=new Set(Object.keys(OWN).filter(b=>!(OWN[b].p.isMe&&OWN[b].p.sameTab)));
 $('#lbBl').innerHTML=BLS.map(b=>`<button class="${b===myBl?'sel':''}" data-b="${b}" ${taken.has(b)?'disabled style="opacity:.45"':''}>${b}${taken.has(b)?`<br><small style="font-size:10px;opacity:.8">${esc(cut(OWN[b].p.presence.nm,10))}</small>`:''}</button>`).join('');
 $('#lbMsg').textContent=bumpMsg||(myBl?'':'Pick a Bloodline. First to pick one keeps it. If you don\'t pick, you get one at random.');
 $('#lbBl').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;bumpMsg='';myBl=b.dataset.b;room.presence({bl:myBl,bt:Date.now()});drawLobby()};
 if(N.host){const humans=ppl.length,max=4-humans;lobbyAI=Math.min(lobbyAI,max);if(humans===1&&lobbyAI<1&&!(N.pub&&KK.comp))lobbyAI=1;
  $('#lbHost').innerHTML=`<div id="lbKind">${modePicker(lobbyKind)}</div><h2 style="margin-top:14px">Length</h2><div class="seg" id="lbMode"><button data-m="full" class="${lobbyMode==='full'?'sel':''}">Full · ${FULLR} rounds</button><button data-m="quick" class="${lobbyMode==='quick'?'sel':''}">Quick · 3 rounds</button></div>
  <h2 style="margin-top:14px">Computer players</h2><div class="seg" id="lbAI">${[0,1,2,3].filter(n=>n<=max).map(n=>`<button data-n="${n}" class="${n===lobbyAI?'sel':''}" ${humans===1&&n===0&&!(N.pub&&KK.comp)?'disabled style="opacity:.35"':''}>${n}</button>`).join('')}</div>
  <button class="btn pri" id="lbStart" style="margin-top:18px"${N.pub&&KK.comp&&humans<2?' disabled':''}>${N.pub&&KK.comp&&humans<2?'Waiting for another player…':`Start the game · ${humans+lobbyAI} players${humans>=2&&KK.comp?' · Ranked':''}`}</button>`;
  $('#lbMode').onclick=e=>{const b=e.target.closest('button');if(b){lobbyMode=b.dataset.m;drawLobby()}};
  bindModePicker($('#lbKind'),lobbyKind,k=>{lobbyKind=k;drawLobby()});
  $('#lbAI').onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled){lobbyAI=+b.dataset.n;drawLobby()}};
  $('#lbStart').onclick=()=>{if(N.pub&&GK[lobbyKind].comp&&lobbyPeople().length<2)return;hostStart()}}else $('#lbHost').innerHTML=`<h2 style="margin-top:18px">Mode</h2><div class="mp-ro">${modeSummary(GK[hostP.gk]?hostP.gk:'cardroom')}</div>`}

/* ---------- host ---------- */
let pend=null,turnWait=null,notes=[],nid=0,lastAct={},pubT=0,pubQ=false,overInfo=null,seq=0;
function hostStart(){const ppl=lobbyPeople();const used=new Set();const OWN=claims(ppl);const seats=ppl.map(p=>{let b=p.presence.bl;const want=b;if(!b||used.has(b)||(OWN[b]&&OWN[b].p.peer!==p.peer))b=null;if(b)used.add(b);return{name:cut(p.presence.nm,16),bl:b,want,human:true,rid:p.peer}});
 for(let i=0;i<lobbyAI&&seats.length<4;i++)seats.push({name:null,bl:null,human:false});
 seats.forEach(s=>{if(!s.bl){s.bl=BLS.find(b=>!used.has(b));used.add(s.bl)}if(!s.name)s.name=s.bl});
 started=true;dirLeave();N.kind=lobbyKind;try{hlTrack('online',{kind:lobbyKind,players:ppl.length,pub:!!N.pub})}catch(e){}N.ranked=GK[lobbyKind].comp&&ppl.length>=2;window.HL_HARD=!!GK[lobbyKind].hard;newGameSeats(seats,lobbyMode);MYSEAT=0;G.remote=p=>p.rid&&!p.ai&&p.i!==MYSEAT?proxy(p):null;
 const oRender=UI.render,oFlash=UI.flash;UI.render=()=>{oRender();publish()};UI.flash=(c,t)=>{note(-1,'','',[c],t);return oFlash(c,t)};
 $('#ticker').innerHTML='';go('game');SFX.shuffle();render();
 G.players.forEach(p=>{const st=seats[p.i]||{};const sw=st.want&&st.want!==p.bl?`Someone else picked ${st.want} first, so you play ${p.bl} this game. `:'';if(p.rid&&p.i!==MYSEAT)note(p.i,`You play ${p.bl}`,sw+`Your secret Agenda is "${p.agenda.name}": ${p.agenda.text} Win by having the most Legacy after ${G.rounds} rounds, or by reaching ${G.win} first.`,[])});
 (async()=>{await UI.info(`You play ${G.players[0].bl}`,`Your secret Agenda is "${G.players[0].agenda.name}": ${G.players[0].agenda.text} Friends are playing on their own phones. Keep this screen open: your phone runs the game.`);
  const res=await run();overInfo={r:res.rank.map(p=>p.i),e:res.early?1:0,k:G.kol?1:0,n:res.notes.slice(0,4).map(t=>cut(t,90))};publish(true);showOver(res)})()}
function note(s,t,x,cards,flash){notes.push({id:++nid,s,t:cut(t,90),x:cut(x,300),c:(cards||[]).slice(0,6).map(ci),f:flash?cut(flash,60):undefined,by:G&&G.cur?G.cur.i:-1});if(notes.length>4)notes.shift();publish()}
function Q(p,q,fb){if(p.ai)return Promise.resolve(fb());return new Promise(res=>{pend=Object.assign({id:++seq*7+1,s:p.i},q);pend.res=res;pend.fb=fb;publish(true)})}
function proxy(p){return{
 ask:(t,c)=>Q(p,{k:'ask',t:cut(t,200),c:ci(c)},()=>false).then(v=>!!v),
 pick:(t,opts,cancel)=>Q(p,{k:'pick',t:cut(t,140),o:opts.slice(0,14).map(o=>[cut(o.l,70),o.no?1:0,ci(o.c),cut(o.sub,64)]),x:cancel?1:0},()=>{const ok=opts.map((o,i)=>i).filter(i=>!opts[i].no);return cancel?-1:ok[0]??0}).then(i=>i==null||i<0||!opts[i]?null:opts[i].v),
 cards:(t,cards,o={})=>o.pick?Q(p,{k:'cards',t:cut(t,120),c:cards.slice(0,12).map(ci)},()=>0).then(i=>cards[i]||cards[0]):(note(p.i,t,'',cards),Promise.resolve(null)),
 number:(t,a,b)=>Q(p,{k:'num',t:cut(t,80),a,b},()=>a).then(v=>Math.max(a,Math.min(b,+v||0))),
 info:(t,x,cards=[])=>{note(p.i,t,x,cards);return Promise.resolve()},
 name:t=>Q(p,{k:'name',t:cut(t,140)},()=>pickR(Object.values(C)).id).then(id=>C[id]?id:pickR(Object.values(C)).id),
 respond:(ch,opts)=>Q(p,{k:'resp',ch:ch.slice(-3).map(k=>[cut(k.o.name,16),cut(k.c.name,30),k.t?cut(k.t.name,16):'']),o:opts.slice(0,4).map(s=>[ci(s.c),s.hand?1:0])},()=>-1).then(i=>i==null||i<0?null:opts[i]),
 tiles:o=>Q(p,{k:'tiles',o:{r:o.r,me:o.me,them:o.them,foe:cut(o.foe,16),tiles:o.tiles,theirs:o.theirs,led:o.led}},()=>pickR(o.tiles)).then(v=>o.tiles.includes(v)?v:o.tiles[0]),
 council:async pp=>{const left=dealsLeft(pp),o=[];rivals(pp).forEach(t=>{o.push({l:`Pact with ${t.name}`,sub:'Neither of you Challenges the other this round.',v:{t,kind:'pact'}});
   o.push({l:`Buy a card from ${t.name}`,sub:'Pay 3 Gold for a random card from their hand.',v:{t,kind:'buy'},no:pp.gold<3||!t.hand.length});
   o.push({l:`Sell a card to ${t.name}`,sub:'Give them a card from your hand for 2 Gold.',v:{t,kind:'sell'},no:!pp.hand.length||t.gold<2})});
  const v=await proxy(pp).pick(`The Council: make up to ${left} deal${left>1?'s':''}. Gold and cards swap right away. Tap Cancel for no more deals.`,o.filter(x=>!pp.r.asked[x.v.t.i+x.v.kind]),true);
  if(v&&v.kind==='sell')v.card=await proxy(pp).cards(`Which card do you sell to ${v.t.name}?`,pp.hand,{pick:true});return v},
 turn:pp=>new Promise(res=>{turnWait={s:pp.i,res,busy:false};pend=null;publish(true)})}}
function snapshot(){const P=G.players;return{kd:G.kingD||null,ins:G.insp==null?-1:G.insp,kg:G.kingAt==null?-1:G.kingAt,tp:G.cur&&G.cur.r?G.cur.r.phase||'':'',v:++seq,rd:G.round,rs:G.rounds,ph:G.phase,md:G.mode,gk:N.kind||'cardroom',w:G.win,ev:G.event?CI[G.event]:-1,tr:G.trial?CI[G.trial]:-1,cu:G.cur?G.cur.i:-1,
 gr:[G.r.noChal?1:0,G.r.noMoves?1:0,G.r.curfew?1:0,G.r.black?CI[G.r.black]:-1,G.r.blackBy??-1],bk:[...(G.r.block||[])],pc:[...(G.r.pacts||[])],
 P:P.map(p=>({n:p.name,b:p.bl,id:p.rid||'',l:p.legacy,g:p.gold,s:p.signal,h:p.hand.map(ci),dk:p.deck.length,
  bd:p.board.map(h=>[ci(h.c),h.mod,h.tmp,(h.asc?1:0)|(h.snared>=G.round?2:0),Object.keys(h.used||{}).filter(k=>h.used[k]===G.round),(h.inh||[]).map(id=>CI[id]??-1)]),
  st:p.set.map(s=>[ci(s.c),s.shown?1:0]),a:AGENDAS.indexOf(p.agenda),f:(p.out?1:0)|(p.marked?2:0)|(p.otg?4:0)|(p.ai?8:0),rr:(p.g&&p.g.raids)||0,
  r:[p.r.chal||0,p.r.asc||0,p.r.heir||0,p.r.cards||0,p.r.chalMax||0,p.r.detained||0],pl:(p.r.played||[]).map(id=>CI[id]),cb:(p.r.combos||[]).map(id=>COMBOS.findIndex(x=>x.id===id)),k:lastAct[p.i]||0})),
 lg:G.log.slice(-4).map(t=>cut(t,80)),q:pend?Object.fromEntries(Object.entries(pend).filter(([k])=>k!=='res'&&k!=='fb')):turnWait?{k:'turn',s:turnWait.s,id:-2}:null,nt:notes,ov:overInfo}}
function publish(now){if(!N.host||!room||!G)return;if(!now){if(pubQ)return;pubQ=true;setTimeout(()=>{pubQ=false;publish(true)},120);return}
 let st=snapshot();if(bytes({st})>3800)st.lg=[];if(bytes({st})>3800)st.nt=st.nt.slice(-2).map(n=>Object.assign({},n,{x:cut(n.x,120)}));if(st.q&&st.q.o&&bytes({st})>3800)st.q.o=st.q.o.map(o=>[o[0],o[1],o[2],'']);
 if(bytes({st})>3950){st.P.forEach(p=>{p.h=p.h.slice(0,8)})}
 room.presence({st}).catch(e=>console.warn('publish',e&&e.message))}
function hostPeers(ch){if(!started){drawLobby();return}
 for(const l of ch.left||[]){const p=G.players.find(x=>x.rid===l.peer);if(p&&!p.ai){p.ai=true;L(`${p.name} left. The computer takes over their seat`);
  if(pend&&pend.s===p.i){const r=pend.res,f=pend.fb;pend=null;r(f())}if(turnWait&&turnWait.s===p.i){const t=turnWait;turnWait=null;aiTurn(p).then(()=>t.res())}publish(true)}}
 for(const pr of others()){const p=G.players.find(x=>x.rid===pr.peer);if(!p||p.ai)continue;const ps=pr.presence;
  if(pend&&pend.s===p.i&&ps.a&&ps.a.id===pend.id){const r=pend.res;pend=null;r(ps.a.v);publish(true)}
  if(turnWait&&turnWait.s===p.i&&!turnWait.busy&&ps.ac&&ps.ac.n>(lastAct[p.i]||0)){const a=ps.ac;lastAct[p.i]=a.n;
   if(a.a==='end'){const t=turnWait;turnWait=null;publish(true);t.res()}
   else{turnWait.busy=true;const tw=turnWait;runAct(p,a).catch(e=>console.warn('RUNACT',e&&e.stack)).finally(()=>{tw.busy=false;if(turnWait===tw){pend=null}render();publish(true);if(over()&&turnWait===tw){turnWait=null;tw.res()}})}}}}

/* ---------- player (client) ---------- */
function decode(st){window.__tp=st.tp||'';const P=st.P.map((x,i)=>({i,name:x.n,bl:x.b,rid:x.id,legacy:x.l,gold:x.g,signal:x.s,hand:x.h.map(cd),deck:new Array(x.dk).fill(null),disc:[],
  board:x.bd.map(b=>({c:cd(b[0]),mod:b[1],tmp:b[2],asc:!!(b[3]&1),snared:b[3]&2?st.rd:0,used:Object.fromEntries(b[4].map(k=>[k,st.rd])),inh:b[5].map(j=>CK[j]).filter(Boolean),round:0})),
  set:x.st.map(s=>({c:cd(s[0]),shown:!!s[1],known:true})),agenda:AGENDAS[x.a]||AGENDAS[0],out:!!(x.f&1),marked:!!(x.f&2),otg:!!(x.f&4),ai:!!(x.f&8),held:[],
  g:{raids:x.rr,bonds:{}},r:{chal:x.r[0],asc:x.r[1],heir:x.r[2],cards:x.r[3],chalMax:x.r[4],detained:x.r[5],asked:{},partners:[],played:(x.pl||[]).map(j=>CK[j]),combos:(x.cb||[]).map(j=>COMBOS[j]&&COMBOS[j].id)},k:x.k}));
 const g={kingD:st.kd,insp:st.ins>=0?st.ins:null,kingAt:st.kg>=0?st.kg:null,online:true,round:st.rd,rounds:st.rs,phase:st.ph,mode:st.md,win:st.w,event:st.ev>=0?CK[st.ev]:null,trial:st.tr>=0?CK[st.tr]:null,players:P,log:st.lg,events:[0],trials:[],
  r:{noChal:st.gr[0],noMoves:st.gr[1],curfew:st.gr[2],black:st.gr[3]>=0?CK[st.gr[3]]:null,blackBy:st.gr[4],block:new Set(st.bk),pacts:new Set(st.pc),ally:[]}};g.cur=st.cu>=0?P[st.cu]:null;return g}
function clientPeers(){const h=room.peers().find(p=>p.presence&&p.presence.role==='host');
 if(!h){if(started){started=false;N.client=false;UI.info('The host left','The game ended because the host closed it.').then(()=>N.leave())}else drawLobby();return}
 hostPeer=h.peer;const st=h.presence.st;if(!st){drawLobby();return}if(st.v===lastSeq)return;lastSeq=st.v;
 myPeer=(me$()||{}).peer;const seat=st.P.findIndex(x=>x.id===myPeer);if(seat<0){if(!started){$('#lbMsg').textContent='The game started without you. Ask the host to start a new room.'}return}
 if(!started){started=true;N.client=true;N.kind=st.gk||'cardroom';N.ranked=!!(GK[N.kind]||{}).comp;window.HL_HARD=!!(GK[N.kind]||{}).hard;dirLeave();$('#ticker').innerHTML='';go('game');SFX.shuffle()}
 G=decode(st);MYSEAT=seat;const mine=G.players[seat];
 N.myTurn=!!(st.q&&st.q.k==='turn'&&st.q.s===seat);N.waiting=actN>(mine.k||0);
 (st.lg||[]).forEach(t=>{if(!N.seenLog||!N.seenLog.includes(t))tick(t)});N.seenLog=st.lg;
 render();
 for(const n of st.nt||[])if(n.id>seenNote){seenNote=n.id;if(n.f){if(n.by!==seat)UI.flash(cd(n.c[0])||C[CK[0]],n.f)}else if(n.s===seat)queue.push({note:n})}
 if(st.q&&st.q.k!=='turn'&&st.q.s===seat&&st.q.id!==answered&&!(showing&&showing.id===st.q.id)&&!queue.some(x=>x.q&&x.q.id===st.q.id))queue.push({q:st.q});
 if(st.ov&&!N.overShown){N.overShown=true;queue.push({over:st.ov})}
 pump()}
async function pump(){if(pumping)return;pumping=true;try{while(queue.length){const it=queue.shift();
  if(it.note){await UI.info(it.note.t,it.note.x,it.note.c.map(cd).filter(Boolean))}
  else if(it.q){showing=it.q;const v=await askLocal(it.q);showing=null;answered=it.q.id;await room.presence({a:{id:it.q.id,v:v===undefined?null:v}})}
  else if(it.over){const r=it.over.r.map(i=>G.players[i]);G.kol=!!it.over.k;G.phase='Over';showOver({rank:r,early:!!it.over.e,notes:it.over.n||[]})}}}finally{pumping=false}}
async function askLocal(q){switch(q.k){
 case'ask':return UI.ask(q.t,cd(q.c));
 case'pick':return UI.pick(q.t,q.o.map((o,i)=>({l:o[0],no:!!o[1],c:cd(o[2]),sub:o[3],v:i})),!!q.x).then(v=>v==null?-1:v);
 case'cards':{const cs=q.c.map(cd);const c=await UI.cards(q.t,cs,{pick:true});return Math.max(0,cs.indexOf(c))}
 case'num':return UI.number(q.t,q.a,q.b);
 case'name':return UI.name(q.t,Object.values(C).filter(c=>!['Event','Trial'].includes(c.type)).map(c=>({id:c.id,name:c.name})));
 case'resp':{const opts=q.o.map(o=>({c:cd(o[0]),hand:!!o[1]}));const ch=q.ch.map(k=>({o:{name:k[0]},c:{name:k[1]},t:k[2]?{name:k[2]}:null}));const s=await UI.respond(ch,opts);return s?opts.indexOf(s):-1}
 case'tiles':return UI.tiles(q.o)}return null}
N.act=a=>{if(N.waiting||!N.myTurn)return;actN++;N.waiting=true;render();room.presence({ac:Object.assign({n:actN},a)})};

function onPeers(ch){if(!room)return;if(N.host)hostPeers(ch);else clientPeers()}
})();
