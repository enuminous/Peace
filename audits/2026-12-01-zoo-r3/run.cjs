'use strict';
const {execFileSync}=require('node:child_process');
const {createHash}=require('node:crypto');
const vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'../..'),target='834c088d035efe135440ece5e4ed6ba34fd1236c',legacy='425762e3f50daf6bde3c147b614b770474be9ad5';
function read(ref,file,want){const bytes=execFileSync('git',['show',ref+':'+file],{cwd:root,maxBuffer:10*1024*1024});const sha=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');if(sha!==want)throw Error('blob mismatch '+file);return bytes.toString('utf8');}
function load(code,req){const m={exports:{}};vm.runInThisContext('(function(module,require){'+code+'\n})')(m,req);return m.exports;}
const M=load(read(target,'src/model.js','a26cbc2c0f61aa4dc70fc7f9c09c575abcb3ff80')),old=load(read(legacy,'src/model.js','bf83d12268dfcf1f95bbf8fd6a73f2001124b4ec')),site=read(target,'src/site.js','461f4986cd342081e3013401080f8280baf4f6d0');
const historic=JSON.parse(read(target,'audits/2026-12-01-zoo/results.json','63710e3181611c1f76efb408c36486a656584137'));
const r2Expected=JSON.parse(read(target,'audits/2026-12-01-zoo-r2/results.json','6bc955b026bc05d4299353e2fea89267edfe83fb'));
const req=x=>{if(x==='../../src/model.js')return M;if(x==='../2026-12-01-zoo/results.json')return historic;throw Error('unexpected import');};
const regression=load(read(target,'audits/2026-12-01-zoo-r2/run.cjs','9a49c7f0150ee3c0eeef47391656e3328673c24d'),req);
function run(M,old,siteText,historical,r2Result,r2Expected){
  const assert=(ok,msg)=>{if(!ok)throw Error(msg);};
  assert(JSON.stringify(r2Result)===JSON.stringify(r2Expected),"R2 replay differs");
  assert(siteText.includes("textContent=M.classifySlider(sliderValues)")&&!siteText.includes("r2<1?'Convergent'"),"UI source wiring");
  const dec=n=>(n/100).toFixed(2);
  function oracle(a,b,c,d,p,q){
    const A=BigInt(a)*BigInt(p),D=BigInt(d)*BigInt(p),B=BigInt(b)*BigInt(q),C=BigInt(c)*BigInt(q);
    const limit=20000n-A-D,disc=(A-D)*(A-D)+4n*B*C;
    if(limit<0n)return "Divergent";
    const diff=limit*limit-disc;
    return diff>0n?"Convergent":diff===0n?"Marginal":"Divergent";
  }
  function got(a,b,c,d,p,q){return M.classifySlider({a:dec(a),b:dec(b),c:dec(c),d:dec(d),p:dec(p),q:dec(q)});}
  // Direct, bounded transcriptions of the same four pinned Zoo operations used in R1.
  const cat=(ablated,full)=>ablated-full;
  const weasel=(budget,findings)=>findings.filter(f=>f.changedKeys<=budget&&f.severity>0);
  function turtle(x){if(!x.anyApplicable)return "insufficient";if(x.vetoes)return "notSupported";if(x.groups<3)return "insufficient";if(x.invariantScore>=.18&&x.positiveGroups>=3)return "supported";if(x.invariantScore>=.05&&x.positiveGroups>x.negativeGroups)return "conditional";if(x.invariantScore<=-.05||x.negativeGroups>x.positiveGroups)return "notSupported";return "mixed";}
  const rhino=(baseline,after)=>baseline===0?(after===0?1:0):Math.max(0,Math.min(1,after/baseline));
  const cases=[["baseline",100,100,6283],["reciprocal",100,60,8441],["internal",80,100,10033],["combined",80,60,13279],["weaker",80,90,10777]];
  let oldFindings=[],newFindings=[],rows=[],anchorCount=0;
  for(const [name,p,q,want] of cases){
    let stable=0,marginal=0,oldErrors=0,newErrors=0;
    for(let a=0;a<=120;a+=10)for(let d=0;d<=120;d+=10)for(let b=0;b<=90;b+=10)for(let c=0;c<=90;c+=10){
      const exact=oracle(a,b,c,d,p,q),corrected=got(a,b,c,d,p,q),rho=old.radius(a/100*(p/100),b/100*(q/100),c/100*(q/100),d/100*(p/100)),legacy=rho<1?"Convergent":rho>1?"Divergent":"Marginal";
      const changedKeys=[a,d,b,c].filter((v,i)=>v!==[20,30,70,70][i]).length;
      if(name==="baseline"&&changedKeys<=1)anchorCount++;
      if(legacy!==exact){oldErrors++;oldFindings.push({name,a,d,b,c,p,q,exact,actual:legacy,changedKeys,severity:1,cost:changedKeys,reproducibility:1});}
      if(corrected!==exact){newErrors++;newFindings.push({name,a,d,b,c,p,q,exact,actual:corrected,changedKeys,severity:1,cost:changedKeys,reproducibility:1});}
      stable+=Number(corrected==="Convergent");marginal+=Number(corrected==="Marginal");
      assert(M.stable(a/10,d/10,b/10,c/10,p,q)===(exact==="Convergent"),"stable disagreement");
    }
    assert(stable===want&&M.sweep(p,q).stable===want,"stable count");
    rows.push({name,p,q,stable,marginal,divergent:16900-stable-marginal,total:16900,oldErrors,newErrors});
  }
  const historicKeys=historical.displayMismatches.map(x=>[x.name,x.a*10,x.d*10,x.b*10,x.c*10,x.p,x.q,x.exact,x.displayed].join(":")).sort();
  const controlKeys=oldFindings.map(x=>[x.name,x.a,x.d,x.b,x.c,x.p,x.q,x.exact,x.actual].join(":")).sort();
  assert(JSON.stringify(historicKeys)===JSON.stringify(controlKeys),"negative control mismatch with historical record");
  const oldRetained=weasel(1,oldFindings.filter(x=>x.name==="baseline"&&x.actual==="Convergent"&&x.exact!=="Convergent"));
  const newRetained=weasel(1,newFindings.filter(x=>x.name==="baseline"&&x.actual==="Convergent"&&x.exact!=="Convergent"));
  const full=16900-13279,ablateR=16900-10033,ablateI=16900-8441;
  const catOutput={fullLoss:full,removeReciprocalLoss:ablateR,removeInternalLoss:ablateI,removeReciprocalPenalty:cat(ablateR,full),removeInternalPenalty:cat(ablateI,full)};
  const oldTurtle=turtle({anyApplicable:true,vetoes:oldFindings.length>0,groups:1,positiveGroups:0,negativeGroups:0,invariantScore:0});
  const newTurtle=turtle({anyApplicable:true,vetoes:newFindings.length>0,groups:1,positiveGroups:0,negativeGroups:0,invariantScore:0});
  let gateErrors=0,gateCases=0;
  for(let n=0;n<64;n++){const keys=["scope","evidence","independent","observed","violation","remedy"];const x=Object.fromEntries(keys.map((k,i)=>[k,Boolean(n&(1<<i))]));const expected=!x.scope?"NOT APPLICABLE":!(x.evidence&&x.independent&&x.observed)?"UNRESOLVED":x.violation||!x.remedy?"FAIL":"PASS";gateCases++;gateErrors+=Number(M.verdict(x)!==expected);}
  return {schema:"PEACE-ZOO-001-R3-v1",scope:"same four bounded Zoo kernel transcriptions; actual pinned Peace models; synthetic only",gridEvaluationsPerRevision:84500,rows,legacyNegativeControl:{mismatches:oldFindings.length,falseConvergent:oldFindings.filter(x=>x.actual==="Convergent").length,matchesHistoricalRecord:true},corrected:{mismatches:newFindings.length,findings:newFindings},cat:catOutput,weasel:{anchor:[20,30,70,70],units:"hundredths, order a,d,b,c",budget:1,anchorNeighborhoodCases:anchorCount,legacyRetained:oldRetained,correctedRetained:newRetained},turtle:{legacy:oldTurtle,corrected:newTurtle,groups:1,minimumGroups:3,scorePlaceholderNotEvaluated:true},rhino:{baseline:13279,after:10777,retention:rhino(13279,10777),acceptance:"UNRESOLVED"},booleanGate:{cases:gateCases,errors:gateErrors},r2Replay:r2Result};
}
process.stdout.write(JSON.stringify(run(M,old,site,historic,regression(M,historic),r2Expected),null,2)+'\n');
