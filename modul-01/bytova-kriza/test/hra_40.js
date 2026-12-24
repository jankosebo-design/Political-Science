// 40 hráčov v jednom prehliadači (BroadcastChannel), celá hra; parametre: súbor, scenár (lead|clean|none)
const {chromium}=require('playwright'); const f='file://'+process.argv[2], sc=process.argv[3]||'lead', shots=process.argv[4];
(async()=>{ const b=await chromium.launch(); const c=await b.newContext({viewport:{width:1280,height:800}}); const errs=[];
 const H=await c.newPage(); H.on('pageerror',e=>errs.push('H '+e.message)); H.on('dialog',d=>d.accept()); await H.goto(f+'?host=TEST&t=local');
 const T='MDNBS', P=[]; for(let i=0;i<40;i++){ const p=await c.newPage(); p.on('pageerror',e=>errs.push('P '+e.message)); p.on('dialog',d=>{errs.push('dlg '+d.message());d.accept();}); await p.goto(f+'?room=TEST&t=local&sid=x'+i); await p.fill('#nm','Študent Číslo'+i); await p.evaluate(t=>join(t),T[i%5]); P.push(p); }
 await H.waitForFunction(()=>Object.keys(__g.state().players).length===40);
 const w=()=>H.waitForTimeout(350); const go=async()=>{ await H.evaluate(()=>go(1)); await w(); }; const all=f=>Promise.all(P.map(f));
 const shot=async n=>{ if(shots){ await H.waitForTimeout(400); await H.screenshot({path:`${shots}/h_${n}.png`,fullPage:true}); await P[0].setViewportSize({width:390,height:844}); await P[0].screenshot({path:`${shots}/p_${n}.png`,fullPage:true}); } };
 await shot('lobby'); await go(); await all((p,i)=>p.evaluate(i=>STM.forEach((s,j)=>ans(s[0],(i%4===0&&j<3)?'policy':s[2])),i)); await w(); await shot('ppp'); await go(); await shot('ppprev');
 await go(); await all((p,i)=>p.evaluate(i=>{P.x=i%3?'ACD':'BCD';sendX();},i)); await w(); await shot('exp'); await go();
 await all((p)=>p.evaluate(()=>ans('v0',calc({b:'ACD'}).u[P.me.team]>0?'yes':'no'))); await w(); await shot('role'); await go(); await shot('rolerev'); await go();
 const prop=sc==='lead'?{b:'ACD',k:'S',u:true}:{b:'CDE',k:'M',u:false};
 if(sc!=='none') await P[0].evaluate(q=>{P.d=q;sendProp();draw();},prop); await P[1].evaluate(()=>{P.d={b:'CF',k:null,u:false};sendProp();}); 
 await P[2].evaluate(()=>ans('rep',true)); await all((p,i)=>i%5===0?p.evaluate(()=>ans('disc','no')):0); await w(); 
 const bad=await P[3].evaluate(()=>{T.sendHost({t:'ans',pid:P.pid,k:'prop',v:{b:'ABE',k:'S',u:false}});T.sendHost({t:'ans',pid:P.pid,k:'disc',v:'yes'});return validProp({b:'ABE',k:'S',u:false});}); await w();
 await shot('nego'); await go(); await all(p=>p.evaluate(()=>Object.keys(P.s.props).forEach(k=>ans('w_'+k,calc(P.s.props[k]).u[P.me.team]>0?'yes':'no')))); await w(); await shot('vote'); await go(); await shot('voterev'); await go();
 await all((p,i)=>p.evaluate(i=>{ans('e0',i%2);ans('e1',2);},i)); await w(); await shot('evid'); await go(); await shot('evidrev'); await go(); await H.waitForTimeout(shots?17000:100); await shot('water'); await go();
 await all((p,i)=>i%10===9?0:p.evaluate(()=>ans('exit','Najlepšia policy neprejde, ak v politics chýba väčšina strán, ktoré z nej niečo majú.'))); await w(); await go(); await shot('end');
 const s=await H.evaluate(()=>({win:__g.state().res,prop:__g.state().props,csv:__g.csvText().split('\n').slice(0,12),n:__g.csvText().split('\n').length-1}));
 await P[7].reload(); await P[7].waitForFunction(()=>P.me&&P.me.score); console.log(sc,JSON.stringify(s,null,1),'neplatný návrh platný?',bad,'chyby:',errs); await b.close(); })().catch(e=>{console.error(e);process.exit(1)});
