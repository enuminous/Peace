'use strict';
// Frozen replay against the actual Peace source, not a rewritten model.
// Requires a Git checkout with the audited commit and Node.js 22+.
const {execFileSync}=require('node:child_process');
const {createHash}=require('node:crypto');
const vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'../..'),target='425762e3f50daf6bde3c147b614b770474be9ad5';
function readFrozen(file,want){
 const bytes=execFileSync('git',['show',target+':'+file],{cwd:root});
 const sha=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
 if(sha!==want)throw Error('blob mismatch: '+file);
 return bytes.toString('utf8');
}
const model=readFrozen('src/model.js','bf83d12268dfcf1f95bbf8fd6a73f2001124b4ec');
const site=readFrozen('src/site.js','d70b28c9545174624d2b28c1c1760309054694e2');
if(!site.includes("r2<1?'Convergent':r2>1?'Divergent':'Marginal'"))throw Error('display predicate changed');
const sandbox={module:{exports:{}}};
vm.runInNewContext(model,sandbox,{filename:'pinned-peace-model.js',timeout:1000});
function run(M){
  const assert=(condition,msg)=>{if(!condition)throw Error(msg);};
  // CAT exactPenalty, WEASEL admissible/retain, TURTLE run, RHINO retention:
  // direct narrow JavaScript transcriptions of the pinned Lean definitions, not Lean execution.
  const cat=(ablated,full)=>ablated-full;
  const weasel=(budget,findings)=>findings.filter(f=>f.changedKeys<=budget&&f.severity>0);
  function turtle(x){if(!x.anyApplicable)return "insufficient";if(x.vetoes)return "notSupported";if(x.groups<3)return "insufficient";if(x.invariantScore>=.18&&x.positiveGroups>=3)return "supported";if(x.invariantScore>=.05&&x.positiveGroups>x.negativeGroups)return "conditional";if(x.invariantScore<=-.05||x.negativeGroups>x.positiveGroups)return "notSupported";return "mixed";}
  const rhino=(baseline,after)=>baseline===0?(after===0?1:0):Math.max(0,Math.min(1,after/baseline));
  const cases=[["baseline",100,100,6283],["reciprocal",100,60,8441],["internal",80,100,10033],["combined",80,60,13279],["weaker",80,90,10777]];
  const rows=[];let mismatches=[],oneKey=[];
  for(const [name,p,q,expected] of cases){
    let stableCount=0,wrong=0,falseConvergent=0;
    for(let a=0;a<13;a++)for(let d=0;d<13;d++)for(let b=0;b<10;b++)for(let c=0;c<10;c++){
      const A=a*p,D=d*p,B=b*q,C=c*q,det=(1000-A)*(1000-D)-B*C;
      const exact=A<1000&&D<1000&&det>0?"Convergent":A<=1000&&D<=1000&&det===0?"Marginal":"Divergent";
      const isStable=M.stable(a,d,b,c,p,q);
      assert(isStable===(exact==="Convergent"),"exact classification mismatch");
      stableCount+=Number(isStable);
      const rho=M.radius(a/10*(p/100),b/10*(q/100),c/10*(q/100),d/10*(p/100));
      const displayed=rho<1?"Convergent":rho>1?"Divergent":"Marginal";
      if(displayed!==exact){
        wrong++;falseConvergent+=Number(displayed==="Convergent"&&exact!=="Convergent");
        const item={name,a,d,b,c,p,q,exact,displayed,rho};mismatches.push(item);
        const changedKeys=[a,d,b,c].filter((v,i)=>v!==[2,3,7,7][i]).length;
        if(name==="baseline"&&displayed==="Convergent"&&exact!=="Convergent")oneKey.push({...item,changedKeys,severity:1,cost:changedKeys,reproducibility:1});
      }
    }
    assert(stableCount===expected&&M.sweep(p,q).stable===expected,"sweep count");
    rows.push({name,p,q,stable:stableCount,total:16900,labelMismatches:wrong,falseConvergent});
  }
  const fullLoss=16900-13279,removeReciprocalLoss=16900-10033,removeInternalLoss=16900-8441;
  const catResults={lossDefinition:"unstable or marginal grid count, not prediction error",fullLoss,removeReciprocalLoss,removeInternalLoss,removeReciprocalPenalty:cat(removeReciprocalLoss,fullLoss),removeInternalPenalty:cat(removeInternalLoss,fullLoss)};
  const retained=weasel(1,oneKey);
  const t=turtle({anyApplicable:true,vetoes:mismatches.length>0,groups:1,positiveGroups:0,negativeGroups:0,invariantScore:0});
  const r=rhino(13279,10777);
  assert(mismatches.length===23&&rows.reduce((s,x)=>s+x.falseConvergent,0)===12,"boundary counts");
  assert(retained.length===2&&catResults.removeReciprocalPenalty===3246&&catResults.removeInternalPenalty===4838&&t==="notSupported","adapter outputs");
  let gateCases=0;const gateErrors=[];
  for(let n=0;n<64;n++){const keys=["scope","evidence","independent","observed","violation","remedy"];const x=Object.fromEntries(keys.map((k,i)=>[k,Boolean(n&(1<<i))]));const expected=!x.scope?"NOT APPLICABLE":!(x.evidence&&x.independent&&x.observed)?"UNRESOLVED":x.violation||!x.remedy?"FAIL":"PASS";const got=M.verdict(x);gateCases++;if(got!==expected)gateErrors.push({x,got,expected});}
  assert(gateErrors.length===0,"boolean gate");
  return {schema:"PEACE-ZOO-001-v1",scope:"synthetic, fixed grid, source-level replay; no real-world or Lean execution",rows,totalEvaluations:84500,displayMismatches:mismatches,cat:catResults,weasel:{anchor:[2,3,7,7],budget:1,retained},turtle:{verdict:t,evidenceGroups:1,veto:true,scorePlaceholderNotEvaluated:true},rhino:{baseline:13279,after:10777,retention:r,interpretation:"descriptive only; no validated resilience criterion"},booleanGate:{cases:gateCases,errors:gateErrors}};
}
process.stdout.write(JSON.stringify(run(sandbox.module.exports),null,2)+'\n');
