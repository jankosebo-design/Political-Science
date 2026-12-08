// Záťažový test 40 hráčov (lokálne, režim ?t=local). Spustenie: z koreňa repozitára `python3 -m http.server 8765 --directory modul-07` a potom `node modul-07/ister/test/load40.js`.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext();const errs=[];
const H=await ctx.newPage();H.on('pageerror',e=>errs.push(e.message));H.on('dialog',d=>d.accept());
await H.goto('http://localhost:8765/ister/index.html?t=local');await H.waitForTimeout(400);const code=await H.evaluate(()=>S.code);
const TK='ABCDEFGH';const Ps=[];
for(let i=0;i<40;i++){const p=await ctx.newPage();p.on('pageerror',e=>errs.push('P'+e.message));p.on('dialog',d=>d.accept());
 await p.goto(`http://localhost:8765/ister/index.html?room=${code}&t=local&sid=x${i}`);await p.fill('#nm','Hráč '+i);await p.click(`button[onclick="join('${TK[i%8]}')"]`);Ps.push(p);}
await H.waitForTimeout(1500);console.log('joined',await H.evaluate(()=>Object.keys(S.players).length));
const t0=Date.now();
const all=async f=>Promise.all(Ps.map((p,i)=>p.evaluate(f,i)));
await H.evaluate(()=>go(1));await H.waitForTimeout(500);
await all(i=>{['q1','q2','q3','q4','q5','q6'].forEach((k,j)=>ans(k,(i+j)%3));['c1','c2','c3','c4','c5','c6'].forEach(k=>ans(k,70));});
await H.evaluate(()=>go(1));
for(const r of ['r1','r2']){await H.evaluate(()=>go(1));await all(([i,r])=>ans(r,{c:['EV','WALD','MAXIMAX','SAVAGE','LAPLACE'][i%5],s:i%3,a:.5,q:50}),[0,r]).catch(()=>{});
 await Promise.all(Ps.map((p,i)=>p.evaluate(([i,r])=>ans(r,{c:['EV','WALD','MAXIMAX','SAVAGE','LAPLACE'][i%5],s:i%3,a:.5,q:50}),[i,r])));await H.evaluate(()=>go(1));}
await H.evaluate(()=>go(1));await all(i=>ans('r3info',i%2?'buy':'leak'));await H.evaluate(()=>go(1));
await all(i=>ans('r3',{c:'EV',s:1,a:.5,q:50}));await H.evaluate(()=>go(1));
await H.evaluate(()=>go(1));await all(i=>ans('r4',{c:'EV',s:i%2,a:.5,q:60}));await H.evaluate(()=>go(1));
await H.evaluate(()=>go(1));await all(i=>ans('r5','refuse'));await H.evaluate(()=>go(1));await H.evaluate(()=>go(1));
await all(i=>ans('exit','jedna dva tri štyri päť šesť sedem osem deväť desať'));await H.waitForTimeout(1500);await H.evaluate(()=>go(1));await H.waitForTimeout(2500);
const r=await H.evaluate(()=>({n:Object.keys(S.players).length,answered:['q1','c6','r1','r2','r3info','r3','r4','r5','exit'].map(k=>[k,answered(k)]),tot:teamsInPlay().map(t=>[t,teamTotal(t)])}));
const pend=await Promise.all(Ps.map(p=>p.evaluate(()=>P.me&&P.me.score?Math.round(P.me.score.total*100)/100:null)));
console.log(JSON.stringify(r),'\nplayer scores received:',pend.filter(x=>x!=null).length,'/40','time',(Date.now()-t0)/1000,'s\nerrors',errs.slice(0,5));await b.close();})();
