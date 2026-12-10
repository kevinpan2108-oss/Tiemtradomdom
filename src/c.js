/* ====== ÂM THANH ====== */
const AU={ctx:null,master:null,noise:null,pourNode:null};
function auInit(){
 if(AU.ctx){if(AU.ctx.state==='suspended')AU.ctx.resume();return}
 try{AU.ctx=new(window.AudioContext||window.webkitAudioContext)();const c=AU.ctx;AU.master=c.createGain();AU.master.gain.value=G.music?.55:0;AU.master.connect(c.destination);
  const buf=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;AU.noise=buf;startMusic()}catch(e){}
}
function setMusic(on){G.music=on;if(AU.master)AU.master.gain.setTargetAtTime(on?.55:0,AU.ctx.currentTime,.2);$('bMusic').style.opacity=on?1:.45;save()}
function env(o,g,t,a,hold,r,v){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,t+a+hold);g.gain.linearRampToValueAtTime(0,t+a+hold+r);o.start(t);o.stop(t+a+hold+r+.05)}
function startMusic(){
 const c=AU.ctx,bpm=68,beat=60/bpm;let next=c.currentTime+.2,bi=0;
 const CH=[[57,60,64,67],[53,57,60,64],[48,52,55,59],[55,59,62,64]],PEN=[69,72,74,76,79,81,84];
 const mf=m=>440*Math.pow(2,(m-69)/12);
 const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1100;lp.connect(AU.master);
 function pad(m,t,d){const o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.value=mf(m);o.connect(g);g.connect(lp);env(o,g,t,.9,d*.6,1.4,.045)}
 function pluck(m,t){const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=mf(m);o.connect(g);g.connect(AU.master);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.07,t+.01);g.gain.exponentialRampToValueAtTime(.0008,t+1.6);o.start(t);o.stop(t+1.7)}
 setInterval(()=>{if(!G.music||document.hidden){next=Math.max(next,c.currentTime);return}
  while(next<c.currentTime+.7){const chord=CH[Math.floor(bi/4)%4];if(bi%4===0)chord.forEach((m,k)=>pad(m-12+(k>2?0:0),next,beat*4));
   if(Math.random()<.5)pluck(rnd(PEN),next+(Math.random()<.5?0:beat/2));
   if(G.decor.includes('music')&&bi%2===0)pluck(rnd(PEN)+12,next+beat/4);
   bi++;next+=beat}},140);
}
function tone(f,d,type,v,delay,slide){if(!AU.ctx||!G.music)return;const c=AU.ctx,t=c.currentTime+(delay||0),o=c.createOscillator(),g=c.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);g.gain.setValueAtTime(v||.1,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+.02)}
const SFX={ding:()=>{tone(880,.5,'sine',.12);tone(1320,.7,'sine',.07,.08)},coin:()=>{tone(990,.12,'square',.04);tone(1480,.22,'square',.04,.09)},pop:()=>tone(520,.12,'sine',.1,0,900),
 heart:()=>{tone(660,.2,'triangle',.1);tone(880,.3,'triangle',.08,.1);tone(1100,.4,'triangle',.06,.2)},level:()=>[523,659,784,1046].forEach((f,i)=>tone(f,.4,'triangle',.1,i*.12)),tap:()=>tone(400,.06,'sine',.08)};
function pourStart(){if(!AU.ctx||!G.music)return;const c=AU.ctx,s=c.createBufferSource();s.buffer=AU.noise;s.loop=true;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=1800;f.Q.value=.8;const g=c.createGain();g.gain.value=.0;g.gain.linearRampToValueAtTime(.18,c.currentTime+.15);s.connect(f);f.connect(g);g.connect(c.destination);s.start();AU.pourNode={s,g}}
function pourStop(){if(!AU.pourNode)return;const{s,g}=AU.pourNode;g.gain.setTargetAtTime(0,AU.ctx.currentTime,.05);setTimeout(()=>{try{s.stop()}catch(e){}},200);AU.pourNode=null}

/* ====== TIỆN ÍCH UI ====== */
function toast(t){const d=document.createElement('div');d.className='toast';d.textContent=t;$('toasts').appendChild(d);while($('toasts').children.length>3)$('toasts').firstChild.remove();setTimeout(()=>d.remove(),2900)}
function buzz(n){try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}}
function addCoins(n){G.coins+=n;uiTop()}
function uiTop(){
 const l=lvl();$('shopName').innerHTML=(G.name?G.name+' · ':'')+PERSONAL.shop+'<small>Cấp '+l+' · '+LVN[Math.min(l-1,LVN.length-1)]+' · '+PHN[NIGHT.phase]+(NIGHT.rain?' 🌧️':'')+'</small>';
 const a=LEVELS[l-1],b=LEVELS[l]||null;$('xp').firstChild.style.width=(b?Math.min(100,(G.served-a)/(b-a)*100):100)+'%';
 $('coins').textContent=G.coins;badges()}
function badges(){
 dqEnsure();const qn=G.dq.list.filter(q=>q.done&&!q.claimed).length;$('bdQ').hidden=qn<=0;$('bdQ').textContent=qn;
 let st=0;for(const s of SP){const h=G.hearts[s.id]||0;for(let i=0;i<3;i++)if(h>=HEART_AT[i]&&!G.read[s.id+i])st++}for(const k in G.story)st+=G.story[k].unseen||0;$('bdFr').hidden=st<=0;$('bdFr').textContent=st}
function dialog(html,btns){const w=$('dlgWrap');w.className='dlg';w.hidden=false;w.innerHTML='<div class="box">'+html+'<div style="display:flex;gap:8px;justify-content:center;margin-top:12px;flex-wrap:wrap">'+btns.map((b,i)=>'<button class="btn'+(b.ghost?' ghost':'')+'" data-d="'+i+'">'+b.t+'</button>').join('')+'</div></div>';
 w.onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;const x=btns[+b.dataset.d];w.hidden=true;w.innerHTML='';if(x.f)x.f()}}
function closeDlg(){$('dlgWrap').hidden=true;$('dlgWrap').innerHTML=''}

/* ====== PHA TRÀ ====== */
const FAV={rabbit:'cuc|mat',fox:'den|mat,que',owl:'cuc|oai',hedgehog:'xanh|dao',deer:'xanh|bac',cat:'den|mat',squirrel:'olong|que',panda:'olong|dao,hong',firefly:'olong|sao',dragon:'cuc|sao'};
function favName(s){const k=FAV[s.id].split('|');return teaOf(k[0],k[1]?k[1].split(','):[]).name}
let tipOn=G.served<3,ticketOk=false;
const STG=['cup','tea','heat','steep','add','pour'];
const STGT={cup:'Chọn ly',tea:'Chọn trà, đong lá',heat:'Đun nước',steep:'Ủ trà',add:'Thêm vị',pour:'Rót trà'};
function hintOn(){return lvl()<=3}
function idealDoseNow(){return sel.base?idealDose(sel.base,sel.cup):0}
function chipTags(o){return Object.keys(o.tags).slice(0,2).map(t=>TAGN[t]).join(' · ')}
function pourCupSVG(col,p,pouring){
 const lvlY=74-41*p,z0=74-41*ZONE[1],z1=74-41*ZONE[0];
 return '<svg viewBox="0 0 100 100"><defs><clipPath id="cp"><path d="M25 33h44v19a22 22 0 0 1-22 22 22 22 0 0 1-22-22z"/></clipPath></defs><ellipse cx="47" cy="90" rx="30" ry="5" fill="rgba(0,0,0,.3)"/><path d="M22 30h50v22a25 25 0 0 1-25 25 25 25 0 0 1-25-25z" fill="#fff4e2"/><path d="M25 33h44v19a22 22 0 0 1-22 22 22 22 0 0 1-22-22z" fill="#2b2238"/><g clip-path="url(#cp)"><rect x="20" y="'+lvlY+'" width="60" height="60" fill="'+col+'"/><rect x="20" y="'+z0+'" width="60" height="'+(z1-z0)+'" fill="rgba(143,227,200,.32)"/><line x1="20" x2="80" y1="'+z0+'" y2="'+z0+'" stroke="#8fe3c8" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="20" x2="80" y1="'+z1+'" y2="'+z1+'" stroke="#8fe3c8" stroke-width="1.6" stroke-dasharray="4 3"/></g><path d="M72 36h5a8 8 0 0 1 0 16h-6" fill="none" stroke="#fff4e2" stroke-width="4" stroke-linecap="round"/>'+(pouring?'<rect x="45.5" y="12" width="3.6" height="'+Math.max(2,lvlY-12)+'" rx="1.8" fill="'+col+'"/>':'')+'<text x="30" y="'+(pouring?16:20)+'" font-size="24" transform="rotate('+(pouring?-28:-6)+' 40 12)">🫖</text></svg>'}
function updPourVis(){const pv=$('pv');if(!pv)return;const t=sel.base?teaOf(sel.base,sel.ings):null;pv.innerHTML=pourCupSVG(t?mixCol(t.col,.85):'#c9a36a',prog,pouring)}

// ---- Thành thạo công thức: pha tay chuẩn 3 lần thì được pha theo công thức đã nhớ ----
const MASTER_N=3;
function mastery(k){G.mastery=G.mastery||{};return G.mastery[k]||(G.mastery[k]={n:0})}
function isMaster(k){return !!(k&&G.recipes[k]&&((G.mastery||{})[k]||{n:0}).n>=MASTER_N)}
function autoBrewStart(){
 const k=sel.base,rc=G.recipes[k];if(!isMaster(k)||bw.auto||bw.stage!=='tea'||bw.dose<1||!guest||guest.state!=='order')return;
 const B=BASES[k],g0=guest,dose=idealDoseNow();bw.auto=true;bw.dose=dose;
 const steps=[['🔥','Đun nước tới '+rc.t+'°C'],B.rinse?['🫖','Tráng trà, đổ bỏ nước đầu']:null,['⏱','Ủ '+(rc.s/2).toFixed(1)+' phút, theo nếp tay quen'],['🍵','Lọc trà ra ấm']].filter(Boolean);
 $('stepTitle').textContent='📜 Pha theo công thức';
 $('stepBody').innerHTML='<div class="autoRun"><b id="autoTxt"></b><div class="autoBar"><i id="autoFill"></i></div><small>Bạn đã pha chuẩn món này nhiều lần. Tay tự nhớ.</small></div>';
 const n=steps.length;let i=0;const go=()=>{
  if(!bw.auto||guest!==g0||g0.state!=='order')return;
  if(i<n){$('autoTxt').textContent=steps[i][0]+' '+steps[i][1];$('autoFill').style.width=Math.round((i+1)/n*100)+'%';SFX.tap();i++;setTimeout(go,900);return}
  const r=brewQ(k,sel.ings,rc.t,rc.s,!!B.rinse,0);bw.temp=rc.t;bw.s=rc.s;bw.rinsed=!!B.rinse;bw.Q=Math.min(r.Q,.86);bw.fb=[];bw.parts=r;bw.quick=true;bw.auto=false;bw.stage='add';SFX.ding();toast('📜 Trà đã ra vị. Thêm vị rồi rót nhé!');renderBrew()};
 setPourUI();go()}
function masteryNote(){const k=sel.base;if(!k)return '';const m=((G.mastery||{})[k]||{n:0}).n;
 if(isMaster(k))return '<button id="autoBrew" class="autoB">📜 Pha theo công thức<small>Đã thành thạo '+BASES[k].n+'</small></button>';
 return '<div class="stepNote tp">📜 Thành thạo '+BASES[k].n+': '+Math.min(m,MASTER_N)+'/'+MASTER_N+' ly pha chuẩn. Đủ '+MASTER_N+' ly là bạn được pha nhanh bằng công thức.</div>'}
function renderBrew(){
 const l=lvl(),st=bw.stage,idx=STG.indexOf(st),sc=(document.querySelector('#stepBody .chips')||{}).scrollLeft||0;
 $('steps').innerHTML=STG.map((s,i)=>'<i class="'+(i===idx?'on':i<idx?'done':'')+'"></i>').join('');
 $('tip').hidden=!(st==='tea'||st==='add');
 $('stepTitle').textContent=(idx+1)+'/6 · '+STGT[st];
 let h='';
 if(st==='cup')h='<div class="cups">'+['s','m','l'].map(k=>{const C=CUPS[k];return '<button class="cupc'+(sel.cup===k?' sel':'')+'" data-cup="'+k+'">'+cupSVG('#ead6b0',C.sz)+'<b>'+C.n+'</b><small>'+C.ml+' ml</small></button>'}).join('')+'</div>';
 else if(st==='tea'){
  h='<div class="chips">'+Object.keys(BASES).map(k=>{const B=BASES[k],lock=B.lv>l;return '<button class="chip'+(sel.base===k?' sel':'')+(lock?' lock dis':'')+'" data-b="'+k+'"><span class="em">'+B.e+'</span>'+(lock?'Cấp '+B.lv:B.n+'<span class="tg2">'+chipTags(B)+'</span>')+'</button>'}).join('')+'</div>';
  h+=sel.base?'<div class="dose"><button data-dose="-1" aria-label="Bớt">−</button><div class="dv"><b>🥄 '+bw.dose+' thìa</b><small>'+(hintOn()?'gợi ý '+idealDoseNow()+' thìa':'1 thìa ≈ 1 g lá trà')+'</small></div><button data-dose="1" aria-label="Thêm">+</button></div>'+masteryNote():'<div class="stepNote">Chạm vào một loại lá trà ↑</div>'}
 else if(st==='heat')h='<div class="chips" id="waters">'+Object.keys(WATERS).map(k=>{const w=WATERS[k],lock=w.lv>l,nr=w.rain&&!NIGHT.rain;return '<button class="chip'+((sel.water||'suoi')===k?' sel':'')+(lock||nr?' lock dis':'')+'" data-w="'+k+'"><span class="em">'+w.e+'</span>'+(lock?'Cấp '+w.lv:nr?'Khi mưa':w.n)+'</button>'}).join('')+'</div><div class="gauge" id="gg"><div class="f"></div><div class="z"></div><div class="mk"></div><div class="v"></div></div><div class="flameRow"><span>🔥</span><input type="range" id="flame" min="0" max="100" value="'+(bw.flame||0)+'" aria-label="Ngọn lửa"><span style="font-size:20px">🔥</span></div>';
 else if(st==='steep')h='<div class="steepRow"><div class="ring"><svg viewBox="0 0 100 100"><circle class="rbg" cx="50" cy="50" r="42"/><circle id="rzn" class="rzn" cx="50" cy="50" r="42" stroke-dasharray="0 264"/><circle id="rmk" class="rmk" cx="50" cy="50" r="42" stroke-dasharray="0 264" style="display:none"/><circle id="rpg" class="rpg" cx="50" cy="50" r="42" stroke-dasharray="264" stroke-dashoffset="264"/></svg><div class="rc"><b id="rt">0.0</b><small>phút</small></div></div><div class="sniffCol"><button id="sniff">👃 Giữ để ngửi hương</button><div id="aroma">Mở nắp ngửi để biết trà đã ra hương chưa. Mở nắp lâu thì trà ủ chậm lại.</div></div></div>';
 else if(st==='add')h='<div class="chips">'+Object.keys(INGS).map(k=>{const I=INGS[k],lock=I.lv>l,on=sel.ings.includes(k);return '<button class="chip'+(on?' sel':'')+(lock?' lock dis':'')+'" data-i="'+k+'"><span class="em">'+I.e+'</span>'+(lock?'Cấp '+I.lv:I.n+'<span class="tg2">'+chipTags(I)+'</span>')+'</button>'}).join('')+'</div>';
 else h='<div class="pv" id="pv"></div>';
 $('stepBody').innerHTML=h;const ch=document.querySelector('#stepBody .chips');if(ch)ch.scrollLeft=sc;
 updPourVis();updCup()}
function updCup(){const t=sel.base?teaOf(sel.base,sel.ings):null;let col=t?t.col:'#5a4a56';if(t&&bw.stage==='steep'&&bw.steeping)col=mixCol(col,Math.min(1,.2+bw.s/9));else if(t&&bw.stage==='heat')col=mixCol(col,.18);$('cupBox').innerHTML=cupSVG(col,64);
 updTaste();setPourUI()}
function srcLine(){const g=guest;if(!g||g.hideTags||!g.want)return '';
 const ps=g.want.map(w=>{const arr=[];for(const k in BASES)if(BASES[k].lv<=lvl()&&(BASES[k].tags[w]||0)>0)arr.push([BASES[k].n,BASES[k].tags[w]]);for(const k in INGS)if(INGS[k].lv<=lvl()&&(INGS[k].tags[w]||0)>0)arr.push([INGS[k].n,INGS[k].tags[w]]);arr.sort((x,y)=>y[1]-x[1]);return 'vị '+TAGN[w]+' có ở '+arr.slice(0,3).map(x=>x[0]).join(', ')});
 return '💡 '+ps.join(' · ')}
function heatWord(T){return T<45?'Nước mới ấm, chưa có bọt':T<62?'Đáy ấm bắt đầu nổi bọt li ti':T<72?'Bọt nhỏ như mắt tôm (≈70°C)':T<82?'Bọt to hơn, như mắt cua (≈80°C)':T<92?'Sủi tăm đều như mắt cá (≈85–90°C)':T<98?'Sủi tăm dày, hơi nước bốc nhiều (≈95°C)':'Nước sôi bùng! (100°C)'}
function steepWord(d){return d<-3?'Nước còn trong veo, chưa ra vị':d<-1.3?'Nước ngả vàng nhạt, hương mới thoảng':d<-.7?'Gần được rồi, hương đang dậy lên':d<=.7?'Nước óng màu, hương thơm tròn đầy ✨':d<=2?'Nước sậm lại, bắt đầu hơi chát':'Quá đậm, đắng gắt rồi'}
function tasteWord(fb){if(!fb||!fb.length)return '';const f=fb[0];return /gắt/.test(f)?'Hơi gắt…':/nhạt/.test(f)?'Hơi nhạt…':/nhiều|chát|đắng/.test(f)?'Hơi đắng chát…':/non|chưa ra/.test(f)?'Chưa ra vị lắm…':/bụi/.test(f)?'Có chút vị bụi…':''}
function whenFree(fn){if(!$('dlgWrap').hidden)setTimeout(()=>whenFree(fn),500);else fn()}
function updTaste(){
 const g=guest;document.querySelectorAll('#bubble .tg span').forEach(s=>s.classList.remove('ok','part','bad'));
 if(!g||g.state!=='order'){ticketOk=false;return}
 const want=g.want&&!g.hideTags?g.want:[],th=g.th||{};
 let t=null;
 if(sel.base){t=teaOf(sel.base,sel.ings);const W=WATERS[sel.water||'suoi'];t.cup=sel.cup;for(const k in W.tags)t.tags[k]=(t.tags[k]||0)+W.tags[k]}
 let allOk=!!t&&(want.length>0);
 document.querySelectorAll('#bubble .tg span.bs').forEach(s=>s.classList.toggle('ok',s.dataset.bs==='b'?sel.base===g.base:sel.cup===g.cup));
 if(g.base&&sel.base!==g.base)allOk=false;
 for(const w of want){const v=t?(t.tags[w]||0):0,need=th[w]||1,sp=document.querySelector('#bubble .tg span[data-t="'+w+'"]');if(v<need)allOk=false;if(!sp)continue;
  sp.textContent=(th[w]?'thật ':'')+TAGN[w]+(t?' '+v+(th[w]?'/'+th[w]:''):'');
  if(t&&v>=need)sp.classList.add('ok');else if(t&&v>0)sp.classList.add('part')}
 if(g.avoid&&t&&(t.tags[g.avoid]||0)>0){allOk=false;const av=document.querySelector('#bubble .tg span.av');if(av)av.classList.add('bad')}
 ticketOk=allOk}
$('stepBody').addEventListener('click',e=>{
 if(!guest||guest.state!=='order')return;
 const cu=e.target.closest('[data-cup]');if(cu){sel.cup=cu.dataset.cup;bw.dose=0;bw.stage='tea';SFX.tap();renderBrew();return}
 const bs=e.target.closest('[data-b]');if(bs){const k=bs.dataset.b;if(BASES[k].lv>lvl()){toast('Mở khóa ở cấp '+BASES[k].lv);return}sel.base=k;SFX.tap();renderBrew();G.met=G.met||{};if(!G.met[k]){G.met[k]=1;save();showTeaIntro(k)}return}
 const ds=e.target.closest('[data-dose]');if(ds){bw.dose=Math.max(0,Math.min(10,bw.dose+(+ds.dataset.dose)));SFX.pop?SFX.pop():SFX.tap();renderBrew();return}
 const wt=e.target.closest('[data-w]');if(wt){const k=wt.dataset.w,W=WATERS[k];if(W.lv>lvl()){toast('Mở khóa ở cấp '+W.lv);return}if(W.rain&&!NIGHT.rain){toast('Chỉ hứng được nước mưa khi trời mưa');return}sel.water=k;SFX.tap();renderBrew();return}
 const ig=e.target.closest('[data-i]');if(ig){const k=ig.dataset.i;if(INGS[k].lv>lvl()){toast('Mở khóa ở cấp '+INGS[k].lv);return}const at=sel.ings.indexOf(k);if(at>=0)sel.ings.splice(at,1);else{if(sel.ings.length>=2)sel.ings.shift();sel.ings.push(k);G.met=G.met||{};if(!G.met['i_'+k]){G.met['i_'+k]=1;save();toast(INGS[k].e+' '+INGS[k].n+' mang vị '+chipTags(INGS[k])+'. Cho vào trà sau khi ủ xong.')}}SFX.tap();renderBrew()}
});
$('stepBody').addEventListener('click',e=>{if(e.target.closest('#autoBrew'))autoBrewStart()});
$('stepBody').addEventListener('input',e=>{if(e.target.id==='flame'){bw.flame=+e.target.value;bw.heating=bw.flame>0}});
function sniffSet(on){if(bw.stage!=='steep')return;bw.sniff=on;const b=$('sniff');if(b)b.classList.toggle('on',on);updGauge()}
$('stepBody').addEventListener('pointerdown',e=>{if(e.target.closest('#sniff')){e.preventDefault();sniffSet(true)}});
['pointerup','pointercancel','pointerleave'].forEach(ev=>$('stepBody').addEventListener(ev,e=>{if(bw.sniff)sniffSet(false)}));
function showTeaIntro(k){const B=BASES[k],e=idealOf(k,[]);
 const row=(ic,t,tx)=>'<div class="tin"><span class="ri">'+ic+'</span><div><b>'+t+'</b><small>'+tx+'</small></div></div>';
 dialog('<div style="font-size:38px">'+B.e+'</div><h3>'+B.n+'</h3><p class="rvq" style="margin:2px 0 6px">'+B.k+'</p><p style="text-align:left;font-size:13.5px;line-height:1.45;margin:0 0 6px">'+TSTORY[k]+'</p>'+row('🌡️','Nước','khoảng '+B.t[0]+'–'+B.t[1]+'°C, lúc bọt nước '+heatName(e.t))+row('⏱','Ủ',B.m[0]+'–'+B.m[1]+' phút'+(B.rinse?'. Cần 🫖 tráng trà trước':'. Không cần tráng trà'))+row('🥄','Lượng lá','khoảng '+idealDose(k,'m')+' thìa cho ly vừa')+row('👅','Vị',chipTags(B))+'<p style="font-size:12.5px;color:var(--mut);margin:6px 0 0">'+B.info+'</p>',[{t:'Bắt đầu pha'}])}
$('stepBack').addEventListener('click',()=>{if(bw.steeping||pouring)return;const i=STG.indexOf(bw.stage);if(i<=0)return;const prev=STG[i-1];
 if(prev==='cup'){bw.dose=0}
 if(prev==='tea'){bw.temp=20;bw.flame=0;bw.heating=false}
 if(prev==='heat'){bw.temp=20;bw.flame=0;bw.heating=false;bw.s=0;bw.rinsed=false;bw.Q=null}
 if(prev==='steep'){bw.s=0;bw.rinsed=false;bw.Q=null;bw.quick=false}
 bw.stage=prev;SFX.tap();renderBrew()});
let bw={auto:false,stage:'cup',temp:20,s:0,heating:false,steeping:false,Q:null,fb:[],quick:false,rinsed:false,dose:0,flame:0,sniff:false},bwStep=0;
function resetBrew(){bw={auto:false,stage:'cup',temp:20,s:0,heating:false,steeping:false,Q:null,fb:[],quick:false,rinsed:false,dose:0,flame:0,sniff:false};$('pour').classList.remove('dn');renderBrew()}
function mixCol(col,k){const m=col.match(/\d+/g).map(Number),w=[255,244,226];return 'rgb('+m.map((v,i)=>Math.round(w[i]+(v-w[i])*k)).join(',')+')'}
function heatName(T){return T<45?'mới ấm':T<62?'nổi bọt li ti':T<72?'như mắt tôm':T<82?'như mắt cua':T<92?'như mắt cá':T<98?'sủi tăm dày':'sôi bùng'}
function updGauge(){if(!sel.base)return;const e=idealOf(sel.base,[]),rc=G.recipes[sel.base],g=$('gg');
 if(g&&bw.stage==='heat'){const f=g.querySelector('.f'),z=g.querySelector('.z'),v=g.querySelector('.v'),mk=g.querySelector('.mk');
  f.style.width=Math.max(0,(bw.temp-20)/80*100)+'%';v.textContent='🌡️ '+Math.round(bw.temp)+'°C · '+heatName(bw.temp);
  if(hintOn()){const lo=(e.t-3-20)/80*100,hi=(e.t+3-20)/80*100;z.style.left=lo+'%';z.style.width=(hi-lo)+'%';z.style.display='block'}else z.style.display='none';
  if(rc){mk.style.left=((rc.t-20)/80*100)+'%';mk.style.display='block'}else mk.style.display='none'}
 if(bw.stage==='steep'&&$('rpg')){const p=Math.min(1,bw.s/16);$('rpg').setAttribute('stroke-dashoffset',264*(1-p));$('rt').textContent=(bw.s/2).toFixed(1);
  const zn=$('rzn');if(hintOn()){const lo=(e.s-.7)/16,hi=(e.s+.7)/16;zn.setAttribute('stroke-dasharray',(264*(hi-lo))+' 264');zn.setAttribute('stroke-dashoffset',-264*lo);zn.style.display=''}else zn.style.display='none';
  const mk=$('rmk');if(rc){mk.setAttribute('stroke-dasharray','3 264');mk.setAttribute('stroke-dashoffset',-264*(rc.s/16)+1.5);mk.style.display=''}else mk.style.display='none';
  if(bw.sniff&&$('aroma'))$('aroma').textContent=bw.steeping?'👃 '+steepWord(bw.s-e.s):'👃 Chưa ủ nên chưa có hương'}}
function setPourUI(){
 const ready=guest&&guest.state==='order',st=bw.stage;
 $('pour').disabled=!ready||bw.auto||(st==='cup')||(st==='tea'&&!(sel.base&&bw.dose>0))||(st==='heat'&&bw.temp<45);
 let tx;
 if(!ready)tx='Đợi khách một chút…';
 else if(bw.auto)tx='📜 Đang pha theo công thức…';
 else if(st==='cup')tx='Chọn một chiếc ly ↑';
 else if(st==='tea')tx=!sel.base?'Chọn loại trà ↑':bw.dose<1?'Đong lá trà ↑':'Tiếp: đun nước ›';
 else if(st==='heat')tx=bw.temp<45?'Kéo thanh lửa để đun':'Nhấc ấm khỏi bếp ('+Math.round(bw.temp)+'°C) ✓';
 else if(st==='steep')tx=bw.steeping?'⏱ '+(bw.s/2).toFixed(1)+' phút · lọc trà':'Rót nước vào ấm và ủ';
 else if(st==='add')tx=sel.ings.length?'Tiếp: rót trà ›':'Rót luôn, không thêm vị ›';
 else tx='Giữ để rót nghiêng ấm';
 $('pourTxt').textContent=tx;
 $('rinse').hidden=!(ready&&st==='steep'&&!bw.steeping&&sel.base&&BASES[sel.base].rinse&&!bw.rinsed);
 $('stepBack').hidden=!ready||bw.auto||st==='cup'||bw.steeping||pouring;
 $('stepHint').textContent=ready?stepHintText():'';
 $('hintLine').textContent=ready&&guest.story&&storyHintOn(guest)?'✨ Chạm vào những chi tiết đang lấp lánh để quan sát':'';
 updGauge()}
function stepHintText(){
 const st=bw.stage,B=sel.base?BASES[sel.base]:null,g=guest,H=hintOn(),rc=B&&G.recipes[sel.base];
 if(st==='cup')return 'Chọn cỡ ly'+(g&&g.cup?' (khách muốn '+CUPS[g.cup].n.toLowerCase()+')':'')+'. Ly lớn cần nhiều lá hơn, được thưởng thêm xu.';
 if(st==='tea'){if(tipOn&&g&&!g.hideTags&&srcLine())return srcLine();if(ticketOk)return '✓ Đủ vị khách cần. Giờ pha cho thật chuẩn!';return B?(H?'📖 '+B.n+': khoảng '+idealDoseNow()+' thìa cho ly này':'Đong lá trà bằng nút − và +'):'Chọn lá trà mang vị khách cần (xem chữ nhỏ dưới tên)'}
 if(st==='heat')return 'Kéo thanh lửa, nhìn bọt nước rồi nhấc ấm khi đủ độ.'+(H?' '+B.n+' hợp '+B.t[0]+'–'+B.t[1]+'°C.':'')+(rc?' Vạch vàng 📜 là công thức của bạn.':'');
 if(st==='steep')return (bw.steeping?'Giữ 👃 để ngửi hương, lọc trà lúc vừa ý.':(B.rinse&&!bw.rinsed?'Trà này cần tráng trước: bấm 🫖.':'Bấm nút cam để rót nước vào ấm và ủ.'))+(H?' Ủ '+B.m[0]+'–'+B.m[1]+' phút.':'')+(rc?' Vạch vàng 📜 là công thức của bạn.':'');
 if(st==='add'){if(tipOn&&g&&!g.hideTags&&srcLine())return srcLine();if(ticketOk)return '✓ Đủ vị rồi. Rót trà thôi!';return 'Thêm tối đa 2 nguyên liệu, hoặc rót luôn.'}
 return 'Giữ để rót, thả khi nước chạm vạch xanh.'}
function actDown(){auInit();if(!guest||guest.state!=='order'||bw.auto)return;const st=bw.stage;
 if(st==='cup')return;
 if(st==='tea'){if(sel.base&&bw.dose>0){bw.stage='heat';SFX.tap();renderBrew()}return}
 if(!sel.base)return;
 if(st==='heat')finishHeat();
 else if(st==='steep'){if(!bw.steeping){bw.steeping=true;bw.s=0;SFX.ding();toast('🫖 Đã rót nước và đậy nắp')}else finishSteep();setPourUI()}
 else if(st==='add'){bw.stage='pour';SFX.tap();renderBrew()}
 else if(st==='pour'){pourDown();setPourUI()}}
function actUp(){if(bw.stage==='pour')pourUp()}
function finishHeat(){
 if(bw.temp<45){toast('Nước còn nguội lắm, đun thêm chút nữa');setPourUI();return}
 bw.heating=false;bw.flame=0;bw.stage='steep';SFX.ding();renderBrew()}
function finishSteep(){
 bw.steeping=false;bw.sniff=false;const r=brewQ(sel.base,sel.ings,bw.temp,bw.s,bw.rinsed,bw.dose-idealDoseNow());bw.Q=r.Q;bw.fb=r.fb;bw.parts=r;bw.stage='add';
 SFX.ding();toast(r.Q>=.88?'✨ Hương thơm dậy lên, thật hoàn hảo!':r.Q>=.6?'🍵 Trà đã ra vị. Thêm vị rồi rót nhé!':'🍵 Hương hơi lạ… nhưng cứ tiếp tục nhé');
 renderBrew()}
$('rinse').addEventListener('click',()=>{if(bw.stage!=='steep'||bw.rinsed)return;bw.rinsed=true;SFX.ding();toast('🫖 Tráng trà xong: lá nở ra, bớt bụi');renderBrew()});
$('tip').addEventListener('click',()=>{tipOn=!tipOn;SFX.tap();toast(tipOn?'💡 Bật gợi ý nguyên liệu':'Đã tắt gợi ý');setPourUI()});
let pouring=false,prog=0;let ZONE=[.6,.85];
$('zone').style.left=ZONE[0]*100+'%';$('zone').style.width=(ZONE[1]-ZONE[0])*100+'%';
function pourDown(){auInit();if(!guest||guest.state!=='order'||!sel.base||pouring)return;pouring=true;prog=0;$('pour').classList.add('dn');pourStart()}
function pourUp(){if(!pouring)return;pouring=false;$('pour').classList.remove('dn');pourStop();finishPour()}
$('pour').addEventListener('pointerdown',e=>{e.preventDefault();try{$('pour').setPointerCapture(e.pointerId)}catch(_){}actDown()});
$('pour').addEventListener('pointerup',actUp);$('pour').addEventListener('pointercancel',actUp);$('pour').addEventListener('lostpointercapture',actUp);
addEventListener('keydown',e=>{if(e.code==='Space'&&!e.repeat&&$('sheetWrap').hidden&&$('dlgWrap').hidden){e.preventDefault();actDown()}});
addEventListener('keyup',e=>{if(e.code==='Space')actUp()});
function finishPour(){
 $('pourFill').style.width='0';
 if(prog<.18){toast('Rót thêm một chút nữa nhé');prog=0;return}
 const q=prog>=ZONE[0]&&prog<=ZONE[1]?'perfect':prog>=.4?'good':'ok';prog=0;serve(q)}
function serve(q){
 const tea=teaOf(sel.base,sel.ings),Q=bw.Q==null?.75:bw.Q,W=WATERS[sel.water||'suoi'];
 for(const k in W.tags)tea.tags[k]=(tea.tags[k]||0)+W.tags[k];
 const top=topTags(tea.tags,2);
 if(Q>=.88)top.forEach(k=>tea.tags[k]++);else if(Q<.45)top.forEach(k=>tea.tags[k]=Math.max(0,tea.tags[k]-1));
 guest.bq=Q;
 tea.cup=sel.cup;guest.fb=(bw.fb||[]).slice();guest.rv={cup:sel.cup,base:sel.base,ings:sel.ings.slice(),dose:bw.dose,idealDose:idealDoseNow(),temp:bw.temp,s:bw.s,rinsed:bw.rinsed,quick:bw.quick,pour:q};
 if(Q>=.88&&!bw.quick&&bw.Q!=null){const m=mastery(tea.base),was=isMaster(tea.base);m.n++;if(!was&&m.n<MASTER_N)setTimeout(()=>toast('📜 Thành thạo '+BASES[tea.base].n+': '+m.n+'/'+MASTER_N),1500)}
 if(Q>=.88){bump('golden');if(!bw.quick&&bw.Q!=null){if(!G.recipes[tea.base]){addCoins(25);setTimeout(()=>toast('📜 Công thức vàng của '+BASES[tea.base].n+' đã được ghi vào Sổ trà'),700)}G.recipes[tea.base]={t:Math.round(bw.temp),s:Math.round(bw.s*10)/10,r:1}}G.tryLog[tea.base]='pha rất chuẩn';if(isMaster(tea.base)&&G.mastery[tea.base].n===MASTER_N)setTimeout(()=>toast('🌟 Bạn đã thành thạo '+BASES[tea.base].n+'! Lần sau có thể pha theo công thức.'),1500)}
 else if(!bw.quick&&bw.Q!=null)G.tryLog[tea.base]=bw.fb.join('; ')||'khá ổn, thử chỉnh nhẹ hơn';
 guest.tea=tea;guest.q=q;guest.state='serve';guest.t=0;hideBubble();SFX.ding();buzz(q==='perfect'?[20,40,20]:15);
 sel={base:null,ings:[],water:sel.water||'suoi',cup:null};resetBrew()}
const CRAFT=[{k:'vung',n:'Còn vụng',i:'🌱',m:0},{k:'on',n:'Ổn áp',i:'🍵',m:.45},{k:'kheo',n:'Khéo tay',i:'✨',m:.7},{k:'tinh',n:'Tinh túy',i:'🌸',m:.88}];
function craftOf(q){let c=CRAFT[0];for(const x of CRAFT)if(q>=x.m)c=x;return c}
function buildReview(g,tea,stars,coin,hr,capped,craft){craft=craft||craftOf(g.bq==null?.75:g.bq);
 const R=g.rv;if(!R||!R.base)return '<h3>Phiếu nhận xét</h3><p>'+g.react+'</p>';
 const B=BASES[R.base],e=idealOf(R.base,[]),rows=[],C=CUPS[R.cup||'m'];
 const row=(ic,tt,ok,txt)=>rows.push('<div class="rvr"><span class="ri">'+ic+'</span><div><b>'+tt+'</b><em class="'+(ok?'g':'w')+'">'+(ok?'✓':'!')+'</em><small>'+txt+'</small></div></div>');
 const wants=g.want||[],th=g.th||{},miss=wants.filter(w=>(tea.tags[w]||0)<(th[w]||1)),avoidHit=g.avoid&&(tea.tags[g.avoid]||0)>0;
 row('🥛','Ly',!g.cup||g.cup===R.cup,C.n+' ('+C.ml+' ml)'+(g.cup?(g.cup===R.cup?' · đúng ý khách':' · khách muốn '+CUPS[g.cup].n.toLowerCase()):' · khách không yêu cầu cỡ ly'));
 row('🍃','Lá trà và vị',(!g.base||g.base===R.base)&&!miss.length&&!avoidHit,B.n+(R.ings.length?' + '+R.ings.map(i=>INGS[i].n.toLowerCase()).join(', '):'')+' · '+(g.hideTags?'khách không nói rõ vị':miss.length?'thiếu vị '+miss.map(m=>TAGN[m]).join(', '):'đủ vị khách cần')+(avoidHit?' · lỡ có vị '+TAGN[g.avoid]+' khách không thích':'')+(g.base&&g.base!==R.base?' · khách muốn '+BASES[g.base].n.toLowerCase():''));
 if(R.quick)row('⚡','Cách pha',true,'Theo công thức đã nhớ ('+Math.round(R.temp)+'°C, ủ '+(R.s/2).toFixed(1)+' phút, '+R.dose+' thìa)');
 else{const dd=R.dose-R.idealDose,dt=R.temp-e.t,ds=R.s-e.s;
  row('🥄','Lượng lá',dd===0,R.dose+' thìa'+(dd===0?' · vừa đủ cho '+C.n.toLowerCase():dd>0?' · hơi nhiều (nên '+R.idealDose+') → nước đậm, chát':' · hơi ít (nên '+R.idealDose+') → vị nhạt'));
  row('💧','Nước',Math.abs(dt)<=3,Math.round(R.temp)+'°C · '+B.n+' hợp '+B.t[0]+'–'+B.t[1]+'°C'+(Math.abs(dt)<=3?'':dt>0?' → hơi nóng, vị gắt':' → hơi nguội, vị nhạt'));
  row('⏱','Ủ',Math.abs(ds)<=.7,(R.s/2).toFixed(1)+' phút · '+B.n+' hợp '+B.m[0]+'–'+B.m[1]+' phút'+(Math.abs(ds)<=.7?'':ds>0?' → ủ lâu, đắng chát':' → ủ non, chưa ra vị'));
  if(B.rinse)row('🫖','Tráng trà',!!R.rinsed,R.rinsed?'Đã tráng trà':'Quên tráng trà → còn vị bụi')}
 row('🫗','Rót',R.pour==='perfect',R.pour==='perfect'?'Rót đẹp, đúng vùng xanh':'Rót lệch vùng xanh (chỉ ảnh hưởng xu và tim)');
 return '<h3>Phiếu nhận xét</h3><p class="rvq">«'+g.react+'»</p>'+rows.join('')+(capped?'<p class="rvn">Trà pha quá vụng nên khách bớt đi một chút hài lòng.</p>':'')+'<div class="rvs"><span>Khách hài lòng '+'★'.repeat(stars)+'☆'.repeat(3-stars)+'</span><span>Tay nghề '+craft.i+' '+craft.n+'</span><span>+'+coin+' xu · +'+hr+' ♥</span></div><p class="rvn">Sao là lòng khách; tay nghề chỉ thêm tiền thưởng và sự thành thạo công thức.</p>'}
function finishServe(){
 const g=guest,tea=g.tea,bq=g.bq==null?.75:g.bq,fav=tea.key===FAV[g.sp.id];
 // Hài lòng của khách (sao) tách khỏi tay nghề (Q): khách chỉ trừ 1 sao khi trà quá tệ
 const stars0=scoreTea(g,tea),capped=bq<.3&&stars0>=1,stars=capped?stars0-1:stars0,craft=craftOf(bq);g.sat=stars;g.craft=craft.k;
 const lv0=lvl();
 if(stars>=3)G.combo=(G.combo||0)+1;else if(stars<=1)G.combo=0;const cb=Math.min(G.combo||0,5);
 let coin=10+stars*7+(fav?15:0)+Math.round(bq*10)+(g.q==='perfect'?5:g.q==='good'?2:0);coin=Math.round(coin*(({s:.9,m:1,l:1.15})[tea.cup]||1)*(1+cb*.1)*(g.vip?1.4:1)*(1+amb()*.04)*(NIGHT.rain?1.1:1));
 const hr=Math.max(1,stars+(fav?3:0)+(g.vip&&stars>=2?1:0)+(craft.k==='tinh'&&stars>=2?1:0));
 const h0=G.hearts[g.sp.id]||0;G.hearts[g.sp.id]=h0+hr;
 G.served++;if(g.q==='perfect')G.perfect++;bump('serve');if(g.q==='perfect')bump('perfect');bump('hearts',hr);if(fav)bump('fav');
 const isNew=!G.book[tea.key];G.book[tea.key]=(G.book[tea.key]||0)+1;if(isNew){coin+=20;bump('newtea')}
 checkRiddles(tea);
 addCoins(coin);
 const R={3:['Ôi ngon quá, đúng vị mình muốn!','Tuyệt vời, cảm ơn bạn nhiều lắm!'],2:['Dễ chịu ghê, cảm ơn bạn nhé.','Ngon lắm, mình thích!'],1:['Cũng ngon… cảm ơn bạn nhé.','Hơi khác mình nghĩ, nhưng vẫn ấm lòng.'],0:['Cảm ơn bạn, ly trà vẫn đáng yêu lắm.']};
 const tw=stars<3?tasteWord(g.fb):'';g.react=fav?'Đây chính là vị yêu thích của mình! 💖':(tw?tw+' ':'')+rnd(R[stars]);showBubble(g.react,null,g.sp.n);
 g.state='react';g.t=0;SFX.coin();SFX.heart();
 for(let i=0;i<5+stars*3;i++)parts.push({x:W*.5+(Math.random()-.5)*60,y:H*.4,vx:(Math.random()-.5)*60,vy:-30-Math.random()*50,l:1.4,ch:stars>=2||fav?'💖':'✨'});
 toast('+'+coin+' xu'+(g.q==='perfect'?' · Rót hoàn hảo!':'')+(craft.k==='tinh'?' · Trà tinh túy!':'')+(isNew?' · Vị trà mới!':''));
 if(stars>=3&&cb>=2)setTimeout(()=>toast('🔥 Chuỗi '+cb+' ly hoàn hảo: +'+cb*10+'% xu'),300);
 if(isNew)setTimeout(()=>toast('Đã thêm "'+tea.name+'" vào sổ trà'),500);
 for(let i=0;i<3;i++)if(!g.story&&h0<HEART_AT[i]&&G.hearts[g.sp.id]>=HEART_AT[i]){const sp=g.sp;setTimeout(()=>{toast(sp.n+' có một câu chuyện mới!');SFX.level()},1100);addCoins(15)}
 if(g.story)storyServe(g);
 if(lvl()>lv0)setTimeout(()=>whenFree(levelUp),1500);
 if(!g.story)setTimeout(()=>whenFree(()=>dialog(buildReview(g,tea,stars,coin,hr,capped,craft),[{t:'Tiếp tục'}])),1100);
 uiTop();save();setTimeout(advanceNight,2600);
}
function levelUp(){
 const l=lvl(),ns=SP.filter(s=>s.lv===l),nb=Object.keys(BASES).filter(k=>BASES[k].lv===l),ni=Object.keys(INGS).filter(k=>INGS[k].lv===l);
 const gift=40*l;addCoins(gift);SFX.level();
 let h='<h1>Lên cấp '+l+'!</h1><p>'+LVN[l-1]+'</p>';
 const li=[];ns.forEach(s=>li.push(s.e+' Khách mới: '+s.n));nb.forEach(k=>li.push(BASES[k].e+' Lá trà mới: '+BASES[k].n));ni.forEach(k=>li.push(INGS[k].e+' Nguyên liệu mới: '+INGS[k].n));
 const NT={2:'🎯 Thỉnh thoảng khách gọi 2 vị',3:'🎯 Khách gọi 2 vị, có người kị một vị, có người chỉ định loại trà',5:'🎯 Có khách muốn vị thật đậm (cần phối nguyên liệu cùng vị)',7:'🎯 Khách kén hơn: có thể gọi tới 3 vị'};if(NT[l])li.push(NT[l]);
 h+='<p>'+(li.join('<br>')||'Tiệm ngày càng ấm cúng hơn.')+'</p><p>Quà: +'+gift+' xu</p>';
 dialog(h,[{t:'Tuyệt quá',f:()=>{renderBrew();uiTop();save()}}]);
}
function showBubble(text,tags,name,avoid,th,base,cup){th=th||{};const b=$('bubble');b.innerHTML=(name?'<div class="nm">'+name+'</div>':'')+text+(tags?'<div class="tg">'+tags.map(t=>'<span data-t="'+t+'">'+(th[t]?'thật ':'')+TAGN[t]+'</span>').join('')+(base?'<span class="bs" data-bs="b">'+BASES[base].e+' '+BASES[base].n+'</span>':'')+(cup?'<span class="bs" data-bs="c">🥛 '+CUPS[cup].n+'</span>':'')+(avoid?'<span class="av">không '+TAGN[avoid]+'</span>':'')+'</div>':'');b.style.fontSize=text.length>70?'12.5px':'';b.style.maxWidth=text.length>70?'92%':'';b.classList.add('on')}
function hideBubble(){$('bubble').classList.remove('on')}

/* ====== SHEETS ====== */
let sheet=null,frTab='fr',sheetTab='market',gardenPick=null,gTimer=0;
const SHEETN={quest:'Nhiệm vụ & công thức bí mật',book:'Sổ trà',garden:'Khu vườn',shop:'Tiệm của bạn',friends:'Bạn bè trong rừng',mail:'Hộp thư',settings:'Cài đặt'};
function openSheet(k){auInit();sheet=k;$('sheetWrap').hidden=false;$('sheetTitle').textContent=SHEETN[k];gardenPick=null;renderSheet()}
function closeSheet(){sheet=null;$('sheetWrap').hidden=true;badges()}
$('sheetX').onclick=closeSheet;$('sheetWrap').addEventListener('click',e=>{if(e.target===$('sheetWrap'))closeSheet()});
$('nav').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b)openSheet(b.dataset.s)});
$('bSet').onclick=()=>openSheet('settings');
$('bMusic').onclick=()=>{auInit();setMusic(!G.music)};
function renderSheet(){
 const B=$('sheetBody');let h='';
 if(sheet==='book'){
  h+='<div class="sec">📖 Kiến thức pha trà</div>'+Object.keys(BASES).map(k=>{const B=BASES[k],lock=B.lv>lvl();return '<div class="card'+(lock?' dim':'')+'"><div class="r"><div class="big">'+B.e+'</div><div class="t"><b>'+B.n+'</b><small>'+(lock?'Mở khóa ở cấp '+B.lv:B.k+'<br>🌡️ '+B.t[0]+'–'+B.t[1]+'°C · ⏱ '+B.m[0]+'–'+B.m[1]+' phút'+(B.rinse?' · 🫖 tráng trà':'')+'<br>'+B.info+(G.recipes[k]?'<br>📜 Công thức của bạn: '+G.recipes[k].t+'°C · ủ '+(G.recipes[k].s/2)+' phút · '+(isMaster(k)?'🌟 đã thành thạo':'thành thạo '+Math.min(((G.mastery||{})[k]||{n:0}).n,MASTER_N)+'/'+MASTER_N):''))+'</small></div></div></div>'}).join('')+'<div class="sec">Các vị đã pha</div>';
  const keys=Object.keys(G.book);h+='<p style="margin:0 0 10px;color:var(--mut);font-size:13px">Đã khám phá <b style="color:var(--amber)">'+keys.length+'</b> / '+totalTeas()+' vị trà. Thử kết hợp lá trà với 1-2 nguyên liệu để tìm vị mới!</p>';
  if(!keys.length)h+='<div class="card dim">Chưa có vị trà nào. Hãy pha ly trà đầu tiên!</div>';
  h+='<div class="grid">'+keys.slice().reverse().map(k=>{const p=k.split('|'),t=teaOf(p[0],p[1]?p[1].split(','):[]);return '<button class="tile" data-act="tea" data-k="'+k+'">'+cupSVG(t.col,60)+'<em>×'+G.book[k]+'</em></button>'}).join('')+'</div>';
 }else if(sheet==='garden'){
  const n=plotCount();if(gardenPick!==null){
   h+='<p style="margin:0 0 10px;color:var(--mut);font-size:13px">Chọn hạt giống để gieo (miễn phí):</p>';
   h+=availIngs().map(k=>'<div class="card"><div class="r"><div class="big">'+INGS[k].e+'</div><div class="t"><b>'+INGS[k].n+'</b><small>Lớn sau '+Math.round(INGS[k].grow/60*10)/10+' phút · thu 3 phần</small></div><button class="btn" data-act="seed" data-ing="'+k+'">Gieo</button></div></div>').join('')+'<button class="btn ghost" data-act="cancelpick" style="width:100%;padding:11px">Quay lại</button>';
  }else{
   h+='<p style="margin:0 0 10px;color:var(--mut);font-size:13px">Cây vẫn lớn khi bạn không mở game. Quay lại để thu hoạch nhé!</p><div class="grid" style="grid-template-columns:repeat(3,1fr)">';
   for(let i=0;i<n;i++){const p=G.plots[i];
    if(!p)h+='<button class="plot" data-act="pick" data-i="'+i+'"><span class="e" style="opacity:.5">🌱</span>Gieo hạt</button>';
    else{const left=Math.max(0,Math.ceil((p.ready-Date.now())/1000));
     if(left<=0)h+='<button class="plot ready" data-act="harvest" data-i="'+i+'"><span class="e">'+INGS[p.ing].e+'</span>Thu hoạch!</button>';
     else h+='<div class="plot"><span class="e" style="filter:grayscale(.4)">🌿</span>'+INGS[p.ing].n+'<span data-left="'+i+'" style="color:var(--amber)">'+Math.floor(left/60)+':'+String(left%60).padStart(2,'0')+'</span></div>'}}
   h+='</div>';
  }
 }else if(sheet==='shop'){
  h+='<p style="margin:0 0 10px;color:var(--mut);font-size:13px">Không khí tiệm: <b style="color:var(--amber)">'+amb()+'</b> (mỗi điểm tăng 4% xu nhận được)</p>'+DECOR.filter(d=>!d.gift||G.decor.includes(d.id)).map(d=>{const own=G.decor.includes(d.id),lock=d.lv>lvl();return '<div class="card'+(lock?' dim':'')+'"><div class="r"><div class="big">'+d.e+'</div><div class="t"><b>'+d.n+'</b><small>'+(lock?'Mở khóa ở cấp '+d.lv:d.d)+' · +'+d.amb+' không khí</small></div>'+(own?'<span style="color:var(--mint);font-size:13px">Đã có ✓</span>':'<button class="btn" data-act="decor" data-id="'+d.id+'"'+(lock||G.coins<d.price?' disabled':'')+'>'+d.price+' 🪙</button>')+'</div></div>'}).join('');
 }else if(sheet==='friends'){
  h+='<div class="tabs"><button class="tab'+(frTab==='fr'?' on':'')+'" data-act="frtab" data-t="fr">🦊 Bạn bè</button><button class="tab'+(frTab==='nb'?' on':'')+'" data-act="frtab" data-t="nb">📓 Sổ tay khách đêm</button></div>';
  if(frTab==='nb'){h+=renderNotebook();for(const k in G.story)G.story[k].unseen=0;save()}else h+=SP.map(s=>{const lock=s.lv>lvl(),hp=G.hearts[s.id]||0,nx=HEART_AT.find(x=>x>hp);
   let st='';for(let i=0;i<3;i++){const ok=hp>=HEART_AT[i];st+='<button class="btn'+(ok?'':' ghost')+'" style="margin:6px 6px 0 0;padding:6px 11px" data-act="story" data-sp="'+s.id+'" data-i="'+i+'"'+(ok?'':' disabled')+'>'+(ok?(G.read[s.id+i]?'Đọc lại':'💌 Câu chuyện '+(i+1)):'🔒 '+HEART_AT[i]+' ♥')+'</button>'}
   if(lock)return '<div class="card dim"><div class="r"><div class="big">❔</div><div class="t"><b>Vị khách bí ẩn</b><small>Sẽ đến tiệm ở cấp '+s.lv+'</small></div></div></div>';
   return '<div class="card"><div class="r"><div class="big">'+s.e+'</div><div class="t"><b>'+s.n+' <span style="color:var(--rose)">♥ '+hp+'</span></b><small>Món yêu thích: '+(hp>=3?favName(s):'chưa biết (phục vụ thêm để hiểu '+s.n+')')+'</small></div></div><div class="bar"><b style="width:'+Math.min(100,hp/HEART_AT[2]*100)+'%"></b></div><div>'+st+'</div></div>'}).join('');
 }else if(sheet==='quest'){
  dqEnsure();h+='<div class="sec" style="margin-top:0">Nhiệm vụ hôm nay</div>'+G.dq.list.map((q,i)=>'<div class="card"><div class="qc"><div class="t"><b>'+q.t+'</b><small>'+Math.min(q.have,q.need)+' / '+q.need+' · thưởng '+q.r+' 🪙 + nguyên liệu</small><div class="bar"><b style="width:'+Math.min(100,q.have/q.need*100)+'%"></b></div></div>'+(q.claimed?'<span style="color:var(--mint);font-size:13px">Đã nhận ✓</span>':'<button class="btn" data-act="claim" data-i="'+i+'"'+(q.done?'':' disabled')+'>Nhận</button>')+'</div></div>').join('');
  h+='<div class="sec">Công thức bí mật</div><p style="margin:0 0 8px;color:var(--mut);font-size:12.5px">Giải câu đố bằng cách pha một ly trà có đủ các vị gợi ý. Tự thử nhiều tổ hợp nhé!</p>'+RIDDLES.map(r=>{const done=G.riddles[r.id],lock=r.lv>lvl();return '<div class="card'+(lock?' dim':'')+'"><b style="font-size:14px">'+(done?'✓ ':lock?'🔒 ':'🔮 ')+r.t+'</b><div class="tgs">'+(lock?'<span>Mở khóa ở cấp '+r.lv+'</span>':Object.keys(r.need).map(k=>'<span class="'+(done?'ok':'')+'">'+TAGN[k]+' ≥ '+r.need[k]+'</span>').join(''))+'</div><small style="color:var(--mut);font-weight:600;font-size:12px">'+(done?'Đã giải được':'Thưởng '+r.r+' 🪙')+'</small></div>'}).join('');
 }else if(sheet==='mail'){
  h+=PERSONAL.letters.map((x,i)=>{const ok=x.at<=G.served;return '<div class="card'+(ok?'':' dim')+'"><div class="r"><div class="big">'+(ok?'💌':'🔒')+'</div><div class="t"><b>Lá thư '+(i+1)+'</b><small>'+(ok?'Chạm để đọc':'Mở khóa khi phục vụ '+x.at+' vị khách (đã '+G.served+')')+'</small></div>'+(ok?'<button class="btn" data-act="letter" data-i="'+i+'">Đọc</button>':'')+'</div></div>'}).join('');
 }else if(sheet==='settings'){
  h+='<div class="setrow"><span>Tên chủ tiệm</span><button class="btn ghost" data-act="rename">'+(G.name||'Đặt tên')+' ✎</button></div><div class="setrow"><span>Nhạc nền</span><button class="btn ghost" data-act="music">'+(G.music?'Đang bật':'Đang tắt')+'</button></div>';
  h+='<div class="setrow"><span>Thống kê</span><span style="color:var(--mut);font-size:13px">'+G.served+' khách · '+G.perfect+' lần rót hoàn hảo · '+G.fireflies+' đom đóm</span></div>';
  h+='<div class="setrow"><span>Chơi lại từ đầu</span><button class="btn ghost" data-act="reset">Xóa dữ liệu</button></div>';
 }
 B.innerHTML=h;
}
$('sheetBody').addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;SFX.tap();
 if(a==='tab'){sheetTab=b.dataset.t;renderSheet()}
 else if(a==='claim'){const q=G.dq.list[+b.dataset.i];if(q&&q.done&&!q.claimed){q.claimed=true;addCoins(q.r);SFX.coin();toast('+'+q.r+' xu');renderBrew();renderSheet();save()}}
 else if(a==='buy'){const k=b.dataset.id,n=+b.dataset.n,c=INGS[k].price*n;if(G.coins>=c){G.coins-=c;G.stock[k]=(G.stock[k]||0)+n;SFX.coin();uiTop();renderBrew();renderSheet();save()}}
 else if(a==='decor'){const d=DECOR.find(x=>x.id===b.dataset.id);if(G.coins>=d.price&&!G.decor.includes(d.id)){G.coins-=d.price;G.decor.push(d.id);SFX.level();toast(d.e+' '+d.n+' đã có trong tiệm!');uiTop();renderSheet();save()}}
 else if(a==='pick'){gardenPick=+b.dataset.i;renderSheet()}
 else if(a==='cancelpick'){gardenPick=null;renderSheet()}
 else if(a==='seed'){const k=b.dataset.ing;G.plots[gardenPick]={ing:k,ready:Date.now()+INGS[k].grow*1000};gardenPick=null;SFX.pop();renderSheet();save()}
 else if(a==='harvest'){const i=+b.dataset.i,p=G.plots[i];if(p&&Date.now()>=p.ready){const n=3+(amb()>=6?1:0);G.stock[p.ing]=(G.stock[p.ing]||0)+n;G.plots[i]=null;bump('harvest');SFX.coin();toast('+'+n+' '+INGS[p.ing].n.toLowerCase());renderBrew();renderSheet();badges();save()}}
 else if(a==='story'){const s=SP.find(x=>x.id===b.dataset.sp),i=+b.dataset.i;G.read[s.id+i]=1;save();dialog('<div style="font-size:42px">'+s.e+'</div><h3 style="margin:4px 0 10px">'+s.n+' · câu chuyện '+(i+1)+'</h3><div class="story">'+s.st[i]+'</div>',[{t:'Đóng',f:()=>{renderSheet();badges()}}])}
 else if(a==='letter'){const i=+b.dataset.i;G.mailSeen=Math.max(G.mailSeen,i+1);save();dialog('<div class="letter">'+fmt(PERSONAL.letters[i].t)+'</div>',[{t:'Cất vào hộp thư',f:()=>{renderSheet();badges()}}])}
 else if(a==='tea'){const p=b.dataset.k.split('|'),t=teaOf(p[0],p[1]?p[1].split(','):[]);dialog('<div style="display:grid;place-items:center">'+cupSVG(t.col,96)+'</div><h3 style="margin:6px 0">'+t.name+'</h3><p>Vị '+topTags(t.tags,3).map(x=>TAGN[x]).join(', ')+'<br>Đã pha '+G.book[t.key]+' lần</p>'+(G.recipes[t.key]?'<p style="color:var(--amber)">📜 Công thức vàng<br>🌡️ '+G.recipes[t.key].t+'°C · ⏱ ủ '+G.recipes[t.key].s+' giây</p>':'<p>Chưa tìm ra công thức vàng. Thử chỉnh độ nóng và thời gian ủ nhé.</p>'),[{t:'Đóng'}])}
 else if(a==='rename')askName(true);
 else if(a==='music'){setMusic(!G.music);renderSheet()}
 else if(a==='frtab'){frTab=b.dataset.t;renderSheet()}
 else if(a==='reset'){dialog('<h3>Xóa hết dữ liệu?</h3><p>Tiệm sẽ bắt đầu lại từ đầu.</p>',[{t:'Giữ lại',ghost:true},{t:'Xóa',f:()=>{try{localStorage.removeItem(GKEY)}catch(e){}location.reload()}}])}
});
function askName(re){
 const w=$('dlgWrap');w.className='dlg';w.hidden=false;
 w.innerHTML='<div class="box"><div style="font-size:44px">🫖</div><h1>'+(re?'Đổi tên':'Chào mừng')+'</h1><p>'+(re?'Tên chủ tiệm là gì nhỉ?':'Khu rừng đêm có một tiệm trà nhỏ đang chờ chủ nhân. Tên của bạn là gì?')+'</p><input id="nameIn" maxlength="16" placeholder="'+PERSONAL.name+'" value="'+(G.name||'')+'"><button class="btn" id="nameOk">'+(re?'Lưu':'Bắt đầu')+'</button></div>';
 $('nameOk').onclick=()=>{G.name=($('nameIn').value||PERSONAL.name).trim().slice(0,16);save();closeDlg();uiTop();if(re)renderSheet();else{G.first=true;save();auInit();intro()}}}
function intro(){dialog('<div style="font-size:44px">🍵</div><h1>Tiệm Trà Đom Đóm</h1><p>Mỗi đêm, các loài thú trong rừng ghé tiệm xin một ly trà hợp tâm trạng.<br>Mỗi ly trà gồm 6 bước: chọn <b>ly</b>, đong <b>lá trà</b>, đun <b>nước</b>, <b>ủ</b>, thêm <b>vị</b> rồi <b>rót</b>.<br>Chạm vào đom đóm bay trong tiệm để nhặt xu nhé!</p>',[{t:'Mở cửa tiệm',f:()=>{G.lastDaily=new Date().toISOString().slice(0,10);G.streak=1;save()}}])}
function daily(){
 const today=new Date().toISOString().slice(0,10);if(G.lastDaily===today)return;
 const y=new Date(Date.now()-864e5).toISOString().slice(0,10);G.streak=G.lastDaily===y?G.streak+1:1;G.lastDaily=today;
 const coin=25+Math.min(G.streak,7)*5;addCoins(coin);save();
 if(G.served>0||G.first)setTimeout(()=>dialog('<div style="font-size:42px">🎁</div><h3>Quà ngày mới</h3><p>Chuỗi '+G.streak+' ngày ghé tiệm<br>+'+coin+' xu</p>',[{t:'Cảm ơn!',f:()=>renderBrew()}]),400)}

/* ====== CẢNH ====== */
const cv=$('cv'),ctx=cv.getContext('2d');let W=300,H=300,dpr=1;
function resize(){const r=$('scene').getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=Math.max(200,r.width);H=Math.max(120,r.height);cv.width=W*dpr;cv.height=H*dpr}
addEventListener('resize',resize);
const parts=[],steam=[],FF=[];
function mkFF(){return{x:Math.random(),y:.12+Math.random()*.55,vx:(Math.random()-.5)*.02,vy:(Math.random()-.5)*.012,ph:Math.random()*6,gone:0}}
for(let i=0;i<12;i++)FF.push(mkFF());
let signBox=null,winBox=null;
const EMO='"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function glow(x,y,r,rgb,a){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(1,'rgba('+rgb+',0)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)}
function draw(t,dt){
 HOT.length=0;
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
 const cT=H*.74;
 // tường và sàn
 let g=ctx.createLinearGradient(0,0,0,cT);g.addColorStop(0,'#2b2145');g.addColorStop(1,'#43304a');ctx.fillStyle=g;ctx.fillRect(0,0,W,cT);
 ctx.fillStyle='rgba(255,255,255,.03)';for(let x=0;x<W;x+=26)ctx.fillRect(x,0,2,cT);ctx.fillStyle=PHC[NIGHT.phase].tint;ctx.fillRect(0,0,W,cT);
 g=ctx.createLinearGradient(0,cT*.82,0,H);g.addColorStop(0,'#3a2a2c');g.addColorStop(1,'#241a1c');ctx.fillStyle=g;ctx.fillRect(0,cT*.84,W,H);
 ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(0,cT*.84,W,3);
 // cửa sổ
 const big=G.decor.includes('window'),ww=Math.min(W*.44,190)*(big?1.3:1),wh=ww*.72,wx=W/2-ww/2,wy=H*.05+(big?-2:4);
 ctx.save();rr(wx,wy,ww,wh,10);ctx.clip();
 g=ctx.createLinearGradient(0,wy,0,wy+wh);g.addColorStop(0,PHC[NIGHT.phase].a);g.addColorStop(1,PHC[NIGHT.phase].b);ctx.fillStyle=g;ctx.fillRect(wx,wy,ww,wh);
 for(let i=0;i<16;i++){const sx=wx+((i*53)%100)/100*ww,sy=wy+((i*37)%60)/100*wh,a=(.4+.5*Math.sin(t*1.5+i))*PHC[NIGHT.phase].star;ctx.fillStyle='rgba(255,255,255,'+a+')';ctx.fillRect(sx,sy,1.5,1.5)}
 glow(wx+ww*.76,wy+wh*.32,wh*.5,'255,240,200',.35);ctx.fillStyle='#fff4d0';ctx.beginPath();ctx.arc(wx+ww*.76,wy+wh*.32,wh*.15,0,6.3);ctx.fill();
 ctx.fillStyle='#0c0f24';for(let i=0;i<7;i++){const tx=wx+i*ww/6.2,th=wh*(.28+.12*((i*7)%3)/2);ctx.beginPath();ctx.moveTo(tx-ww*.09,wy+wh);ctx.lineTo(tx,wy+wh-th);ctx.lineTo(tx+ww*.09,wy+wh);ctx.fill()}
 if(NIGHT.rain){ctx.strokeStyle='rgba(190,215,255,.45)';ctx.lineWidth=1;ctx.beginPath();for(let i=0;i<26;i++){const rx=wx+((i*47+t*60*(1+i%3*.2))%ww),ry=wy+((i*31+t*190*(1+i%4*.15))%wh);ctx.moveTo(rx,ry);ctx.lineTo(rx-3,ry+9)}ctx.stroke()}
 if(NIGHT.star>0){NIGHT.star-=dt;const k=1-((NIGHT.star%3)/3);ctx.strokeStyle='rgba(255,245,200,.95)';ctx.lineWidth=2;ctx.beginPath();const sx=wx+ww*(.05+k*.9),sy=wy+wh*(.05+k*.5);ctx.moveTo(sx,sy);ctx.lineTo(sx-26,sy-13);ctx.stroke();glow(sx,sy,18,'255,240,180',.7)}
 if(NIGHT.phase===0||NIGHT.phase===3)glow(wx+ww*.5,wy+wh,ww*.5,'255,160,110',.45);
 if(big){const k=(t%9)/9;if(k<.18){ctx.strokeStyle='rgba(255,255,255,'+(1-k/.18)+')';ctx.lineWidth=1.5;ctx.beginPath();const sx=wx+ww*(.1+k*3.4),sy=wy+wh*(.05+k*1.4);ctx.moveTo(sx,sy);ctx.lineTo(sx-18,sy-9);ctx.stroke()}}
 ctx.restore();winBox={x:wx,y:wy,w:ww,h:wh};
 ctx.strokeStyle='#6b4630';ctx.lineWidth=5;rr(wx,wy,ww,wh,10);ctx.stroke();ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(wx+ww/2,wy);ctx.lineTo(wx+ww/2,wy+wh);ctx.moveTo(wx,wy+wh*.5);ctx.lineTo(wx+ww,wy+wh*.5);ctx.stroke();
 // kệ hũ trà bên phải
 const sx0=W*.70,sw=W*.27;
 for(let r=0;r<2;r++){const sy=H*(.33+r*.17);ctx.fillStyle='#6b4630';ctx.fillRect(sx0,sy,sw,5);ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(sx0,sy+5,sw,3);
  const cols=r?['#f2cf66','#b79be0','#e86a92','#9fb7ff']:['#8a4b2f','#7fb069','#c28a3c','#f5b942'];
  cols.forEach((c,i)=>{const jx=sx0+6+i*(sw-8)/4,jh=H*.075;ctx.fillStyle=c;rr(jx,sy-jh,sw/5.2,jh,5);ctx.fill();ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(jx+3,sy-jh+4,3,jh-9);ctx.fillStyle='#d9b98a';ctx.fillRect(jx+2,sy-jh-4,sw/5.2-4,5)})}
 // trang trí
 const has=id=>G.decor.includes(id);
 if(has('shelf')){const bx=W*.04,by=H*.3,bw=W*.24,bh=H*.34;ctx.fillStyle='#5a3a28';ctx.fillRect(bx,by,bw,bh);ctx.fillStyle='#2b1b14';ctx.fillRect(bx+4,by+4,bw-8,bh-8);
  for(let r=0;r<3;r++){const ry=by+4+r*(bh-8)/3;ctx.fillStyle='#5a3a28';ctx.fillRect(bx+4,ry+(bh-8)/3-4,bw-8,4);let x=bx+8;const cols=['#c0566a','#e0a84c','#5aa28a','#7a78d0','#d98a5a'];for(let i=0;i<7;i++){const w=5+((i*3+r)%3)*2,h=(bh-8)/3-9-((i+r)%3)*3;ctx.fillStyle=cols[(i+r)%5];ctx.fillRect(x,ry+(bh-8)/3-4-h,w,h);x+=w+1}}}
 if(has('frame')){const fx=W*.06,fy=H*.1,fw=W*.17,fh=fw*.75;ctx.fillStyle='#7a4a2a';ctx.fillRect(fx,fy,fw,fh);ctx.fillStyle='#1c1f48';ctx.fillRect(fx+4,fy+4,fw-8,fh-8);ctx.fillStyle='#fff4d0';ctx.beginPath();ctx.arc(fx+fw*.65,fy+fh*.42,fw*.12,0,6.3);ctx.fill();ctx.fillStyle='#0c0f24';ctx.beginPath();ctx.moveTo(fx+4,fy+fh-4);ctx.lineTo(fx+fw*.35,fy+fh*.5);ctx.lineTo(fx+fw*.7,fy+fh-4);ctx.fill()}
 if(has('herbs'))for(const hx of [W*.33,W*.67]){ctx.strokeStyle='#8a6a4a';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(hx,0);ctx.lineTo(hx,H*.13);ctx.stroke();ctx.fillStyle='#6a9a58';for(let i=0;i<6;i++){ctx.beginPath();ctx.ellipse(hx+(i-2.5)*3.5,H*.15+Math.abs(i-2.5)*-1.2+8,2.6,9,(i-2.5)*.18,0,6.3);ctx.fill()}ctx.fillStyle='#c9a06a';ctx.fillRect(hx-5,H*.125,10,4)}
 if(has('lantern'))for(const lx of [W*.17,W*.83]){const sw2=Math.sin(t*1.1+lx)*3;ctx.strokeStyle='#5a3a28';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(lx,0);ctx.lineTo(lx+sw2,H*.1);ctx.stroke();ctx.globalCompositeOperation='lighter';glow(lx+sw2,H*.14,54,'255,170,90',.45);ctx.globalCompositeOperation='source-over';ctx.fillStyle='#e8643c';rr(lx+sw2-11,H*.1,22,28,9);ctx.fill();ctx.fillStyle='#ffd08a';ctx.fillRect(lx+sw2-5,H*.1+9,10,10);ctx.fillStyle='#5a3a28';ctx.fillRect(lx+sw2-8,H*.1-2,16,3)}
 if(has('lights')){ctx.strokeStyle='rgba(90,60,40,.8)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(0,2);ctx.quadraticCurveTo(W/2,H*.12,W,2);ctx.stroke();for(let i=1;i<14;i++){const u=i/14,x=u*W,y=(1-u)*(1-u)*2+2*u*(1-u)*H*.12+u*u*2,a=.55+.45*Math.sin(t*2+i*1.7);ctx.globalCompositeOperation='lighter';glow(x,y+4,16,i%3?'255,214,120':'255,160,190',a*.7);ctx.globalCompositeOperation='source-over';ctx.fillStyle='rgba(255,240,190,'+(.6+a*.4)+')';ctx.beginPath();ctx.arc(x,y+4,2.5,0,6.3);ctx.fill()}}
 // biển hiệu
 {const sw3=Math.min(W*.5,200),sx=W*.04,sy=H*.012;ctx.fillStyle='#6b4630';rr(sx,sy,sw3,H*.065,6);ctx.fill();ctx.fillStyle='#ffe9c4';ctx.font='700 '+Math.max(11,Math.min(15,W*.04))+'px Fredoka,Nunito,sans-serif';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText('☕ '+(G.name?G.name+' · ':'')+PERSONAL.shop,sx+9,sy+H*.034,sw3-14);signBox={x:sx,y:sy,w:sw3,h:H*.065}}
 // khách
 const sz=Math.min(W*.42,160);
 if(guest){const gg=guest;gg.t+=dt;
  if(gg.state==='in'){gg.x+=(0-gg.x)*Math.min(1,dt*3.2);if(Math.abs(gg.x)<.02){gg.x=0;gg.state='order';ZONE=gg.zone;$('zone').style.left=ZONE[0]*100+'%';$('zone').style.width=(ZONE[1]-ZONE[0])*100+'%';showBubble(gg.text,gg.hideTags?null:gg.want,gg.sp.n,gg.avoid,gg.th,gg.base,gg.cup);if(!G.tut&&!gg.story){G.tut=1;save();setTimeout(()=>dialog('<h3>Cách phục vụ một khách</h3><p style="text-align:left;line-height:1.6">① Đọc <b>yêu cầu</b> của khách: các thẻ vị trong bong bóng và <b>📝 phiếu</b> phía dưới.<br>② Làm 6 bước: ly → lá trà → nước → ủ → thêm vị → rót.<br>③ Trong ly phải có đủ vị khách cần. Phiếu hiện ✓ khi đủ. Chữ nhỏ dưới mỗi nguyên liệu cho biết nó mang vị gì.<br>④ Pha càng đúng (lượng lá, độ nóng, thời gian ủ), khách càng hài lòng. Sai thì bị trừ sao và xu. Sau mỗi ly có <b>phiếu nhận xét</b> chỉ rõ bạn sai ở đâu.<br>Cứ từ từ, không có giới hạn thời gian.</p>',[{t:'Mình hiểu rồi'}]),500)}resetBrew();updCup();storyArrive(gg)}}
  else if(gg.state==='serve'&&gg.t>1.1)finishServe();
  else if(gg.state==='react'&&gg.t>(gg.pastry&&!gg.pdone?1.6:2.4)){if(gg.pastry&&!gg.pdone)startPastry();else{gg.state='out';hideBubble()}}
  else if(gg.state==='out'){gg.x+=dt*1.1;if(gg.x>1.3){guest=null;nextAt=t+2.2;updCup()}}
  if(guest){const bob=Math.sin(t*2.2+gg.bob)*3,happy=gg.state==='react'?Math.abs(Math.sin(gg.t*6))*-8:0;
   ctx.save();const gs=gg.story?sz*.7:sz;ctx.translate(W/2+gg.x*W,cT+gs*.1+bob+happy);ctx.font=gs+'px '+EMO;ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.shadowColor='rgba(0,0,0,.4)';ctx.shadowBlur=12;ctx.fillText(gg.sp.e,0,0);ctx.restore();if(gg.story)drawStoryProps(gg,sz*.7,cT,bob)}}
 // quầy
 g=ctx.createLinearGradient(0,cT,0,H);g.addColorStop(0,'#a8683a');g.addColorStop(.12,'#8a5230');g.addColorStop(.13,'#5a3622');g.addColorStop(1,'#3a2216');ctx.fillStyle=g;ctx.fillRect(0,cT,W,H-cT);
 ctx.fillStyle='rgba(255,220,170,.35)';ctx.fillRect(0,cT,W,2);ctx.fillStyle='rgba(0,0,0,.18)';for(let x=18;x<W;x+=40)ctx.fillRect(x,cT+H*.04,2,H);
 // trên quầy
 const base=cT+3;
 if(guest&&guest.story)drawStoryCounter(guest,cT,base);
 // ấm trà
 {const px=W*.22,py=base;ctx.fillStyle='#3d8f8a';ctx.beginPath();ctx.ellipse(px,py-16,22,17,0,0,6.3);ctx.fill();ctx.fillStyle='#4fb3ab';ctx.beginPath();ctx.ellipse(px-6,py-22,10,6,-.4,0,6.3);ctx.fill();ctx.fillStyle='#2d6f6a';ctx.fillRect(px-16,py-4,32,5);ctx.fillRect(px-8,py-35,16,5);ctx.beginPath();ctx.arc(px,py-37,4,0,6.3);ctx.fill();ctx.strokeStyle='#3d8f8a';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(px+19,py-20);ctx.quadraticCurveTo(px+38,py-34,px+34,py-40);ctx.stroke();ctx.beginPath();ctx.arc(px-22,py-18,9,1.6,4.7);ctx.stroke();
  if(guest&&(guest.state==='order'||pouring)&&Math.random()<.35)steam.push({x:px+34+Math.random()*3,y:py-42,l:1.6,a:1});}
 if(guest&&bw.stage==='heat'&&(bw.flame||0)>0){ctx.save();ctx.globalAlpha=.95;ctx.textAlign='center';ctx.font=Math.round(14+bw.flame*.22)+'px '+EMO;ctx.fillText('🔥',W*.22,base+4);ctx.restore()}
 // ly
 {const cx2=W/2,cy=base;let lift=0,fade=1;if(guest&&guest.state==='serve'){const k=Math.min(1,guest.t/1.0);lift=Math.sin(k*Math.PI/2)*sz*.42;fade=1-Math.max(0,(k-.8)*5)}else if(guest&&(guest.state==='react'||guest.state==='out')){fade=0}
  if(fade>0){ctx.save();ctx.globalAlpha=fade;ctx.translate(cx2,cy-lift);const tea=guest&&guest.tea&&guest.state==='serve'?guest.tea:(sel.base?teaOf(sel.base,sel.ings):null);
   ctx.fillStyle='#fff4e2';ctx.beginPath();ctx.moveTo(-17,-30);ctx.lineTo(17,-30);ctx.quadraticCurveTo(15,0,0,0);ctx.quadraticCurveTo(-15,0,-17,-30);ctx.fill();
   const lv=guest&&guest.state==='serve'?1:(pouring?prog:(tea?.16:0));if(tea&&lv>0){ctx.fillStyle=tea.col;ctx.beginPath();const top=-3-27*Math.min(1,lv);ctx.moveTo(-15.5+(1-lv)*3,top);ctx.lineTo(15.5-(1-lv)*3,top);ctx.quadraticCurveTo(13,-2,0,-2);ctx.quadraticCurveTo(-13,-2,-15.5+(1-lv)*3,top);ctx.fill();ctx.fillStyle='rgba(255,255,255,.3)';ctx.beginPath();ctx.ellipse(0,top,14,2.4,0,0,6.3);ctx.fill()}
   ctx.strokeStyle='#fff4e2';ctx.lineWidth=3.5;ctx.beginPath();ctx.arc(19,-19,7,-1.5,1.5);ctx.stroke();ctx.restore();
   if(guest&&(guest.state==='serve'||pouring)&&Math.random()<.2)steam.push({x:cx2+(Math.random()-.5)*10,y:cy-lift-34,l:1.4,a:.8})}}
 if(has('vase')){const vx=W*.76,vy=base;ctx.fillStyle='#6a8fd0';rr(vx-9,vy-24,18,24,6);ctx.fill();const fc=['#ff8fb0','#ffd06a','#ff9d6a','#c79bff'];for(let i=0;i<5;i++){const a=-1.2+i*.6;ctx.strokeStyle='#4f8a4a';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(vx,vy-24);ctx.lineTo(vx+Math.sin(a)*13,vy-24-Math.cos(a)*18);ctx.stroke();ctx.fillStyle=fc[i%4];ctx.beginPath();ctx.arc(vx+Math.sin(a)*13,vy-24-Math.cos(a)*18,4.5,0,6.3);ctx.fill()}}
 if(has('plant')){const px=W*.07,py=base;ctx.fillStyle='#c0704a';ctx.beginPath();ctx.moveTo(px-12,py-18);ctx.lineTo(px+12,py-18);ctx.lineTo(px+8,py);ctx.lineTo(px-8,py);ctx.fill();ctx.fillStyle='#4f9a58';for(let i=0;i<6;i++){const a=-1.3+i*.52;ctx.beginPath();ctx.ellipse(px+Math.sin(a)*12,py-28-Math.cos(a)*10,4,11,a,0,6.3);ctx.fill()}}
 if(has('cat')){const cx3=W*.9,cy=base;ctx.font='44px '+EMO;ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillText('😺',cx3,cy+2);ctx.fillStyle='rgba(255,255,255,.8)';ctx.font='700 13px Nunito,sans-serif';ctx.globalAlpha=.5+.5*Math.sin(t*2);ctx.fillText('z',cx3+22,cy-34-Math.sin(t*2)*4);ctx.globalAlpha=1}
 if(has('paperumb')){ctx.save();ctx.translate(W*.16,base+4);ctx.rotate(-.22);ctx.font='46px '+EMO;ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillText('🌂',0,0);ctx.restore()}
 if(has('music')){const mx=W*.6,my=base;ctx.fillStyle='#8a5a3a';rr(mx-13,my-14,26,14,3);ctx.fill();ctx.fillStyle='#e8b86a';ctx.fillRect(mx-13,my-16,26,4);ctx.fillStyle='#ffe9c4';ctx.beginPath();ctx.arc(mx,my-8,3,0,6.3);ctx.fill();ctx.fillStyle='rgba(255,230,190,.9)';ctx.font='15px '+EMO;ctx.textAlign='center';for(let i=0;i<2;i++){const u=(t*.5+i*.5)%1;ctx.globalAlpha=1-u;ctx.fillText('♪',mx+Math.sin(u*6+i)*10,my-22-u*34)}ctx.globalAlpha=1}
 // hơi nước
 for(let i=steam.length-1;i>=0;i--){const s=steam[i];s.l-=dt;if(s.l<=0){steam.splice(i,1);continue}s.y-=dt*22;s.x+=Math.sin(s.l*4)*.3;ctx.fillStyle='rgba(255,255,255,'+(s.l*.18*s.a)+')';ctx.beginPath();ctx.arc(s.x,s.y,4+(1.6-s.l)*4,0,6.3);ctx.fill()}
 // đom đóm
 ctx.globalCompositeOperation='lighter';
 for(const f of FF){if(f.gone>0){f.gone-=dt;if(f.gone<=0){Object.assign(f,mkFF())}continue}
  f.x+=f.vx*dt*2+Math.sin(t*.6+f.ph)*.0006;f.y+=f.vy*dt*2+Math.cos(t*.5+f.ph)*.0005;if(f.x<.02||f.x>.98)f.vx*=-1;if(f.y<.08||f.y>.66)f.vy*=-1;
  const a=.5+.5*Math.sin(t*2.4+f.ph),fx=f.x*W,fy=f.y*H;glow(fx,fy,20,'255,235,140',.3+a*.5);ctx.fillStyle='rgba(255,250,200,'+(.6+a*.4)+')';ctx.beginPath();ctx.arc(fx,fy,2.2,0,6.3);ctx.fill()}
 ctx.globalCompositeOperation='source-over';
 // hạt
 for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.l-=dt;if(p.l<=0){parts.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=20*dt;ctx.globalAlpha=Math.min(1,p.l);ctx.font=(p.big?22:16)+'px '+EMO;ctx.textAlign='center';ctx.fillText(p.ch,p.x,p.y)}
 ctx.globalAlpha=1;
 // vignette
 const vg=ctx.createRadialGradient(W/2,H*.5,Math.min(W,H)*.45,W/2,H*.5,Math.max(W,H)*.8);vg.addColorStop(0,'rgba(10,6,20,0)');vg.addColorStop(1,'rgba(10,6,20,.45)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
}
cv.addEventListener('pointerdown',e=>{
 auInit();const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 for(const h of HOT){if(Math.hypot(h.x-x,h.y-y)<h.r*1.5){foundClue(h.id);return}}
 for(const f of FF){if(f.gone>0)continue;if(Math.hypot(f.x*W-x,f.y*H-y)<30){f.gone=4+Math.random()*3;G.fireflies++;bump('ff');addCoins(1);SFX.pop();for(let i=0;i<4;i++)parts.push({x:f.x*W,y:f.y*H,vx:(Math.random()-.5)*40,vy:-20-Math.random()*30,l:.8,ch:'✨'});parts.push({x:f.x*W,y:f.y*H-14,vx:0,vy:-26,l:1,ch:'+1🪙'});if(G.fireflies%25===0){const k=rnd(availIngs());G.stock[k]=(G.stock[k]||0)+2;toast('Lọ đom đóm đầy! +2 '+INGS[k].n.toLowerCase());renderBrew()}return}}
 if(NIGHT.star>0&&winBox&&x>winBox.x&&x<winBox.x+winBox.w&&y>winBox.y&&y<winBox.y+winBox.h){NIGHT.star=0;addCoins(25);SFX.level();toast('🌠 Điều ước đã bay đi! +25 xu');for(let i=0;i<8;i++)parts.push({x:x+(Math.random()-.5)*50,y:y,vx:(Math.random()-.5)*50,vy:-30-Math.random()*40,l:1.4,ch:'⭐'});renderBrew();return}
 if(signBox&&x>signBox.x&&x<signBox.x+signBox.w&&y>signBox.y&&y<signBox.y+signBox.h){toast('💖 '+fmt(PERSONAL.sign));SFX.heart();for(let i=0;i<6;i++)parts.push({x:x+(Math.random()-.5)*40,y:y+10,vx:(Math.random()-.5)*30,vy:-30-Math.random()*30,l:1.3,ch:'💖'})}
});


/* ====== NHIỆM VỤ, ĐÊM, BÁNH ====== */
const todayStr=()=>new Date().toISOString().slice(0,10);
function dqEnsure(){
 const d=todayStr();if(G.dq&&G.dq.date===d){G.dq.list=G.dq.list.filter(q=>q.id!=='harvest');return}
 let h=0;for(const ch of d)h=(h*31+ch.charCodeAt(0))>>>0;const rr2=()=>{h=(h*1664525+1013904223)>>>0;return h/4294967296};
 const pool=DQPOOL.slice(),list=[];
 while(list.length<3){const p=pool.splice(Math.floor(rr2()*pool.length),1)[0],n=p.n[Math.floor(rr2()*p.n.length)];list.push({id:p.id,t:p.t.replace('{n}',n),need:n,have:0,done:false,claimed:false,r:p.r})}
 G.dq={date:d,list};save();
}
function bump(id,n){dqEnsure();for(const q of G.dq.list)if(q.id===id&&!q.done){q.have+=(n||1);if(q.have>=q.need){q.done=true;setTimeout(()=>{toast('🎯 Hoàn thành nhiệm vụ ngày!');SFX.level();badges()},700)}}}
function checkRiddles(tea){
 for(const r of RIDDLES){if(G.riddles[r.id]||r.lv>lvl())continue;
  if(Object.keys(r.need).every(k=>(tea.tags[k]||0)>=r.need[k])){G.riddles[r.id]=1;addCoins(r.r);setTimeout(()=>{toast('🔮 Giải được công thức bí mật: '+r.t);SFX.level();dialog('<div style="font-size:42px">🔮</div><h3>Công thức bí mật!</h3><p><b>'+r.t+'</b><br>Bạn đã pha "'+tea.name+'" đúng như câu đố.<br>Thưởng +'+r.r+' xu</p>',[{t:'Tuyệt!'}])},1400);break}}
}
function advanceNight(){
 NIGHT.n++;const p=Math.floor(NIGHT.n/6)%4;
 if(p!==NIGHT.phase){NIGHT.phase=p;toast('🌙 '+PHN[p]+' đã tới');const rain=!!storyDue(true)||Math.random()<.3;if(rain!==NIGHT.rain){NIGHT.rain=rain;syncRain();if(rain)setTimeout(()=>toast('🌧️ Mưa rừng rơi: xu nhận được +10%'),900)}
  if(Math.random()<.4)setTimeout(()=>{NIGHT.star=14;toast('🌠 Sao băng! Chạm vào cửa sổ để ước một điều')},1800);uiTop()}
}
let rainNode=null;
function syncRain(){
 if(!AU.ctx)return;
 if(NIGHT.rain&&G.music&&!rainNode){const c=AU.ctx,s=c.createBufferSource();s.buffer=AU.noise;s.loop=true;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=900;const g=c.createGain();g.gain.value=.05;s.connect(f);f.connect(g);g.connect(c.destination);s.start();rainNode={s}}
 else if(!NIGHT.rain&&rainNode){try{rainNode.s.stop()}catch(e){}rainNode=null}
}
let bk=null;
function startPastry(){
 const g=guest;g.state='pastry';g.t=0;bk=null;
 showBubble('Cho mình thêm một '+g.pastry.e+' <b>'+g.pastry.n+'</b> nữa nhé!',null,g.sp.n);
 $('teaUI').hidden=true;$('bake').hidden=false;$('hintLine').textContent='Chọn bánh, rồi lấy ra khi lửa vàng ươm';renderBake()}
function renderBake(){
 $('bakeChips').innerHTML=PASTRY.map(p=>{const lock=p.lv>lvl();return '<button class="chip'+(bk&&bk.id===p.id?' sel':'')+(lock?' lock dis':'')+'" data-p="'+p.id+'"><span class="em">'+p.e+'</span>'+(lock?'Cấp '+p.lv:p.n)+'</button>'}).join('');
 $('bakeBtn').textContent=bk?'Lấy bánh ra!':'Chọn bánh để nướng';$('bakeBtn').disabled=!bk;
 if(!bk){$('ovenFill').style.width='0'}}
$('bakeChips').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b||bk)return;const p=PASTRY.find(x=>x.id===b.dataset.p);if(p.lv>lvl()){toast('Mở khóa ở cấp '+p.lv);return}
 bk={id:p.id,t:0,dur:2.4+Math.random()*.9,z0:.55+Math.random()*.15};$('ovenZone').style.left=bk.z0*100+'%';$('ovenZone').style.width='22%';SFX.tap();renderBake()});
$('bakeBtn').addEventListener('pointerdown',e=>{e.preventDefault();if(!bk||!guest||guest.state!=='pastry')return;const f=bk.t/bk.dur;finishBake(f>=bk.z0&&f<=bk.z0+.22?3:(f>=.4&&f<1)?2:1)});
$('bakeSkip').addEventListener('click',()=>{if(!guest||guest.state!=='pastry')return;endBake();guest.pdone=true;guest.state='react';guest.t=0;showBubble('Không sao, lần sau nhé!',null,guest.sp.n)});
function endBake(){bk=null;$('bake').hidden=true;$('teaUI').hidden=false;renderBrew();$('hintLine').textContent=''}
function finishBake(q){
 const g=guest,p=PASTRY.find(x=>x.id===bk.id),ok=p.id===g.pastry.id;
 let coin=8+(ok?10:0)+(q===3?10:q===2?4:0);coin=Math.round(coin*(1+amb()*.04));
 const hr=1+(ok&&q===3?1:0);G.hearts[g.sp.id]=(G.hearts[g.sp.id]||0)+hr;G.pastry[p.id]=(G.pastry[p.id]||0)+1;bump('bake');bump('hearts',hr);
 addCoins(coin);SFX.coin();SFX.ding();
 const msg=!ok?'Ơ, mình xin loại khác cơ… mà cũng ngon! 😅':q===3?'Bánh vàng ươm, thơm quá! 💖':q===2?'Bánh ngon lắm, cảm ơn bạn!':'Hơi cháy một chút, nhưng mình vẫn ăn hết! 😋';
 toast('+'+coin+' xu · '+p.e+' '+(q===3?'Nướng hoàn hảo!':q===2?'Bánh ổn':'Hơi cháy/sống'));
 for(let i=0;i<4+q*2;i++)parts.push({x:W*.5+(Math.random()-.5)*60,y:H*.42,vx:(Math.random()-.5)*60,vy:-30-Math.random()*50,l:1.3,ch:q===3?'💖':p.e});
 endBake();g.pdone=true;g.state='react';g.t=0;showBubble(msg,null,g.sp.n);uiTop();save()}


/* ====== TRUYỆN KHÁCH: LOGIC ====== */
const HOT=[];
const SPOT={umb:[.58,-.42],thr:[.58,-.08],note:[-.52,-.3]};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function stOf(id){return G.story[id]||(G.story[id]={visit:0,clues:{},asked:{},mem:[],cool:0,done:false,note:'',unseen:0,solved:false,seen:false})}
function storyDue(ign){for(const id in STORIES){const S=STORIES[id],st=stOf(id);if(!st.done&&lvl()>=S.lv&&G.served>=st.cool&&(ign||NIGHT.rain))return S}return null}
function portrait(S,sz){const u=ART[S.id];return u?'<img class="por" src="'+u+'" alt="'+esc(S.name)+'">':'<div class="por" style="font-size:'+(sz||56)*.62+'px">'+S.e+'</div>'}
function addMem(st,t){if(t&&!st.mem.includes(t)){st.mem.push(t);st.unseen=(st.unseen||0)+1}}
function makeStoryGuest(S){
 const st=stOf(S.id),v=st.visit,V=S.visits[v],z0=.55+Math.random()*.1;
 return{sp:{id:S.id,n:S.name,e:S.e},story:S.id,vi:v,want:S.tea.want,hideTags:!!V.puzzle,avoid:null,pastry:null,pdone:true,text:V.open,x:-1.2,state:'in',t:0,react:'',bob:Math.random()*6,speed:2.6,zone:[z0,z0+.25],att:0,talk:null}}
function storyArrive(g){if(!g.story)return;const st=stOf(g.story);if(!st.seen){st.seen=true;toast('🌧️ Một vị khách ghé tiệm trong mưa…');save()}}
function hotAvail(g){const S=STORIES[g.story],st=stOf(g.story),r=[];if(!['order','serve','story'].includes(g.state))return r;
 for(const k in S.clues){if(!st.clues[k]&&S.clues[k].v<=g.vi+1&&(k!=='cup'||g.state==='story'))r.push(k)}return r}
function storyHintOn(g){return g.state==='order'&&hotAvail(g).length>0}
function drawStoryProps(g,sz,cT,bob){
 const ox=W/2+g.x*W,oy=cT+sz*.1+bob;g._sz=sz;g._ox=ox;g._oy=oy;
 ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=8;
 ctx.font=(sz*.5)+'px '+EMO;ctx.fillText(g.vi>=4?'☂️':'🌂',ox+sz*.58,oy-sz*.42);
 if(g.vi>=1){ctx.font=(sz*.2)+'px '+EMO;ctx.fillText('🧵',ox+sz*.6,oy-sz*.08)}
 if(g.vi>=2){ctx.font=(sz*.3)+'px '+EMO;ctx.fillText('✉️',ox-sz*.52,oy-sz*.3)}
 ctx.restore()}
function drawStoryCounter(g,cT,base){
 const t=performance.now()/1000,sz=g._sz||80;
 ctx.save();ctx.textAlign='center';ctx.textBaseline='alphabetic';
 if(g.vi>=1&&g.state!=='in'){const cx=W/2+sz*.8;ctx.globalAlpha=.85;ctx.font='28px '+EMO;ctx.fillText('🍵',cx,base+2);ctx.globalAlpha=1;if(g.vi>=4&&Math.random()<.06)steam.push({x:cx,y:base-30,l:1.3,a:.6})}
 if(g.state==='story'){ctx.font='30px '+EMO;ctx.fillText('🍵',W/2,base+2)}
 ctx.restore();
 if(g._ox===undefined)return;
 for(const k of hotAvail(g)){let x,y;if(k==='cup'){x=W/2;y=base-14}else{x=g._ox+sz*SPOT[k][0];y=g._oy+sz*SPOT[k][1]}
  const r=Math.max(20,sz*.15),p=.5+.5*Math.sin(t*3+x);
  ctx.strokeStyle='rgba(255,236,170,'+(.5+.4*p)+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r*(.8+.25*p),0,6.3);ctx.stroke();glow(x,y,r*1.5,'255,230,150',.22+.2*p);HOT.push({id:k,x,y,r})}}
function foundClue(id){
 const g=guest;if(!g||!g.story)return;const S=STORIES[g.story],st=stOf(S.id),c=S.clues[id];if(!c||st.clues[id])return;
 st.clues[id]=1;st.unseen=(st.unseen||0)+1;addCoins(5);SFX.pop();save();badges();
 dialog('<div style="font-size:40px">'+c.e+'</div><h3 style="margin:4px 0 8px">Bạn nhận ra…</h3><div class="story">'+c.t+'</div><p style="font-size:12.5px;margin:10px 0 0">Đã ghi vào Sổ tay khách đêm (mục Bạn bè).</p>',[{t:'Ghi nhớ'}])}
function showTalk(label,fn){const g=guest;if(!g)return;g.talk=fn;$('talkBtn').textContent=label;$('talkBtn').hidden=false}
$('talkBtn').addEventListener('click',()=>{const g=guest;if(g&&g.state==='story'&&g.talk){$('talkBtn').hidden=true;const f=g.talk;g.talk=null;f()}});
function storyBeat(S,text,btns){dialog(portrait(S,88)+'<h3 style="margin:2px 0 10px">'+S.name+'</h3><div class="story">'+text+'</div>',btns)}
function storyServe(g){
 const S=STORIES[g.story],st=stOf(S.id),V=S.visits[g.vi];
 if(V.puzzle){
  if(S.secret(g.tea)){showBubble(V.win,null,S.name);g.state='story';
   showTalk('Tiếp tục 💬',()=>storyBeat(S,V.winBeat,[{t:'Ghi nhớ',f:()=>{addMem(st,V.mem);st.solved=true;endVisit(g,true)}}]));return}
  g.att++;if(g.att>=3&&!st.clues.note){st.clues.note=1;st.unseen=(st.unseen||0)+1}
  g.state='order';g.tea=null;showBubble(V.hints[Math.min(g.att-1,V.hints.length-1)],null,S.name);updCup();save();return}
 showBubble(V.after,null,S.name);g.state='story';
 showTalk(V.ask?'Trò chuyện 💬':'Tiếp tục 💬',()=>{V.ask?askMenu(g,S,st,V):storyBeat(S,V.beat,[{t:'Ghi nhớ',f:()=>{addMem(st,V.mem);endVisit(g,true)}}])})}
function askMenu(g,S,st,V){
 const qs=S.qs.filter(q=>q.id==='q0'||(!st.asked[q.id]&&(!q.need||st.clues[q.need])));
 const locked=S.qs.filter(q=>q.id!=='q0'&&!st.asked[q.id]&&q.need&&!st.clues[q.need]).length;
 dialog(portrait(S,88)+'<h3 style="margin:2px 0 10px">'+S.name+'</h3><div class="story">'+V.askText+'</div>'+(locked?'<p style="font-size:12.5px">🔒 Còn '+locked+' câu hỏi bạn chưa đủ manh mối để hỏi. Hãy quan sát kỹ hơn những chi tiết lấp lánh.</p>':''),
  qs.map(q=>({t:q.t,f:()=>answerQ(g,S,st,q)})))}
function answerQ(g,S,st,q){
 if(!q.good){storyBeat(S,q.ans+'<br><br><i>Mưa dần tạnh. Cô hẹn bạn vào một đêm mưa khác.</i>',[{t:'Vâng',f:()=>endVisit(g,false)}]);return}
 st.asked[q.id]=1;addMem(st,q.mem);storyBeat(S,q.ans,[{t:'Lặng lẽ gật đầu',f:()=>endVisit(g,true)}])}
function endVisit(g,adv){
 const S=STORIES[g.story],st=stOf(S.id);$('talkBtn').hidden=true;st.cool=G.served+4;
 if(adv){st.visit++;const rw=30+st.visit*10;addCoins(rw);toast('+'+rw+' xu · Sổ tay khách đêm có trang mới');SFX.level();
  if(st.visit>=S.visits.length){st.done=true;if(S.gift&&!G.decor.includes(S.gift)){G.decor.push(S.gift);setTimeout(()=>toast('🌂 Chiếc ô giấy của '+S.name+' đã ở lại trong tiệm'),1200)}}}
 g.state='out';g.talk=null;hideBubble();save();uiTop()}
function renderNotebook(){
 let h='';
 for(const id in STORIES){const S=STORIES[id],st=G.story[id];
  if(!st||!st.seen){h+='<div class="card dim"><div class="r"><div class="big">❔</div><div class="t"><b>Một vị khách đêm</b><small>Có những vị khách chỉ ghé tiệm khi trời mưa…</small></div></div></div>';continue}
  let dots='';for(let i=0;i<S.visits.length;i++)dots+='<i class="dt'+(i<st.visit?' on':'')+'"></i>';
  h+='<div class="card"><div class="nbh">'+portrait(S,52)+'<div class="t"><b>'+S.name+'</b><small>'+S.title+(st.done?' · đã trọn vẹn':'')+'</small><div class="dots">'+dots+'</div></div></div>';
  const ks=Object.keys(S.clues),fd=ks.filter(k=>st.clues[k]);
  h+='<div class="sec">Điều bạn quan sát được</div>'+(fd.length?fd.map(k=>'<div class="cl"><span>'+S.clues[k].e+'</span><div>'+S.clues[k].t+'</div></div>').join(''):'<div class="cl dim"><span>🔎</span><div>Chưa ghi được gì. Hãy chạm vào những chi tiết lấp lánh trên khách.</div></div>');
  if(fd.length<ks.length)h+='<div class="cl dim"><span>❔</span><div>Còn '+(ks.length-fd.length)+' điều bạn chưa nhìn thấy…</div></div>';
  h+='<div class="sec">Những điều '+S.pro+' từng nói</div>'+(st.mem.length?st.mem.map(m=>'<div class="qt">'+m+'</div>').join(''):'<div class="cl dim"><div>Chưa có gì.</div></div>');
  h+='<div class="sec">Ly trà của người ấy</div>';
  if(st.solved){const t=teaOf('den',['que']);h+='<div class="cl"><span>'+cupSVG(t.col,34)+'</span><div><b>'+t.name+'</b><br>Trà đen thật đậm, thơm mùi quế.</div></div>'}
  else h+='<div class="cl dim"><span>❔</span><div>Bạn chưa biết người ấy thích vị trà nào.</div></div>';
  h+='<div class="sec">Bạn nghĩ sao?</div><textarea rows="3" data-note="'+id+'" placeholder="Viết ra điều bạn đoán về câu chuyện này…">'+esc(st.note||'')+'</textarea></div>'}
 return h}
let nbT=0;
$('sheetBody').addEventListener('input',e=>{const id=e.target.dataset&&e.target.dataset.note;if(id){stOf(id).note=e.target.value;clearTimeout(nbT);nbT=setTimeout(save,500)}});

/* ====== VÒNG LẶP ====== */
let nextAt=1.2,lastT=performance.now(),gT=0;
function frame(now){
 requestAnimationFrame(frame);const dt=Math.min(.05,(now-lastT)/1000);lastT=now;const t=now/1000;
 if(pouring){prog+=dt/(guest&&guest.speed||2.2)*(.7+.9*prog);if(prog>=1){prog=1;pouring=false;$('pour').classList.remove('dn');pourStop();updPourVis();finishPour()}else updPourVis()}
 if(bw.stage==='heat'&&guest&&guest.state==='order'){const fl=(bw.flame||0)/100,ot=bw.temp;bw.temp=Math.max(20,Math.min(100,bw.temp+((fl>0?(1.5+fl*16):0)-(bw.temp-20)*.012)*dt));if(fl>0&&Math.random()<.15+fl*.5)steam.push({x:W*.22+34,y:H*.74-42,l:1.4,a:1});if(fl>0&&t-bwStep>.22){bwStep=t;tone(300+bw.temp*5,.09,'sine',.03)}if(ot<100&&bw.temp>=100)toast('Nước sôi bùng rồi!');setPourUI()}
 if(bw.steeping&&guest&&guest.state==='order'){bw.s+=dt*(bw.sniff?.4:1);updGauge();if(Math.floor(bw.s*4)!==Math.floor((bw.s-dt)*4)){updCup();setPourUI()}if(bw.s>=22){toast('Ủ quá lâu rồi!');finishSteep()}}
 if(bk){bk.t+=dt;const f=bk.t/bk.dur;$('ovenFill').style.width=Math.min(100,f*100)+'%';$('ovenFill').style.background=f<.4?'#e8c58a':f<bk.z0?'#e8a04a':f<=bk.z0+.22?'#ffd36b':'#5a3a2a';if(f>=1.15)finishBake(1)}
 if(!guest&&t>nextAt&&G.name){guest=makeGuest();updCup()}
 draw(t,dt);
 gT-=dt;if(gT<=0){gT=1;badges();
  if(sheet==='garden'&&gardenPick===null){document.querySelectorAll('[data-left]').forEach(e=>{const p=G.plots[+e.dataset.left];if(!p)return;const left=Math.max(0,Math.ceil((p.ready-Date.now())/1000));if(left<=0)renderSheet();else e.textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0')})}
  const hl=$('hintLine');
  if(guest&&guest.story&&storyHintOn(guest))hl.textContent='✨ Chạm vào những chi tiết đang lấp lánh để quan sát';
  else if(!guest||guest.state==='in')hl.textContent=guest?'':'Khách sắp tới…';
  else if(guest.state==='order')hl.textContent='';
  else hl.textContent='';
  if(Math.random()<.08)save()}
}
function init(){
 $('bMusic').style.opacity=G.music?1:.45;
 resize();dqEnsure();if(storyDue(true))NIGHT.rain=true;uiTop();renderBrew();
 requestAnimationFrame(()=>{resize()});
 if(!G.first||!G.name)askName(false);else daily();
 requestAnimationFrame(frame);
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)badges()});
init();
window.__tea={WATERS,idealOf,brewQ,get bw(){return bw},resetBrew,actDown,actUp,finishHeat,finishSteep,STORIES,storyDue,foundClue,endVisit,stOf,NIGHT,bump,dqEnsure,checkRiddles,advanceNight,startPastry,finishBake,get bk(){return bk},PASTRY,RIDDLES,get G(){return G},get guest(){return guest},set sel(v){sel=v},get sel(){return sel},serve,finishServe,makeGuest,teaOf,scoreTea,lvl,renderBrew,levelUp,openSheet,closeSheet,feasiblePairs,totalTeas,dialog,setGuest(g){guest=g},get pouring(){return pouring}};
