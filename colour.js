// Cornish Colour: eight original paintings in a bold, bright, brush-dabbed style,
// drawn here in code. Every colour goes through Art.C so the colour-vision modes apply.
(function(){
const A=window.Art, C=A.C, {lin,circ,bird}=A.h, TAU=Math.PI*2, INK='#1b1f5e';
const pick=(r,a)=>a[(r()*a.length)|0];
const WALLS=['#ff6fb5','#ffd23f','#3fd6d0','#ffffff','#b98cff','#ff9a3c','#8be04e','#ffb3c7'];
const ROOFS=['#2f4fd6','#6b3fd4','#1b7fb8','#d8336f','#3a3f9c'];
function shape(x,pts){ x.beginPath(); pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b)); x.closePath(); }
function stroke(x,u,w=2.6,col=INK){ x.lineJoin='round'; x.lineCap='round'; x.strokeStyle=C(col); x.lineWidth=u*w; x.stroke(); }
// short thick brush dabs scattered over a box, all leaning roughly the same way
function dabs(x,box,cols,n,len,wid,ang,jit,r,alpha=.8){ const [x0,y0,x1,y1]=box; x.lineCap='round';
  for(let i=0;i<n;i++){ const cx=x0+r()*(x1-x0), cy=y0+r()*(y1-y0), a=ang+(r()-.5)*jit, l=len*(.5+r()), c=pick(r,cols);
    x.strokeStyle=C(c,alpha); x.lineWidth=wid*(.6+r()*.8); x.beginPath(); x.moveTo(cx-Math.cos(a)*l/2,cy-Math.sin(a)*l/2); x.lineTo(cx+Math.cos(a)*l/2,cy+Math.sin(a)*l/2); x.stroke(); } }
// a rolling hill: returns a function that traces the same outline every time it is called
function hill(r,w,h,y,amp,f=1){ const p=r()*6,k=(.6+r()*1.2)*f,p2=r()*6;
  return x=>{ x.beginPath(); x.moveTo(-20,h+20); for(let i=0;i<=80;i++){ const t=i/80; x.lineTo(t*w,y+Math.sin(t*TAU*k+p)*amp+Math.sin(t*TAU*3*k+p2)*amp*.22); } x.lineTo(w+20,h+20); x.closePath(); }; }
function fillDabbed(x,path,base,cols,n,len,wid,ang,jit,r,box,alpha=.75){ x.save(); path(x); x.fillStyle=typeof base==='string'?C(base):base; x.fill(); x.clip(); dabs(x,box,cols,n,len,wid,ang,jit,r,alpha); x.restore(); }
// a sky of swirling dabs whose colours follow the height
function swirl(x,w,bot,cols,r,u,n=1100){ const st=cols.map((c,i)=>[i/(cols.length-1),c]); x.fillStyle=lin(x,0,0,0,bot,st); x.fillRect(0,0,w,bot);
  const f=r()*6; x.lineCap='round'; for(let i=0;i<n;i++){ const px=r()*w, py=r()*bot, a=Math.sin(px/w*7+py/bot*4+f)*.45, l=u*(16+r()*30);
    const k=Math.max(0,Math.min(cols.length-1,Math.round((py/bot+(r()-.5)*.35)*(cols.length-1)))); x.strokeStyle=C(cols[k],.6); x.lineWidth=u*(4+r()*5);
    x.beginPath(); x.moveTo(px-Math.cos(a)*l/2,py-Math.sin(a)*l/2); x.quadraticCurveTo(px,py-u*5,px+Math.cos(a)*l/2,py+Math.sin(a)*l/2); x.stroke(); } }
function ringSun(x,cx,cy,s,cols,r,u){ for(let i=cols.length-1;i>=0;i--) circ(x,cx,cy,s*(1+i*.45),C(cols[i],i?.55:1));
  x.lineCap='round'; for(let i=0;i<60;i++){ const a=i/60*TAU+r()*.05, r0=s*1.15, r1=s*(1.5+r()*.8); x.strokeStyle=C(pick(r,cols),.7); x.lineWidth=u*(3+r()*3); x.beginPath(); x.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0); x.lineTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1); x.stroke(); }
  x.beginPath(); x.arc(cx,cy,s,0,TAU); stroke(x,u,2.4); }
function water(x,w,h,top,base,cols,r,u,n=1400){ x.fillStyle=lin(x,0,top,0,h,[[0,base[0]],[1,base[1]]]); x.fillRect(0,top,w,h-top);
  x.lineCap='round'; for(let i=0;i<n;i++){ const t=r(), py=top+(h-top)*t, px=r()*w, l=u*(10+t*40)*(.6+r()), c=pick(r,cols); x.strokeStyle=C(c,.75); x.lineWidth=u*(2+t*4);
    x.beginPath(); x.moveTo(px-l/2,py); x.quadraticCurveTo(px,py-u*(2+t*4),px+l/2,py); x.stroke(); } }
function reflect(x,cx,top,wd,len,col,r,u){ x.lineCap='round'; for(let i=0;i<18;i++){ const y=top+i/18*len, sw=wd*(1-i/22)*(.6+r()*.5); x.strokeStyle=C(col,.55*(1-i/20)); x.lineWidth=u*3.5;
  x.beginPath(); x.moveTo(cx-sw/2+(r()-.5)*u*8,y); x.lineTo(cx+sw/2+(r()-.5)*u*8,y); x.stroke(); } }
function cottage(x,cx,by,cw,ch,wall,roof,u,r,lit){ x.fillStyle=C(wall); x.beginPath(); x.rect(cx,by-ch,cw,ch); x.fill(); stroke(x,u,2.4);
  const rh=ch*(.38+r()*.25); shape(x,[[cx-u*4,by-ch],[cx+cw*.5,by-ch-rh],[cx+cw+u*4,by-ch]]); x.fillStyle=C(roof); x.fill(); stroke(x,u,2.4);
  if(r()<.6){ x.fillStyle=C(pick(r,WALLS)); x.beginPath(); x.rect(cx+cw*.68,by-ch-rh*.9,cw*.13,rh*.6); x.fill(); stroke(x,u,2); }
  const ww=cw*.2, wh=ch*.26, wc=lit?'#ffd21f':'#7fe3ff';
  [[.14,.2],[.64,.2]].forEach(([a,b])=>{ x.fillStyle=C(wc); x.beginPath(); x.rect(cx+cw*a,by-ch+ch*b,ww,wh); x.fill(); stroke(x,u,1.8); });
  x.fillStyle=C(pick(r,['#2f4fd6','#d8336f','#ffd23f','#3fd6d0'])); x.beginPath(); x.rect(cx+cw*.4,by-ch*.48,cw*.2,ch*.48); x.fill(); stroke(x,u,1.8); }
// a hillside of houses tumbling down in rows, back rows first
function village(x,rows,r,u,lit){ rows.forEach(([x0,x1,by,s])=>{ let xx=x0; while(xx<x1){ const cw=s*(.8+r()*.6), ch=s*(.7+r()*.4); cottage(x,xx,by+(r()-.5)*s*.2,cw,ch,pick(r,WALLS),pick(r,ROOFS),u,r,lit); xx+=cw+s*(.04+r()*.2); } }); }
function boat(x,cx,cy,s,hull,band,u,r,mast=true){ shape(x,[[cx-s,cy],[cx+s,cy],[cx+s*.74,cy+s*.42],[cx-s*.8,cy+s*.42]]); x.fillStyle=C(hull); x.fill(); stroke(x,u,2.6);
  x.fillStyle=C(band); x.fillRect(cx-s*.9,cy+s*.07,s*1.8,s*.1);
  x.fillStyle=C('#ffffff'); x.beginPath(); x.rect(cx-s*.45,cy-s*.34,s*.5,s*.34); x.fill(); stroke(x,u,2);
  x.fillStyle=C('#7fe3ff'); x.fillRect(cx-s*.36,cy-s*.26,s*.14,s*.12); x.fillRect(cx-s*.14,cy-s*.26,s*.14,s*.12);
  if(mast){ x.beginPath(); x.moveTo(cx+s*.35,cy); x.lineTo(cx+s*.35,cy-s*1.1); stroke(x,u,2.2); shape(x,[[cx+s*.35,cy-s*1.1],[cx+s*.68,cy-s*1],[cx+s*.35,cy-s*.9]]); x.fillStyle=C(pick(r,['#ff4fa3','#ffd21f','#f0303a'])); x.fill(); stroke(x,u,1.6); } }
function sailboat(x,cx,cy,s,hull,sail,u){ shape(x,[[cx-s,cy],[cx+s,cy],[cx+s*.7,cy+s*.35],[cx-s*.7,cy+s*.35]]); x.fillStyle=C(hull); x.fill(); stroke(x,u,2.4);
  shape(x,[[cx+s*.05,cy-u*3],[cx+s*.05,cy-s*2],[cx+s*.9,cy-u*3]]); x.fillStyle=C(sail); x.fill(); stroke(x,u,2.2);
  shape(x,[[cx-s*.05,cy-u*3],[cx-s*.05,cy-s*1.6],[cx-s*.7,cy-u*3]]); x.fillStyle=C('#ffffff'); x.fill(); stroke(x,u,2.2); }
function hydrangea(x,cx,cy,s,cols,r,u){ circ(x,cx,cy+s*.2,s*1.05,C('#2e8b3a')); for(let i=0;i<46;i++){ const a=r()*TAU, d=Math.sqrt(r())*s; const px=cx+Math.cos(a)*d, py=cy+Math.sin(a)*d*.85;
  const c=pick(r,cols), pr=s*(.15+r()*.07); for(let k=0;k<4;k++) circ(x,px+Math.cos(k*Math.PI/2+.4)*pr*.55,py+Math.sin(k*Math.PI/2+.4)*pr*.55,pr*.55,C(c)); circ(x,px,py,pr*.18,C('#ffffff',.9)); } }
function daisy(x,cx,cy,s,petal,mid,u){ x.save(); x.translate(cx,cy); for(let i=0;i<10;i++){ x.rotate(TAU/10); x.beginPath(); x.ellipse(0,-s*.55,s*.2,s*.5,0,0,TAU); x.fillStyle=C(petal); x.fill(); stroke(x,u,1.2); }
  x.restore(); circ(x,cx,cy,s*.28,C(mid)); x.beginPath(); x.arc(cx,cy,s*.28,0,TAU); stroke(x,u,1.4); }
function poppy(x,cx,cy,s,col,u){ for(let i=0;i<5;i++){ const a=i/5*TAU; circ(x,cx+Math.cos(a)*s*.42,cy+Math.sin(a)*s*.42,s*.55,C(col)); } circ(x,cx,cy,s*.22,C('#1b1f5e')); }
function stem(x,x0,y0,x1,y1,u,col='#2e8b3a'){ x.beginPath(); x.moveTo(x0,y0); x.quadraticCurveTo((x0+x1)/2+u*10,(y0+y1)/2,x1,y1); x.strokeStyle=C(col); x.lineWidth=u*3.5; x.lineCap='round'; x.stroke(); }
function leaf(x,cx,cy,len,ang,col,u){ x.save(); x.translate(cx,cy); x.rotate(ang); x.beginPath(); x.ellipse(len/2,0,len/2,len*.2,0,0,TAU); x.fillStyle=C(col); x.fill(); stroke(x,u,1.6,'#1b5e2a');
  x.beginPath(); x.moveTo(0,0); x.lineTo(len*.95,0); stroke(x,u,1.2,'#1b5e2a'); x.restore(); }
function agapanthus(x,cx,cy,s,r,u){ stem(x,cx,cy+s*3,cx,cy,u); x.lineCap='round'; for(let i=0;i<22;i++){ const a=r()*TAU, d=s*(.5+r()*.5); x.strokeStyle=C('#4f7bff'); x.lineWidth=u*2; x.beginPath(); x.moveTo(cx,cy); x.lineTo(cx+Math.cos(a)*d,cy+Math.sin(a)*d); x.stroke(); circ(x,cx+Math.cos(a)*d,cy+Math.sin(a)*d,s*.14,C(pick(r,['#4f7bff','#7f6bff','#9fc0ff']))); } }
function palm(x,cx,by,s,r,u){ x.beginPath(); x.moveTo(cx-s*.06,by); x.quadraticCurveTo(cx+s*.08,by-s*.6,cx,by-s*1.2); x.lineTo(cx+s*.06,by-s*1.2); x.quadraticCurveTo(cx+s*.16,by-s*.6,cx+s*.08,by); x.closePath(); x.fillStyle=C('#8a5a2b'); x.fill(); stroke(x,u,2);
  x.lineCap='round'; for(let i=0;i<26;i++){ const a=-Math.PI/2+(r()-.5)*Math.PI*1.7, l=s*(.45+r()*.35); x.strokeStyle=C(pick(r,['#2e9b3a','#7fd03a','#1f7a3a'])); x.lineWidth=u*(2.5+r()*2);
    x.beginPath(); x.moveTo(cx+s*.03,by-s*1.2); x.quadraticCurveTo(cx+Math.cos(a)*l*.6,by-s*1.2+Math.sin(a)*l*.6-s*.1,cx+Math.cos(a)*l,by-s*1.2+Math.sin(a)*l+s*.15); x.stroke(); } }
function lighthouse(x,cx,by,s,u){ const tw=s*.32; shape(x,[[cx-tw/2,by],[cx-tw*.36,by-s],[cx+tw*.36,by-s],[cx+tw/2,by]]); x.fillStyle=C('#ffffff'); x.fill();
  x.save(); x.clip(); x.fillStyle=C('#f0303a'); for(let i=0;i<3;i++) x.fillRect(cx-tw,by-s*(.22+i*.3),tw*2,s*.14); x.restore(); stroke(x,u,2.4);
  x.fillStyle=C('#ffd21f'); x.beginPath(); x.rect(cx-tw*.32,by-s*1.18,tw*.64,s*.18); x.fill(); stroke(x,u,2); shape(x,[[cx-tw*.45,by-s*1.18],[cx,by-s*1.36],[cx+tw*.45,by-s*1.18]]); x.fillStyle=C('#2f4fd6'); x.fill(); stroke(x,u,2); }
function sparkle(x,cx,cy,s,col){ x.fillStyle=C(col); x.beginPath(); x.moveTo(cx,cy-s); x.quadraticCurveTo(cx,cy,cx+s,cy); x.quadraticCurveTo(cx,cy,cx,cy+s); x.quadraticCurveTo(cx,cy,cx-s,cy); x.quadraticCurveTo(cx,cy,cx,cy-s); x.fill(); }
function gulls(x,w,h,r,u,n,col='#ffffff'){ for(let i=0;i<n;i++) bird(x,w*(.1+r()*.8),h*(.06+r()*.22),u*(8+r()*8),col); }

// ---------- the paintings ----------
function harbour(x,w,h,r,u){
  swirl(x,w,h*.42,['#2bb5e8','#7fd8f0','#fff1b8','#ffc2dc'],r,u);
  ringSun(x,w*.82,h*.13,u*34,['#ffd21f','#ff9a3c','#ff6fb5'],r,u);
  const far=hill(r,w,h,h*.33,h*.03); fillDabbed(x,far,'#6b3fd4',['#8f6bff','#4f3fc4','#b98cff'],200,u*24,u*6,0,.6,r,[0,h*.25,w,h*.45]); far(x); stroke(x,u,2.2);
  water(x,w,h,h*.46,['#1ec8c8','#1f4fd6'],['#7fe3ff','#ffffff','#3fd6d0','#2f4fd6','#8be04e'],r,u);
  const L=x=>{ x.beginPath(); x.moveTo(-10,h*.2); x.bezierCurveTo(w*.25,h*.22,w*.42,h*.42,w*.52,h*.64); x.lineTo(-10,h*.72); x.closePath(); };
  fillDabbed(x,L,'#4fbf3a',['#8be04e','#2e9b3a','#c8f05a','#ffd23f'],500,u*20,u*6,.5,.8,r,[0,h*.18,w*.55,h*.75]); L(x); stroke(x,u,2.6);
  const R=x=>{ x.beginPath(); x.moveTo(w+10,h*.3); x.bezierCurveTo(w*.86,h*.32,w*.76,h*.44,w*.7,h*.58); x.lineTo(w+10,h*.6); x.closePath(); };
  fillDabbed(x,R,'#4fbf3a',['#8be04e','#2e9b3a','#c8f05a','#ff9a3c'],300,u*20,u*6,-.5,.8,r,[w*.65,h*.28,w,h*.62]); R(x); stroke(x,u,2.6);
  village(x,[[-u*10,w*.16,h*.3,u*46],[-u*20,w*.24,h*.38,u*52],[-u*6,w*.32,h*.47,u*58],[-u*14,w*.4,h*.57,u*64],[-u*8,w*.44,h*.67,u*70]],r,u);
  village(x,[[w*.84,w+u*10,h*.37,u*44],[w*.78,w+u*10,h*.46,u*50],[w*.73,w+u*10,h*.56,u*56]],r,u);
  x.fillStyle=lin(x,0,h*.6,0,h*.66,[[0,'#ffb35a'],[1,'#e0703a']]); x.beginPath(); x.moveTo(w*.48,h*.66); x.quadraticCurveTo(w*.62,h*.6,w*.74,h*.58); x.lineTo(w*.74,h*.62); x.quadraticCurveTo(w*.62,h*.645,w*.48,h*.7); x.closePath(); x.fill(); stroke(x,u,2.4);
  const hulls=['#f0303a','#ffd21f','#2f4fd6','#ff6fb5','#3fd6d0'];
  for(let i=0;i<6;i++){ const bx=w*(.38+i*.1+r()*.04), by=h*(.72+((i*37)%5)*.05), s=u*(30+(by/h-.7)*120), hc=pick(r,hulls); reflect(x,bx,by+s*.45,s*1.6,s*1.4,hc,r,u); boat(x,bx,by,s,hc,pick(r,['#ffffff','#1b1f5e','#ffd21f']),u,r); }
  gulls(x,w,h,r,u,6);
}
function boats(x,w,h,r,u){
  swirl(x,w,h*.3,['#3f8cff','#7fd8f0','#fff1b8'],r,u,700);
  let xx=-u*10; while(xx<w){ const bw=u*(26+r()*20), bh=u*(24+r()*20); x.fillStyle=C(pick(r,WALLS)); x.beginPath(); x.rect(xx,h*.3-bh,bw,bh); x.fill(); stroke(x,u,1.8);
    shape(x,[[xx-u*2,h*.3-bh],[xx+bw/2,h*.3-bh-u*14],[xx+bw+u*2,h*.3-bh]]); x.fillStyle=C(pick(r,ROOFS)); x.fill(); stroke(x,u,1.8); x.fillStyle=C('#7fe3ff'); x.fillRect(xx+bw*.3,h*.3-bh*.7,bw*.3,bh*.3); xx+=bw+u*2; }
  x.fillStyle=C('#ffb35a'); x.fillRect(0,h*.3,w,h*.06); dabs(x,[0,h*.3,w,h*.36],['#e0703a','#ffd23f','#ff9a3c','#ffffff'],260,u*14,u*5,0,.3,r); x.beginPath(); x.rect(-u*5,h*.3,w+u*10,h*.06); stroke(x,u,2.4);
  water(x,w,h,h*.36,['#14b4c8','#1f3fb0'],['#7fe3ff','#ffffff','#3fd6d0','#2f4fd6','#b98cff','#8be04e'],r,u,2200);
  const set=[[.22,.5,42,'#ffd21f','#2f4fd6'],[.74,.48,38,'#f0303a','#ffffff'],[.5,.64,56,'#2f4fd6','#ffd21f'],[.8,.8,62,'#ff6fb5','#1b1f5e'],[.2,.84,68,'#3fd6d0','#f0303a']];
  set.forEach(([a,b,s,hc,bc])=>{ const bx=w*a, by=h*b, ss=u*s*1.6; reflect(x,bx,by+ss*.45,ss*1.7,ss*1.6,hc,r,u); boat(x,bx,by,ss,hc,bc,u,r); });
  for(let i=0;i<7;i++){ const bx=w*(.05+r()*.9), by=h*(.45+r()*.5), s=u*(8+r()*6); circ(x,bx,by,s,C(pick(r,['#ff9a3c','#ff4fa3','#ffd21f']))); x.beginPath(); x.arc(bx,by,s,0,TAU); stroke(x,u,1.8); }
  gulls(x,w,h,r,u,5);
}
function garden(x,w,h,r,u){
  swirl(x,w,h*.45,['#2bb5e8','#9be7ff','#fff1b8'],r,u);
  water(x,w,h,h*.4,['#1ec8c8','#1f4fd6'],['#7fe3ff','#ffffff','#3fd6d0','#2f4fd6'],r,u,700);
  const head=x=>{ x.beginPath(); x.moveTo(w*.5,h*.62); x.bezierCurveTo(w*.62,h*.42,w*.72,h*.36,w*.86,h*.36); x.lineTo(w+10,h*.37); x.lineTo(w+10,h*.7); x.closePath(); };
  fillDabbed(x,head,'#4fbf3a',['#8be04e','#2e9b3a','#ffd23f','#c8f05a'],300,u*18,u*6,-.3,.8,r,[w*.5,h*.34,w,h*.7]); head(x); stroke(x,u,2.6);
  lighthouse(x,w*.82,h*.38,u*90,u);
  const fg=hill(r,w,h,h*.6,h*.05); fillDabbed(x,fg,'#2e9b3a',['#8be04e','#1f7a3a','#4fbf3a'],500,u*18,u*6,-1.2,.8,r,[0,h*.5,w,h]); fg(x); stroke(x,u,2.6);
  x.strokeStyle=C('#ffe7a8'); x.lineWidth=u*12; x.lineCap='round'; x.beginPath(); x.moveTo(w*.42,h+10); x.bezierCurveTo(w*.48,h*.82,w*.6,h*.7,w*.7,h*.6); x.stroke();
  for(let i=0;i<40;i++){ const lx=w*r(), ly=h*(.66+r()*.34); leaf(x,lx,ly,u*(50+r()*50),-Math.PI/2+(r()-.5)*1.8,pick(r,['#4fbf3a','#8be04e','#2e9b3a']),u); }
  for(let i=0;i<8;i++) agapanthus(x,w*(.46+i*.075+r()*.02),h*(.64+r()*.08),u*42,r,u);
  [[.08,.72,110],[.3,.8,95],[.12,.95,120],[.42,.98,90]].forEach(([a,b,sz],i)=>hydrangea(x,w*a,h*b,u*sz,i%2?['#ff6fb5','#ffb3c7','#d8336f','#b98cff']:['#4f7bff','#8f6bff','#b98cff','#7fe3ff'],r,u));
  for(let i=0;i<18;i++){ const px=w*(.5+r()*.5), py=h*(.78+r()*.22); stem(x,px,py+u*60,px,py,u); poppy(x,px,py,u*(22+r()*12),pick(r,['#f0303a','#ff4fa3','#ff9a3c']),u); }
  for(let i=0;i<18;i++) daisy(x,w*(.02+r()*.6),h*(.86+r()*.14),u*(18+r()*8),pick(r,['#ffffff','#ffd21f','#ffb3c7']),'#ff9a3c',u);
  gulls(x,w,h,r,u,4,'#ffffff');
}
function night(x,w,h,r,u){
  swirl(x,w,h*.5,['#141a5c','#2f2f9c','#5b3fc4','#2a6fd0'],r,u,1300);
  for(let i=0;i<70;i++) sparkle(x,r()*w,r()*h*.42,u*(3+r()*5),pick(r,['#ffffff','#fff1b8','#7fe3ff']));
  const mx=w*.66, my=h*.18; [['#7fe3ff',3.2,.25],['#fff1b8',2.3,.4],['#ffd21f',1.6,.55]].forEach(([c,k,a])=>circ(x,mx,my,u*34*k,C(c,a))); circ(x,mx,my,u*34,C('#fff8dc')); x.beginPath(); x.arc(mx,my,u*34,0,TAU); stroke(x,u,2.2);
  water(x,w,h,h*.5,['#1f3fb0','#0f1a5c'],['#2f4fd6','#5b3fc4','#3fd6d0','#141a5c'],r,u,1400);
  x.lineCap='round'; for(let i=0;i<120;i++){ const t=r(), py=h*.5+(h*.5)*t, px=mx+(r()-.5)*u*(30+t*160); x.strokeStyle=C(pick(r,['#ffd21f','#fff1b8','#ffffff']),.85); x.lineWidth=u*(2+t*4); x.beginPath(); x.moveTo(px-u*(6+t*20),py); x.lineTo(px+u*(6+t*20),py); x.stroke(); }
  const L=x=>{ x.beginPath(); x.moveTo(-10,h*.28); x.bezierCurveTo(w*.2,h*.3,w*.34,h*.5,w*.42,h*.7); x.lineTo(-10,h*.8); x.closePath(); };
  fillDabbed(x,L,'#1f5e4a',['#2e7b5a','#2a4f8c','#3a3f9c'],400,u*20,u*6,.6,.8,r,[0,h*.25,w*.45,h*.8]); L(x); stroke(x,u,2.6,'#0c0f3a');
  village(x,[[-u*10,w*.14,h*.36,u*44],[-u*14,w*.22,h*.45,u*50],[-u*6,w*.3,h*.55,u*56],[-u*10,w*.36,h*.66,u*62]],r,u,true);
  const R=x=>{ x.beginPath(); x.moveTo(w+10,h*.46); x.bezierCurveTo(w*.92,h*.48,w*.86,h*.56,w*.82,h*.68); x.lineTo(w+10,h*.7); x.closePath(); };
  fillDabbed(x,R,'#1f5e4a',['#2e7b5a','#2a4f8c'],160,u*18,u*6,-.6,.8,r,[w*.8,h*.45,w,h*.72]); R(x); stroke(x,u,2.6,'#0c0f3a');
  village(x,[[w*.9,w+u*10,h*.52,u*42],[w*.85,w+u*10,h*.62,u*48]],r,u,true);
  [[.52,.76,40,'#ff6fb5'],[.3,.88,52,'#3fd6d0'],[.78,.86,46,'#ffd21f']].forEach(([a,b,s,c])=>{ const ss=u*s; reflect(x,w*a,h*b+ss*.45,ss*1.6,ss*1.2,c,r,u); boat(x,w*a,h*b,ss,c,'#ffffff',u,r); });
}
function fields(x,w,h,r,u){
  swirl(x,w,h*.4,['#3f8cff','#9be7ff','#fff1b8','#ffd0a0'],r,u);
  ringSun(x,w*.2,h*.14,u*30,['#ffd21f','#ff9a3c','#ffffff'],r,u);
  x.fillStyle=lin(x,0,h*.3,0,h*.37,[[0,'#3fd6d0'],[1,'#1f4fd6']]); x.fillRect(0,h*.3,w,h*.07); dabs(x,[0,h*.3,w,h*.37],['#ffffff','#7fe3ff'],120,u*14,u*3,0,.2,r);
  const fc=['#8be04e','#ffd23f','#4fbf3a','#c8f05a','#ff9a3c','#2e9b3a','#b6e86a','#ffe37a'];
  [[.34,.03],[.46,.05],[.6,.06],[.76,.06]].forEach(([y,amp],k)=>{ const H=hill(r,w,h,h*y,h*amp,.8); x.save(); H(x); x.fillStyle=C('#4fbf3a'); x.fill(); x.clip();
    const cols=4+k*2, rowsN=2+k; for(let j=0;j<rowsN;j++) for(let i=0;i<cols;i++){ const x0=w*i/cols+(r()-.5)*u*30, x1=w*(i+1)/cols+(r()-.5)*u*30, y0=h*(y-.06+j*(.5/rowsN)), y1=h*(y-.06+(j+1)*(.5/rowsN));
      shape(x,[[x0,y0],[x1,y0+u*(r()-.5)*20],[x1,y1],[x0,y1]]); x.fillStyle=C(pick(r,fc)); x.fill(); stroke(x,u,4,'#1f6e2a'); }
    dabs(x,[0,h*(y-.08),w,h],['#ffffff','#2e9b3a','#ffd23f','#8be04e'],300,u*10,u*3,.2,1,r,.5); x.restore(); H(x); stroke(x,u,3,'#1f6e2a');
    if(k===1){ const tx=w*.62, tb=h*.5; x.fillStyle=C('#d9c8a8'); x.beginPath(); x.rect(tx,tb-u*90,u*30,u*90); x.fill(); stroke(x,u,2.2); for(let c=0;c<4;c++){ x.beginPath(); x.rect(tx+c*u*8.5-u*1,tb-u*98,u*6,u*8); x.fillStyle=C('#d9c8a8'); x.fill(); stroke(x,u,1.6); }
      x.fillStyle=C('#1b1f5e'); x.fillRect(tx+u*10,tb-u*70,u*10,u*16); village(x,[[w*.67,w*.82,tb,u*34]],r,u); }
    if(k===2) village(x,[[w*.12,w*.26,h*.62,u*44]],r,u); });
  for(let i=0;i<16;i++){ const px=w*(i/15), py=h*(.9+r()*.06); hydrangea(x,px,py,u*(26+r()*14),['#ff6fb5','#ffd21f','#ffffff','#b98cff','#f0303a'],r,u); }
  gulls(x,w,h,r,u,4,'#1b1f5e');
}
function lane(x,w,h,r,u){
  swirl(x,w,h*.42,['#2bb5e8','#9be7ff','#fff1b8'],r,u);
  x.fillStyle=lin(x,0,h*.3,0,h*.38,[[0,'#3fd6d0'],[1,'#1f4fd6']]); x.fillRect(0,h*.3,w,h*.08); dabs(x,[0,h*.3,w,h*.38],['#ffffff','#7fe3ff'],120,u*12,u*3,0,.2,r);
  const back=hill(r,w,h,h*.36,h*.02); fillDabbed(x,back,'#4fbf3a',['#8be04e','#2e9b3a','#c8f05a'],300,u*18,u*6,0,.8,r,[0,h*.3,w,h]); back(x); stroke(x,u,2.4);
  cottage(x,w*.42,h*.52,u*130,u*80,'#ffffff','#2f4fd6',u,r); palm(x,w*.36,h*.52,u*110,r,u); palm(x,w*.66,h*.54,u*130,r,u);
  x.fillStyle=lin(x,0,h*.52,0,h,[[0,'#ffe7a8'],[1,'#f2b860']]); shape(x,[[w*.47,h*.52],[w*.55,h*.52],[w*.82,h+10],[w*.18,h+10]]); x.fill(); stroke(x,u,2.4);
  dabs(x,[w*.3,h*.6,w*.7,h],['#e0a050','#fff1b8','#ffb35a'],200,u*12,u*4,0,.4,r,.6);
  const L=x=>{ x.beginPath(); x.moveTo(-10,h*.42); x.quadraticCurveTo(w*.25,h*.38,w*.44,h*.54); x.lineTo(w*.2,h+10); x.lineTo(-10,h+10); x.closePath(); };
  const R=x=>{ x.beginPath(); x.moveTo(w+10,h*.44); x.quadraticCurveTo(w*.75,h*.4,w*.58,h*.54); x.lineTo(w*.8,h+10); x.lineTo(w+10,h+10); x.closePath(); };
  [L,R].forEach(P=>{ fillDabbed(x,P,'#2e8b3a',['#4fbf3a','#1f7a3a','#8be04e'],400,u*18,u*6,-1,1,r,[0,h*.35,w,h]); P(x); stroke(x,u,2.6); });
  const blues=['#4f7bff','#8f6bff','#7fe3ff','#b98cff'], pinks=['#ff6fb5','#ffb3c7','#d8336f','#b98cff'];
  [[.06,.5,60],[.2,.6,70],[.08,.75,90],[.26,.85,80],[.12,.97,100],[.94,.52,60],[.8,.62,70],[.92,.77,90],[.74,.88,80],[.88,.98,100]].forEach(([a,b,s],i)=>hydrangea(x,w*a,h*b,u*s,i%2?blues:pinks,r,u));
  gulls(x,w,h,r,u,3,'#1b1f5e');
}
function dome(x,w,h,r,u){
  swirl(x,w,h*.62,['#2bb5e8','#9be7ff','#fff1b8'],r,u,900);
  const hl=hill(r,w,h,h*.5,h*.03); fillDabbed(x,hl,'#4fbf3a',['#8be04e','#2e9b3a'],200,u*18,u*6,0,.8,r,[0,h*.4,w,h]); hl(x); stroke(x,u,2.4);
  [[.3,.56,170],[.62,.55,130],[.85,.57,90]].forEach(([a,b,s])=>{ const cx=w*a, cy=h*b, R=u*s; x.save(); x.beginPath(); x.ellipse(cx,cy,R,R*.75,0,Math.PI,TAU); x.closePath();
    x.fillStyle=lin(x,0,cy-R,0,cy,[[0,'#e8fbff'],[1,'#7fe3ff']]); x.fill(); x.clip(); x.strokeStyle=C('#ffffff',.9); x.lineWidth=u*2.2; const hs=R*.22;
    for(let yy=cy-R;yy<cy;yy+=hs*.87) for(let xx=cx-R-hs;xx<cx+R+hs;xx+=hs*1.5){ const ox=xx+((Math.round((yy-cy)/(hs*.87))%2)?hs*.75:0); x.beginPath(); for(let k=0;k<6;k++){ const a=k/6*TAU; k?x.lineTo(ox+Math.cos(a)*hs/2,yy+Math.sin(a)*hs/2):x.moveTo(ox+Math.cos(a)*hs/2,yy+Math.sin(a)*hs/2); } x.closePath(); x.stroke(); }
    x.restore(); x.beginPath(); x.ellipse(cx,cy,R,R*.75,0,Math.PI,TAU); stroke(x,u,2.6); });
  const greens=['#1f7a3a','#2e9b3a','#4fbf3a','#8be04e','#c8f05a'];
  for(let i=0;i<60;i++){ const t=r(), lx=w*r(), ly=h*(.62+t*.4); leaf(x,lx,ly,u*(60+t*120),-Math.PI/2+(r()-.5)*2.4,pick(r,greens),u); }
  for(let i=0;i<5;i++){ const hx=w*(.08+i*.21+r()*.05), hy=h*(.72+r()*.1); stem(x,hx,hy+u*120,hx,hy,u,'#1f7a3a');
    for(let k=0;k<5;k++){ const s=k%2?1:-1; shape(x,[[hx,hy+k*u*20],[hx+s*u*34,hy+k*u*20-u*8],[hx,hy+k*u*20+u*12]]); x.fillStyle=C(k%2?'#f0303a':'#ff9a3c'); x.fill(); stroke(x,u,1.6); x.fillStyle=C('#ffd21f'); x.fillRect(hx+s*u*26-u*3,hy+k*u*20-u*9,u*6,u*4); } }
  for(let i=0;i<6;i++){ const bx=w*(.1+r()*.8), by=h*(.6+r()*.3); x.save(); x.translate(bx,by); x.rotate(-.5+r()*.3);
    shape(x,[[0,0],[u*40,-u*10],[u*46,u*2]]); x.fillStyle=C('#ff9a3c'); x.fill(); stroke(x,u,1.6); shape(x,[[u*10,-u*2],[u*30,-u*30],[u*34,-u*24]]); x.fillStyle=C('#4f7bff'); x.fill(); stroke(x,u,1.6); x.restore(); }
  for(let i=0;i<9;i++){ const fx=w*(.05+r()*.9), fy=h*(.68+r()*.3), fs=u*(26+r()*14), c=pick(r,['#ff4fa3','#f0303a','#ff9a3c','#ffd21f','#d8336f']);
    for(let k=0;k<5;k++){ const a=k/5*TAU+r()*.2; x.beginPath(); x.ellipse(fx+Math.cos(a)*fs*.55,fy+Math.sin(a)*fs*.55,fs*.55,fs*.38,a,0,TAU); x.fillStyle=C(c); x.fill(); stroke(x,u,1.6); }
    circ(x,fx,fy,fs*.2,C('#ffd21f')); x.beginPath(); x.moveTo(fx,fy); x.lineTo(fx+fs*.7,fy-fs*.5); stroke(x,u,2.2,'#ffd21f'); }
  for(let i=0;i<5;i++){ const bx=w*(.1+r()*.8), by=h*(.12+r()*.36), s=u*(14+r()*8), c=pick(r,['#ff4fa3','#ffd21f','#3fd6d0','#ff9a3c']); x.save(); x.translate(bx,by); x.rotate((r()-.5)*.6);
    [[-1,-1,1],[1,-1,1],[-1,1,.7],[1,1,.7]].forEach(([sx,sy,k])=>{ x.beginPath(); x.ellipse(sx*s*.6*k,sy*s*.45*k,s*.65*k,s*.45*k,sx*sy*.5,0,TAU); x.fillStyle=C(c); x.fill(); stroke(x,u,1.6); circ(x,sx*s*.6*k,sy*s*.45*k,s*.15*k,C('#ffffff')); });
    x.beginPath(); x.moveTo(0,-s*.6); x.lineTo(0,s*.6); stroke(x,u,3); x.restore(); }
}
function sunset(x,w,h,r,u){
  const sx=w*.5, sy=h*.52, bands=['#1f4fd6','#6b3fd4','#d8336f','#ff6fb5','#ff9a3c','#ffd21f','#fff1b8'];
  x.fillStyle=C(bands[0]); x.fillRect(0,0,w,h*.52); bands.forEach((c,i)=>{ circ(x,sx,sy,Math.max(w,h)*(.9-i*.12),C(c)); });
  x.save(); x.beginPath(); x.rect(0,0,w,h*.52); x.clip(); x.lineCap='round';
  for(let i=0;i<900;i++){ const a=Math.PI+r()*Math.PI, d=Math.max(w,h)*r()*.9, px=sx+Math.cos(a)*d, py=sy+Math.sin(a)*d, k=Math.min(bands.length-1,Math.max(0,Math.round((1-d/(Math.max(w,h)*.9))*6+(r()-.5)*1.2)));
    x.strokeStyle=C(bands[k],.6); x.lineWidth=u*(4+r()*4); const ta=a+Math.PI/2, l=u*(14+r()*20); x.beginPath(); x.moveTo(px-Math.cos(ta)*l/2,py-Math.sin(ta)*l/2); x.lineTo(px+Math.cos(ta)*l/2,py+Math.sin(ta)*l/2); x.stroke(); }
  x.restore(); circ(x,sx,sy,u*60,C('#fff8dc')); x.beginPath(); x.arc(sx,sy,u*60,Math.PI,TAU); stroke(x,u,2.2);
  x.fillStyle=lin(x,0,h*.52,0,h,[[0,'#ff9a3c'],[.4,'#d8336f'],[1,'#1f3fb0']]); x.fillRect(0,h*.52,w,h*.48);
  x.lineCap='round'; for(let i=0;i<1300;i++){ const t=r(), py=h*.52+h*.48*t, px=r()*w, near=Math.abs(px-sx)<u*(60+t*200); const c=near&&r()<.7?pick(r,['#fff1b8','#ffd21f','#ffffff']):pick(r,['#ff6fb5','#ff9a3c','#6b3fd4','#1f4fd6','#d8336f']);
    x.strokeStyle=C(c,.75); x.lineWidth=u*(2+t*4); const l=u*(10+t*36); x.beginPath(); x.moveTo(px-l/2,py); x.lineTo(px+l/2,py); x.stroke(); }
  const ix=w*.22, iy=h*.52; shape(x,[[ix-u*120,iy+u*2],[ix-u*70,iy-u*40],[ix-u*20,iy-u*58],[ix+u*40,iy-u*42],[ix+u*110,iy+u*2]]); x.fillStyle=C('#3a2a7c'); x.fill(); stroke(x,u,2.4);
  x.fillStyle=C('#4a3a9c'); x.beginPath(); x.rect(ix-u*30,iy-u*92,u*40,u*36); x.fill(); stroke(x,u,2); x.beginPath(); x.rect(ix-u*6,iy-u*114,u*16,u*24); x.fill(); stroke(x,u,2); x.fillStyle=C('#ffd21f'); x.fillRect(ix-u*20,iy-u*80,u*6,u*8); x.fillRect(ix-u*4,iy-u*80,u*6,u*8);
  [[.66,.68,40,'#ffffff','#ff6fb5'],[.86,.61,26,'#ffd21f','#3fd6d0'],[.42,.84,56,'#2f4fd6','#ffd21f']].forEach(([a,b,s,hc,sc])=>{ const ss=u*s*1.35; reflect(x,w*a,h*b+ss*.35,ss*1.4,ss*1.2,sc,r,u); sailboat(x,w*a,h*b,ss,hc,sc,u); });
  gulls(x,w,h,r,u,5,'#3a2a7c');
}

const pt=(id,name,draw,about)=>({id,name,lvl:0,set:'colour',kind:'paint',draw,about});
A.scenes.push(
  pt('c-harbour','Harbour houses',harbour,'Cottages tumbling down to a busy harbour'),
  pt('c-boats','Bright boats',boats,'Fishing boats bobbing on a dazzling sea'),
  pt('c-garden','Cliff garden',garden,'Hydrangeas, poppies and a lighthouse above the sea'),
  pt('c-night','Moonlit cove',night,'Glowing windows and a silver path across the water'),
  pt('c-fields','Patchwork hills',fields,'Fields, hedges and a church tower down to the sea'),
  pt('c-lane','Hydrangea lane',lane,'A lane of blooms and palms to a white cottage'),
  pt('c-dome','Rainforest dome',dome,'Giant leaves and bright flowers under the domes'),
  pt('c-sunset','Sunset sails',sunset,'Sails and a castle island in a blazing sunset')
);
})();
