// Painted scenes for the puzzles, drawn with canvas. Colours pass through C(), which
// remaps hues for colour-vision modes so neighbouring areas stay easy to tell apart.
(function(){
const A = window.Art = {};
let mode = 'standard';
A.setMode = m => { mode = m; };
A.getMode = () => mode;

function rng(seed){ return function(){ seed|=0; seed=seed+0x6D2B79F5|0; let t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
A.rng = rng;
const cl = v => Math.max(0, Math.min(1, v));
function rgbOf(hex){ return [1,3,5].map(i => parseInt(hex.slice(i,i+2),16)/255); }
function hslOf([r,g,b]){ const mx=Math.max(r,g,b), mn=Math.min(r,g,b); let h=0,s=0; const l=(mx+mn)/2;
  if(mx!==mn){ const d=mx-mn; s=l>.5?d/(2-mx-mn):d/(mx+mn); h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4; h*=60; } return [h,s,l]; }
const MAPS = {
  cvd:[[0,22],[50,42],[75,52],[100,192],[180,200],[240,222],[290,250],[330,382],[360,382]],
  tri:[[0,352],[45,345],[75,338],[100,172],[180,182],[240,198],[290,300],[330,340],[360,352]]
};
function mapHue(h,m){ for(let i=1;i<m.length;i++){ if(h<=m[i][0]){ const [x0,y0]=m[i-1],[x1,y1]=m[i]; return ((y0+(y1-y0)*(h-x0)/(x1-x0))%360+360)%360; } } return h; }
function C(hex,a=1){
  const rgb = rgbOf(hex); let [h,s,l] = hslOf(rgb);
  if(mode==='cvd'){ h=mapHue(h,MAPS.cvd); l=cl(.5+(l-.5)*1.18); }
  else if(mode==='tri'){ h=mapHue(h,MAPS.tri); l=cl(.5+(l-.5)*1.18); }
  else if(mode==='mono'){ const y=.2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2]; s=0; l=cl(.5+(y-.5)*1.35); }
  return `hsla(${h.toFixed(1)},${(s*100).toFixed(1)}%,${(l*100).toFixed(1)}%,${a})`;
}
A.C = C;
function lin(x,x0,y0,x1,y1,stops){ const g=x.createLinearGradient(x0,y0,x1,y1); stops.forEach(([o,c,a])=>g.addColorStop(o,C(c,a??1))); return g; }
function rad(x,cx,cy,r0,r1,stops){ const g=x.createRadialGradient(cx,cy,r0,cx,cy,r1); stops.forEach(([o,c,a])=>g.addColorStop(o,C(c,a??1))); return g; }
function circ(x,cx,cy,r,fill){ x.beginPath(); x.arc(cx,cy,r,0,Math.PI*2); x.fillStyle=fill; x.fill(); }
function sky(x,w,h,stops,to=1){ x.fillStyle=lin(x,0,0,0,h*to,stops); x.fillRect(0,0,w,h); }
function sun(x,cx,cy,r,core,glow){ x.fillStyle=rad(x,cx,cy,r*.2,r*4,[[0,glow,.55],[1,glow,0]]); x.fillRect(cx-r*4,cy-r*4,r*8,r*8); circ(x,cx,cy,r,C(core)); }
// a wavy band filled to the bottom of the canvas
function band(x,w,h,y,amp,r,fill,f=1){ const p1=r()*6,p2=r()*6,k1=(1+r()*2)*f,k2=(3+r()*4)*f; x.beginPath(); x.moveTo(0,h);
  for(let i=0;i<=60;i++){ const t=i/60; x.lineTo(t*w, y - amp*(Math.sin(t*k1*Math.PI+p1)*.7+Math.sin(t*k2*Math.PI+p2)*.3)); }
  x.lineTo(w,h); x.closePath(); x.fillStyle=fill; x.fill(); }
function cloud(x,cx,cy,s,r,col){ x.fillStyle=C(col,.92); for(let i=0;i<7;i++){ x.beginPath(); x.ellipse(cx+(i-3)*s*.32+(r()-.5)*s*.1, cy-Math.sin(i/6*Math.PI)*s*.28, s*(.28+r()*.14), s*(.2+r()*.1),0,0,Math.PI*2); x.fill(); }
  x.fillStyle=C('#000000',.06); x.beginPath(); x.ellipse(cx,cy+s*.12,s*1.05,s*.09,0,0,Math.PI*2); x.fill(); }
function bird(x,cx,cy,s,col){ x.strokeStyle=C(col); x.lineWidth=s*.18; x.lineCap='round'; x.beginPath(); x.moveTo(cx-s,cy); x.quadraticCurveTo(cx-s*.5,cy-s*.6,cx,cy); x.quadraticCurveTo(cx+s*.5,cy-s*.6,cx+s,cy); x.stroke(); }
function roundTree(x,cx,base,s,r,cols,trunk){ x.fillStyle=C(trunk); x.fillRect(cx-s*.08,base-s*.9,s*.16,s*.9);
  for(let i=0;i<6;i++){ circ(x,cx+(r()-.5)*s*.8, base-s*(1.05+r()*.55), s*(.32+r()*.18), C(cols[i%cols.length])); }
  x.fillStyle=C('#fff8e0',.22); x.beginPath(); x.arc(cx-s*.2,base-s*1.4,s*.22,0,Math.PI*2); x.fill(); }
function pine(x,cx,base,s,col,snow){ x.fillStyle=C(col); x.beginPath(); for(let i=0;i<4;i++){ const y=base-s*(.25+i*.28), wd=s*(.42-i*.09); x.moveTo(cx-wd,y); x.lineTo(cx,y-s*.42); x.lineTo(cx+wd,y); } x.fill(); x.fillRect(cx-s*.05,base-s*.28,s*.1,s*.28);
  if(snow){ x.fillStyle=C(snow,.8); for(let i=0;i<4;i++){ const y=base-s*(.25+i*.28)-s*.38; x.beginPath(); x.moveTo(cx,y-s*.04); x.lineTo(cx-s*.06,y+s*.07); x.lineTo(cx+s*.06,y+s*.07); x.fill(); } } }
let noise;
function grain(x,w,h,amt=.07){ if(!noise){ noise=document.createElement('canvas'); noise.width=noise.height=160; const g=noise.getContext('2d'), d=g.createImageData(160,160), r=rng(7);
    for(let i=0;i<d.data.length;i+=4){ const v=r()*255; d.data[i]=d.data[i+1]=d.data[i+2]=v; d.data[i+3]=255; } g.putImageData(d,0,0); }
  x.save(); x.globalAlpha=amt; x.globalCompositeOperation='overlay'; x.fillStyle=x.createPattern(noise,'repeat'); x.fillRect(0,0,w,h); x.restore();
  x.fillStyle=rad(x,w/2,h/2,Math.min(w,h)*.45,Math.hypot(w,h)*.6,[[0,'#000000',0],[1,'#000000',.28]]); x.fillRect(0,0,w,h); }

A.h={lin,rad,circ,sky,sun,band,cloud,bird,roundTree,pine};
// ---- scenes ----
function harbour(x,w,h,r,u){
  sky(x,w,h,[[0,'#3f7cc4'],[.7,'#9fd0ec'],[1,'#fde6c2']],.56);
  sun(x,w*.25,h*.3,u*44,'#fffbe8','#ffe7a6');
  for(let i=0;i<5;i++) cloud(x,r()*w,h*(.06+r()*.2),u*(50+r()*80),r,'#ffffff');
  const sea=h*.55; x.fillStyle=lin(x,0,sea,0,h,[[0,'#2f8fbf'],[.5,'#1f6aa0'],[1,'#12436e']]); x.fillRect(0,sea,w,h-sea);
  x.fillStyle=C('#8fb6c9'); x.beginPath(); x.moveTo(0,sea); for(let i=0;i<=20;i++) x.lineTo(i/20*w*.55, sea-h*.02-Math.sin(i*.9)*h*.012-(i<5?i*h*.006:0)); x.lineTo(w*.55,sea); x.fill();
  x.strokeStyle=C('#ffffff',.7); x.lineCap='round';
  for(let i=0;i<420;i++){ const t=r(), y=sea+(h-sea)*t, s=u*(4+t*30), wx=r()*w; x.lineWidth=u*(.8+t*3); x.beginPath(); x.moveTo(wx-s,y); x.quadraticCurveTo(wx,y-s*.25,wx+s,y); x.stroke(); }
  // cliff
  x.fillStyle=lin(x,w*.6,0,w,0,[[0,'#8a6a4e'],[1,'#5a4232']]); x.beginPath(); x.moveTo(w*.58,h); x.lineTo(w*.6,h*.62); x.lineTo(w*.66,h*.5); x.lineTo(w*.8,h*.46); x.lineTo(w,h*.44); x.lineTo(w,h); x.fill();
  x.strokeStyle=C('#3e2c20',.5); x.lineWidth=u*3; for(let i=0;i<14;i++){ const yy=h*(.52+r()*.45), xx=w*(.63+r()*.35); x.beginPath(); x.moveTo(xx,yy); x.lineTo(xx+u*(20+r()*40),yy+u*(r()*30-10)); x.stroke(); }
  x.fillStyle=C('#5f9a46'); x.beginPath(); x.moveTo(w*.65,h*.505); x.lineTo(w*.8,h*.465); x.lineTo(w,h*.445); x.lineTo(w,h*.48); x.quadraticCurveTo(w*.8,h*.5,w*.65,h*.52); x.fill();
  // lighthouse with bold stripes
  const lx=w*.82, lb=h*.47, lh=h*.36, lw=u*34;
  x.save(); x.beginPath(); x.moveTo(lx-lw,lb); x.lineTo(lx-lw*.65,lb-lh); x.lineTo(lx+lw*.65,lb-lh); x.lineTo(lx+lw,lb); x.closePath(); x.clip();
  for(let i=0;i<6;i++){ x.fillStyle=C(i%2?'#ffffff':'#d2332e'); x.fillRect(lx-lw,lb-lh+i*lh/6,lw*2,lh/6+1); }
  x.fillStyle=C('#000000',.18); x.fillRect(lx+lw*.2,lb-lh,lw,lh); x.restore();
  x.fillStyle=C('#2a2a33'); x.fillRect(lx-lw*.9,lb-lh-u*6,lw*1.8,u*8); x.fillStyle=C('#ffe38a'); x.fillRect(lx-lw*.55,lb-lh-u*34,lw*1.1,u*28);
  x.fillStyle=C('#2a2a33'); x.beginPath(); x.moveTo(lx-lw*.75,lb-lh-u*34); x.lineTo(lx,lb-lh-u*58); x.lineTo(lx+lw*.75,lb-lh-u*34); x.fill();
  x.fillStyle=C('#fff3b0',.35); x.beginPath(); x.moveTo(lx,lb-lh-u*20); x.lineTo(lx-w*.4,lb-lh-u*80); x.lineTo(lx-w*.4,lb-lh+u*30); x.fill();
  // boats
  [[.12,.66,1],[.38,.6,.6],[.5,.78,1.4],[.28,.88,1.9]].forEach(([bx,by,s],k)=>{ bx*=w; by*=h; s*=u*40;
    x.fillStyle=C(['#f2b23a','#2f6fde','#ffffff','#d2332e'][k]); x.beginPath(); x.moveTo(bx-s*1.2,by); x.lineTo(bx+s*1.2,by); x.lineTo(bx+s*.9,by+s*.4); x.lineTo(bx-s*.9,by+s*.4); x.fill();
    x.fillStyle=C('#3b2a1e'); x.fillRect(bx-s*.04,by-s*1.9,s*.08,s*1.9);
    x.save(); x.beginPath(); x.moveTo(bx+s*.08,by-s*1.8); x.lineTo(bx+s*1.1,by-s*.15); x.lineTo(bx+s*.08,by-s*.15); x.closePath(); x.clip();
    for(let i=0;i<6;i++){ x.fillStyle=C(i%2?'#ffffff':['#2f6fde','#d2332e','#f2b23a','#1f7a6a'][k]); x.fillRect(bx,by-s*1.8+i*s*.3,s*1.2,s*.3); } x.restore();
    x.fillStyle=C('#fdfaf0'); x.beginPath(); x.moveTo(bx-s*.08,by-s*1.6); x.lineTo(bx-s*.9,by-s*.15); x.lineTo(bx-s*.08,by-s*.15); x.fill(); });
  for(let i=0;i<7;i++) bird(x,w*(.3+r()*.5),h*(.1+r()*.25),u*(7+r()*8),'#ffffff');
}

const P0='photos/';
// sharp copies (up to 3840 pixels across) used for puzzles over 300 pieces, with their sizes
const HI={"cornwall/across-bay":[2948,2091],"cornwall/bedruthan":[3481,2466],"cornwall/boscastle":[3500,2499],"cornwall/breadwinners":[3200,1757],"cornwall/bude":[3482,2464],"cornwall/cream-tea":[3840,2880],"cornwall/cutty-sark":[3307,2285],"cornwall/falmouth":[3840,2560],"cornwall/fish-sale":[1280,923],"cornwall/fowey":[3840,2560],"cornwall/gurnards-head":[3486,2465],"cornwall/heligan":[3330,2220],"cornwall/kynance":[3420,2276],"cornwall/lands-end":[3840,2560],"cornwall/lizard":[3840,2560],"cornwall/logan-rock":[3447,2439],"cornwall/mevagissey":[3840,2560],"cornwall/mousehole":[3200,2160],"cornwall/newlyn":[3450,2432],"cornwall/newquay":[3481,2462],"cornwall/padstow":[3453,2488],"cornwall/pentire":[3648,2048],"cornwall/port-isaac":[3482,2463],"cornwall/porthcurno":[3648,2736],"cornwall/rain":[1350,775],"cornwall/st-ives":[3840,2560],"cornwall/st-mawes":[3455,2438],"cornwall/st-michaels-mount":[3840,2560],"cornwall/tintagel":[3483,2406],"cornwall/tresco":[3464,2497],"cornwall/truro":[3455,2446],"things/chough":[3187,2118],"things/flag":[3840,2485],"things/lobster-pots":[3840,2558],"things/spiller":[3335,2394]};
const ph=(id,file,name,lvl,by,lic,page,set='classic',dir='')=>{ const h=HI[dir+file];
  return {id,name,lvl,set,kind:'photo',full:P0+dir+file+'.jpg',small:P0+dir+'thumbs/'+file+'.jpg',hi:h?P0+dir+'hi/'+file+'.jpg':null,hiW:h&&h[0],hiH:h&&h[1],by,lic,page}; };
const WC='https://commons.wikimedia.org/wiki/File:';
A.scenes = [
  // the one painted scene here; the rest of the Cornish things are in cornwall.js
  {id:'harbour', name:'Lighthouse cove', lvl:1, set:'classic', kind:'paint', draw:harbour, about:'Painted: a lighthouse above a sheltered cove'}
];
A.ph=ph; A.WC=WC;
A.byId = id => A.scenes.find(s => s.id === id);
A.inSet = set => A.scenes.filter(s => s.set === set);

// photos: the full picture loads only when a puzzle starts; the gallery uses small thumbnails
const imgs={}, smalls={}; let hiId=null, hiImg=null;
function loadImg(src){ return new Promise((res,rej)=>{ const i=new Image(); i.onload=()=>res(i); i.onerror=()=>rej(new Error('Could not load '+src)); i.src=src; }); }
// sharp=true loads the big copy instead; only one is kept at a time, as each takes about 40 MB once opened
A.load = (id,sharp) => { const s=A.byId(id); if(!s||s.kind!=='photo') return Promise.resolve();
  if(sharp&&s.hi){ if(hiId===id) return Promise.resolve(hiImg); hiId=null; hiImg=null; return loadImg(s.hi).then(i=>{ hiId=id; return hiImg=i; }); }
  if(imgs[id]) return Promise.resolve(imgs[id]); return loadImg(s.full).then(i=>imgs[id]=i); };
A.loadThumb = id => { const s=A.byId(id); if(!s||s.kind!=='photo') return Promise.resolve(); if(smalls[id]) return Promise.resolve(smalls[id]); return loadImg(s.small).then(i=>smalls[id]=i); };
function cover(x,img,w,h){ const s=Math.max(w/img.width,h/img.height), dw=img.width*s, dh=img.height*s; x.drawImage(img,(w-dw)/2,(h-dh)/2,dw,dh); }
function h2(p,q,t){ if(t<0)t+=1; if(t>1)t-=1; return t<1/6?p+(q-p)*6*t:t<1/2?q:t<2/3?p+(q-p)*(2/3-t)*6:p; }
// recolour a photo for the chosen colour-vision mode, pixel by pixel
function adapt(x,w,h){ if(mode==='standard') return; let d; try{ d=x.getImageData(0,0,w,h); }catch(_){ return; }
  const a=d.data, mono=mode==='mono', k=mono?1.35:1.18, map=MAPS[mode], lut=new Float32Array(361);
  if(!mono) for(let i=0;i<=360;i++) lut[i]=mapHue(i,map);
  for(let i=0;i<a.length;i+=4){ const r=a[i]/255,g=a[i+1]/255,b=a[i+2]/255;
    if(mono){ const v=cl(.5+(.2126*r+.7152*g+.0722*b-.5)*k)*255; a[i]=a[i+1]=a[i+2]=v; continue; }
    const mx=Math.max(r,g,b), mn=Math.min(r,g,b), l=(mx+mn)/2, L=cl(.5+(l-.5)*k);
    if(mx===mn){ a[i]=a[i+1]=a[i+2]=L*255; continue; }
    const dd=mx-mn, s=l>.5?dd/(2-mx-mn):dd/(mx+mn); let hh=mx===r?(g-b)/dd+(g<b?6:0):mx===g?(b-r)/dd+2:(r-g)/dd+4;
    hh=lut[Math.round(hh*60)]/360; const q=L<.5?L*(1+s):L+s-L*s, p=2*L-q;
    a[i]=h2(p,q,hh+1/3)*255; a[i+1]=h2(p,q,hh)*255; a[i+2]=h2(p,q,hh-1/3)*255; }
  x.putImageData(d,0,0); }
// render a scene to a canvas of the given size; same seed always gives the same picture
A.render = function(id, w, h){
  const cv=document.createElement('canvas'); cv.width=Math.round(w); cv.height=Math.round(h);
  const x=cv.getContext('2d'), sc=A.byId(id);
  if(sc.kind==='photo'){ const img=(hiId===id&&hiImg)||imgs[id]||smalls[id]; x.fillStyle='#555'; x.fillRect(0,0,cv.width,cv.height); if(img) cover(x,img,cv.width,cv.height); adapt(x,cv.width,cv.height); return cv; }
  const r=rng(id.split('').reduce((a,c)=>a*31+c.charCodeAt(0),7));
  const u=Math.max(w,h*1.33)/1000; sc.draw(x,w,h,r,u); grain(x,w,h); return cv;
};
const cache={};
// small 4:3 picture for cards; null while a photo thumbnail is still loading
A.thumb = function(id){ const k=id+'|'+mode, sc=A.byId(id); if(!sc) return null; if(cache[k]) return cache[k];
  if(sc.kind==='photo'){ const t=smalls[id]||imgs[id]; if(!t) return null; const c=document.createElement('canvas'); c.width=480; c.height=360; const x=c.getContext('2d'); cover(x,t,480,360); adapt(x,480,360); return cache[k]=c; }
  return (cache[k]=A.render(id,480,360)); };

// walnut table texture, used for the page and the play table
A.wood = function(){
  const cv=document.createElement('canvas'); cv.width=600; cv.height=600; const x=cv.getContext('2d'), r=rng(42);
  x.fillStyle='#2e1f17'; x.fillRect(0,0,600,600);
  const T=Math.PI*2/600;
  for(let i=0;i<90;i++){ const y=r()*600, a=.03+r()*.08; x.strokeStyle=r()<.5?`rgba(90,58,38,${a*2})`:`rgba(10,5,2,${a*2})`; x.lineWidth=1+r()*5;
    for(const off of [-600,0,600]){ x.beginPath(); for(let k=0;k<=600;k+=10){ const yy=y+off+Math.sin(k*T+i)*8+Math.sin(k*T*5+i*3)*2; k?x.lineTo(k,yy):x.moveTo(0,yy); } x.stroke(); } }
  x.globalAlpha=.08; x.globalCompositeOperation='overlay'; for(let i=0;i<3000;i++){ x.fillStyle=r()<.5?'#000':'#fff'; x.fillRect(r()*600,r()*600,r()*8,1); }
  return cv;
};
})();
