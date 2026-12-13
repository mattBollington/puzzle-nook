// Outline of Cornwall, the Isles of Scilly and the edge of Devon, as [longitude, latitude, ...] rings.
// From Natural Earth (naturalearthdata.com), which is in the public domain.
const MAPDATA={"devon":[[-3.85,51.05,-3.85,50.253,-3.884,50.28,-3.95,50.319,-3.961,50.322,-3.97,50.321,-3.996,50.311,-4.006,50.309,-4.011,50.307,-4.025,50.297,-4.033,50.295,-4.044,50.296,-4.054,50.3,-4.07,50.309,-4.068,50.313,-4.064,50.322,-4.086,50.326,-4.108,50.337,-4.116,50.348,-4.101,50.36,-4.077,50.366,-4.054,50.374,-4.039,50.379,-4.037,50.385,-4.037,50.39,-4.042,50.399,-4.06,50.41,-4.081,50.419,-4.105,50.428,-4.125,50.435,-4.14,50.435,-4.155,50.435,-4.169,50.427,-4.185,50.427,-4.185,50.426,-4.187,50.426,-4.184,50.432,-4.17,50.445,-4.16,50.459,-4.179,50.453,-4.19,50.454,-4.201,50.459,-4.204,50.451,-4.214,50.465,-4.225,50.464,-4.23,50.457,-4.237,50.463,-4.231,50.47,-4.22,50.484,-4.218,50.495,-4.19,50.494,-4.183,50.499,-4.182,50.507,-4.204,50.512,-4.209,50.526,-4.217,50.534,-4.271,50.542,-4.273,50.565,-4.285,50.58,-4.301,50.588,-4.296,50.625,-4.335,50.643,-4.347,50.679,-4.361,50.692,-4.363,50.719,-4.378,50.742,-4.377,50.764,-4.395,50.77,-4.406,50.76,-4.413,50.76,-4.441,50.78,-4.473,50.78,-4.485,50.786,-4.48,50.792,-4.45,50.799,-4.442,50.816,-4.439,50.841,-4.423,50.848,-4.418,50.855,-4.444,50.892,-4.456,50.902,-4.458,50.921,-4.548,50.923,-4.544,50.939,-4.537,50.948,-4.523,50.973,-4.527,50.98,-4.53,50.995,-4.531,51.009,-4.526,51.015,-4.437,51.015,-4.426,51.013,-4.406,51.003,-4.396,51.001,-4.338,50.997,-4.317,51.001,-4.302,51.008,-4.242,51.05],[-4.116,50.348,-4.119,50.352,-4.105,50.371,-4.142,50.369,-4.153,50.371,-4.166,50.376,-4.171,50.383,-4.176,50.391,-4.184,50.401,-4.191,50.418,-4.187,50.426,-4.185,50.426,-4.185,50.427,-4.169,50.427,-4.155,50.435,-4.14,50.435,-4.125,50.435,-4.105,50.428,-4.081,50.419,-4.06,50.41,-4.042,50.399,-4.037,50.39,-4.037,50.385,-4.039,50.379,-4.054,50.374,-4.077,50.366,-4.101,50.36,-4.116,50.348]],"kernow":[[-4.204,50.451,-4.205,50.449,-4.212,50.441,-4.223,50.438,-4.235,50.438,-4.235,50.432,-4.22,50.426,-4.216,50.416,-4.22,50.405,-4.229,50.397,-4.241,50.395,-4.29,50.397,-4.273,50.382,-4.216,50.388,-4.194,50.377,-4.229,50.371,-4.229,50.364,-4.22,50.365,-4.201,50.364,-4.208,50.356,-4.18,50.356,-4.18,50.35,-4.191,50.348,-4.198,50.342,-4.199,50.335,-4.194,50.328,-4.194,50.322,-4.215,50.323,-4.226,50.335,-4.235,50.35,-4.252,50.356,-4.338,50.371,-4.384,50.367,-4.456,50.338,-4.495,50.328,-4.66,50.322,-4.66,50.321,-4.663,50.318,-4.668,50.315,-4.673,50.315,-4.687,50.343,-4.694,50.343,-4.7,50.341,-4.706,50.338,-4.711,50.336,-4.732,50.335,-4.752,50.33,-4.763,50.322,-4.755,50.309,-4.755,50.302,-4.762,50.298,-4.772,50.292,-4.78,50.284,-4.783,50.278,-4.782,50.272,-4.777,50.265,-4.777,50.261,-4.788,50.242,-4.79,50.237,-4.8,50.23,-4.85,50.235,-4.869,50.229,-4.887,50.215,-4.905,50.208,-4.947,50.199,-4.961,50.19,-5.002,50.144,-5.015,50.157,-5.02,50.192,-5.033,50.199,-5.053,50.196,-5.054,50.187,-5.052,50.176,-5.065,50.165,-5.065,50.158,-5.059,50.155,-5.043,50.144,-5.052,50.145,-5.058,50.143,-5.071,50.137,-5.08,50.133,-5.082,50.125,-5.081,50.117,-5.085,50.11,-5.094,50.106,-5.126,50.096,-5.115,50.097,-5.106,50.095,-5.092,50.09,-5.087,50.089,-5.075,50.09,-5.071,50.09,-5.068,50.085,-5.065,50.072,-5.061,50.069,-5.057,50.061,-5.069,50.042,-5.098,50.014,-5.107,50.013,-5.127,50.015,-5.14,50.014,-5.146,50.011,-5.176,49.988,-5.188,49.965,-5.191,49.959,-5.2,49.961,-5.21,49.967,-5.24,49.988,-5.245,49.993,-5.25,50.0,-5.253,50.013,-5.252,50.021,-5.253,50.028,-5.26,50.038,-5.288,50.068,-5.304,50.08,-5.324,50.09,-5.384,50.108,-5.425,50.113,-5.458,50.126,-5.475,50.13,-5.496,50.13,-5.522,50.124,-5.541,50.113,-5.541,50.1,-5.535,50.082,-5.546,50.069,-5.563,50.06,-5.578,50.055,-5.619,50.046,-5.667,50.043,-5.705,50.052,-5.716,50.083,-5.706,50.083,-5.699,50.085,-5.694,50.09,-5.694,50.096,-5.697,50.101,-5.7,50.103,-5.702,50.103,-5.707,50.122,-5.709,50.133,-5.705,50.137,-5.704,50.141,-5.685,50.162,-5.677,50.165,-5.647,50.172,-5.584,50.196,-5.549,50.204,-5.511,50.219,-5.489,50.22,-5.458,50.201,-5.438,50.194,-5.417,50.202,-5.403,50.217,-5.396,50.227,-5.393,50.237,-5.388,50.24,-5.352,50.24,-5.315,50.254,-5.2,50.331,-5.164,50.347,-5.15,50.35,-5.146,50.355,-5.146,50.367,-5.147,50.379,-5.154,50.399,-5.142,50.404,-5.127,50.405,-5.12,50.405,-5.05,50.429,-5.048,50.434,-5.039,50.448,-5.03,50.487,-5.029,50.507,-5.025,50.524,-5.016,50.538,-4.996,50.548,-4.975,50.548,-4.968,50.552,-4.955,50.561,-4.947,50.562,-4.941,50.557,-4.937,50.545,-4.934,50.532,-4.934,50.52,-4.927,50.523,-4.924,50.524,-4.921,50.528,-4.902,50.521,-4.861,50.519,-4.845,50.514,-4.856,50.527,-4.873,50.534,-4.906,50.542,-4.922,50.555,-4.92,50.564,-4.915,50.572,-4.921,50.583,-4.921,50.589,-4.896,50.586,-4.821,50.589,-4.792,50.595,-4.777,50.61,-4.765,50.628,-4.749,50.644,-4.755,50.659,-4.752,50.67,-4.742,50.675,-4.728,50.672,-4.657,50.711,-4.646,50.724,-4.638,50.741,-4.619,50.755,-4.577,50.775,-4.55,50.81,-4.555,50.898,-4.548,50.923,-4.458,50.921,-4.456,50.902,-4.444,50.892,-4.418,50.855,-4.423,50.848,-4.439,50.841,-4.442,50.816,-4.45,50.799,-4.48,50.792,-4.485,50.786,-4.473,50.78,-4.441,50.78,-4.413,50.76,-4.406,50.76,-4.395,50.77,-4.377,50.764,-4.378,50.742,-4.363,50.719,-4.361,50.692,-4.347,50.679,-4.335,50.643,-4.296,50.625,-4.301,50.588,-4.285,50.58,-4.273,50.565,-4.271,50.542,-4.217,50.534,-4.209,50.526,-4.204,50.512,-4.182,50.507,-4.183,50.499,-4.19,50.494,-4.218,50.495,-4.22,50.484,-4.231,50.47,-4.237,50.463,-4.23,50.457,-4.225,50.464,-4.214,50.465,-4.204,50.451]],"scilly":[[-6.299,49.935,-6.292,49.932,-6.284,49.923,-6.288,49.914,-6.297,49.91,-6.309,49.914,-6.307,49.927,-6.299,49.935],[-6.334,49.96,-6.328,49.957,-6.326,49.949,-6.333,49.942,-6.341,49.945,-6.348,49.956,-6.349,49.964,-6.342,49.964,-6.337,49.961,-6.334,49.96]]};

// ---------- the Cornwall journey map ----------
// The journey runs through time: each era starts at a stop, has its own colour and pin shape
// (so the eras read without colour too), and every stop is pinned where the picture was made.
const ERAS=[
  {from:'k-fish-sale',name:'The Newlyn painters',when:'1880s and 1890s',c:'#c0532a',shape:'circle'},
  {from:'k-bude',name:'Colour prints',when:'The 1890s',c:'#9a6c08',shape:'square'},
  {from:'k-mousehole',name:'Between the wars',when:'The 1920s',c:'#7a4ad0',shape:'diamond'},
  {from:'k-pentire',name:'Cornwall today',when:'Photographs',c:'#1d7fa0',shape:'hex'}];
const eraOfStops=st=>{ let e=0; return st.map(s=>{ const k=ERAS.findIndex(x=>x.from===s.id); if(k>=0) e=k; return e; }); };
// mainland Cornwall fills the map; the Isles of Scilly sit in a small box in the corner, as on most maps of Cornwall
const MAPBOX={x0:-5.78,x1:-4.12,y0:49.93,y1:50.97}, MAPK=Math.cos(50.4*Math.PI/180), SCILLY={lon:-6.33,lat:49.93,zoom:1.7};

function pinShape(x,shape,cx,cy,r){ x.beginPath();
  if(shape==='circle') x.arc(cx,cy,r,0,Math.PI*2);
  else if(shape==='square'){ const s=r*.9, k=r*.3; x.roundRect?x.roundRect(cx-s,cy-s,s*2,s*2,k):x.rect(cx-s,cy-s,s*2,s*2); }
  else if(shape==='diamond'){ const s=r*1.22; x.moveTo(cx,cy-s); x.lineTo(cx+s,cy); x.lineTo(cx,cy+s); x.lineTo(cx-s,cy); x.closePath(); }
  else { for(let i=0;i<6;i++){ const a=Math.PI/6+i*Math.PI/3, px=cx+Math.cos(a)*r*1.08, py=cy+Math.sin(a)*r*1.08; i?x.lineTo(px,py):x.moveTo(px,py); } x.closePath(); } }

// draws the map into cv (sized by its CSS width) and returns where each pin ended up, for tapping.
// only: an era number to show just that era's stops, or -1 for every stop
function drawJourneyMap(cv,st,stateOf,only=-1){
  const W=cv.clientWidth||340, H=Math.round(W*(MAPBOX.y1-MAPBOX.y0)/((MAPBOX.x1-MAPBOX.x0)*MAPK)), dpr=Math.min(2,window.devicePixelRatio||1);
  cv.style.height=H+'px'; cv.width=Math.round(W*dpr); cv.height=Math.round(H*dpr);
  const x=cv.getContext('2d'); x.setTransform(dpr,0,0,dpr,0,0);
  const sx=W/(MAPBOX.x1-MAPBOX.x0), sy=H/(MAPBOX.y1-MAPBOX.y0);
  const box={x:8,y:8,w:Math.round(W*.27),h:Math.round(H*.2)};
  const P=(lon,lat)=>lon<-6?[box.x+box.w/2+(lon-SCILLY.lon)*sx*SCILLY.zoom, box.y+box.h*.48-(lat-SCILLY.lat)*sy*SCILLY.zoom]:[(lon-MAPBOX.x0)*sx,(MAPBOX.y1-lat)*sy];
  const ring=r=>{ x.beginPath(); for(let i=0;i<r.length;i+=2){ const [px,py]=P(r[i],r[i+1]); i?x.lineTo(px,py):x.moveTo(px,py); } x.closePath(); };
  // sea, with a few soft swell lines
  const g=x.createLinearGradient(0,0,0,H); g.addColorStop(0,'#2d7393'); g.addColorStop(1,'#1c4c69'); x.fillStyle=g; x.fillRect(0,0,W,H);
  x.strokeStyle='#ffffff14'; x.lineWidth=1.2;
  for(let y=14;y<H;y+=18){ x.beginPath(); for(let px=0;px<=W;px+=8){ const py=y+Math.sin(px*.05+y)*2.2; px?x.lineTo(px,py):x.moveTo(px,py); } x.stroke(); }
  // the Scilly box
  x.fillStyle='#ffffff10'; x.strokeStyle='#fff8ec99'; x.lineWidth=1.4; x.setLineDash([3,3]); x.fillRect(box.x,box.y,box.w,box.h); x.strokeRect(box.x,box.y,box.w,box.h); x.setLineDash([]);
  // land: Devon greyed beyond the Tamar, then Cornwall and Scilly with a soft shadow
  x.fillStyle='#55604a'; MAPDATA.devon.forEach(r=>{ ring(r); x.fill(); });
  const land=[...MAPDATA.kernow,...MAPDATA.scilly];
  x.save(); x.translate(2,3); x.fillStyle='#0b1e2b66'; land.forEach(r=>{ ring(r); x.fill(); }); x.restore();
  const lg=x.createLinearGradient(0,H*.2,W,H); lg.addColorStop(0,'#a9c873'); lg.addColorStop(1,'#d8c789');
  x.fillStyle=lg; x.strokeStyle='#fff8ec'; x.lineWidth=1.6; x.lineJoin='round'; land.forEach(r=>{ ring(r); x.fill(); x.stroke(); });
  // labels
  const ls=Math.max(10,Math.min(14,W/30));
  const text=(t,px,py,size,col,style='italic 600',align='center')=>{ x.font=`${style} ${size}px Nunito,sans-serif`; x.fillStyle=col; x.textAlign=align; x.fillText(t,px,py); };
  text('Atlantic Ocean',...P(-5.05,50.74),ls,'#cfe6f2c0'); text('English Channel',...P(-4.68,50.02),ls,'#cfe6f2c0');
  text('Isles of Scilly',box.x+box.w/2,box.y+box.h-6,ls*.8,'#e8f4fa'); text('DEVON',W-8,P(-4.2,50.86)[1],ls*.8,'#c9cfbdc0','800','right');
  text('KERNOW',...P(-4.98,50.46),ls*1.6,'#3d5a2a50','800');
  // pins start where the picture was made, then nudge apart where places crowd together
  const era=eraOfStops(st), R=Math.max(8,Math.min(12,W/32));
  let pins=st.map((s,i)=>{ const [ax,ay]=P(s.at[1],s.at[0]); return {s,i,ax,ay,x:ax,y:ay,k:era[i],e:ERAS[era[i]],st:stateOf(s,i)}; });
  if(only>=0) pins=pins.filter(p=>p.k===only);
  for(let it=0;it<120;it++){
    for(let a=0;a<pins.length;a++) for(let b=a+1;b<pins.length;b++){ const p=pins[a], q=pins[b]; let dx=q.x-p.x, dy=q.y-p.y, d=Math.hypot(dx,dy);
      if(d<R*2+2){ if(d<.01){ const t=a*2.4+b; dx=Math.cos(t); dy=Math.sin(t); d=1; } const push=(R*2+2-d)/2; dx/=d; dy/=d; p.x-=dx*push; p.y-=dy*push; q.x+=dx*push; q.y+=dy*push; } }
    pins.forEach(p=>{ p.x+=(p.ax-p.x)*.05; p.y+=(p.ay-p.y)*.05; p.x=Math.max(R+2,Math.min(W-R-2,p.x)); p.y=Math.max(R+2,Math.min(H-R-2,p.y)); }); }
  // each era's route, dashed, in its order
  x.setLineDash([4,4]); x.lineWidth=2;
  for(let i=1;i<pins.length;i++){ const p=pins[i-1], q=pins[i]; if(p.k!==q.k) continue; x.strokeStyle=q.e.c+'bb'; x.beginPath(); x.moveTo(p.x,p.y); x.lineTo(q.x,q.y); x.stroke(); }
  x.setLineDash([]);
  // leader lines back to the real spot for pins that had to move
  pins.forEach(p=>{ if(Math.hypot(p.x-p.ax,p.y-p.ay)<R*.7) return; x.strokeStyle='#fff8ecbb'; x.lineWidth=1.2; x.beginPath(); x.moveTo(p.ax,p.ay); x.lineTo(p.x,p.y); x.stroke();
    x.fillStyle=p.e.c; x.beginPath(); x.arc(p.ax,p.ay,2.6,0,Math.PI*2); x.fill(); });
  // the pins: finished ones filled with a tick, open ones ringed, the next one circled in gold, locked ones faded
  pins.forEach(p=>{ const {done,open,next}=p.st;
    if(next){ x.strokeStyle='#f2b23a'; x.lineWidth=3; pinShape(x,p.e.shape,p.x,p.y,R+4); x.stroke(); }
    x.globalAlpha=open||done?1:.75; pinShape(x,p.e.shape,p.x,p.y,R);
    x.fillStyle=done?p.e.c:open?'#fff8ec':'#d9cbb6'; x.fill(); x.strokeStyle=done?'#fff8ec':open?p.e.c:'#8a6340'; x.lineWidth=2.2; x.stroke();
    if(done){ x.strokeStyle='#fff'; x.lineWidth=2.4; x.lineCap='round'; x.lineJoin='round'; x.beginPath(); x.moveTo(p.x-R*.42,p.y+R*.02); x.lineTo(p.x-R*.1,p.y+R*.34); x.lineTo(p.x+R*.44,p.y-R*.3); x.stroke(); }
    else { x.fillStyle=open?p.e.c:'#6e5b4b'; x.font=`600 ${Math.round(R*(p.i>=9?1.05:1.25))}px Fredoka,sans-serif`; x.textAlign='center'; x.textBaseline='middle'; x.fillText(p.i+1,p.x,p.y+.5); x.textBaseline='alphabetic'; }
    x.globalAlpha=1; });
  return pins.map(p=>({id:p.s.id,x:p.x,y:p.y,r:R+6}));
}

// the little map on the back of a postcard: Cornwall in old-map colours, with this stop's pin
function drawLocator(cv,s,e){
  const W=cv.clientWidth||220, X0=-6.62,X1=-4.12,Y0=49.8,Y1=50.98, H=Math.round(W*(Y1-Y0)/((X1-X0)*MAPK)), dpr=Math.min(2,window.devicePixelRatio||1);
  cv.style.height=H+'px'; cv.width=Math.round(W*dpr); cv.height=Math.round(H*dpr);
  const x=cv.getContext('2d'); x.setTransform(dpr,0,0,dpr,0,0);
  const P=(lon,lat)=>[(lon-X0)/(X1-X0)*W,(Y1-lat)/(Y1-Y0)*H];
  const ring=r=>{ x.beginPath(); for(let i=0;i<r.length;i+=2){ const [px,py]=P(r[i],r[i+1]); i?x.lineTo(px,py):x.moveTo(px,py); } x.closePath(); };
  x.fillStyle='#cfe2e2'; x.fillRect(0,0,W,H);
  x.strokeStyle='#9fc3c766'; x.lineWidth=1; for(let y=8;y<H;y+=9){ x.beginPath(); x.moveTo(0,y); x.lineTo(W,y); x.stroke(); }
  x.fillStyle='#d9d0b8'; MAPDATA.devon.forEach(r=>{ ring(r); x.fill(); });
  x.fillStyle='#efe2bf'; x.strokeStyle='#6b5038'; x.lineWidth=1.2; x.lineJoin='round'; [...MAPDATA.kernow,...MAPDATA.scilly].forEach(r=>{ ring(r); x.fill(); x.stroke(); });
  x.font='800 '+Math.max(8,Math.round(W/22))+'px Nunito,sans-serif'; x.fillStyle='#6b503888'; x.textAlign='center'; x.fillText('KERNOW',...P(-4.95,50.43));
  const [px,py]=P(s.at[1],s.at[0]), R=Math.max(6,W/26);
  x.strokeStyle=e.c+'66'; x.lineWidth=R*.6; x.beginPath(); x.arc(px,py,R*2,0,Math.PI*2); x.stroke();
  pinShape(x,e.shape,px,py,R); x.fillStyle=e.c; x.fill(); x.strokeStyle='#fff8ec'; x.lineWidth=2; x.stroke();
}
