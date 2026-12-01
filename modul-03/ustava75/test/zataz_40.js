const {chromium}=require('playwright');
const N=+process.argv[2]||40, Q=process.argv[3]||'', BASE='http://localhost:8770/index.html';
(async()=>{const b=await chromium.launch();
const hctx=await b.newContext(); const h=await hctx.newPage(); h.on('dialog',d=>d.dismiss()); const herr=[]; h.on('pageerror',e=>herr.push(e.message));
await h.goto(BASE+'?x=1'+Q); await h.waitForSelector('text=Odkaz pre hráčov',{timeout:30000});
const join=await h.getAttribute('text=Odkaz pre hráčov','href'); console.log('join URL:',join, 'len',join.length);
const t0=Date.now(); const done=[]; const pages=[]; const perr=[];
await Promise.all(Array.from({length:N},async(_,i)=>{const ctx=await b.newContext({viewport:{width:390,height:800}});const p=await ctx.newPage(); pages.push(p);
  p.on('dialog',d=>d.dismiss()); p.on('pageerror',e=>perr.push(e.message));
  await p.goto(join); await p.fill('#nm','Student '+i); await p.locator("#app button").nth(i%5).click();
  try{ await p.waitForSelector('text=Predikcia',{timeout:120000}); done.push((Date.now()-t0)/1000);}catch(e){ done.push(null); }
}));
const ok=done.filter(x=>x!==null).sort((a,b)=>a-b);
console.log(`JOIN N=${N} connected=${ok.length} median=${ok[Math.floor(ok.length/2)]}s max=${ok.at(-1)}s`);
console.log('host:', (await h.innerText('body')).match(/\d+ hráčov[^\n]*/)[0]);
// fáza: 1 Analýza – každý odpovie na kvíz
await h.click('button:has-text("Ďalej")'); const t1=Date.now();
const r=await Promise.all(pages.map(async p=>{ try{ await p.waitForFunction(()=>!document.body.innerText.includes('Predikcia'),null,{timeout:60000}); return (Date.now()-t1)/1000;}catch(e){return null;} }));
const ok2=r.filter(x=>x!==null).sort((a,b)=>a-b); console.log(`PHASE broadcast: ${ok2.length}/${N} max=${ok2.at(-1)}s`);
// hostiteľ reload – hráči musia zostať pripojení
await h.reload(); await h.waitForTimeout(500);
await h.waitForFunction(()=>/spojenie: pripojené/.test(document.body.innerText),null,{timeout:30000});
await h.click('button:has-text("◀ Späť")'); const t2=Date.now();
const r3=await Promise.all(pages.map(async p=>{ try{ await p.waitForSelector('text=Predikcia',{timeout:60000}); return (Date.now()-t2)/1000;}catch(e){return null;} }));
const ok3=r3.filter(x=>x!==null).sort((a,b)=>a-b); console.log(`AFTER HOST RELOAD: ${ok3.length}/${N} max=${ok3.at(-1)}s`);
console.log('host errors',herr.slice(0,3),'player errors',[...new Set(perr)].slice(0,3));
await b.close();})();
