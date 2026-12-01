'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const M=require('../src/model.js'),base=path.join(__dirname,'..'),read=p=>fs.readFileSync(path.join(base,p),'utf8');
const D=JSON.parse(read('data/registry.json'));const context={window:{}};vm.runInNewContext(read('data/registry.js'),context);assert.equal(JSON.stringify(context.window.PeaceData),JSON.stringify(D));
assert.equal(D.agenda.length,35);assert.equal(D.articles.length,12);assert.equal(D.sources.length,12);assert.equal(new Set(D.agenda.map(x=>x.id)).size,D.agenda.length);
for(const x of D.sources)assert.match(x.url,/^https:\/\//);
for(const [p,q,want] of [[100,100,6283],[100,60,8441],[80,100,10033],[80,60,13279],[80,90,10777]]){const r=M.sweep(p,q);assert.equal(r.total,16900);assert.equal(r.stable,want);console.log(p,q,r.stable,r.percent.toFixed(3)+'%');}
assert.equal(M.stable(10,0,0,0),false);assert.equal(M.stable(9,9,0,0),true);assert.equal(M.stable(5,5,5,5),false);assert.equal(M.stable(0,0,0,0),true);assert.ok(Math.abs(M.radius(.8,.35,.35,.8)-1.15)<1e-12);assert.deepEqual(M.trajectory(0,0,0,0,1),[[1,1],[0,0]]);
const yes={scope:true,evidence:true,independent:true,observed:true,violation:false,remedy:true};assert.equal(M.verdict(yes),'PASS');assert.equal(M.verdict({...yes,violation:true}),'FAIL');assert.equal(M.verdict({...yes,remedy:false}),'FAIL');for(const k of ['evidence','independent','observed'])assert.equal(M.verdict({...yes,[k]:false}),'UNRESOLVED');assert.equal(M.verdict({...yes,scope:false}),'NOT APPLICABLE');
const html=read('index.html');for(const id of ['agenda','lab','protocol','audit','evidence','sweep','plot','region-list','articles','checks','verdict','allocation'])assert.ok(html.includes('id="'+id+'"'),id);for(const file of ['site.css','src/model.js','src/site.js','data/registry.js','research/PAPER.md'])assert.ok(fs.existsSync(path.join(base,file)));
new vm.Script(read('src/site.js'));console.log('PASS: exact counts, boundaries, registry parity, verdicts and static site checks. No live browser or external source verification.');

// PEACE-ZOO-001-R2: exact UI classification, independent BigInt oracle and historical failures.
const regression=require('../audits/2026-12-01-zoo-r2/run.cjs');
const report=regression(M,require('../audits/2026-12-01-zoo/results.json'));
assert.deepEqual(report,require('../audits/2026-12-01-zoo-r2/results.json'));
assert.ok(read('src/site.js').includes("textContent=M.classifySlider(sliderValues)"));
assert.ok(!read('src/site.js').includes("r2<1?'Convergent'"));
console.log('PASS: exact slider classification, '+report.gridEvaluations+' grid evaluations, '+report.historicalCounterexamplesFixed+' historical counterexamples, '+report.additionalBoundaryControls+' additional boundaries, '+report.invalidInputsRejected+' invalid input rejections.');
