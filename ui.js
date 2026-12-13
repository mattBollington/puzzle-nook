// Screens: home, Cornish things, the Cornwall journey (with its map), the Cornish Colour paintings, the size picker, awards and settings.
const stopOf=id=>Art.inSet('cornwall').findIndex(s=>s.id===id);
function screenOf(sid){ const s=Art.byId(sid); return s&&s.set==='cornwall'?'journey':s&&s.set==='colour'?'colour':'things'; }
function openScreen(id){ if(id==='journey'&&level()<MODES.cornwall) id='home'; if(id==='colour'&&level()<MODES.colour) id='home';
  show(id); ({home:renderHome,things:renderThings,journey:renderJourney,colour:renderColour})[id](); $(id).scrollTop=0; }
function refresh(){ if(!$('home').hidden) renderHome(); if(!$('things').hidden) renderThings(); if(!$('journey').hidden) renderJourney(); if(!$('colour').hidden) renderColour(); }
const lockToast=(name,l)=>toast(`${medal({sh:'round',ic:'peak',c:'#6e5b4b'},44)}<div><b>${esc(name)} is locked</b><small>Reach level ${l} by finishing puzzles</small></div>`);

// ---------- cards ----------
function card(s,lock,lockLine){ const best=SIZES.filter(z=>prof.done[K(s.id,z.n)]||prof.done[K(s.id,z.n,1)]).map(z=>z.n), inprog=savedFor(s.id).length;
  return `<button class="card${lock?' locked':''}" data-s="${s.id}" aria-label="${esc(s.name)}${lock?', '+esc(lockLine):''}"><canvas></canvas>${lock?`<div class="lockt"><div>${svgLock}<span>${esc(lockLine)}</span></div></div>`:''}
    <h3>${esc(s.name)}</h3><p>${best.length?`Finished up to ${nf(Math.max(...best))} pieces`:lock?'Locked':'Not started yet'}${inprog?` · ${inprog} in progress`:''}</p>
    <div class="pips" aria-hidden="true">${SIZES.filter(z=>sizeFits(s,z)).map(z=>`<i class="${prof.done[K(s.id,z.n)]||prof.done[K(s.id,z.n,1)]?'on':''}"></i>`).join('')}</div></button>`; }
function paintCards(root){ root.querySelectorAll('.card').forEach(c=>drawThumb(c.querySelector('canvas'),c.dataset.s)); }

// ---------- home ----------
function renderHome(){
  const L=lvl(prof.xp); $('lvN').textContent=L.l; $('lvT').textContent=`Level ${L.l} · ${TITLES[Math.min(L.l-1,9)]}`;
  $('xpFill').style.width=(L.into/L.need*100)+'%'; $('xpTxt').textContent=`${L.into} / ${L.need} XP to level ${L.l+1}`;
  const last=prof.last&&prof.saves[prof.last], [lsid,ln,lr]=prof.last?unK(prof.last):[], lsc=lsid&&Art.byId(lsid);
  if(last&&lsc){ const placed=savedPlaced(last);
    $('cont').innerHTML=`<button class="cont" id="bCont"><canvas></canvas><span><b>Continue ${esc(lsc.name)}</b><small>${nf(placed)} of ${nf(ln)} pieces placed${lr?' · turning':''} · ${fmt(last.elapsed)}</small></span></button>`;
    drawThumb($('cont').querySelector('canvas'),lsid); $('bCont').onclick=()=>{ Snd.init(); play(lsid,ln,lr,screenOf(lsid)); }; }
  else $('cont').innerHTML='';
  const lv=L.l, st=Art.inSet('cornwall'), kd=st.filter(s=>doneAny(s.id)).length, cs=Art.inSet('colour'), cd=cs.filter(s=>doneAny(s.id)).length, kLock=lv<MODES.cornwall, gLock=lv<MODES.colour;
  const th=Art.inSet('classic'), td=th.filter(s=>doneAny(s.id)).length, tOpen=th.filter(s=>s.lvl<=lv).length;
  $('modes').innerHTML=`
    <button class="mode things" id="mT" aria-label="Cornish things"><canvas></canvas><span class="mtxt"><b>Cornish things</b>
      <span>${td} of ${th.length} finished${tOpen<th.length?` · more open as you level up`:''}</span>
      <span class="mbar" aria-hidden="true"><i style="width:${td/th.length*100}%"></i></span></span></button>
    <button class="mode kernow${kLock?' locked':''}" id="mK" aria-label="Cornwall journey${kLock?', unlocks at level '+MODES.cornwall:''}"><canvas></canvas><span class="mtxt"><small class="flag" aria-hidden="true"></small><b>Cornwall journey</b>
      <span>${kLock?`${svgLock}Unlocks at level ${MODES.cornwall}`:`${kd} of ${st.length} stops · ${kd===st.length?'journey complete':kd?'next: '+esc((st.find(s=>!doneAny(s.id))||st[0]).name):'start at '+esc(st[0].name)}`}</span>
      <span class="mbar" aria-hidden="true"><i style="width:${kd/st.length*100}%"></i></span></span></button>
    <button class="mode own${gLock?' locked':''}" id="mG" aria-label="Cornish Colour${gLock?', unlocks at level '+MODES.colour:''}"><canvas></canvas><span class="mtxt"><b>Cornish Colour</b>
      <span>${gLock?`${svgLock}Unlocks at level ${MODES.colour}`:`${cd} of ${cs.length} bold, bright paintings finished`}</span>
      <span class="mbar" aria-hidden="true"><i style="width:${cd/cs.length*100}%"></i></span></span></button>`;
  drawThumb($('mT').querySelector('canvas'),'k-pasty',640,300); drawThumb($('mK').querySelector('canvas'),'k-boscastle',640,300); drawThumb($('mG').querySelector('canvas'),'c-harbour',640,300);
  $('mT').onclick=()=>{ Snd.init(); Snd.tap(); openScreen('things'); };
  $('mK').onclick=()=>{ Snd.init(); Snd.tap(); kLock?lockToast('The Cornwall journey',MODES.cornwall):openScreen('journey'); };
  $('mG').onclick=()=>{ Snd.init(); Snd.tap(); gLock?lockToast('Cornish Colour',MODES.colour):openScreen('colour'); };
  paintCards($('home'));
}

// ---------- Cornish things ----------
function renderThings(){ const lv=level(), shelf=Art.inSet('classic'); $('tCount').textContent=`${shelf.filter(s=>doneAny(s.id)).length} of ${shelf.length} finished`;
  $('gPaint').innerHTML=shelf.filter(s=>s.kind==='paint').map(s=>card(s,lv<s.lvl,'Unlocks at level '+s.lvl)).join('');
  $('gPhoto').innerHTML=shelf.filter(s=>s.kind==='photo').map(s=>card(s,lv<s.lvl,'Unlocks at level '+s.lvl)).join('');
  paintCards($('things')); }
$('tBack').onclick=()=>{ Snd.tap(); openScreen('home'); };
['gPaint','gPhoto'].forEach(id=>$(id).addEventListener('click',e=>{ const c=e.target.closest('.card'); if(!c) return; Snd.init(); Snd.tap(); const s=Art.byId(c.dataset.s);
  if(level()<s.lvl){ lockToast(s.name,s.lvl); return; } sizePicker(s,'things'); }));

// ---------- Cornwall journey ----------
function renderJourney(){
  const st=Art.inSet('cornwall'), kd=st.filter(s=>doneAny(s.id)).length; $('jCount').textContent=`${kd} of ${st.length} stops finished`; $('jFill').style.width=(kd/st.length*100)+'%';
  const next=st.find(s=>!doneAny(s.id)&&stopOpen(s.id)); let html='';
  const eras=eraOfStops(st), auto=next?eras[st.indexOf(next)]:-1, shown=mapEra===null?auto:mapEra;
  drawMapNow=()=>{ mapPins=drawJourneyMap($('jMap'),st,s=>({done:doneAny(s.id),open:stopOpen(s.id),next:s===next}),shown); }; drawMapNow();
  const icon=e=>`<svg width="18" height="18" viewBox="-10 -10 20 20" aria-hidden="true">${{circle:'<circle r="7"/>',square:'<rect x="-6.5" y="-6.5" width="13" height="13" rx="2.5"/>',diamond:'<path d="M0-8.5L8.5 0 0 8.5-8.5 0z"/>',hex:'<path d="M6.5 3.8L0 7.6-6.5 3.8v-7.6L0-7.6l6.5 3.8z"/>'}[e.shape].replace('/>',` fill="${e.c}" stroke="#fff8ec" stroke-width="1.6"/>`)}</svg>`;
  $('jLegend').innerHTML=`<button data-e="-1" aria-pressed="${shown<0}">All stops</button>`+ERAS.map((e,k)=>`<button data-e="${k}" aria-pressed="${shown===k}">${icon(e)}${esc(e.name)}</button>`).join('');
  st.forEach((s,i)=>{ const era=ERAS.find(r=>r.from===s.id); if(era) html+=`${i?'</div>':''}<h2 class="region">${esc(era.name)}<small>${esc(era.when)}</small></h2><div class="trail">`;
    const done=doneAny(s.id), open=stopOpen(s.id), isNext=s===next&&open, best=SIZES.filter(z=>prof.done[K(s.id,z.n)]||prof.done[K(s.id,z.n,1)]).map(z=>z.n), sv=savedFor(s.id).length;
    const status=done?`Finished up to ${nf(Math.max(...best))} pieces`:!open?`Finish ${st[i-1].name} to open`:sv?'In progress':'Next stop';
    html+=`<button class="stop${done?' done':''}${isNext?' next':''}${open?'':' locked'}" data-s="${s.id}" aria-label="Stop ${i+1}: ${esc(s.name)}. ${esc(status)}">
      <span class="mk" aria-hidden="true">${done?'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 12.5l4 4L18 8"/></svg>':open?i+1:svgLock.replace(/34/g,'20')}</span>
      <canvas></canvas><span class="st"><b>${esc(s.name)}</b><small>${esc(s.about)}</small><em>${isNext?'<i class="nx">Next stop</i>':''}${isNext?'':esc(status)}</em></span></button>`; });
  $('trailWrap').innerHTML=html+'</div>';
  $('trailWrap').querySelectorAll('.stop').forEach(b=>{ const c=b.querySelector('canvas'); drawThumb(c,b.dataset.s,240,180); });
}
function tapStop(id){ Snd.init(); Snd.tap(); const s=Art.byId(id), i=stopOf(id);
  if(!stopOpen(id)){ toast(`${medal({sh:'round',ic:'flag',c:'#6e5b4b'},44)}<div><b>${esc(s.name)} is further along the journey</b><small>Finish ${esc(Art.inSet('cornwall')[i-1].name)} first, at any size</small></div>`); return; }
  sizePicker(s,'journey'); }
$('trailWrap').addEventListener('click',e=>{ const b=e.target.closest('.stop'); if(b) tapStop(b.dataset.s); });
// tapping a pin on the map opens that stop, the same as its card
let mapPins=[], drawMapNow=()=>{}, mapEra=null; // mapEra: the era picked in the legend, or null to follow the next stop
$('jLegend').addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; Snd.tap(); mapEra=+b.dataset.e; renderJourney(); });
$('jMap').addEventListener('click',e=>{ const r=$('jMap').getBoundingClientRect(), mx=e.clientX-r.left, my=e.clientY-r.top;
  let best=null, bd=1e9; mapPins.forEach(p=>{ const d=Math.hypot(p.x-mx,p.y-my); if(d<p.r&&d<bd){ best=p; bd=d; } }); if(best) tapStop(best.id); });
addEventListener('resize',()=>{ if(!$('journey').hidden) drawMapNow(); });
if(document.fonts) document.fonts.ready.then(()=>{ if(!$('journey').hidden) drawMapNow(); });
$('jBack').onclick=()=>{ Snd.tap(); openScreen('home'); };

// ---------- Cornish Colour ----------
function renderColour(){ const list=Art.inSet('colour'), cd=list.filter(s=>doneAny(s.id)).length; $('cCount').textContent=`${cd} of ${list.length} paintings finished`;
  $('cGrid').innerHTML=list.map(s=>card(s,false,'')).join(''); paintCards($('cGrid')); }
$('cGrid').addEventListener('click',e=>{ const c=e.target.closest('.card'); if(!c) return; Snd.init(); Snd.tap(); sizePicker(Art.byId(c.dataset.s),'colour'); });
$('cBack').onclick=()=>{ Snd.tap(); openScreen('home'); };

// ---------- size picker ----------
function sizePicker(s,from){
  const lv=level(); let rot=!!prof.settings.rot;
  const credit=s.by?`<p class="credit">${s.lic==='Public domain'?'Public domain':'Free to use (CC0)'} · ${esc(s.by)}</p>`:'';
  const sizes=()=>SIZES.map(z=>{ const k=K(s.id,z.n,rot), best=prof.done[k], sv=prof.saves[k], lock=lv<z.lvl;
    const fits=sizeFits(s,z), note=!fits?'Photo too small':lock?`Level ${z.lvl}`:sv?`In progress · ${nf(savedPlaced(sv))}`:best?`Best ${fmt(best)}`:z.n>BIG?z.name:`${z.c} × ${z.r} · ${z.name}`;
    return `<button class="size" data-n="${z.n}" ${lock||!fits?'disabled':''} aria-label="${nf(z.n)} pieces, ${note}">${best?`<span class="done">${svgCheck}</span>`:''}<b>${nf(z.n)}</b><small>pieces</small><small>${note}</small></button>`; }).join('');
  const card=s.set==='cornwall'&&doneAny(s.id)?`<button class="go alt pcopen" id="bCard">Read the postcard</button>`:'';
  openModal(`${head(esc(s.name),s.about?esc(s.about):'Choose how many pieces')}<canvas class="preview" id="pv"></canvas>${credit}${card}
    <div class="tog rotrow"><span id="rotL"><b>Turning pieces</b><small>Harder: pieces start turned, tap one to turn it. 50% more XP.</small></span><button id="rotT" aria-labelledby="rotL" aria-pressed="${rot}"></button></div>
    <div class="sizes" id="szs">${sizes()}</div>`,s.name+' sizes');
  drawThumb($('pv'),s.id);
  if(card) $('bCard').onclick=()=>{ Snd.tap(); Art.load(s.id).then(img=>{ closeModal(); showPostcard(s,{img,go:'Done',done:()=>sizePicker(s,from)}); }); };
  const bind=()=>$('szs').querySelectorAll('.size').forEach(b=>b.onclick=()=>{ closeModal(); play(s.id,+b.dataset.n,rot,from); });
  $('rotT').onclick=()=>{ rot=!rot; prof.settings.rot=rot; $('rotT').setAttribute('aria-pressed',String(rot)); $('szs').innerHTML=sizes(); bind(); Snd.tap(); save(); }; bind();
}

// ---------- awards ----------
$('bAch').onclick=()=>{ Snd.init(); Snd.tap(); const got=ACH.filter(a=>prof.ach[a.id]).length;
  openModal(`${head('Awards',`${got} of ${ACH.length} earned`)}<div class="achs">${ACH.map(a=>{ const on=!!prof.ach[a.id], v=a.goal?Math.min(statOf(a.st),a.goal):0;
    return `<div class="ach${on?'':' off'}">${medal(a)}<div><h3>${esc(a.name)}</h3><p>${esc(a.d)}</p>${on?`<em>Earned ${new Date(prof.ach[a.id]).toLocaleDateString()}</em>`:a.goal?`<div class="bar"><i style="width:${v/a.goal*100}%"></i></div><em>${v.toLocaleString()} / ${a.goal.toLocaleString()}</em>`:'<em>Not yet earned</em>'}</div></div>`; }).join('')}</div>`,'Awards'); };

// ---------- settings ----------
const CVS=[['standard','Standard','The pictures as they are'],['cvd','Red–green friendly','For protanopia and deuteranopia: reds become orange and greens become blue'],['tri','Blue–yellow friendly','For tritanopia: blues become teal and yellows become pink-red'],['mono','Greyscale, high contrast','Everything by brightness alone, with stronger contrast']];
const ASSIST=[['gentle','Precise',.2],['normal','Normal',.3],['generous','Generous',.45]];
function settingsUI(){ const s=prof.settings, tog=(id,label,on,hint)=>`<div><div class="tog"><span id="${id}L">${label}</span><button id="${id}" aria-labelledby="${id}L" aria-pressed="${on}"></button></div>${hint?`<p class="hint">${hint}</p>`:''}</div>`;
  openModal(`${head('Settings')}<div class="set">
    <div><label for="sVol">Sound volume</label><input type="range" id="sVol" min="0" max="100" value="${Math.round(s.vol*100)}"></div>
    ${navigator.vibrate?tog('sHap','Vibrate when pieces snap',s.haptics):''}
    <div><span class="lab">Colour vision</span><div class="opts" id="sCv">${CVS.map(([k,l])=>`<button data-k="${k}" aria-pressed="${s.cv===k}">${l}</button>`).join('')}</div><p class="hint" id="sCvH">${CVS.find(c=>c[0]===s.cv)[2]}. Works on paintings and photographs.</p></div>
    ${tog('sStr','Strong piece outlines',s.strong,'A black and white edge around every piece, so shapes stand out on any colour.')}
    <div><span class="lab">Snap help</span><div class="opts" id="sAs">${ASSIST.map(([k,l])=>`<button data-k="${k}" aria-pressed="${s.assist===k}">${l}</button>`).join('')}</div><p class="hint">How close a piece must be before it clicks into place.</p></div>
    ${tog('sGh','Start with the faint picture on the board',s.ghost,'Using it skips the No peeking bonus.')}
    ${tog('sRm','Reduce motion',s.rm)}
    <div><button class="go alt" id="sCred">Picture credits</button></div>
    <div><button class="go alt" id="sReset">Erase all progress</button></div></div>`,'Settings');
  $('sVol').oninput=e=>{ s.vol=e.target.value/100; Snd.init(); if(Snd.out) Snd.out.gain.value=s.vol; save(); }; $('sVol').onchange=()=>Snd.place();
  const bindTog=(id,k,fn)=>{ const b=$(id); if(b) b.onclick=()=>{ s[k]=!s[k]; b.setAttribute('aria-pressed',String(s[k])); fn&&fn(); save(); }; };
  bindTog('sHap','haptics',()=>buzz(15)); bindTog('sStr','strong',()=>{ applySettings(); Engine.rebuildLook(); if(!$('play').hidden) renderTray(); }); bindTog('sGh','ghost'); bindTog('sRm','rm',applySettings);
  $('sCv').onclick=e=>{ const b=e.target.closest('button'); if(!b) return; s.cv=b.dataset.k; $('sCv').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b))); $('sCvH').textContent=CVS.find(c=>c[0]===s.cv)[2]+'. Works on paintings and photographs.';
    applySettings(); refresh(); if(Engine.get()){ Engine.recolour(); renderTray(); drawThumb($('lid'),cur.scene,116,88); } save(); };
  $('sAs').onclick=e=>{ const b=e.target.closest('button'); if(!b) return; s.assist=b.dataset.k; $('sAs').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b))); applySettings(); save(); };
  $('sCred').onclick=credits;
  $('sReset').onclick=e=>{ const b=e.target; if(b.dataset.arm){ prof=fresh(); save(true); closeModal(); openScreen('home'); toast(`${medal({sh:'round',ic:'piece',c:'#6e5b4b'},44)}<div><b>Progress erased</b><small>A fresh start</small></div>`); }
    else { b.dataset.arm=1; b.textContent='Tap again to erase levels, awards and saves'; b.classList.add('warn'); } };
}
function credits(){ const list=Art.scenes.filter(s=>s.by);
  openModal(`${head('Picture credits','Photographs and old prints, all free to use')}<div class="creds">${list.map(s=>`<p><b>${esc(s.name)}</b> · ${esc(s.by)} · ${s.lic==='CC0'?'CC0 1.0':'Public domain'} · <a href="${s.page}" target="_blank" rel="noopener">source</a></p>`).join('')}
    <p class="hint">The painted scenes, including Cornish Colour, are drawn by the game itself. Fonts: Fredoka and Nunito, under the SIL Open Font License.</p></div>`,'Picture credits'); }
$('bSet').onclick=()=>{ Snd.init(); Snd.tap(); settingsUI(); };
function applySettings(){ const s=prof.settings; Art.setMode(s.cv); Engine.opts.strong=s.strong; Engine.opts.assist=ASSIST.find(a=>a[0]===s.assist)[2]; if(!Engine.get()) Engine.opts.ghost=s.ghost;
  Engine.opts.rm=s.rm||matchMedia('(prefers-reduced-motion: reduce)').matches; document.documentElement.classList.toggle('rm',s.rm); }

// ---------- boot ----------
async function start(data){
  loadProf(data); applySettings(); document.body.style.backgroundImage=`url(${Art.wood().toDataURL()})`;
  Engine.attach($('table')); renderHome();
  ['pointerup','click','keydown'].forEach(ev=>addEventListener(ev,()=>Snd.init(),{passive:true}));
  // the old own-pictures gallery has gone: clear anything it stored
  try{ indexedDB.deleteDatabase('puzzle-nook'); }catch(_){} Object.keys(prof.saves).forEach(k=>{ if(!Art.byId(unK(k)[0])) delete prof.saves[k]; }); if(prof.last&&!Art.byId(unK(prof.last)[0])) prof.last=null;
  const k=data&&data.play; if(k&&prof.saves[k]){ const [sid,n,r]=unK(k); if(Art.byId(sid)){ play(sid,n,r,screenOf(sid)); return; } }
}
if('serviceWorker' in navigator&&location.protocol==='https:'&&!window.claude) navigator.serviceWorker.register('sw.js').catch(()=>{});
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
