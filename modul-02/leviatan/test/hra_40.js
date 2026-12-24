// 40 simulovaných hráčov, lokálny režim. node hra_40.js súbor.html počet [priečinok na snímky]
const {chromium}=require('playwright'); const f='file://'+require('path').resolve(process.argv[2]), N=+process.argv[3]||40, shots=process.argv[4];
(async()=>{ const b=await chromium.launch(), c=await b.newContext({viewport:{width:1280,height:800}}), errs=[]; const H=await c.newPage(); H.on('pageerror',e=>errs.push('H '+e.message)); H.on('dialog',d=>d.accept()); await H.goto(f+'?host=TEST&t=local');
 const P=[]; for(let i=0;i<N;i++){ const p=await c.newPage(); p.on('pageerror',e=>errs.push('P '+e.message)); await p.goto(f+'?room=TEST&t=local&sid=x'+i); await p.fill('#nm','Študent Číslo'+i); await p.evaluate(()=>join(null)); P.push(p); }
 await H.waitForFunction(n=>Object.keys(__g.state().players).length===n,N); const w=(t=350)=>H.waitForTimeout(t), all=f=>Promise.all(P.map(f)); const phases=await H.evaluate(()=>PHASES.map(p=>p.id));
 const shot=async n=>{ if(shots){ await w(500); await H.screenshot({path:`${shots}/h_${n}.png`}); for(const q of [0,1]){ await P[q].setViewportSize({width:390,height:844}); await P[q].screenshot({path:`${shots}/p${q}_${n}.png`,fullPage:true}); } } };
 for(const ph of phases.slice(1)){ await H.evaluate(()=>go(1)); await w();
  if(['r1','r2','r3','st1','st2','ru1','ru2'].includes(ph)) await all((p,i)=>i===5?0:p.evaluate(([ph,i])=>{ ans(ph,ph[0]==='r'&&ph[1]!=='u'?(i%3?3:0):(i%7?8:0)); if(P.me.ruler) ans('take_'+ph,ph==='ru1'?60:20); },[ph,i]));
  if(ph==='ru2') await P[2].evaluate(()=>ans('take_ru2',90));
  if(ph==='calc') await all((p,i)=>p.evaluate(i=>{ans('q0',1);ans('q1',i%2?2:0)},i)); if(ph==='pow') await all(p=>p.evaluate(()=>PQ.forEach(q=>ans(q.k,q.r))));
  if(ph==='order'){ await shot('order0'); await all((p,i)=>p.evaluate(async i=>{ const c=t=>[...document.querySelectorAll('button')].find(b=>b.textContent.includes(t)).click(); if(i%4===0){ for(let j=0;j<4;j++){ c('Nechcem'); await new Promise(r=>setTimeout(r,150)); } } else if(i%4===1){ c('Nechcem'); await new Promise(r=>setTimeout(r,150)); c('Obyvateľ 2'); } else c('Obyvateľ 1'); },i)); }
  if(ph==='exit') await all((p,i)=>i%10===9?0:p.evaluate(()=>ans('exit','Štát má autoritu a legitimitu, gang má iba moc, lebo ho nikto neuznáva dobrovoľne.')));
  await w(); if(ph==='reveal'&&shots) await w(24000); await shot(ph); }
 const s=await H.evaluate(()=>{ const s=__g.state(); return {mesta:Object.values(s.g).map(x=>x.length),take:Object.values(s.res.ru2.c).map(x=>x.take),ord:pl().map(p=>p.ans.ord.done).reduce((o,x)=>(o[x]=(o[x]||0)+1,o),{}),body:pe().map(([id,p])=>+total(G.score(p,id)).toFixed(2)),csv:__g.csvText().split('\n').slice(0,3)}; });
 await P[1].reload(); await P[1].waitForFunction(()=>P.me&&P.me.score); console.log(JSON.stringify(s),'chyby:',errs); await b.close(); })().catch(e=>{console.error(e);process.exit(1)});
