// Postcards: finishing a stop on the Cornwall journey lifts the board off the table and turns it over.
// On the back: the picture, a small map with the stop's pin, and a few facts about the place.
// A finished stop can show its postcard again from its picker.
const POSTCARDS={
  // The Newlyn painters
  'k-fish-sale':{place:'Newlyn beach',facts:[
    "Before Newlyn's big harbour walls were finished, boats landed their fish on the beach and it was sold by auction on the sand.",
    "Stanhope Forbes painted this outdoors on the beach, through wind and rain, so the grey light and the wet sand would look true.",
    "It made his name at the Royal Academy in London in 1885, and Forbes became known as the father of the Newlyn School of painters."]},
  'k-rain':{place:'The promenade, Penzance',facts:[
    "The painting's full title, The Rain It Raineth Every Day, comes from a song Shakespeare used in both Twelfth Night and King Lear.",
    "Norman Garstin was born in Ireland and settled in Penzance, where he taught many younger artists, including his daughter Alethea.",
    "You can see it in Penlee House Gallery in Penzance, a short walk from the promenade it shows."]},
  'k-breadwinners':{place:'Newlyn',facts:[
    "Walter Langley moved here from Birmingham in 1882, the first of the Newlyn painters to settle in the village.",
    "Fishwives carried the catch in a wicker basket called a cowel, held on the back by a strap across the forehead, and walked miles to sell it.",
    "Langley painted the hard lives of fishing families as they really were, mostly in watercolour."]},
  'k-across-bay':{place:"Mount's Bay",facts:[
    "Elizabeth Forbes was born in Canada, came to Newlyn in 1885 and married the painter Stanhope Forbes in 1889.",
    "In 1899 the couple opened the Newlyn School of Painting, which trained young artists for years to come.",
    "Mount's Bay is named after St Michael's Mount. Its shore sweeps from the Lizard round to Gwennap Head, near Land's End."]},
  // Colour prints from the 1890s
  'k-bude':{place:'Bude',facts:[
    "The breakwater shelters the mouth of the Bude Canal, which opened in 1823 to carry sea sand inland.",
    "The sand is full of crushed shells, and farmers spread it on their fields to sweeten the sour soil.",
    "Today Bude is a surfing town, with a sea pool built into the rocks in the 1930s."]},
  'k-boscastle':{place:'Boscastle',facts:[
    "The harbour walls were built in 1584 by Sir Richard Grenville, and it is still one of the few safe harbours on this rocky coast.",
    "In August 2004 a flash flood rushed down the valley and swept cars out to sea. Helicopters lifted about 100 people to safety, and nobody died.",
    "The National Trust looks after the harbour today."]},
  'k-tintagel':{place:'Tintagel',facts:[
    "The castle ruins were built in the 1230s by Richard, Earl of Cornwall, on a headland long linked with King Arthur.",
    "In the 1130s the writer Geoffrey of Monmouth said Arthur was conceived at Tintagel, and the legend stuck.",
    "Since 2019 a footbridge has joined the mainland to the island, where the old land bridge crumbled away long ago."]},
  'k-port-isaac':{place:'Port Isaac',facts:[
    "Port Isaac has been a fishing village for centuries, with narrow lanes tumbling down to the harbour.",
    "It plays the village of Portwenn in the TV series Doc Martin.",
    "It's home to the Fisherman's Friends, local singers whose sea shanties became a hit."]},
  'k-padstow':{place:'Padstow',facts:[
    "The town is named after St Petroc, a Welsh monk who came ashore near here around the year 500. Padstow means Petroc's place.",
    "Every May Day the 'Obby 'Oss dances through the streets. Nobody knows how old the custom is, but it was first written about in 1803.",
    "The old railway beside the Camel estuary is now the Camel Trail, a path for walking and cycling."]},
  'k-bedruthan':{place:'Bedruthan Steps',facts:[
    "The giant stepping stones on the beach are rock stacks, cut off from the cliffs by the sea.",
    "A Victorian tale says a giant called Bedruthan used them to stride across the bay.",
    "One stack is called Queen Bess Rock, because people thought it looked like Queen Elizabeth I."]},
  'k-newquay':{place:'Towan Head, Newquay',facts:[
    "On the headland stands the Huer's Hut, where a lookout watched for shoals of pilchards and cried \"Heva!\" to call out the boats.",
    "The huer waved a bush in each hand to signal to the boats where to put their nets.",
    "Today Newquay is famous for surfing, and Fistral Beach, just round the headland, hosts big competitions."]},
  'k-gurnards':{place:"Gurnard's Head, near Zennor",facts:[
    "The headland is said to look like the head of a gurnard, a fish, poking out into the sea.",
    "Iron Age people built a cliff castle across its narrow neck more than 2,000 years ago.",
    "It's on the wild coast between St Ives and St Just, near Zennor and its legend of the mermaid."]},
  'k-tresco':{place:'Tresco, Isles of Scilly',facts:[
    "Augustus Smith began the Abbey Garden in 1834, among the ruins of an old priory.",
    "The mild climate, 28 miles out from Land's End, lets plants from South Africa, Australia and South America grow outdoors.",
    "The garden's Valhalla collection shows figureheads saved from ships wrecked around the islands."]},
  'k-logan':{place:'Treen, near Porthcurno',facts:[
    "The Logan Rock is a boulder of about 80 tons that once rocked at a gentle push. To log is an old word for to rock.",
    "In 1824 a naval officer, Lieutenant Goldsmith, and his crew pushed it off its perch to prove it could be moved.",
    "There was an outcry, and he had to put it back. It took more than 60 men with ropes and pulleys, and it has never rocked as easily since."]},
  'k-newlyn':{place:'Newlyn',facts:[
    "Newlyn is one of the biggest fishing ports in England.",
    "Heights on British maps are measured from the average sea level recorded at Newlyn between 1915 and 1921.",
    "Its light and its fishing life drew so many painters in the 1880s that they became known as the Newlyn School."]},
  'k-st-mawes':{place:'St Mawes',facts:[
    "St Mawes Castle was built by Henry VIII around 1540, facing Pendennis Castle across the water, to guard Falmouth's great harbour.",
    "Seen from above, the castle is shaped like a clover leaf.",
    "A little ferry still crosses to Falmouth, across the wide water of the Carrick Roads."]},
  'k-truro':{place:'Truro',facts:[
    "Truro is Cornwall's only city. It became one in 1877.",
    "Its cathedral, built between 1880 and 1910, was the first in England built on a new site since Salisbury, over 600 years before.",
    "Grand Georgian streets such as Lemon Street date from when Truro grew rich on tin and copper."]},
  // Between the wars
  'k-mousehole':{place:'Mousehole',facts:[
    "Mousehole is said \"Mowzel\".",
    "Every 23 December, Tom Bawcock's Eve remembers a fisherman who braved a storm to feed the hungry village. Stargazy pie is baked with fish heads poking through the crust.",
    "Harold Harvey was born in Penzance and learned from Norman Garstin. The Ship Inn in his painting is still on the harbour."]},
  'k-cutty-sark':{place:'Falmouth harbour',facts:[
    "The Cutty Sark was built in 1869 to race tea home from China, and was one of the fastest sailing ships of her day.",
    "In 1922 Captain Wilfred Dowman bought her, brought her to Falmouth and restored her as a training ship.",
    "Henry Scott Tuke lived in Falmouth and loved painting boats. The ship left in 1938 and now sits in dry dock at Greenwich in London."]},
  // Cornwall today
  'k-pentire':{place:'Pentire Head, near Polzeath',facts:[
    "In 1914 the poet Laurence Binyon wrote For the Fallen on these cliffs, and a plaque marks the spot.",
    "Its lines beginning \"They shall grow not old\" are read at Remembrance services every year.",
    "Nearby, The Rumps headland has the banks of an Iron Age cliff fort."]},
  'k-st-ives':{place:'St Ives',facts:[
    "John Smeaton, who built the famous Eddystone lighthouse, finished the harbour's main pier in 1770.",
    "Artists flocked here in the 1900s, among them the sculptor Barbara Hepworth, whose studio and garden you can still visit.",
    "Tate St Ives opened above Porthmeor Beach in 1993."]},
  'k-lands-end':{place:"Land's End",facts:[
    "Land's End is the most westerly point of mainland England.",
    "The famous signpost points 874 miles to John o' Groats, at the far top of Scotland.",
    "Out at sea stands the Longships lighthouse, first lit in 1795."]},
  'k-porthcurno':{place:'Porthcurno',facts:[
    "In 1870 an undersea telegraph cable came ashore on this beach, the last link in a chain to India. Porthcurno grew into the biggest cable station in the world.",
    "Messages that once took weeks by ship now crossed the world in minutes. A museum of the cables is still here.",
    "On the cliff above, Rowena Cade and her gardener, Billy Rawlings, built the Minack Theatre by hand. The first play was put on in 1932."]},
  'k-mount':{place:"St Michael's Mount, Marazion",facts:[
    "At low tide you can walk to the island along a cobbled causeway. At high tide you take a boat.",
    "The St Aubyn family have lived in the castle on top since the 1600s.",
    "Legend says the giant Cormoran lived here until a boy called Jack defeated him: the start of Jack the Giant Killer."]},
  'k-kynance':{place:'Kynance Cove',facts:[
    "The rocks here are serpentine, a dark green and red stone that polishes like marble.",
    "The Victorians loved Kynance, and ornaments carved from serpentine became popular souvenirs.",
    "One of the islands in the cove is called Asparagus Island, after the rare wild asparagus found there."]},
  'k-lizard':{place:'Lizard Point',facts:[
    "Lizard Point is the most southerly point of mainland Britain.",
    "Its lighthouse has guided ships since 1752. The rocks off this point have wrecked hundreds of ships.",
    "Wild choughs, the bird on Cornwall's coat of arms, came back here in 2001 and nested the next year: the first in Cornwall for over 50 years."]},
  'k-falmouth':{place:'Falmouth',facts:[
    "The Carrick Roads is said to be one of the largest natural harbours in the world.",
    "From 1689 until about 1850, Falmouth's fast packet ships carried the mail across the world.",
    "In 1969 Robin Knox-Johnston sailed into Falmouth, the first person to sail alone around the world without stopping."]},
  'k-heligan':{place:'Heligan, near Mevagissey',facts:[
    "The Tremayne family's gardens were at their best in the early 1900s, tended by more than 20 gardeners.",
    "When the gardeners went to fight in the First World War, many never came back, and the gardens slowly vanished under brambles.",
    "In 1990 Tim Smit and John Willis began bringing them back, and found the gardeners' names signed in pencil on a wall, dated August 1914."]},
  'k-mevagissey':{place:'Mevagissey',facts:[
    "The village is named after two saints, St Meva and St Issey.",
    "It grew rich on pilchards, salted and pressed into barrels and shipped as far as Italy.",
    "The Lost Gardens of Heligan, the stop before this one, are about a mile and a half up the hill."]},
  'k-fowey':{place:'Fowey',facts:[
    "Fowey is said \"Foy\". Big ships still come up the river to load china clay from the pits inland.",
    "The writer Daphne du Maurier lived here and set many of her stories along this coast.",
    "Kenneth Grahame sailed on the river here, and it is said to have helped inspire The Wind in the Willows."]},
};
const PRINT_NOTE='Colour prints like this were made in the 1890s from black and white photographs, printed in many layers of colour, one stone at a time.';

function postcardByline(s,e){
  if(e.from==='k-bude') return 'Colour print from the 1890s';
  if(e.from==='k-pentire') return 'Photograph by '+s.by;
  return 'Painted by '+s.by; }

// show the postcard for journey stop s.
// opt.img: the picture (image or canvas). opt.from: the board's rectangle on screen {x,y,w,h}, frame included, to lift it from.
// opt.frame: the board's wooden frame as a share of the picture's width. opt.go: the main button's words. opt.done: called after it closes.
function showPostcard(s,opt={}){
  const st=Art.inSet('cornwall'), i=st.indexOf(s), e=ERAS[eraOfStops(st)[i]], d=POSTCARDS[s.id]||{place:'',facts:[]};
  const rm=document.documentElement.classList.contains('rm')||matchMedia('(prefers-reduced-motion: reduce)').matches;
  const img=opt.img, back=document.activeElement;
  const shape={circle:'<circle r="7"/>',square:'<rect x="-6.5" y="-6.5" width="13" height="13" rx="2.5"/>',diamond:'<path d="M0-8.5L8.5 0 0 8.5-8.5 0z"/>',hex:'<path d="M6.5 3.8L0 7.6-6.5 3.8v-7.6L0-7.6l6.5 3.8z"/>'}[e.shape];
  const ov=document.createElement('div'); ov.className='pc'; ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true'); ov.setAttribute('aria-label','Postcard from '+(d.place||s.name));
  ov.innerHTML=`<div class="pc-card" id="pcCard">
    <button class="pc-front" id="pcFront" aria-label="Turn the postcard over"><canvas id="pcF"></canvas><span class="pc-hint" hidden>Tap to turn over</span></button>
    <div class="pc-back" id="pcBack" hidden>
      <div class="pc-top">
        <div><p class="pc-kick">Stop ${i+1} of ${st.length} · ${esc(e.name)}</p><h2>${esc(s.name)}</h2><p class="pc-by">${esc(postcardByline(s,e))}</p></div>
        <div class="pc-stamp" aria-hidden="true" style="--c:${e.c}"><svg viewBox="-10 -10 20 20" width="30" height="30">${shape.replace('/>',` fill="${e.c}" stroke="#fff8ec" stroke-width="1.4"/>`)}</svg><span>Kernow</span></div>
      </div>
      <div class="pc-body">
        <div class="pc-photo"><canvas id="pcB" role="img" aria-label="${esc(s.name)}"></canvas></div>
        <div class="pc-where"><canvas id="pcL" role="img" aria-label="Map of Cornwall with ${esc(d.place||s.name)} marked"></canvas><p><svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" fill="${e.c}"/></svg>${esc(d.place||s.name)}</p></div>
        <div class="pc-text"><ul>${d.facts.map(f=>`<li style="--c:${e.c}">${esc(f)}</li>`).join('')}</ul>${e.from==='k-bude'?`<p class="pc-note">${esc(PRINT_NOTE)}</p>`:''}</div>
      </div>
      <div class="pc-btns"><button class="go alt" id="pcTurn">Turn over</button><button class="go" id="pcGo">${esc(opt.go||'Continue')}</button></div>
    </div></div>`;
  document.body.appendChild(ov);
  const card=ov.querySelector('#pcCard'), front=ov.querySelector('#pcFront'), backEl=ov.querySelector('#pcBack'), hint=ov.querySelector('.pc-hint');
  // the front: the finished picture in the board's wooden frame, as large as the screen allows
  const vw=innerWidth, vh=innerHeight, a=img.width/img.height, fw=Math.round(Math.min(vw-40,(vh-70)*a,900)), fh=Math.round(fw/a), fr=Math.round(Math.max(5,Math.min(16,fw*(opt.frame||.02))));
  const dpr=Math.min(2,devicePixelRatio||1), F=ov.querySelector('#pcF'); F.width=fw*dpr; F.height=fh*dpr; F.style.width=fw+'px'; F.style.height=fh+'px'; F.getContext('2d').drawImage(img,0,0,F.width,F.height);
  front.style.padding=fr+'px';
  let showingBack=false, busy=false;
  const drawBack=()=>{ const B=ov.querySelector('#pcB'), w=B.clientWidth||300, h=Math.round(w/a); B.style.height=h+'px'; B.width=w*dpr; B.height=h*dpr; B.getContext('2d').drawImage(img,0,0,B.width,B.height); drawLocator(ov.querySelector('#pcL'),s,e); };
  const side=b=>{ showingBack=b; front.hidden=b; backEl.hidden=!b; if(b){ drawBack(); hint.hidden=true; } else hint.hidden=false; };
  const anim=(kf,ms,ease)=>{ const an=card.animate(kf,{duration:ms,easing:ease,fill:'forwards'}); return an.finished.then(()=>{ card.style.transform=kf[kf.length-1].transform; an.cancel(); }); };
  const PS='perspective(1600px) ';
  const flip=async()=>{ if(busy) return; busy=true;
    if(rm){ side(!showingBack); } else {
      Snd.flip(); await anim([{transform:PS+'rotateY(0deg)'},{transform:PS+'rotateY(90deg) scale(1.03)'}],260,'cubic-bezier(.5,0,1,.6)');
      side(!showingBack); await anim([{transform:PS+'rotateY(-90deg) scale(1.03)'},{transform:PS+'rotateY(0deg)'}],420,'cubic-bezier(.15,.75,.3,1.15)'); Snd.tock(150,.22); }
    busy=false; if(showingBack) backEl.scrollTop=0; (showingBack?ov.querySelector('#pcGo'):front).focus({preventScroll:true}); };
  const close=()=>{ if(busy) return; busy=true; removeEventListener('keydown',keys,true); ov.classList.remove('on');
    const fin=()=>{ ov.remove(); if(opt.done) opt.done(); else if(back&&back.focus) back.focus(); }; rm?fin():setTimeout(fin,260); card.animate([{opacity:1},{opacity:0,transform:'translateY(20px)'}],{duration:rm?0:240,fill:'forwards'}); };
  const keys=ev=>{ if(ev.key==='Escape'){ ev.preventDefault(); ev.stopPropagation(); close(); }
    else if(ev.key==='Tab'){ const f=[...ov.querySelectorAll('button')].filter(b=>!b.closest('[hidden]')); const k=f.indexOf(document.activeElement); ev.preventDefault(); f[(k+(ev.shiftKey?f.length-1:1))%f.length].focus(); } };
  addEventListener('keydown',keys,true);
  front.onclick=flip; ov.querySelector('#pcTurn').onclick=flip; ov.querySelector('#pcGo').onclick=close;
  // lift the board off the table, then turn it over
  requestAnimationFrame(()=>{ ov.classList.add('on');
    (async()=>{ busy=true;
      if(rm){ await new Promise(r=>setTimeout(r,250)); }
      else { const r=card.getBoundingClientRect(), b=opt.from;
        const start=b?`translate(${b.x+b.w/2-(r.left+r.width/2)}px,${b.y+b.h/2-(r.top+r.height/2)}px) scale(${b.w/r.width},${b.h/r.height})`:'translateY(30px) scale(.9)';
        await anim([{transform:PS+start},{transform:PS+'translate(0,0) scale(1.04)',offset:.8},{transform:PS+'translate(0,0) scale(1)'}],b?750:380,'cubic-bezier(.3,.7,.2,1)');
        await new Promise(r=>setTimeout(r,b?380:150)); }
      busy=false; await flip(); })(); });
}
