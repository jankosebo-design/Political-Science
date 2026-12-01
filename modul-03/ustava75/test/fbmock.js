// Minimálna napodobenina Firebase RTDB REST (GET stream, PUT, POST, PATCH, CORS) na lokálny test
const http=require('http'); const db={}; const subs=[]; let n=0; let reqs=0;
const get=p=>p.reduce((o,k)=>o&&o[k]!==undefined?o[k]:null,db);
const set=(p,v)=>{ if(!p.length) return; let o=db; for(const k of p.slice(0,-1)){ o[k]=o[k]&&typeof o[k]==='object'?o[k]:{}; o=o[k]; } if(v===null) delete o[p.at(-1)]; else o[p.at(-1)]=v; };
const notify=(p,v,ev='put')=>{ for(const s of subs){ const sp=s.p; const pj=p.join('/'), sj=sp.join('/');
  if(pj===sj||pj.startsWith(sj+'/')){ const rel='/'+p.slice(sp.length).join('/'); s.res.write(`event: ${ev}\ndata: ${JSON.stringify({path:rel==='/'?'/':rel,data:v})}\n\n`); }
  else if(sj.startsWith(pj+'/')){ s.res.write(`event: put\ndata: ${JSON.stringify({path:'/',data:get(sp)})}\n\n`); } } };
http.createServer((q,r)=>{ reqs++;
  r.setHeader('Access-Control-Allow-Origin','*'); r.setHeader('Access-Control-Allow-Methods','GET,PUT,POST,PATCH,DELETE'); r.setHeader('Access-Control-Allow-Headers','*');
  if(q.method==='OPTIONS'){ r.end(); return; }
  const p=new URL(q.url,'http://x').pathname.replace(/\.json$/,'').split('/').filter(Boolean);
  let body=''; q.on('data',c=>body+=c); q.on('end',()=>{
    if(q.method==='GET' && (q.headers.accept||'').includes('text/event-stream')){
      r.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-cache'});
      r.write(`event: put\ndata: ${JSON.stringify({path:'/',data:get(p)})}\n\n`); const s={p,res:r}; subs.push(s);
      r.on('close',()=>subs.splice(subs.indexOf(s),1)); return; }
    const v=body?JSON.parse(body):null;
    if(q.method==='PUT'){ set(p,v); notify(p,v); r.end(JSON.stringify(v)); }
    else if(q.method==='POST'){ const k='-N'+String(Date.now()).padStart(14,'0')+String(n++).padStart(6,'0'); set([...p,k],v); notify([...p,k],v); r.end(JSON.stringify({name:k})); }
    else if(q.method==='PATCH'){ for(const [k,x] of Object.entries(v)) set([...p,k],x); notify(p,v,'patch'); r.end('{}'); }
    else { r.end(JSON.stringify(get(p))); }
  }); }).listen(8899,'127.0.0.1',()=>console.log('fb mock up'));
setInterval(()=>{ if(reqs) console.log('reqs',reqs); },10000);
