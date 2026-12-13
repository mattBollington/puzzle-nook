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
function meadow(x,w,h,r,u){
  sky(x,w,h,[[0,'#6fa8e0'],[.55,'#f7c7a3'],[1,'#ffe3ae']],.62);
  sun(x,w*.74,h*.36,u*60,'#fff4cf','#ffd27a');
  for(let i=0;i<6;i++) cloud(x,r()*w,h*(.08+r()*.22),u*(60+r()*70),r,'#ffffff');
  for(let i=0;i<5;i++) bird(x,w*(.3+r()*.3),h*(.12+r()*.15),u*(8+r()*6),'#4a3a5a');
  band(x,w,h,h*.47,h*.035,r,C('#a5afd6'));
  band(x,w,h,h*.53,h*.04,r,C('#93ad78'));
  for(let i=0;i<9;i++) roundTree(x,w*(.05+i*.11+r()*.04),h*(.565+r()*.02),u*(26+r()*12),r,['#4f7d3a','#6a9446','#3f6a31'],'#5b3d28');
  band(x,w,h,h*.6,h*.03,r,C('#6f9a4c'));
  // farmhouse
  const fx=w*.2, fy=h*.6, fs=u*70;
  x.fillStyle=C('#f4eadb'); x.fillRect(fx,fy-fs*.6,fs*1.2,fs*.6);
  x.fillStyle=C('#c4473a'); x.beginPath(); x.moveTo(fx-fs*.1,fy-fs*.58); x.lineTo(fx+fs*.6,fy-fs*1.05); x.lineTo(fx+fs*1.3,fy-fs*.58); x.fill();
  x.fillStyle=C('#3b5b8a'); [.15,.75].forEach(k=>x.fillRect(fx+fs*k,fy-fs*.45,fs*.2,fs*.18)); x.fillStyle=C('#7a4a2c'); x.fillRect(fx+fs*.47,fy-fs*.38,fs*.22,fs*.38);
  // lavender rows fanning from the horizon
  const top=h*.64, vx=w*.46, vy=h*.5; x.fillStyle=C('#58823f'); x.fillRect(0,top,w,h-top);
  x.save(); x.beginPath(); x.rect(0,top,w,h-top); x.clip();
  for(let i=-12;i<=24;i++){ const b0=w*(i/12), b1=b0+w/12*.62; x.beginPath(); x.moveTo(vx,vy); x.lineTo(b0,h*1.05); x.lineTo(b1,h*1.05); x.closePath();
    x.fillStyle=lin(x,0,top,0,h,[[0,'#b7a2dc'],[.4,'#8c6cc8'],[1,'#6a45a8']]); x.fill(); }
  for(let i=0;i<2600;i++){ const t=r(), y=top+(h-top)*t*t, s=u*(1+t*6); circ(x,r()*w,y,s,C(['#c9b3ec','#7d58bf','#e8dcff','#5e3c9a'][i%4],.9)); }
  x.restore();
  for(let i=0;i<14;i++){ const bx=r()*w, by=h*(.72+r()*.25); x.fillStyle=C('#f7d54a'); x.beginPath(); x.ellipse(bx,by,u*5,u*3.4,r(),0,Math.PI*2); x.fill(); x.fillStyle=C('#2b2333'); x.fillRect(bx-u*1.2,by-u*3,u*1.4,u*6); }
}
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
function balloonPath(x,cx,cy,R){ x.beginPath(); x.moveTo(cx-R*.26,cy+R*1.25); x.bezierCurveTo(cx-R*1.15,cy+R*.45,cx-R*1.15,cy-R,cx,cy-R); x.bezierCurveTo(cx+R*1.15,cy-R,cx+R*1.15,cy+R*.45,cx+R*.26,cy+R*1.25); x.closePath(); }
function balloons(x,w,h,r,u){
  sky(x,w,h,[[0,'#3d87d6'],[.6,'#a9d4f2'],[1,'#fff1d6']],.75);
  for(let i=0;i<8;i++) cloud(x,r()*w,h*(.08+r()*.45),u*(50+r()*90),r,'#ffffff');
  const g=h*.74; band(x,w,h,g-h*.03,h*.02,r,C('#9cb3cf'));
  const fc=['#7da650','#c9b04a','#5c8f3e','#e0c46a','#8bb85a','#b0763e'];
  for(let row=0;row<5;row++){ const y0=g+(h-g)*Math.pow(row/5,1.4), y1=g+(h-g)*Math.pow((row+1)/5,1.4); let xx=-w*.1;
    while(xx<w*1.1){ const fw=w*(.08+r()*.14)*(1+row*.5), sk=(xx-w/2)*.12; x.fillStyle=C(fc[(r()*fc.length)|0]); x.beginPath(); x.moveTo(xx,y0); x.lineTo(xx+fw,y0); x.lineTo(xx+fw+sk,y1); x.lineTo(xx+sk,y1); x.fill();
      x.strokeStyle=C('#000000',.12); x.lineWidth=u*1.4; for(let k=1;k<6;k++){ const t=k/6; x.beginPath(); x.moveTo(xx+fw*t,y0); x.lineTo(xx+fw*t+sk,y1); x.stroke(); } xx+=fw; } }
  for(let i=0;i<7;i++) roundTree(x,r()*w,g+h*(.03+r()*.2),u*(14+r()*14),r,['#3e6b2f','#558a3c'],'#4a3020');
  const pats=['gores','bands','chev','dots','gores','bands','chev','dots','gores','chev'];
  const cols=[['#d2332e','#f6d04d'],['#2f6fde','#ffffff'],['#f08a24','#5a2a82'],['#1f8a7a','#f4e6c8'],['#e85a8a','#fff1c8'],['#f2b23a','#22436e'],['#ffffff','#d2332e'],['#6a3fb0','#f6d04d'],['#2b2b3a','#f08a24'],['#2f9e5a','#ffffff']];
  const spots=[]; for(let i=0;i<10;i++){ let best=null; for(let k=0;k<20;k++){ const c=[w*(.06+r()*.88),h*(.12+r()*.5)]; const d=Math.min(...spots.map(s=>Math.hypot(s[0]-c[0],s[1]-c[1])),1e9); if(!best||d>best[2]) best=[c[0],c[1],d]; } spots.push(best); }
  spots.sort((a,b)=>a[1]-b[1]).forEach(([cx,cy],i)=>{ const R=u*(26+(cy/h)*90); const [c1,c2]=cols[i%cols.length].map(c=>C(c)); const p=pats[i];
    x.strokeStyle=C('#3a2a1e'); x.lineWidth=u*1.5; x.beginPath(); x.moveTo(cx-R*.24,cy+R*1.25); x.lineTo(cx-R*.18,cy+R*1.6); x.moveTo(cx+R*.24,cy+R*1.25); x.lineTo(cx+R*.18,cy+R*1.6); x.stroke();
    x.fillStyle=C('#8a5a32'); x.fillRect(cx-R*.2,cy+R*1.58,R*.4,R*.28);
    x.save(); balloonPath(x,cx,cy,R); x.fillStyle=c1; x.fill(); x.clip(); x.fillStyle=c2;
    if(p==='gores') for(let k=-5;k<=5;k+=2){ x.beginPath(); x.ellipse(cx+k*R*.18,cy,R*.09+Math.abs(k)*R*.012,R*1.4,0,0,Math.PI*2); x.fill(); }
    if(p==='bands') for(let k=0;k<5;k+=2) x.fillRect(cx-R*1.2,cy-R+k*R*.48,R*2.4,R*.48);
    if(p==='chev') for(let k=0;k<3;k++){ const y=cy-R*.6+k*R*.7; x.beginPath(); x.moveTo(cx-R*1.2,y); x.lineTo(cx,y+R*.35); x.lineTo(cx+R*1.2,y); x.lineTo(cx+R*1.2,y+R*.28); x.lineTo(cx,y+R*.63); x.lineTo(cx-R*1.2,y+R*.28); x.fill(); }
    if(p==='dots') for(let a=0;a<14;a++) circ(x,cx+(((a*37)%11)/11-.5)*R*1.8,cy+(((a*53)%13)/13-.5)*R*2.1,R*.13,c2);
    x.fillStyle=rad(x,cx-R*.4,cy-R*.4,R*.1,R*1.6,[[0,'#ffffff',.35],[.5,'#ffffff',0],[1,'#000000',.35]]); x.fillRect(cx-R*1.2,cy-R*1.1,R*2.4,R*2.5); x.restore(); });
}
function forest(x,w,h,r,u){
  sky(x,w,h,[[0,'#f6d9a0'],[.6,'#fbe9c6'],[1,'#f3c98a']],.6);
  band(x,w,h,h*.36,h*.03,r,C('#d9b48a'),3); band(x,w,h,h*.42,h*.03,r,C('#c48f5c'),4);
  x.fillStyle=C('#ffffff',.18); for(let i=0;i<5;i++){ const sx=w*(.2+i*.18); x.beginPath(); x.moveTo(sx,0); x.lineTo(sx+w*.05,0); x.lineTo(sx+w*.2,h); x.lineTo(sx+w*.1,h); x.fill(); }
  const leaf=['#d9532b','#f2a23a','#e8c24a','#b8402e','#c97a2c','#8f3a2a'];
  for(let row=0;row<3;row++){ const base=h*(.5+row*.1); for(let i=0;i<10-row*2;i++){ const cx=w*((i+r()*.6)/(10-row*2)); if(r()<.25) pine(x,cx,base,u*(80+row*50),'#2f5a3c'); else roundTree(x,cx,base,u*(60+row*40),r,[leaf[(r()*6)|0],leaf[(r()*6)|0],leaf[(r()*6)|0]],'#4a2f1f'); } }
  band(x,w,h,h*.74,h*.02,r,C('#7a5232'));
  x.fillStyle=lin(x,0,h*.74,0,h,[[0,'#d6a26a'],[1,'#b97a45']]); x.beginPath(); x.moveTo(w*.46,h*.74); x.bezierCurveTo(w*.52,h*.8,w*.3,h*.88,w*.25,h); x.lineTo(w*.75,h); x.bezierCurveTo(w*.62,h*.88,w*.62,h*.8,w*.5,h*.74); x.fill();
  for(let i=0;i<900;i++){ const t=r(), y=h*.74+(h*.26)*t; x.save(); x.translate(r()*w,y); x.rotate(r()*6); x.fillStyle=C(leaf[i%6],.9); x.beginPath(); x.ellipse(0,0,u*(2+t*7),u*(1+t*3.5),0,0,Math.PI*2); x.fill(); x.restore(); }
  // a fox resting by the path
  const fx=w*.7, fy=h*.86, s=u*50;
  x.fillStyle=C('#e06a2a'); x.beginPath(); x.ellipse(fx,fy,s,s*.45,0,0,Math.PI*2); x.fill();
  x.beginPath(); x.ellipse(fx+s*1.05,fy+s*.1,s*.7,s*.22,-.3,0,Math.PI*2); x.fill(); x.fillStyle=C('#fff4e6'); x.beginPath(); x.ellipse(fx+s*1.6,fy-s*.08,s*.2,s*.14,-.3,0,Math.PI*2); x.fill();
  x.fillStyle=C('#e06a2a'); x.beginPath(); x.arc(fx-s*.9,fy-s*.25,s*.38,0,Math.PI*2); x.fill();
  x.beginPath(); x.moveTo(fx-s*1.2,fy-s*.45); x.lineTo(fx-s*1.1,fy-s*.9); x.lineTo(fx-s*.9,fy-s*.55); x.moveTo(fx-s*.8,fy-s*.55); x.lineTo(fx-s*.6,fy-s*.9); x.lineTo(fx-s*.55,fy-s*.4); x.fill();
  x.fillStyle=C('#fff4e6'); x.beginPath(); x.moveTo(fx-s*1.28,fy-s*.2); x.quadraticCurveTo(fx-s*.9,fy+s*.15,fx-s*.55,fy-s*.15); x.lineTo(fx-s*.9,fy-s*.05); x.fill();
  x.fillStyle=C('#2a1a12'); circ(x,fx-s*1.0,fy-s*.32,s*.05,C('#2a1a12')); circ(x,fx-s*1.3,fy-s*.15,s*.06,C('#2a1a12'));
}
function aurora(x,w,h,r,u){
  sky(x,w,h,[[0,'#0b1030'],[.55,'#16305a'],[1,'#2a5a6e']],.65);
  for(let i=0;i<500;i++) circ(x,r()*w,r()*h*.6,u*(r()*1.8+.3),C('#ffffff',.4+r()*.6));
  x.save(); x.globalCompositeOperation='lighter';
  [['#3ee89a',.18,0],['#6ad7ff',.26,2],['#c86cff',.12,4]].forEach(([c,yy,ph])=>{ for(let i=0;i<=w;i+=u*3){ const t=i/w, y=h*(yy+.08*Math.sin(t*5+ph)+.04*Math.sin(t*13+ph)), len=h*(.12+.08*Math.sin(t*9+ph*2));
    x.fillStyle=lin(x,0,y,0,y+len,[[0,c,0],[.3,c,.35],[1,c,0]]); x.fillRect(i,y,u*3,len); } });
  x.restore();
  circ(x,w*.82,h*.14,u*30,C('#f8f2d8')); circ(x,w*.82+u*10,h*.14-u*6,u*26,C('#16305a',.9));
  const lake=h*.66, pts=[]; let px=0; while(px<w+40){ pts.push([px,lake-h*(.08+r()*.18)]); px+=u*(40+r()*90); pts.push([px,lake-h*(.02+r()*.06)]); px+=u*(30+r()*60); }
  const mtn=(a)=>{ x.beginPath(); x.moveTo(0,lake); pts.forEach(p=>x.lineTo(p[0],p[1])); x.lineTo(w,lake); x.closePath(); x.fillStyle=lin(x,0,lake-h*.26,0,lake,[[0,'#5a6c9a',a],[1,'#1c2a48',a]]); x.fill();
    x.save(); x.clip(); x.fillStyle=C('#f4f8ff',a*.9); pts.forEach((p,i)=>{ if(i%2===0){ x.beginPath(); x.moveTo(p[0],p[1]); x.lineTo(p[0]-u*28,p[1]+h*.05); x.lineTo(p[0]+u*28,p[1]+h*.05); x.fill(); } }); x.restore(); };
  mtn(1);
  x.fillStyle=lin(x,0,lake,0,h,[[0,'#1e4560'],[1,'#0a1a2c']]); x.fillRect(0,lake,w,h-lake);
  x.save(); x.translate(0,lake*2); x.scale(1,-1); x.beginPath(); x.rect(0,lake,w,h); x.clip(); mtn(.45); x.restore();
  x.strokeStyle=C('#9fe8ff',.25); x.lineWidth=u*1.5; for(let i=0;i<80;i++){ const y=lake+r()*(h-lake), xx=r()*w; x.beginPath(); x.moveTo(xx,y); x.lineTo(xx+u*(20+r()*60),y); x.stroke(); }
  x.fillStyle=C('#0e1a24'); x.beginPath(); x.moveTo(0,h*.8); x.quadraticCurveTo(w*.3,h*.74,w*.55,h*.8); x.lineTo(w*.55,h); x.lineTo(0,h); x.fill();
  for(let i=0;i<16;i++) pine(x,w*(i/16*.6)+r()*u*20,h*(.8+r()*.12),u*(60+r()*70),'#0f2226','#dfefff');
  const cx=w*.33, cy=h*.79, s=u*60; x.fillStyle=C('#5a3826'); x.fillRect(cx,cy-s*.6,s*1.3,s*.6); x.fillStyle=C('#e9f2ff'); x.beginPath(); x.moveTo(cx-s*.15,cy-s*.55); x.lineTo(cx+s*.65,cy-s*1.05); x.lineTo(cx+s*1.45,cy-s*.55); x.fill();
  x.fillStyle=C('#ffc24a'); x.fillRect(cx+s*.2,cy-s*.42,s*.28,s*.22); x.fillRect(cx+s*.8,cy-s*.42,s*.28,s*.22);
  x.fillStyle=rad(x,cx+s*.65,cy-s*.3,0,s*1.4,[[0,'#ffc24a',.35],[1,'#ffc24a',0]]); x.fillRect(cx-s,cy-s*1.6,s*3.3,s*2.6);
}
function reef(x,w,h,r,u){
  sky(x,w,h,[[0,'#4cc6d6'],[.5,'#1a86b0'],[1,'#0c3f6e']],1);
  x.fillStyle=C('#ffffff',.08); for(let i=0;i<7;i++){ const sx=w*(r()); x.beginPath(); x.moveTo(sx,0); x.lineTo(sx+w*.06,0); x.lineTo(sx-w*.1,h); x.lineTo(sx-w*.2,h); x.fill(); }
  band(x,w,h,h*.8,h*.03,r,lin(x,0,h*.75,0,h,[[0,'#f0d9a8'],[1,'#c9a774']]));
  for(let i=0;i<300;i++) circ(x,r()*w,h*(.8+r()*.2),u*(1+r()*2),C('#8a6c48',.5));
  const branch=(bx,by,len,ang,d,col)=>{ if(d===0) return; const ex=bx+Math.cos(ang)*len, ey=by+Math.sin(ang)*len; x.strokeStyle=C(col); x.lineWidth=u*(2+d*2.6); x.lineCap='round'; x.beginPath(); x.moveTo(bx,by); x.lineTo(ex,ey); x.stroke();
    branch(ex,ey,len*.75,ang-.4-r()*.3,d-1,col); branch(ex,ey,len*.75,ang+.4+r()*.3,d-1,col); };
  const cc=['#ff7a8a','#ff9f43','#c86cff','#ffd34d','#ff5aa8','#f06a4a'];
  for(let i=0;i<9;i++) branch(w*(.05+i*.11+r()*.04),h*(.86+r()*.08),u*(30+r()*30),-Math.PI/2+(r()-.5)*.5,5,cc[i%6]);
  for(let i=0;i<5;i++){ const bx=w*r(), by=h*(.84+r()*.1), R=u*(30+r()*30); circ(x,bx,by,R,C(['#e8a04a','#b06ad0','#f2c94c'][i%3])); x.strokeStyle=C('#000000',.22); x.lineWidth=u*3;
    for(let k=0;k<5;k++){ x.beginPath(); x.arc(bx,by,R*(k+1)/6,Math.PI*1.1,Math.PI*1.9); x.stroke(); } }
  for(let i=0;i<10;i++){ const sx=w*r(), sy=h; x.strokeStyle=C('#2f9e6a'); x.lineWidth=u*7; x.beginPath(); x.moveTo(sx,sy); for(let k=1;k<=8;k++) x.lineTo(sx+Math.sin(k+i)*u*14,sy-k*h*.04); x.stroke(); }
  const fish=[['#ffb020','#ffffff','stripe'],['#2f6fde','#ffd34d','tail'],['#ff6a3a','#ffffff','stripe'],['#f2e14a','#2b2b3a','dots'],['#7a4ad0','#ffd34d','tail'],['#ffffff','#2b2b3a','stripe']];
  for(let i=0;i<14;i++){ const fx=w*(.06+r()*.88), fy=h*(.12+r()*.6), s=u*(16+r()*22), dir=r()<.5?-1:1, [a,b,p]=fish[i%6];
    x.save(); x.translate(fx,fy); x.scale(dir,1); x.fillStyle=C(a); x.beginPath(); x.ellipse(0,0,s,s*.55,0,0,Math.PI*2); x.fill();
    x.beginPath(); x.moveTo(-s*.8,0); x.lineTo(-s*1.5,-s*.5); x.lineTo(-s*1.5,s*.5); x.fill();
    x.save(); x.beginPath(); x.ellipse(0,0,s,s*.55,0,0,Math.PI*2); x.clip(); x.fillStyle=C(b);
    if(p==='stripe'){ [-.4,.25].forEach(k=>x.fillRect(s*k,-s,s*.22,s*2)); } else if(p==='dots'){ for(let k=0;k<5;k++) circ(x,s*(k*.35-.7),s*(k%2?.2:-.2),s*.1,C(b)); } else { x.fillRect(-s,-s,s*.5,s*2); }
    x.restore(); circ(x,s*.55,-s*.12,s*.12,C('#ffffff')); circ(x,s*.58,-s*.12,s*.06,C('#111111')); x.restore(); }
  x.strokeStyle=C('#ffffff',.6); x.lineWidth=u*1.5; for(let i=0;i<40;i++){ x.beginPath(); x.arc(r()*w,r()*h*.8,u*(2+r()*6),0,Math.PI*2); x.stroke(); }
}
function village(x,w,h,r,u){
  sky(x,w,h,[[0,'#7fbfe8'],[1,'#e6f2f8']],.5);
  for(let i=0;i<5;i++) cloud(x,r()*w,h*(.05+r()*.15),u*(40+r()*60),r,'#ffffff');
  band(x,w,h,h*.3,h*.04,r,C('#9fb7c7')); band(x,w,h,h*.36,h*.03,r,C('#7fa36a'));
  x.fillStyle=C('#6f9a58'); x.beginPath(); x.moveTo(0,h); x.lineTo(0,h*.45); x.quadraticCurveTo(w*.5,h*.28,w,h*.42); x.lineTo(w,h); x.fill();
  const walls=['#f6e7c8','#f2c9a0','#e6eef2','#f5d6d0','#f7f1e0','#d8e6c8','#f2dc9a'], roofs=['#c4513a','#8a3d2e','#4f6d8f','#d9783a','#6a5a52'];
  for(let row=0;row<6;row++){ const y=h*(.42+row*.11), s=u*(44+row*14); let xx=-s*.5+r()*s;
    while(xx<w){ const hw=s*(1+r()*.6), hh=s*(.7+r()*.5); if(r()<.18){ roundTree(x,xx+hw/2,y+s*.1,s*.9,r,['#4f7d3a','#6a9446'],'#5b3d28'); xx+=hw; continue; }
      x.fillStyle=C(walls[(r()*walls.length)|0]); x.fillRect(xx,y-hh,hw,hh); x.fillStyle=C('#000000',.12); x.fillRect(xx+hw*.8,y-hh,hw*.2,hh);
      const rc=roofs[(r()*roofs.length)|0]; x.fillStyle=C(rc); x.beginPath(); x.moveTo(xx-s*.08,y-hh); x.lineTo(xx+hw*.25,y-hh-s*.45); x.lineTo(xx+hw*.75,y-hh-s*.45); x.lineTo(xx+hw+s*.08,y-hh); x.fill();
      x.strokeStyle=C('#000000',.2); x.lineWidth=u*1.2; for(let k=1;k<4;k++){ const yy=y-hh-s*.45*k/4; x.beginPath(); x.moveTo(xx-s*.08+hw*.08*k,yy); x.lineTo(xx+hw+s*.08-hw*.08*k,yy); x.stroke(); }
      const nw=Math.max(1,Math.floor(hw/(s*.38))); for(let k=0;k<nw;k++){ const wx=xx+hw*(k+.5)/nw-s*.1, wy=y-hh*.75; x.fillStyle=C('#2d4a6a'); x.fillRect(wx,wy,s*.2,s*.22); x.fillStyle=C('#ffffff'); x.fillRect(wx+s*.09,wy,s*.02,s*.22); x.fillRect(wx,wy+s*.1,s*.2,s*.02);
        if(r()<.4){ x.fillStyle=C(['#e8455a','#f2b23a','#c86cff'][k%3]); for(let f=0;f<4;f++) circ(x,wx+s*.03+f*s*.05,wy+s*.25,s*.035,x.fillStyle); } }
      x.fillStyle=C(['#6a3e24','#2f6fde','#2f7a5a'][(r()*3)|0]); x.fillRect(xx+hw*.4,y-s*.36,s*.2,s*.36); xx+=hw+s*.08; } }
  const tx=w*.62, ty=h*.42; x.fillStyle=C('#efe3cc'); x.fillRect(tx,ty-h*.3,u*40,h*.3); x.fillStyle=C('#4f6d8f'); x.beginPath(); x.moveTo(tx-u*6,ty-h*.3); x.lineTo(tx+u*20,ty-h*.4); x.lineTo(tx+u*46,ty-h*.3); x.fill();
  circ(x,tx+u*20,ty-h*.24,u*11,C('#ffffff')); x.strokeStyle=C('#222222'); x.lineWidth=u*2; x.beginPath(); x.moveTo(tx+u*20,ty-h*.24); x.lineTo(tx+u*20,ty-h*.24-u*8); x.moveTo(tx+u*20,ty-h*.24); x.lineTo(tx+u*26,ty-h*.24); x.stroke();
}
function desert(x,w,h,r,u){
  x.fillStyle=C('#fbe08a'); x.fillRect(0,0,w,h);
  const bands=['#3a2a6a','#7a3a7a','#d0507a','#f0805a','#f6b25a','#fbe08a']; bands.forEach((c,i)=>{ x.fillStyle=C(c); x.fillRect(0,h*.55*i/6,w,h*.55/6+2); });
  sun(x,w*.5,h*.5,u*90,'#fff0b0','#ffb060');
  for(let i=0;i<5;i++){ x.fillStyle=C('#3a2a6a',.35); x.fillRect(r()*w,h*(.05+r()*.3),u*(80+r()*160),u*5); }
  const strata=['#b44a2a','#d6703a','#e89a5a','#a03a26','#f0b878','#c45a30'];
  const mesa=(x0,x1,top,base,depth)=>{ x.save(); x.beginPath(); x.moveTo(x0,base); x.lineTo(x0+(x1-x0)*.12,top+u*10); x.lineTo(x0+(x1-x0)*.2,top); x.lineTo(x1-(x1-x0)*.2,top); x.lineTo(x1-(x1-x0)*.1,top+u*14); x.lineTo(x1,base); x.closePath(); x.clip();
    for(let k=0;k*u*14<base-top;k++){ x.fillStyle=C(strata[(k+depth)%6]); x.fillRect(x0,top+k*u*(10+depth*4),x1-x0,u*(10+depth*4)+1); }
    x.fillStyle=C('#2a1030',.28-depth*.08); x.fillRect(x0,top,x1-x0,base-top); x.fillStyle=C('#000000',.18); x.fillRect(x1-(x1-x0)*.3,top,(x1-x0)*.3,base-top); x.restore(); };
  mesa(-w*.05,w*.32,h*.36,h*.68,0); mesa(w*.6,w*1.05,h*.3,h*.68,0); mesa(w*.3,w*.5,h*.46,h*.7,1);
  x.fillStyle=lin(x,0,h*.66,0,h,[[0,'#e8a868'],[1,'#c06a3a']]); x.fillRect(0,h*.66,w,h*.34);
  for(let i=0;i<500;i++){ const t=r(); circ(x,r()*w,h*(.66+t*.34),u*(1+t*3),C(['#a0502a','#f6c890'][i%2],.6)); }
  const cactus=(cx,base,s)=>{ x.fillStyle=C('#3f7a4a'); x.lineCap='round'; x.strokeStyle=C('#3f7a4a'); x.lineWidth=s*.32;
    x.beginPath(); x.moveTo(cx,base); x.lineTo(cx,base-s*2); x.stroke(); x.lineWidth=s*.22; x.beginPath(); x.moveTo(cx,base-s*.9); x.lineTo(cx-s*.55,base-s*.9); x.lineTo(cx-s*.55,base-s*1.5); x.moveTo(cx,base-s*1.2); x.lineTo(cx+s*.5,base-s*1.2); x.lineTo(cx+s*.5,base-s*1.75); x.stroke();
    x.strokeStyle=C('#ffffff',.25); x.lineWidth=s*.05; x.beginPath(); x.moveTo(cx-s*.07,base); x.lineTo(cx-s*.07,base-s*1.95); x.stroke();
    x.fillStyle=C('#ff6aa0'); circ(x,cx,base-s*2.1,s*.12,x.fillStyle); };
  [[.12,.95,90],[.82,.9,70],[.45,.8,30],[.65,.76,22],[.3,.74,18]].forEach(([a,b,s])=>cactus(w*a,h*b,u*s));
  for(let i=0;i<8;i++){ const rx=r()*w, ry=h*(.75+r()*.22), s=u*(10+r()*26); x.fillStyle=C('#8a4a2a'); x.beginPath(); x.ellipse(rx,ry,s,s*.6,0,Math.PI,0); x.fill(); }
  for(let i=0;i<4;i++) bird(x,w*(.2+r()*.6),h*(.15+r()*.15),u*(7+r()*5),'#2a1a3a');
}

const P0='photos/';
// sharp copies (up to 3840 pixels across) used for puzzles over 300 pieces, with their sizes
const HI={"tulips":[3450,2578],"harbour":[3840,2570],"lake-louise":[2500,1662],"umbrellas":[3840,2880],"autumn-lane":[3840,2541],"mirror-lake":[3840,2563],"fruit-stall":[3840,2193],"reef":[2560,1920],"cornwall/boscastle":[3500,2499],"cornwall/tintagel":[3483,2406],"cornwall/pentire":[3648,2048],"cornwall/bedruthan":[3481,2466],"cornwall/st-ives":[3840,2560],"cornwall/lands-end":[3840,2560],"cornwall/porthcurno":[3648,2736],"cornwall/mousehole":[3200,2160],"cornwall/st-michaels-mount":[3840,2560],"cornwall/kynance":[3420,2276],"cornwall/lizard":[3840,2560],"cornwall/cream-tea":[3840,2880],"cornwall/mevagissey":[3840,2560],"cornwall/fowey":[3840,2560],"cornwall/bude":[3482,2464],"cornwall/port-isaac":[3482,2463],"cornwall/padstow":[3453,2488],"cornwall/newquay":[3481,2462],"cornwall/gurnards-head":[3486,2465],"cornwall/tresco":[3464,2497],"cornwall/logan-rock":[3447,2439],"cornwall/newlyn":[3450,2432],"cornwall/st-mawes":[3455,2438],"cornwall/truro":[3455,2446]};
const ph=(id,file,name,lvl,by,lic,page,set='classic',dir='')=>{ const h=HI[dir+file];
  return {id,name,lvl,set,kind:'photo',full:P0+dir+file+'.jpg',small:P0+dir+'thumbs/'+file+'.jpg',hi:h?P0+dir+'hi/'+file+'.jpg':null,hiW:h&&h[0],hiH:h&&h[1],by,lic,page}; };
const WC='https://commons.wikimedia.org/wiki/File:';
A.scenes = [
  {id:'meadow', name:'Lavender meadow', lvl:1, set:'classic', kind:'paint', draw:meadow},
  {id:'harbour', name:'Lighthouse cove', lvl:1, set:'classic', kind:'paint', draw:harbour},
  {id:'balloons', name:'Balloon morning', lvl:1, set:'classic', kind:'paint', draw:balloons},
  {id:'forest', name:'Autumn wood', lvl:2, set:'classic', kind:'paint', draw:forest},
  {id:'aurora', name:'Northern lights', lvl:3, set:'classic', kind:'paint', draw:aurora},
  {id:'reef', name:'Coral garden', lvl:5, set:'classic', kind:'paint', draw:reef},
  {id:'village', name:'Hillside village', lvl:7, set:'classic', kind:'paint', draw:village},
  {id:'desert', name:'Canyon sunset', lvl:8, set:'classic', kind:'paint', draw:desert},
  ph('p-tulips','tulips','Tulip rows',1,'Polychrome Creative','CC0',WC+'Field_of_Flowers_(Unsplash).jpg'),
  ph('p-harbour','harbour','Aegina harbour',1,'Jebulon','CC0',WC+'Aegina_harbour_embankment.jpg'),
  ph('p-lake','lake-louise','Lake Louise',2,'April Portrais','CC0',WC+'Boat_on_Lake_Louise_(Unsplash).jpg'),
  ph('p-umbrellas','umbrellas','Umbrella street',3,'Alex Liivet','CC0',WC+'Hanging_umbrellas_(51216914469).jpg'),
  ph('p-autumn','autumn-lane','Autumn lane',4,'Unknown photographer','CC0',WC+'Autumn_Lane.jpg'),
  ph('p-mirror','mirror-lake','Mirror lake',5,'Ales Krivec','CC0',WC+'Clouds_mirrored_in_a_mountain_lake_(Unsplash).jpg'),
  ph('p-fruit','fruit-stall','Fruit stall',6,'Wilfredo Rodríguez','CC0',WC+'Fruit_stall_at_the_Sa%C3%BAde_street_market,_S%C3%A3o_Paulo.jpg'),
  ph('p-reef','reef','Palmyra reef',7,'U.S. Fish and Wildlife Service','Public domain',WC+'Chromis_reef_fish_and_staghorn_coral_at_Palmyra_Atoll_NWR_(5123997274).jpg')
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
