'use strict';
const M=require('../../src/model.js');
const historical=require('../2026-12-01-zoo/results.json');
function regression(M,historical){
  function check(ok,msg){if(!ok)throw Error(msg);}
  function dec(n){return (n/100).toFixed(2);}
  // Independent exact BigInt test from eigenvalue trace and discriminant.
  function oracle(a,b,c,d,p,q){
    const A=BigInt(a)*BigInt(p),D=BigInt(d)*BigInt(p),B=BigInt(b)*BigInt(q),C=BigInt(c)*BigInt(q);
    const limit=20000n-A-D,disc=(A-D)*(A-D)+4n*B*C;
    if(limit<0n)return "Divergent";
    const diff=limit*limit-disc;
    return diff>0n?"Convergent":diff===0n?"Marginal":"Divergent";
  }
  function got(a,b,c,d,p,q){return M.classifySlider({a:dec(a),b:dec(b),c:dec(c),d:dec(d),p:dec(p),q:dec(q)});}
  const cases=[["baseline",100,100,6283],["reciprocal",100,60,8441],["internal",80,100,10033],["combined",80,60,13279],["weaker",80,90,10777]],rows=[];
  for(const [name,p,q,want] of cases){
    const counts={Convergent:0,Marginal:0,Divergent:0};let errors=0;
    for(let a=0;a<=120;a+=10)for(let d=0;d<=120;d+=10)for(let b=0;b<=90;b+=10)for(let c=0;c<=90;c+=10){
      const result=got(a,b,c,d,p,q),expected=oracle(a,b,c,d,p,q);
      errors+=Number(result!==expected);counts[result]++;
      check(M.stable(a/10,d/10,b/10,c/10,p,q)===(result==="Convergent"),"grid stability mismatch");
    }
    check(errors===0&&counts.Convergent===want&&M.sweep(p,q).stable===want,"grid regression "+name);
    rows.push({name,p,q,total:16900,counts,mismatches:errors});
  }
  let fixed=0;
  for(const x of historical.displayMismatches){
    const result=got(x.a*10,x.b*10,x.c*10,x.d*10,x.p,x.q);
    check(result===x.exact,"historical counterexample remains");
    fixed++;
  }
  check(fixed===23,"historical fixture count");
  // 0.01-resolution and domain boundary controls, not an exhaustive six-slider sweep.
  const edges=[
    [99,0,0,99,100,100,"Convergent"],[100,0,0,99,100,100,"Marginal"],[101,0,0,99,100,100,"Divergent"],
    [110,0,0,110,100,100,"Divergent"],[100,90,0,100,100,100,"Marginal"],[100,1,1,99,100,100,"Divergent"],
    [20,70,79,30,100,100,"Convergent"],[20,70,80,30,100,100,"Marginal"],[20,70,81,30,100,100,"Divergent"],
    [120,90,90,120,0,0,"Convergent"],[120,90,90,120,100,0,"Divergent"],[100,90,90,100,100,0,"Marginal"],
    [0,0,0,0,100,100,"Convergent"],[99,1,1,99,100,100,"Marginal"],[98,1,1,99,100,100,"Convergent"],
    [100,0,90,99,100,100,"Marginal"],[100,0,0,100,99,100,"Convergent"]
  ];
  for(const [a,b,c,d,p,q,want] of edges)check(got(a,b,c,d,p,q)===want&&oracle(a,b,c,d,p,q)===want,"boundary control");
  const sample={a:"0.2",b:"0.7",c:"0.8",d:"0.3",p:"1",q:"1"};
  check(M.classifySlider(sample)==="Marginal","natural slider string format");
  let rejected=0;
  for(const invalid of [{a:"-0.1"},{b:"0.91"},{c:"NaN"},{d:"1.21"},{p:"1.001"},{q:"1e0"},{a:""},{b:0.2},{p:"Infinity"},{d:" 0.1"},{q:"1.01"},{a:"9999999999999999999"}]){
    try{M.classifySlider({...sample,...invalid});}catch(e){if(e instanceof RangeError)rejected++;else throw e;}
  }
  check(rejected===12,"invalid input acceptance");
  return {schema:"PEACE-ZOO-001-R2-v1",scope:"synthetic display classifier regression; not a full Zoo or geopolitical validation",gridEvaluations:84500,gridRows:rows,gridMismatches:rows.reduce((n,x)=>n+x.mismatches,0),historicalCounterexamplesFixed:fixed,additionalBoundaryControls:edges.length,naturalStringControl:1,invalidInputsRejected:rejected,exactSweepCountsUnchanged:true};
}
module.exports=regression;
if(require.main===module)process.stdout.write(JSON.stringify(regression(M,historical),null,2)+'\n');
