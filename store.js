// Your gallery: pictures the player adds are kept in this browser (IndexedDB) and never uploaded.
(function(){
const S=window.Store={}; let dbp=null;
function db(){ if(!dbp) dbp=new Promise((res,rej)=>{ try{ const r=indexedDB.open('puzzle-nook',1);
  r.onupgradeneeded=()=>r.result.createObjectStore('pics',{keyPath:'id'}); r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error); }catch(e){ rej(e); } }); return dbp; }
const tx=(mode,fn)=>db().then(d=>new Promise((res,rej)=>{ const t=d.transaction('pics',mode), q=fn(t.objectStore('pics')); t.oncomplete=()=>res(q&&q.result); t.onerror=()=>rej(t.error); }));
S.all=()=>tx('readonly',st=>st.getAll()).catch(()=>[]);
S.put=rec=>tx('readwrite',st=>st.put(rec));
S.del=id=>tx('readwrite',st=>st.delete(id));
// shrink a chosen picture to at most 2000px on its long side, as a JPEG
S.prepare=file=>new Promise((res,rej)=>{ const url=URL.createObjectURL(file), i=new Image();
  i.onload=()=>{ const k=Math.min(1,2000/Math.max(i.width,i.height)), c=document.createElement('canvas'); c.width=Math.round(i.width*k); c.height=Math.round(i.height*k);
    c.getContext('2d').drawImage(i,0,0,c.width,c.height); URL.revokeObjectURL(url); c.toBlob(b=>b?res(b):rej(new Error('bad')),'image/jpeg',.88); };
  i.onerror=()=>{ URL.revokeObjectURL(url); rej(new Error('bad')); }; i.src=url; });
})();
