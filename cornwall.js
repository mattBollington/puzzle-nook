// Cornish things (the first collection) and the Cornwall journey: 30 stops through time, from the
// Newlyn painters and 1890s colour prints to photographs of the coast today. Five Cornish scenes are painted here in code.
(function(){
const A=window.Art, C=A.C, {lin,rad,circ,sky,sun,band,cloud,bird}=A.h;
const ell=(x,cx,cy,rx,ry,f,rot=0)=>{ x.beginPath(); x.ellipse(cx,cy,rx,ry,rot,0,Math.PI*2); x.fillStyle=f; x.fill(); };
const poly=(x,pts,f)=>{ x.beginPath(); pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b)); x.closePath(); x.fillStyle=f; x.fill(); };
function sea(x,w,h,top,c1,c2,r,u){ x.fillStyle=lin(x,0,top,0,h,[[0,c1],[1,c2]]); x.fillRect(0,top,w,h-top);
  x.strokeStyle=C('#ffffff',.55); x.lineCap='round'; for(let i=0;i<260;i++){ const t=r(), y=top+(h-top)*t*t, s=u*(3+t*22), wx=r()*w; x.lineWidth=u*(.6+t*2.4); x.beginPath(); x.moveTo(wx-s,y); x.quadraticCurveTo(wx,y-s*.2,wx+s,y); x.stroke(); } }
function stones(x,x0,y0,ww,hh,r,u,base){ x.save(); x.beginPath(); x.rect(x0,y0,ww,hh); x.clip(); x.fillStyle=C(base); x.fillRect(x0,y0,ww,hh);
  const bh=u*11; for(let y=y0,row=0;y<y0+hh;y+=bh,row++){ for(let xx=x0-(row%2)*u*9;xx<x0+ww;xx+=u*18){ x.fillStyle=C(['#8d8478','#9c9284','#7d7468','#a89e8f'][(r()*4)|0]); x.fillRect(xx+u,y+u,u*16,bh-u*2); } }
  x.restore(); }
function gorse(x,cx,cy,s,r,u){ ell(x,cx,cy,s,s*.6,C('#3f6b34')); for(let i=0;i<s/u*.8;i++) circ(x,cx+(r()-.5)*s*1.8,cy+(r()-.5)*s,u*(1.6+r()*1.6),C('#f4c430')); }
function heather(x,w,y0,y1,r,u,n){ for(let i=0;i<n;i++){ const t=r(), y=y0+(y1-y0)*t; circ(x,r()*w,y,u*(1+t*3),C(['#9a5aa8','#7d4691','#b77cc4','#f4c430','#5e8c3a'][i%5],.9)); } }
function stPiran(x,cx,cy,fw,fh){ x.fillStyle=C('#111111'); x.fillRect(cx,cy,fw,fh); x.fillStyle=C('#ffffff'); x.fillRect(cx+fw*.4,cy,fw*.2,fh); x.fillRect(cx,cy+fh*.4,fw,fh*.2); }

function engine(x,w,h,r,u){
  sky(x,w,h,[[0,'#e9925a'],[.45,'#f6cf9a'],[1,'#cfe0ea']],.5); sun(x,w*.16,h*.3,u*46,'#fff3cc','#ffc56e');
  for(let i=0;i<5;i++) cloud(x,r()*w,h*(.06+r()*.22),u*(50+r()*70),r,'#fff4e6');
  sea(x,w,h,h*.5,'#3f7fa6','#173f5e',r,u);
  const edge=[[w*.18,h],[w*.24,h*.82],[w*.3,h*.68],[w*.38,h*.6],[w*.5,h*.55],[w*.7,h*.52],[w,h*.5]];
  const face=[...edge.slice(0,6),...edge.slice(0,6).reverse().map(([a,b])=>[a-w*.07,b+h*.07])];
  x.save(); x.beginPath(); face.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b)); x.closePath(); x.fillStyle=lin(x,0,h*.55,0,h,[[0,'#6a6258'],[1,'#3d3832']]); x.fill(); x.clip();
  x.strokeStyle=C('#2a2622',.5); x.lineWidth=u*3; for(let i=0;i<60;i++){ const xx=w*(.08+r()*.45), yy=h*(.52+r()*.45); x.beginPath(); x.moveTo(xx,yy); x.lineTo(xx+u*(r()*8-4),yy+u*(20+r()*40)); x.stroke(); } x.restore();
  for(let i=0;i<40;i++) ell(x,w*(.04+r()*.16),h*(.93+r()*.07),u*(10+r()*20),u*3,C('#ffffff',.75));
  x.save(); x.beginPath(); edge.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b)); x.lineTo(w,h); x.closePath();
  x.fillStyle=lin(x,0,h*.5,0,h,[[0,'#7d9a48'],[1,'#4f6e2e']]); x.fill(); x.clip(); heather(x,w,h*.5,h,r,u,2000); x.restore();
  const hx=w*.56, hb=h*.6, hw=u*120, hh=u*150;
  stones(x,hx,hb-hh,hw,hh,r,u,'#6f675c');
  poly(x,[[hx-u*4,hb-hh],[hx+hw/2,hb-hh-u*55],[hx+hw+u*4,hb-hh]],C('#7d7468'));
  x.fillStyle=C('#1d1a18'); x.beginPath(); x.moveTo(hx+hw*.35,hb-u*10); x.lineTo(hx+hw*.35,hb-hh*.62); x.arc(hx+hw*.5,hb-hh*.62,hw*.15,Math.PI,0); x.lineTo(hx+hw*.65,hb-u*10); x.fill();
  x.fillRect(hx+hw*.12,hb-hh*.55,hw*.12,hh*.2); x.fillRect(hx+hw*.76,hb-hh*.55,hw*.12,hh*.2);
  x.fillStyle=C('#000000',.18); x.fillRect(hx+hw*.7,hb-hh,hw*.3,hh);
  const cx=hx+hw+u*6; stones(x,cx,hb-u*290,u*30,u*290,r,u,'#6a6358'); x.fillStyle=C('#8a3b2a'); x.fillRect(cx-u*2,hb-u*300,u*34,u*30);
  const sx=w*.4, sb=h*.63; stones(x,sx,sb-u*60,u*46,u*60,r,u,'#6f675c'); stones(x,sx+u*50,sb-u*130,u*14,u*130,r,u,'#665f55');
  x.strokeStyle=C('#e9dcc0',.85); x.lineWidth=u*5; x.beginPath(); x.moveTo(w*.66,h); x.bezierCurveTo(w*.72,h*.85,w*.58,h*.72,hx+hw*.5,hb); x.stroke();
  for(let i=0;i<7;i++) gorse(x,w*(.45+r()*.55),h*(.8+r()*.2),u*(30+r()*30),r,u);
  for(let i=0;i<6;i++) bird(x,w*(.2+r()*.6),h*(.12+r()*.2),u*(7+r()*6),'#3a2f2a');
}
function godrevy(x,w,h,r,u){
  sky(x,w,h,[[0,'#3d86c9'],[.7,'#a8d3ee'],[1,'#e9f4f8']],.5);
  for(let i=0;i<6;i++) cloud(x,r()*w,h*(.06+r()*.25),u*(50+r()*80),r,'#ffffff');
  sea(x,w,h,h*.48,'#2a9fbf','#0f5b82',r,u);
  const ix=w*.58, iy=h*.52; poly(x,[[ix-w*.2,iy+h*.03],[ix-w*.12,iy-h*.04],[ix,iy-h*.07],[ix+w*.12,iy-h*.05],[ix+w*.22,iy+h*.03]],lin(x,0,iy-h*.07,0,iy+h*.03,[[0,'#6b7c3e'],[.3,'#5a5148'],[1,'#3a342e']]));
  x.fillStyle=C('#ffffff',.8); for(let i=0;i<30;i++) ell(x,ix-w*.2+r()*w*.42,iy+h*.03,u*(8+r()*16),u*3,C('#ffffff',.7));
  const lw=u*26, lh=u*150, lx=ix-lw/2, lb=iy-h*.06;
  poly(x,[[lx,lb],[lx+lw*.1,lb-lh],[lx+lw*.9,lb-lh],[lx+lw,lb]],C('#fbfbf6')); x.fillStyle=C('#000000',.12); x.fillRect(lx+lw*.6,lb-lh,lw*.35,lh);
  x.fillStyle=C('#2b2b33'); x.fillRect(lx-u*4,lb-lh-u*6,lw+u*8,u*7); x.fillStyle=C('#ffe08a'); x.fillRect(lx+u*2,lb-lh-u*26,lw-u*4,u*20);
  poly(x,[[lx-u*2,lb-lh-u*26],[lx+lw/2,lb-lh-u*42],[lx+lw+u*2,lb-lh-u*26]],C('#2b2b33'));
  x.fillStyle=C('#f4efe2'); x.fillRect(ix+u*24,lb-u*34,u*60,u*34); poly(x,[[ix+u*20,lb-u*34],[ix+u*54,lb-u*52],[ix+u*88,lb-u*34]],C('#56606b'));
  const dune=h*.78; x.fillStyle=lin(x,0,dune,0,h,[[0,'#e8cf9c'],[1,'#caa66e']]); x.beginPath(); x.moveTo(0,h); x.lineTo(0,dune); x.quadraticCurveTo(w*.3,dune-h*.08,w*.55,dune+h*.04); x.quadraticCurveTo(w*.8,dune+h*.12,w,dune+h*.02); x.lineTo(w,h); x.fill();
  x.strokeStyle=C('#6f8a3a'); x.lineCap='round'; for(let i=0;i<420;i++){ const bx=r()*w*.6, by=dune+r()*h*.2, l=u*(14+r()*30); x.lineWidth=u*(1+r()*1.5); x.beginPath(); x.moveTo(bx,by); x.quadraticCurveTo(bx+u*4,by-l*.6,bx+(r()-.3)*l*.6,by-l); x.stroke(); }
  [[.72,.88],[.84,.92],[.92,.86]].forEach(([a,b],i)=>{ const sx=w*a, sy=h*b, s=u*(40+i*6); ell(x,sx,sy+s*.25,s*1.1,s*.32,C('#4a4038')); ell(x,sx,sy,s*.7,s*.25,C(['#6e6458','#857a6c','#5e554b'][i])); circ(x,sx+s*.6,sy-s*.12,s*.18,C(['#6e6458','#857a6c','#5e554b'][i])); circ(x,sx+s*.66,sy-s*.16,s*.035,C('#111111')); });
  for(let i=0;i<5;i++) bird(x,w*(.2+r()*.6),h*(.15+r()*.2),u*(7+r()*7),'#ffffff');
}
function surf(x,w,h,r,u){
  sky(x,w,h,[[0,'#4a9be0'],[1,'#d6ecf7']],.42); for(let i=0;i<5;i++) cloud(x,r()*w,h*(.05+r()*.18),u*(50+r()*70),r,'#ffffff');
  band(x,w,h,h*.36,h*.03,r,C('#6f9a4c'),2);
  sea(x,w,h,h*.4,'#2c8fb5','#5fc0cf',r,u);
  for(let k=0;k<4;k++){ const y=h*(.45+k*.06); x.fillStyle=C('#ffffff',.85); x.beginPath(); x.moveTo(0,y); for(let i=0;i<=40;i++) x.lineTo(i/40*w,y+Math.sin(i*.9+k*2)*u*5-u*4); x.lineTo(w,y+u*10); x.lineTo(0,y+u*10); x.fill(); }
  for(let i=0;i<6;i++){ const sx=w*(.1+r()*.8), sy=h*(.44+r()*.18), s=u*(10+(sy/h)*20); ell(x,sx,sy+s*.5,s*1.2,s*.22,C(['#f2b23a','#d2332e','#ffffff','#2f6fde'][i%4])); x.fillStyle=C('#1a1a22'); x.fillRect(sx-s*.12,sy-s*.6,s*.24,s); circ(x,sx,sy-s*.7,s*.2,C('#1a1a22')); }
  const sand=h*.66; x.fillStyle=lin(x,0,sand,0,h,[[0,'#efd9a8'],[1,'#d6b47a']]); x.fillRect(0,sand,w,h-sand);
  x.fillStyle=C('#cdb07a',.6); for(let i=0;i<500;i++) circ(x,r()*w,sand+r()*(h-sand),u*(.8+r()*1.4),x.fillStyle);
  const hut=['#d2332e','#2f6fde','#f2b23a','#2f9e6a','#ffffff','#7a4ad0','#f08a24'];
  for(let i=0;i<7;i++){ const bx=w*(.52+i*.068), bw=w*.058, bh=u*70, by=sand+u*8; x.fillStyle=C(hut[i]); x.fillRect(bx,by-bh,bw,bh);
    x.fillStyle=C('#ffffff',.85); for(let k=0;k<4;k++) x.fillRect(bx+k*bw/4,by-bh,bw/8,bh); poly(x,[[bx-u*4,by-bh],[bx+bw/2,by-bh-u*22],[bx+bw+u*4,by-bh]],C('#3b3b44')); x.fillStyle=C('#3a2a20'); x.fillRect(bx+bw*.35,by-u*36,bw*.3,u*36); }
  [[.12,.9,'#f2b23a','#2f6fde'],[.2,.95,'#ffffff','#d2332e'],[.28,.88,'#2f9e6a','#ffffff'],[.36,.93,'#f08a24','#1a1a22']].forEach(([a,b,c1,c2])=>{ const bx=w*a, by=h*b, s=u*30;
    x.save(); x.translate(bx,by); x.rotate(-.08); ell(x,0,-s*2,s*.5,s*2.1,C(c1)); x.save(); x.beginPath(); x.ellipse(0,-s*2,s*.5,s*2.1,0,0,Math.PI*2); x.clip(); x.fillStyle=C(c2); x.fillRect(-s*.1,-s*4.2,s*.2,s*4.4); x.fillRect(-s,-s*3.2,s*2,s*.3); x.restore(); x.restore(); });
  [[.44,'#d2332e'],[.47,'#f2d23a']].forEach(([a,c],i)=>{ const fx=w*a, fy=h*.7; x.fillStyle=C('#3a2a20'); x.fillRect(fx,fy,u*3,u*70); x.fillStyle=C(i?'#f2d23a':'#d2332e'); x.fillRect(fx+u*3,fy,u*30,u*10); x.fillStyle=C(i?'#d2332e':'#f2d23a'); x.fillRect(fx+u*3,fy+u*10,u*30,u*10); });
  for(let i=0;i<4;i++) bird(x,w*(.2+r()*.6),h*(.1+r()*.15),u*(7+r()*6),'#ffffff');
}
function pasty(x,w,h,r,u){
  sky(x,w,h,[[0,'#5aa0dc'],[1,'#cfe6f3']],.25); sea(x,w,h,h*.2,'#2c86b0','#1e6f99',r,u);
  poly(x,[[w*.6,h*.2],[w*.72,h*.13],[w*.9,h*.12],[w,h*.14],[w,h*.2]],C('#5d7d3c'));
  const top=h*.28; x.fillStyle=C('#f8f8f4'); x.fillRect(0,top,w,h-top);
  const cs=u*48; for(let yy=top,ry=0;yy<h;yy+=cs,ry++) for(let xx=0,rx=0;xx<w;xx+=cs,rx++){ const a=(rx%2)+(ry%2); if(a) { x.fillStyle=C('#2f6fbf',a===2?.85:.4); x.fillRect(xx,yy,cs,cs); } }
  ell(x,w*.3,h*.68,u*200,u*120,C('#000000',.15)); ell(x,w*.3,h*.65,u*200,u*120,C('#ffffff')); ell(x,w*.3,h*.65,u*170,u*98,C('#f1eee6'));
  const px=w*.3, py=h*.66; x.save(); x.translate(px,py); x.rotate(-.12);
  x.fillStyle=lin(x,0,-u*80,0,u*60,[[0,'#e7a64a'],[1,'#b8742a']]); x.beginPath(); x.moveTo(-u*150,u*40); x.quadraticCurveTo(-u*140,-u*110,0,-u*112); x.quadraticCurveTo(u*140,-u*110,u*150,u*40); x.closePath(); x.fill();
  for(let i=0;i<13;i++){ const t=i/12, ang=Math.PI*(1-t), ex=Math.cos(ang)*u*135, ey=-Math.sin(ang)*u*95+u*30; ell(x,ex,ey-u*8,u*14,u*20,C('#d48c3a'),ang-Math.PI/2); ell(x,ex-u*3,ey-u*12,u*6,u*9,C('#f2c06c'),ang-Math.PI/2); }
  ell(x,-u*40,-u*50,u*36,u*14,C('#ffffff',.25)); x.restore();
  ell(x,w*.72,h*.72,u*120,u*84,C('#ffffff')); ell(x,w*.72,h*.72,u*100,u*68,C('#e9e4da'));
  [[-50,-10],[50,10]].forEach(([dx,dy])=>{ const sx=w*.72+u*dx, sy=h*.72+u*dy; ell(x,sx,sy+u*8,u*40,u*16,C('#b97f3f')); ell(x,sx,sy,u*40,u*24,C('#e2b06a')); ell(x,sx,sy-u*6,u*30,u*14,C('#c4263a')); ell(x,sx+u*2,sy-u*16,u*24,u*12,C('#fff4d6')); });
  const tx=w*.7, ty=h*.42; ell(x,tx,ty+u*60,u*90,u*20,C('#000000',.15)); ell(x,tx,ty,u*80,u*70,C('#7a3e1e')); ell(x,tx-u*24,ty-u*24,u*22,u*14,C('#ffffff',.22));
  x.strokeStyle=C('#7a3e1e'); x.lineWidth=u*14; x.beginPath(); x.arc(tx+u*82,ty,u*30,-Math.PI/2,Math.PI/2); x.stroke(); poly(x,[[tx-u*70,ty-u*10],[tx-u*130,ty-u*50],[tx-u*120,ty-u*40],[tx-u*68,ty+u*14]],C('#7a3e1e')); ell(x,tx,ty-u*68,u*34,u*10,C('#5e2e14'));
  [[.08,.45],[.92,.55]].forEach(([a,b])=>{ const mx=w*a, my=h*b; ell(x,mx,my,u*42,u*40,C('#ffffff')); ell(x,mx,my,u*34,u*32,C('#8a4a20')); x.strokeStyle=C('#ffffff'); x.lineWidth=u*9; x.beginPath(); x.arc(mx+u*42,my,u*16,-1.2,1.2); x.stroke(); });
  x.save(); x.translate(w*.12,h*.84); x.rotate(.18); stPiran(x,-u*70,-u*50,u*140,u*100); x.restore();
}
function piran(x,w,h,r,u){
  sky(x,w,h,[[0,'#3c80c8'],[1,'#d6ebf6']],.5); for(let i=0;i<5;i++) cloud(x,r()*w,h*(.05+r()*.18),u*(50+r()*70),r,'#ffffff');
  band(x,w,h,h*.34,h*.06,r,C('#7aa35a'),2);
  const walls=['#ece6da','#d9d3c8','#f5efe0','#c9d6dd','#e8d6c0','#b9b2a6'], roofs=['#4b4f57','#5a5f68','#6b5f57'];
  for(let row=0;row<3;row++){ let xx=-u*20; const base=h*(.44+row*.08), s=u*(50+row*14); while(xx<w){ const hw=s*(1+r()*.7), hh=s*(.8+r()*.4);
    x.fillStyle=C(walls[(r()*walls.length)|0]); x.fillRect(xx,base-hh,hw,hh); poly(x,[[xx-u*4,base-hh],[xx+hw*.2,base-hh-s*.4],[xx+hw*.8,base-hh-s*.4],[xx+hw+u*4,base-hh]],C(roofs[(r()*3)|0]));
    x.fillStyle=C('#2c3e50'); for(let k=0;k<Math.max(1,(hw/(s*.45))|0);k++) x.fillRect(xx+s*.15+k*s*.45,base-hh*.7,s*.18,s*.2); xx+=hw+u*6; } }
  const q=h*.66; x.fillStyle=lin(x,0,q,0,h,[[0,'#2c7fa6'],[1,'#164f6e']]); x.fillRect(0,q,w,h-q);
  stones(x,0,q-u*6,w*.42,u*40,r,u,'#8d8478'); stones(x,w*.62,q-u*6,w*.38,u*40,r,u,'#8d8478');
  const boat=['#d2332e','#2f6fde','#f2b23a','#2f9e6a','#ffffff'];
  for(let i=0;i<5;i++){ const bx=w*(.1+i*.19+r()*.04), by=h*(.78+r()*.12), s=u*(40+r()*20); x.fillStyle=C(boat[i]); x.beginPath(); x.moveTo(bx-s,by); x.lineTo(bx+s,by); x.lineTo(bx+s*.75,by+s*.4); x.lineTo(bx-s*.75,by+s*.4); x.fill();
    x.fillStyle=C('#ffffff'); x.fillRect(bx-s*.3,by-s*.35,s*.5,s*.35); x.fillStyle=C('#3a2a1e'); x.fillRect(bx+s*.3,by-s*1.2,u*3,s*1.2); }
  x.fillStyle=C('#3a2a1e'); x.fillRect(w*.5,h*.2,u*6,q-h*.2); x.save(); x.translate(w*.5+u*6,h*.2); stPiran(x,0,0,u*150,u*100); x.restore();
  for(let line=0;line<2;line++){ const y0=h*(.08+line*.1), n=18; x.strokeStyle=C('#333333'); x.lineWidth=u*1.5; x.beginPath();
    for(let i=0;i<=n;i++){ const t=i/n, yy=y0+Math.sin(t*Math.PI)*h*.06; i?x.lineTo(t*w,yy):x.moveTo(0,yy); } x.stroke();
    for(let i=0;i<n;i++){ const t=(i+.5)/n, fx=t*w, fy=y0+Math.sin(t*Math.PI)*h*.06; x.save(); x.translate(fx,fy); x.beginPath(); x.moveTo(-u*14,0); x.lineTo(u*14,0); x.lineTo(0,u*30); x.closePath(); x.fillStyle=C(i%2?'#111111':'#f2b23a'); x.fill();
      if(i%2){ x.fillStyle=C('#ffffff'); x.fillRect(-u*2,0,u*4,u*22); x.fillRect(-u*9,u*6,u*18,u*4); } x.restore(); } }
  for(let i=0;i<6;i++) bird(x,w*(.1+r()*.8),h*(.3+r()*.1),u*(7+r()*6),'#ffffff');
}

const ph=(id,file,name,by,lic,page,about,at)=>Object.assign(A.ph(id,file,name,0,by,lic,A.WC+page,'cornwall','cornwall/'),{about,at});
const pt=(id,name,lvl,draw,about)=>({id,name,lvl,set:'classic',kind:'paint',draw,about});
const th=(id,file,name,lvl,by,lic,page,about,dir='things/')=>Object.assign(A.ph(id,file,name,lvl,by,lic,A.WC+page,'classic',dir),{about});
const PC='Photochrom Print Collection', PD='Public domain';

// ---- Cornish things: the first collection, opening a little more at each level ----
// (the painted ones keep their old ids, so anything already finished stays finished)
A.scenes.push(
  pt('k-pasty','Pasty picnic',1,pasty,'Painted: a crimped pasty, scones and a pot of tea'),
  th('k-cream-tea','cream-tea','Cream tea',1,'Alex Liivet','CC0','Cream_tea_(51580429207).jpg','Jam first, then cream: the Cornish way','cornwall/'),
  th('t-chough','chough','Cornish chough',1,'Hobbyfotowiki','CC0','Red-billed_chough_(Pyrrhocorax_pyrrhocorax).jpg',"The red-legged crow on Cornwall's coat of arms"),
  pt('k-surf','Surf beach',2,surf,'Painted: breakers, boards and beach huts'),
  th('t-flag','flag',"St Piran's flag",2,'Mutney','CC0','Cornish_flag_by_the_Ellis_Monument,_Torpoint,_Cornwall_-_May_2024.jpg','The black and white flag flying over Torpoint'),
  pt('k-godrevy','Godrevy lighthouse',3,godrevy,'Painted: the white lighthouse on Godrevy Island, with seals below'),
  th('t-spiller','spiller','Bailing a spiller, 1922',3,'Henry Scott Tuke',PD,'Henry_Scott_Tuke_-_Bailing_a_Spiller.jpg','Two fishermen and their boat, by the Falmouth painter Henry Scott Tuke'),
  pt('k-engine','Tin coast',4,engine,'Painted: an old mine engine house above the sea'),
  th('t-lobster','lobster-pots','Hauling the lobster pot, 1903',4,'Herbert E. Butler',PD,'Hauling_in_the_lobster_pot_RMG_BHC3876.tiff','Fishermen bringing in a lobster pot, painted by Herbert Butler'),
  pt('k-piran',"St Piran's Day",6,piran,"Painted: flags out for Cornwall's patron saint")
);

// ---- the Cornwall journey: through time, from the Newlyn painters to the coast today ----
// at: where the picture was made, [latitude, longitude], for the journey map
A.scenes.push(
  // the Newlyn painters, 1880s and 1890s
  ph('k-fish-sale','fish-sale','A fish sale, 1885','Stanhope Forbes',PD,'Stanhope_Forbes_-_A_Fish_Sale_on_a_Cornish_Beach.jpg',"Stanhope Forbes painted the catch coming in on Newlyn's beach",[50.102,-5.546]),
  ph('k-rain','rain','Penzance in the rain, 1889','Norman Garstin',PD,'Norman_Garstin_-_It_Raineth_Every_Day_1889.jpg',"Norman Garstin's wet afternoon on the Penzance promenade",[50.114,-5.541]),
  ph('k-breadwinners','breadwinners','The breadwinners, 1896','Walter Langley',PD,'Walter_Langley_-_The_Breadwinners_1896.jpg',"Walter Langley's fishwives carrying the catch along the shore",[50.104,-5.543]),
  ph('k-across-bay','across-bay',"Across Mount's Bay",'Elizabeth Forbes',PD,'Elizabeth_Forbes_-_Across_Mounts_Bay.jpg','A cottage on the hill above the bay, by Elizabeth Forbes',[50.097,-5.560]),
  // colour prints from the 1890s, round the coast from Bude
  ph('k-bude','bude','Bude',PC,PD,'Bude,_entrance_to_harbor_and_breakwater,_Cornwall,_England-LCCN2002696580.jpg','The harbour mouth and breakwater, from an 1890s print',[50.830,-4.553]),
  ph('k-boscastle','boscastle','Boscastle harbour',PC,PD,'Boscastle,_harbor_looking_west,_Cornwall,_England-LCCN2002711860.jpg','A narrow harbour on the north coast, from an 1890s print',[50.690,-4.696]),
  ph('k-tintagel','tintagel','Tintagel',PC,PD,'Tintagel,_King_Arthur%27s_Castle_from_valley,_II,_Cornwall,_England-LCCN2002696619.jpg','The castle of the King Arthur legends, from an 1890s print',[50.668,-4.760]),
  ph('k-port-isaac','port-isaac','Port Isaac',PC,PD,'Port_Isaac,_looking_N.E.,_Cornwall,_England-LCCN2002696607.jpg','A fishing village tucked into the cliffs, from an 1890s print',[50.594,-4.830]),
  ph('k-padstow','padstow','Padstow quay',PC,PD,'Padstow_Quay,_Cornwall,_England-LCCN2002696600.jpg','Tall ships at the quay on the Camel estuary, from an 1890s print',[50.541,-4.937]),
  ph('k-bedruthan','bedruthan','Bedruthan Steps',PC,PD,'Bedruthan_Steps,_I,_Cornwall,_England-LCCN2002696585.jpg','Giant sea stacks on the north coast, from an 1890s print',[50.479,-5.031]),
  ph('k-newquay','newquay','Towan Head, Newquay',PC,PD,'Newquay,_Towan_Head,_Cornwall,_England-LCCN2002696628.jpg','Atlantic rollers below the headland, from an 1890s print',[50.422,-5.104]),
  ph('k-gurnards','gurnards-head',"Gurnard's Head",PC,PD,'St._Ives,_Gurnard%27s_Head,_Cornwall,_England-LCCN2002696614.jpg','A rocky headland west of St Ives, from an 1890s print',[50.189,-5.598]),
  ph('k-tresco','tresco','Tresco Abbey',PC,PD,'Scilly_Isles,_Tresco_Abbey,_Cornwall,_England-LCCN2002696612.jpg','A boat trip out to the Isles of Scilly, from an 1890s print',[49.955,-6.333]),
  ph('k-logan','logan-rock','Logan Rock',PC,PD,'Penzance,_Logan_Rock,_Cornwall,_England-LCCN2002696602.jpg','Giant granite boulders near Porthcurno, from an 1890s print',[50.040,-5.627]),
  ph('k-newlyn','newlyn','Newlyn',PC,PD,'Newlyn,_general_view,_Cornwall,_England-LCCN2002696597.jpg','The fishing port the painters made famous, from an 1890s print',[50.103,-5.550]),
  ph('k-st-mawes','st-mawes','St Mawes',PC,PD,'St._Mawes,_near_Falmouth,_Cornwall,_England-LCCN2002696626.jpg','A harbour village across the water from Falmouth, from an 1890s print',[50.159,-5.015]),
  ph('k-truro','truro','Truro',PC,PD,'Truro,_general_view,_Cornwall,_England-LCCN2002696621.jpg',"Cornwall's only city, from an 1890s print",[50.263,-5.051]),
  // between the wars, the 1920s
  ph('k-mousehole','mousehole','Mousehole, 1922','Harold Harvey',PD,'Harold_C._Harvey_-_A_view_of_Mousehole_(1922).jpg',"Harold Harvey's painting of the fishing village",[50.083,-5.538]),
  ph('k-cutty-sark','cutty-sark','The Cutty Sark, 1924','Henry Scott Tuke',PD,'Henry_Scott_Tuke_-_The_Cutty_Sark_moored_in_Falmouth_harbour.jpg','The famous tea clipper, moored in Falmouth harbour',[50.158,-5.060]),
  // Cornwall today, round the coast from the north
  ph('k-pentire','pentire','Pentire Head','Bill McBee','CC0','Cornwall,_United_Kingdom_(Unsplash).jpg','The headland near Polzeath, with The Mouls island offshore',[50.588,-4.918]),
  ph('k-st-ives','st-ives','St Ives harbour','Balon Greyjoy','CC0','20210529_St_Ives_harbor-1.jpg','The harbour town loved by painters',[50.214,-5.478]),
  ph('k-lands-end','lands-end',"Land's End",'Balon Greyjoy','CC0','20210529_Lands_End-1.jpg','The most westerly point of mainland England',[50.066,-5.714]),
  ph('k-porthcurno','porthcurno','Porthcurno','Alex Liivet','CC0','Porthcurno_(51580430127).jpg','White sand and clear water near the Minack',[50.043,-5.653]),
  ph('k-mount','st-michaels-mount',"St Michael's Mount",'Simon Cobb','CC0','Marazion_(2022-07-16)_025.jpg','The tidal island, seen from Marazion',[50.117,-5.477]),
  ph('k-kynance','kynance','Kynance Cove','George Hiles','CC0','Lone_Surfer_(Unsplash).jpg','Serpentine rocks on the Lizard peninsula',[49.975,-5.231]),
  ph('k-lizard','lizard','Lizard Point','Benjamin Sloth Lindgreen','CC0','Coastal_storm_brewing_(Unsplash).jpg','The most southerly point of mainland Britain',[49.959,-5.207]),
  ph('k-falmouth','falmouth','Falmouth harbour','Simon Cobb','CC0','Royal_Cornwall_Yacht_Club.jpg','Boats and the waterfront in Falmouth today',[50.155,-5.066]),
  ph('k-heligan','heligan','Lost Gardens of Heligan','Patche99z',PD,'Heligan_301.jpg','The jungle valley of the rediscovered gardens',[50.287,-4.811]),
  ph('k-mevagissey','mevagissey','Mevagissey','Simon Cobb','CC0','Mevagissey_(2021-09-06)_105.jpg','A fishing village on the south coast',[50.270,-4.786]),
  ph('k-fowey','fowey','Fowey','Simon Cobb','CC0','Fowey_(2021-09-07)_11.jpg','An estuary town on the south coast',[50.335,-4.636])
);
})();
