// Screens: home shelf, the Cornwall journey, your own gallery, the size picker, awards and settings.
const REGIONS=[[0,'North coast'],[5,'West Penwith'],[11,"Mount's Bay and the Lizard"],[14,'South coast']];
const stopOf=id=>Art.inSet('cornwall').findIndex(s=>s.id===id);
function screenOf(sid){ const s=Art.byId(sid); return s&&s.set==='cornwall'?'journey':s&&s.set==='user'?'mine':'home'; }
function openScreen(id){ if(id==='journey'&&level()<MODES.cornwall) id='home'; if(id==='mine'&&level()<MODES.gallery) id='home';
  show(id); ({home:renderHome,journey:renderJourney,mine:renderMine})[id](); $(id).scrollTop=0; }
function refresh(){ if(!$('home').hidden) renderHome(); if(!$('journey').hidden) renderJourney(); if(!$('mine').hidden) renderMine(); }
const lockToast=(name,l)=>toast(`${medal({sh:'round',ic:'peak',c:'#6e5b4b'},44)}<div><b>${esc(name)} is locked</b><small>Reach level ${l} by finishing puzzles</small></div>`);

// ---------- cards ----------
function card(s,lock,lockLine){ const best=SIZES.filter(z=>prof.done[K(s.id,z.n)]||prof.done[K(s.id,z.n,1)]).map(z=>z.n), inprog=savedFor(s.id).length;
  return `<button class="card${lock?' locked':''}" data-s="${s.id}" aria-label="${esc(s.name)}${lock?', '+esc(lockLine):''}"><canvas></canvas>${lock?`<div class="lockt"><div>${svgLock}<span>${esc(lockLine)}</span></div></div>`:''}
    <h3>${esc(s.name)}</h3><p>${best.length?`Finished up to ${Math.max(...best)} pieces`:lock?'Locked':'Not started yet'}${inprog?` · ${inprog} in progress`:''}</p>
    <div class="pips" aria-hidden="true">${SIZES.map(z=>`<i class="${prof.done[K(s.id,z.n)]||prof.done[K(s.id,z.n,1)]?'on':''}"></i>`).join('')}</div></button>`; }
function paintCards(root){ root.querySelectorAll('.card').forEach(c=>drawThumb(c.querySelector('canvas'),c.dataset.s)); }

// ---------- home ----------
function renderHome(){
  const L=lvl(prof.xp); $('lvN').textContent=L.l; $('lvT').textContent=`Level ${L.l} · ${TITLES[Math.min(L.l-1,9)]}`;
  $('xpFill').style.width=(L.into/L.need*100)+'%'; $('xpTxt').textContent=`${L.into} / ${L.need} XP to level ${L.l+1}`;
  const last=prof.last&&prof.saves[prof.last], [lsid,ln,lr]=prof.last?unK(prof.last):[], lsc=lsid&&Art.byId(lsid);
  if(last&&lsc){ const placed=last.pieces.filter(p=>p[2]&1).length;
    $('cont').innerHTML=`<button class="cont" id="bCont"><canvas></canvas><span><b>Continue ${esc(lsc.name)}</b><small>${placed} of ${ln} pieces placed${lr?' · turning':''} · ${fmt(last.elapsed)}</small></span></button>`;
    drawThumb($('cont').querySelector('canvas'),lsid); $('bCont').onclick=()=>{ Snd.init(); play(lsid,ln,lr,screenOf(lsid)); }; }
  else $('cont').innerHTML='';
  const lv=L.l, st=Art.inSet('cornwall'), kd=st.filter(s=>doneAny(s.id)).length, mine=Art.inSet('user').length, kLock=lv<MODES.cornwall, gLock=lv<MODES.gallery;
  $('modes').innerHTML=`
    <button class="mode kernow${kLock?' locked':''}" id="mK" aria-label="Cornwall journey${kLock?', unlocks at level '+MODES.cornwall:''}"><canvas></canvas><span class="mtxt"><small class="flag" aria-hidden="true"></small><b>Cornwall journey</b>
      <span>${kLock?`${svgLock}Unlocks at level ${MODES.cornwall}`:`${kd} of ${st.length} stops · ${kd===st.length?'journey complete':kd?'next: '+esc((st.find(s=>!doneAny(s.id))||st[0]).name):'start at Boscastle'}`}</span>
      <span class="mbar" aria-hidden="true"><i style="width:${kd/st.length*100}%"></i></span></span></button>
    <button class="mode own${gLock?' locked':''}" id="mG" aria-label="${esc(prof.galName)}${gLock?', unlocks at level '+MODES.gallery:''}"><canvas></canvas><span class="mtxt"><b>${esc(prof.galName)}</b>
      <span>${gLock?`${svgLock}Unlocks at level ${MODES.gallery}`:mine?`${mine} picture${mine>1?'s':''} of your own`:'Turn your own pictures into puzzles'}</span></span></button>`;
  drawThumb($('mK').querySelector('canvas'),'k-mount',640,300); drawGalleryCover($('mG').querySelector('canvas'));
  $('mK').onclick=()=>{ Snd.init(); Snd.tap(); kLock?lockToast('The Cornwall journey',MODES.cornwall):openScreen('journey'); };
  $('mG').onclick=()=>{ Snd.init(); Snd.tap(); gLock?lockToast(prof.galName,MODES.gallery):openScreen('mine'); };
  const shelf=Art.inSet('classic'); $('galNote').textContent=`${shelf.filter(s=>doneAny(s.id)).length} of ${shelf.length} finished`;
  $('gPaint').innerHTML=shelf.filter(s=>s.kind==='paint').map(s=>card(s,lv<s.lvl,'Unlocks at level '+s.lvl)).join('');
  $('gPhoto').innerHTML=shelf.filter(s=>s.kind==='photo').map(s=>card(s,lv<s.lvl,'Unlocks at level '+s.lvl)).join('');
  paintCards($('home'));
}
// the gallery cover: a little stack of your own pictures, or a blank frame on an easel
function drawGalleryCover(c){ c.width=640; c.height=300; const g=c.getContext('2d'), mine=Art.inSet('user').slice(-3);
  const bg=g.createLinearGradient(0,0,0,300); bg.addColorStop(0,'#6b4a33'); bg.addColorStop(1,'#3e2a1d'); g.fillStyle=bg; g.fillRect(0,0,640,300);
  const frames=mine.length?mine.map(s=>s.id):[null,null,null];
  frames.forEach((id,i)=>{ const n=frames.length, x=320+(i-(n-1)/2)*150, y=150, a=(i-(n-1)/2)*.12; g.save(); g.translate(x,y); g.rotate(a);
    g.fillStyle='#0006'; g.fillRect(-92,-62,190,140); g.fillStyle='#faf4e8'; g.fillRect(-96,-72,192,144); g.fillStyle='#d9cbb6'; g.fillRect(-84,-60,168,120);
    const draw=()=>{ const t=Art.thumb(id); if(t){ g.save(); g.translate(x,y); g.rotate(a); g.drawImage(t,-84,-60,168,120); g.restore(); } };
    if(id){ if(Art.thumb(id)) g.drawImage(Art.thumb(id),-84,-60,168,120); else Art.loadThumb(id).then(draw).catch(()=>{}); }
    else { g.strokeStyle='#b8a58c'; g.lineWidth=4; g.setLineDash([10,8]); g.strokeRect(-70,-46,140,92); g.setLineDash([]); g.fillStyle='#8a755d'; g.font='600 44px Fredoka,sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText('+',0,2); }
    g.restore(); }); }
['gPaint','gPhoto'].forEach(id=>$(id).addEventListener('click',e=>{ const c=e.target.closest('.card'); if(!c) return; Snd.init(); Snd.tap(); const s=Art.byId(c.dataset.s);
  if(level()<s.lvl){ lockToast(s.name,s.lvl); return; } sizePicker(s,'home'); }));

// ---------- Cornwall journey ----------
function renderJourney(){
  const st=Art.inSet('cornwall'), kd=st.filter(s=>doneAny(s.id)).length; $('jCount').textContent=`${kd} of ${st.length} stops finished`; $('jFill').style.width=(kd/st.length*100)+'%';
  drawThumb($('jHero'),'k-godrevy',960,360);
  const next=st.find(s=>!doneAny(s.id)); let html='';
  st.forEach((s,i)=>{ const reg=REGIONS.find(r=>r[0]===i); if(reg) html+=`${i?'</div>':''}<h2 class="region">${reg[1]}</h2><div class="trail">`;
    const done=doneAny(s.id), open=stopOpen(s.id), isNext=s===next&&open, best=SIZES.filter(z=>prof.done[K(s.id,z.n)]||prof.done[K(s.id,z.n,1)]).map(z=>z.n), sv=savedFor(s.id).length;
    const status=done?`Finished up to ${Math.max(...best)} pieces`:!open?`Finish ${st[i-1].name} to open`:sv?'In progress':'Next stop';
    html+=`<button class="stop${done?' done':''}${isNext?' next':''}${open?'':' locked'}" data-s="${s.id}" aria-label="Stop ${i+1}: ${esc(s.name)}. ${esc(status)}">
      <span class="mk" aria-hidden="true">${done?'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 12.5l4 4L18 8"/></svg>':open?i+1:svgLock.replace(/34/g,'20')}</span>
      <canvas></canvas><span class="st"><b>${esc(s.name)}</b><small>${esc(s.about)}</small><em>${isNext?'<i class="nx">Next stop</i>':''}${isNext?'':esc(status)}</em></span></button>`; });
  $('trailWrap').innerHTML=html+'</div>';
  $('trailWrap').querySelectorAll('.stop').forEach(b=>{ const c=b.querySelector('canvas'); drawThumb(c,b.dataset.s,240,180); });
}
$('trailWrap').addEventListener('click',e=>{ const b=e.target.closest('.stop'); if(!b) return; Snd.init(); Snd.tap(); const s=Art.byId(b.dataset.s), i=stopOf(s.id);
  if(!stopOpen(s.id)){ toast(`${medal({sh:'round',ic:'flag',c:'#6e5b4b'},44)}<div><b>${esc(s.name)} is further along the coast</b><small>Finish ${esc(Art.inSet('cornwall')[i-1].name)} first, at any size</small></div>`); return; }
  sizePicker(s,'journey'); });
$('jBack').onclick=()=>{ Snd.tap(); openScreen('home'); };

// ---------- your gallery ----------
function renderMine(){ const list=Art.inSet('user'); $('mTitle').textContent=prof.galName;
  $('mGrid').innerHTML=list.length?list.map(s=>`<div class="cwrap">${card(s,false,'')}<button class="rmv" data-rm="${s.id}" aria-label="Remove ${esc(s.name)}">${svgX}</button></div>`).join('')
    :`<div class="emptyg"><b>No pictures yet</b><p>Add photos from your phone or computer, such as snaps of favourite paintings or places, and each one becomes a puzzle. They are kept on this device only, and never uploaded.</p></div>`;
  paintCards($('mGrid')); }
$('mGrid').addEventListener('click',e=>{ const r=e.target.closest('.rmv'); if(r){ removePic(r.dataset.rm); return; } const c=e.target.closest('.card'); if(!c) return; Snd.init(); Snd.tap(); sizePicker(Art.byId(c.dataset.s),'mine'); });
$('mBack').onclick=()=>{ Snd.tap(); openScreen('home'); };
$('mAdd').onclick=()=>$('mFile').click();
$('mFile').onchange=async e=>{ const files=[...e.target.files]; e.target.value=''; if(!files.length) return; let ok=0, kept=true, bad=0;
  hint(''); toast(`${medal({sh:'round',ic:'brush',c:'#2f6fde'},44)}<div><b>Adding ${files.length} picture${files.length>1?'s':''}…</b><small>Shrinking them to fit</small></div>`);
  for(const f of files){ try{ const blob=await Store.prepare(f), id='u-'+Date.now().toString(36)+Math.random().toString(36).slice(2,6), name=niceName(f.name,Art.inSet('user').length+1);
      try{ await Store.put({id,name,blob,added:Date.now()}); }catch(_){ kept=false; }
      Art.addUser(id,name,URL.createObjectURL(blob)); ok++; }catch(_){ bad++; } }
  renderMine();
  toast(`${medal({sh:'round',ic:'brush',c:'#2f6fde'},44)}<div><b>${ok} picture${ok===1?'':'s'} added</b><small>${!kept?'This browser will not keep them after you close it':bad?bad+' could not be read':'Tap one to make it a puzzle'}</small></div>`); };
function niceName(fn,n){ let s=fn.replace(/\.[a-z0-9]+$/i,'').replace(/[_-]+/g,' ').replace(/\s+/g,' ').trim(); if(!s||/^(img|dsc|pxl|photo|image|screenshot|whatsapp)\b/i.test(s)||/^\d[\d\s]*$/.test(s)) s='Picture '+n; return s.slice(0,40); }
function removePic(id){ const s=Art.byId(id); if(!s) return;
  openModal(`${head('Remove picture?',esc(s.name))}<canvas class="preview" id="pv"></canvas><p class="sub">It leaves your gallery on this device. Awards you have earned stay.</p>
    <div class="row2"><button class="go warn" id="rmYes">Remove</button><button class="go alt" id="rmNo">Keep it</button></div>`,'Remove picture');
  drawThumb($('pv'),id); $('rmNo').onclick=closeModal;
  $('rmYes').onclick=()=>{ Store.del(id).catch(()=>{}); try{ URL.revokeObjectURL(s.full); }catch(_){} Art.removeUser(id); savedFor(id).forEach(k=>delete prof.saves[k]); if(prof.last&&prof.last.startsWith(id+':')) prof.last=null; save(); closeModal(); renderMine(); }; }
$('mRename').onclick=()=>{ openModal(`${head('Name your gallery')}<div class="set"><div><label for="gName">Gallery name</label><input id="gName" class="txt" maxlength="40" value="${esc(prof.galName)}" autocomplete="off"></div>
    <button class="go" id="gSave">Save name</button></div>`,'Name your gallery');
  const inp=$('gName'); inp.focus(); inp.select(); const go=()=>{ prof.galName=inp.value.trim().slice(0,40)||'Your gallery'; save(); closeModal(); renderMine(); };
  $('gSave').onclick=go; inp.onkeydown=e=>{ if(e.key==='Enter') go(); }; };

// ---------- size picker ----------
function sizePicker(s,from){
  const lv=level(); let rot=!!prof.settings.rot;
  const credit=s.by?`<p class="credit">${s.lic==='Public domain'?'Public domain':'Free to use (CC0)'} · ${esc(s.by)}</p>`:'';
  const sizes=()=>SIZES.map(z=>{ const k=K(s.id,z.n,rot), best=prof.done[k], sv=prof.saves[k], lock=lv<z.lvl;
    const note=lock?`Level ${z.lvl}`:sv?`In progress · ${sv.pieces.filter(p=>p[2]&1).length}/${z.n}`:best?`Best ${fmt(best)}`:`${z.c} × ${z.r} · ${z.name}`;
    return `<button class="size" data-n="${z.n}" ${lock?'disabled':''} aria-label="${z.n} pieces, ${note}">${best?`<span class="done">${svgCheck}</span>`:''}<b>${z.n}</b><small>pieces</small><small>${note}</small></button>`; }).join('');
  openModal(`${head(esc(s.name),s.about?esc(s.about):'Choose how many pieces')}<canvas class="preview" id="pv"></canvas>${credit}
    <div class="tog rotrow"><span id="rotL"><b>Turning pieces</b><small>Harder: pieces start turned, tap one to turn it. 50% more XP.</small></span><button id="rotT" aria-labelledby="rotL" aria-pressed="${rot}"></button></div>
    <div class="sizes" id="szs">${sizes()}</div>`,s.name+' sizes');
  drawThumb($('pv'),s.id);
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
    <div><button class="go alt" id="sReset">Erase all progress</button><p class="hint">Your own pictures are kept.</p></div></div>`,'Settings');
  $('sVol').oninput=e=>{ s.vol=e.target.value/100; Snd.init(); if(Snd.out) Snd.out.gain.value=s.vol; save(); }; $('sVol').onchange=()=>Snd.place();
  const bindTog=(id,k,fn)=>{ const b=$(id); if(b) b.onclick=()=>{ s[k]=!s[k]; b.setAttribute('aria-pressed',String(s[k])); fn&&fn(); save(); }; };
  bindTog('sHap','haptics',()=>buzz(15)); bindTog('sStr','strong',()=>{ applySettings(); Engine.rebuildLook(); if(!$('play').hidden) renderTray(); }); bindTog('sGh','ghost'); bindTog('sRm','rm',applySettings);
  $('sCv').onclick=e=>{ const b=e.target.closest('button'); if(!b) return; s.cv=b.dataset.k; $('sCv').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b))); $('sCvH').textContent=CVS.find(c=>c[0]===s.cv)[2]+'. Works on paintings and photographs.';
    applySettings(); refresh(); if(Engine.get()){ Engine.recolour(); renderTray(); drawThumb($('lid'),cur.scene,116,88); } save(); };
  $('sAs').onclick=e=>{ const b=e.target.closest('button'); if(!b) return; s.assist=b.dataset.k; $('sAs').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b))); applySettings(); save(); };
  $('sCred').onclick=credits;
  $('sReset').onclick=e=>{ const b=e.target; if(b.dataset.arm){ const keep={galName:prof.galName}; prof=fresh(); Object.assign(prof,keep); save(true); closeModal(); openScreen('home'); toast(`${medal({sh:'round',ic:'piece',c:'#6e5b4b'},44)}<div><b>Progress erased</b><small>A fresh start</small></div>`); }
    else { b.dataset.arm=1; b.textContent='Tap again to erase levels, awards and saves'; b.classList.add('warn'); } };
}
function credits(){ const list=Art.scenes.filter(s=>s.by);
  openModal(`${head('Picture credits','Photographs and old prints, all free to use')}<div class="creds">${list.map(s=>`<p><b>${esc(s.name)}</b> · ${esc(s.by)} · ${s.lic==='CC0'?'CC0 1.0':'Public domain'} · <a href="${s.page}" target="_blank" rel="noopener">source</a></p>`).join('')}
    <p class="hint">The painted scenes are drawn by the game itself. Fonts: Fredoka and Nunito, under the SIL Open Font License.</p></div>`,'Picture credits'); }
$('bSet').onclick=()=>{ Snd.init(); Snd.tap(); settingsUI(); };
function applySettings(){ const s=prof.settings; Art.setMode(s.cv); Engine.opts.strong=s.strong; Engine.opts.assist=ASSIST.find(a=>a[0]===s.assist)[2]; if(!Engine.get()) Engine.opts.ghost=s.ghost;
  Engine.opts.rm=s.rm||matchMedia('(prefers-reduced-motion: reduce)').matches; document.documentElement.classList.toggle('rm',s.rm); }

// ---------- boot ----------
async function start(data){
  loadProf(data); applySettings(); document.body.style.backgroundImage=`url(${Art.wood().toDataURL()})`;
  Engine.attach($('table')); renderHome();
  ['pointerup','click','keydown'].forEach(ev=>addEventListener(ev,()=>Snd.init(),{passive:true}));
  const pics=await Store.all(); pics.forEach(p=>{ try{ Art.addUser(p.id,p.name,URL.createObjectURL(p.blob)); }catch(_){} });
  const k=data&&data.play; if(k&&prof.saves[k]){ const [sid,n,r]=unK(k); if(Art.byId(sid)){ play(sid,n,r,screenOf(sid)); return; } }
  if(pics.length&&!$('home').hidden) renderHome();
}
if('serviceWorker' in navigator&&location.protocol==='https:'&&!window.claude) navigator.serviceWorker.register('sw.js').catch(()=>{});
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
