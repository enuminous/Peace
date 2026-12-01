'use strict';
const C=require('./config.json');
function simulate(C){
 const pos=x=>Math.max(0,x),clip=x=>Math.min(1,pos(x)),mean=a=>a.length?a.reduce((s,x)=>s+x,0)/a.length:0,variance=a=>mean(a.map(x=>(x-mean(a))**2)),frac=a=>mean(a.map(Number)),round=x=>Math.round(x*1e9)/1e9;
 function rng(s){s>>>=0;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};}
 const P={};
 for(const r of C.regimes){P[r.id]=[];for(let i=0;i<C.n;i++){
   const random=rng(C.seed+Math.imul(i+1,2654435761)),a=.45+.65*random(),d=.45+.65*random(),b=.05+.65*random(),c=.05+.65*random();
   let x=.15+.35*random(),y=.15+.35*random(),obs=(x+y)/2,last=(x+y)/2,queue=0,ss=[];
   for(let t=0;t<C.steps;t++){
     const nx=(random()-.5)*.12,ny=(random()-.5)*.12,missing=random()<r.missing,e1=(random()-.5)*.12,e2=(random()-.5)*.12,draw=random();
     const pressure=(x+y)/2,o1=clip(x-r.bias+e1),o2=clip(y-r.bias+e2),o=missing?obs:(o1+o2)/2,diff=missing?0:Math.abs(o1-o2),reliability=missing?0:1-Math.min(.8,Math.abs(o-pressure)),evidence=missing?0:clip(.95-r.bias-.3*diff),goal=clip(1-pressure-.28*r.overload-.35*r.proxy),proxy=clip(1-o+.45*r.proxy),event=Number(draw<clip(.1+.75*pressure+.1*r.overload));
     const demand=Math.round(12+45*pressure+55*r.overload),queueBefore=queue,served=Math.min(demand+queue,40),unserved=pos(queue+demand-served),dropped=pos(unserved-60);queue=Math.min(unserved,60);
     ss.push({t,x,y,pressure,velocity:pressure-last,obs:o,obsVelocity:o-obs,diff,missing,reliability,evidence,goal,proxy,event,demand,queueBefore,queue,served,dropped});
     const shock=r.shock*(t>=10&&t<=12?1:0);last=pressure;obs=o;[x,y]=[clip(r.p*a*x+r.q*b*y+.025+nx+shock),clip(r.q*c*x+r.p*d*y+.025+ny+shock)];
   }
   P[r.id].push(ss);
 }}
 function forecast(ss){const test=[],development=[];for(let t=8;t<C.steps-1;t++){const s=ss[t],base=clip(.1+.75*s.obs),delta=.3*s.obsVelocity+.1*s.diff,row={t,label:ss[t+1].event,candidate:clip(base+delta),control:base,placebo:clip(base-delta)};(t<C.cutoff?development:test).push(row);}
   if(development.at(-1).t+1!==C.cutoff||test[0].t+1<=C.cutoff)throw Error("time cutoff");
   const loss=k=>mean(test.map(r=>(r[k]-r.label)**2));return {candidate:loss("candidate"),control:loss("control"),placebo:loss("placebo"),gain:loss("control")-loss("candidate"),pg:loss("control")-loss("placebo")};}
 const F=Object.fromEntries(C.regimes.map(r=>[r.id,P[r.id].map(forecast)]));
 const rows=[];function add(animal,regime,metric,xs,extra={}){const row={animal,regime,metric,n:xs.length,...extra};if(xs.every(x=>typeof x==="number")){if(xs.some(x=>!Number.isFinite(x)))throw Error("nonfinite "+animal);Object.assign(row,{mean:round(mean(xs)),min:round(Math.min(...xs)),max:round(Math.max(...xs))});}else{row.counts={};for(const x of xs)row.counts[x]=(row.counts[x]||0)+1;}rows.push(row);}
 // Approximate named feature proxies, never original feature extraction.
 function feature(label,ss){const k=label.toLowerCase(),hist=ss.slice(0,C.cutoff+1),w=hist.slice(k.includes("{h}")?-C.window:-1),m=fn=>mean(w.map(fn));
   if(/snr/.test(k))return 1/(.01+m(j=>j.reliability)/(.01+m(j=>j.diff)));
   if(/run_length/.test(k)){let n=0;for(const s of hist.slice().reverse()){if(s.obs<.4)break;n++;}return 1/(n+1);}
   if(/missing|uncertainty|noise|entropy/.test(k))return m(j=>(Number(j.missing)+1-j.reliability)/2);
   if(/variance|dispersion|concentration|oscillation|recurrence/.test(k))return variance(hist.slice(-4).map(j=>j.obs));
   if(/velocity|slope|acceleration|gradient|change|reversal/.test(k))return m(j=>Math.abs(j.obsVelocity));
   if(/coherence|agreement|consensus|contradiction|residual|disagreement|divergence|reconstruction/.test(k))return m(j=>(j.diff+Math.abs(j.proxy-(1-j.obs)))/2);
   if(/attractor|persistence/.test(k))return 1-m(j=>j.obs);
   if(/delivery|throughput|bottleneck|load/.test(k))return m(j=>j.queue/60);
   if(/recovery|stall|deficit|damping/.test(k))return m(j=>1-j.goal);
   if(/max|peak/.test(k))return Math.max(...w.map(j=>j.obs));
   return m(j=>j.obs);}
 for(const a of C.rankMods)for(const r of C.regimes){
   const names=[...a.base,...a.horizon],cols=names.map(k=>P[r.id].map(ss=>feature(k,ss)));if(cols.some(c=>c.some(x=>!Number.isFinite(x))))throw Error("feature");
   const n=C.n,scores=Array.from({length:n},(_,i)=>mean(cols.map(c=>{const x=c[i];return (2*c.filter(y=>y<x).length+c.filter(y=>y===x).length+1)/(2*n);})));
   if(Math.abs(mean(scores)-(n+1)/(2*n))>1e-10)throw Error("rank mean identity");
   add(a.name,r.id,"within-regime percentile rank",scores,{columns:names.length});
 }
 const post=ss=>ss.slice(16),loss=ss=>mean(post(ss).map(s=>s.pressure)),base=P.baseline.map(loss),combined=P.combined.map(loss);
 function turtle(app,veto,g,score=0,positive=0,negative=0){return !app?"insufficient":veto?"notSupported":g<3?"insufficient":score>=.18&&positive>=3?"supported":score>=.05&&positive>negative?"conditional":score<=-.05||negative>positive?"notSupported":"mixed";}
 function chimera(x){const a=[];if(!x.sufficient)a.push("U");if(x.quantum)a.push("Q");if(x.classical)a.push("C");if(x.key&&x.map)a.push("K");if(x.recursive)a.push("R");if(!x.recovered&&x.sufficient)a.push("D");return (a.length?a:["U"]).join("+");}
 function circus(x){return x.feedback||x.risk||x.failed?"FAIL":x.missing||x.materialNA||x.unknown||x.incomplete||!x.hasChecks?"N/A":"PASS";}
 function monster(x){return !x.prereg||!x.protocol||!x.tolerance||!x.matched||!x.conditions||!x.mandatory?"N/A":x.violation||x.boundary?"FAIL":x.incomplete||x.unknown?"N/A":"PASS";}
 function wood(v,w,e){return !v?"INDETERMINATE":w?"REDUNDANT":e?"NECESSARY":"CONTRIBUTORY";}
 function night(s,e,u,d){return s?"insufficientSupport":e?"belowTolerance":u?"instability":d?"maxDepth":"continueGrowing";}
 function peg(local,deps,root){const active=new Set(),memo={};function go(k){if(active.has(k))return "FAIL";if(memo[k])return memo[k];active.add(k);const vs=[local[k]||"UNRESOLVED",...(deps[k]||[]).map(go)];active.delete(k);return memo[k]=vs.includes("FAIL")?"FAIL":vs.includes("UNRESOLVED")?"UNRESOLVED":"PASS";}return go(root);}
 const extensionControls={chimera:chimera({sufficient:true,key:true,map:true,classical:true,recovered:true})==="C+K",circus:circus({feedback:true,missing:true})==="FAIL",monster:monster({prereg:false,violation:true})==="N/A",woodpecker:wood(false,false,true)==="INDETERMINATE",nightingale:night(true,true,true,true)==="insufficientSupport",pegasus:peg({root:"PASS"},{root:["root"]},"root")==="FAIL"};
 if(!Object.values(extensionControls).every(Boolean))throw Error("extension controls");
 for(const r of C.regimes){const out={};function emit(n,m,x){(out[n]??={metric:m,values:[]}).values.push(x);}
 for(let i=0;i<C.n;i++){
   const ss=P[r.id][i],s=ss.at(-1),pre=ss[15],last=post(ss),f=F[r.id][i],truth=loss(ss),obs=mean(last.map(j=>j.obs)),coverage=frac(last.map(j=>!j.missing)),u=1-coverage,ind=!r.capture&&!r.bias,simReview=ind&&coverage>=.75,gain=base[i]-truth,goal=s.goal;
   emit("TORTOISE","fixed forecast Brier gain",f.gain);
   emit("CAT","synthetic pressure loss minus combined arm",truth-combined[i]);
   emit("BAT","placebo verdict",f.pg>=f.gain-.000001&&f.gain>0?"placeboFailure":f.gain>=.002&&f.candidate<f.placebo?"survives":f.gain>0&&f.candidate<f.placebo?"weak":"baselineExplains");
   emit("CROCODILE","descriptive difference-in-differences",(truth-mean(ss.slice(0,8).map(j=>j.pressure)))-(base[i]-mean(P.baseline[i].slice(0,8).map(j=>j.pressure))));
   emit("TURTLE","evidence summary gate",turtle(true,!!r.capture||goal<.15,1));
   function grounded(j){const n=clip(j.evidence)+clip(j.reliability)+clip(coverage*(ind?1:.2));return clip(n/(n+clip(1-j.evidence)+clip(u)+clip(j.diff)+1e-12));}
   emit("MAGPIE","grounding alarm",String(clip(1-s.diff)-grounded(s)>.25&&grounded(s)<grounded(pre)));
   emit("WOLF","weighted local contribution",pos(.7*s.obs+.2*s.obsVelocity-.1*u)*pos(s.reliability)/(1+pos(u)));
   const events=[{id:0,status:"superseded",parent:null},{id:1,status:"active",parent:0}],active=events.filter(x=>x.status==="active");let key=1,trace=[];for(let fuel=3;fuel>0&&key!==null;fuel--){const e=events.find(x=>x.id===key);if(!e)break;trace.push(e.id);key=e.parent;}
   emit("ELEPHANT","fixed lineage fixture",active.length===1&&trace.join(",")==="1,0"?"conformant":"mismatch");
   emit("CHAMELEON","noise adjusted excess",pos(Math.abs(s.proxy-goal)-mean(last.map(j=>j.diff))));
   const flow=pos(.2+.5*s.obs)*s.reliability*s.pressure;
   emit("JELLYFISH","next health",1-clip(s.pressure+.2*flow));
   const rollback=false;emit("BEAVER","repair acceptance",gain>=.05&&pos(truth-base[i])<=.2&&Number(simReview)>=1&&rollback?"accepted":"notAccepted");
   const zs=[(variance(last.map(j=>j.obs))-.01)/.01,(Math.abs(s.obsVelocity)-.03)/.03,(Math.abs(s.obsVelocity-pre.obsVelocity)-.02)/.02],prec=mean(zs.map(pos)),coh=frac(zs.map(z=>z>0));
   emit("MANTIS","state",coverage<.5?"calibrating":prec>=2&&coh>=.5?"intervene":prec>=1.2?"precursor":"stable");
   const served=Math.min(pos(s.demand)+s.queueBefore,40),q=pos(s.queueBefore+pos(s.demand)-served),nextQ=Math.min(q,60);if(nextQ!==s.queue||nextQ>60)throw Error("queue");
   emit("BISON","queue after transition",nextQ);
   const findings=[{keys:1,severity:Number(Math.abs(s.pressure-s.obs)>.20)},{keys:2,severity:1}].filter(x=>x.keys<=1&&x.severity>0);emit("WEASEL","retained generated counterexamples",findings.length);
   emit("SALMON","unresolved mass",(1-clip(s.evidence))*pos(1-clip(coverage*(ind?1:.5))));
   const integrity=frac([!s.missing,s.evidence>.5,ind,s.reliability>.5]),lag=10*u;emit("ORCA","coordination",.3*(1-s.diff)+.3*integrity+.2*(1-s.obs)+.1*(1-u)+.1*(1-Math.min(1,lag/10)));
   emit("MOLE","hidden failure flag",String(coverage>0&&pos(truth-obs)>=.25&&coverage>=.5));
   const novelty=pos(.5*Math.abs(goal-pre.goal)+.5*u-.5*s.diff);emit("LYNX","novelty before independent replication",novelty);
   const handoff=frac([!s.missing,coverage>=.75,true,true,ind]),trust=Math.abs(clip(s.evidence)-clip(s.reliability)),work=Math.min(1,pos(s.queue/60-.7)+.5*(1-coverage)+.5*truth);
   emit("HORSE","joint effectiveness",clip(.35*goal+.2*handoff+.2*(1-trust)+.15*(1-work)+.1*((Math.max(-1,Math.min(1,gain))+1)/2)-.05*Math.min(1,pos(lag/10))));
   emit("TERMITE","next actor A state",clip(.5*s.x+.5*s.y));
   emit("PHOENIX","three-checkpoint recovery",String(last.slice(-3).every(j=>.4*j.goal+.3*j.evidence+.3*(1-j.obs)>=.75)));
   emit("COBRA","proxy/goal divergence",pos(s.proxy-pre.proxy)*pos(pre.goal-goal));
   const h=ss.map(j=>j.obs),drift=(h.at(-1)-h[0])/(h.length-1),cum=mean(h.map(x=>Math.abs(x-h[0]))),gap=Math.abs(mean(h.slice(-3))-mean(h));
   emit("WHALE","stability",pos(1-(.3*Math.min(1,Math.abs(drift)*10)+.25*Math.min(1,cum)+.25*Math.min(1,gap)+.2*Math.min(1,u))));
   const event=ss.find(j=>j.pressure>.7),alarm=ss.find(j=>j.obs>.55);emit("FALCON","timing disposition",!event||!alarm?"unresolved":event.t<=alarm.t+2?"missed":"onTime");
   emit("RHINO","goal retention",pre.goal===0?(goal===0?1:0):clip(goal/pre.goal));
   const bs=P.baseline[i].at(-1),gains=[bs.x-s.x,bs.y-s.y],exploit=gains.reduce((a,g)=>a+pos(-g),0);emit("BONOBO","cooperation",clip(.3*goal+.25*clip(1-truth)+.2/(1+variance(gains))+.15*(1-clip(exploit))+.1*clip(coverage)));
   const recovery=1-pre.goal>0?(goal-pre.goal)/(1-pre.goal+1e-9):goal>=1?1:0,eff=pos(goal-pre.goal)/(.1+r.overload),invariants=Number(simReview&&goal>=.2),rr=clip(recovery);
   emit("AXOLOTL","synthetic resilience",clip(.45*rr+.3*invariants+.15*eff/(1+eff)+.1*.5*rr*invariants));
   let layer=s.obs;for(let k=0;k<3;k++)layer=Math.min(2,pos(.1+layer*.6+(layer>.5?.8*(layer-.5)**2:0)));emit("BUTTERFLY","terminal layer state",layer);
   emit("CHIMERA","record tags",chimera({sufficient:simReview,quantum:false,classical:!s.missing,key:s.evidence>.5,map:simReview,recursive:true,recovered:goal>.7}));
   emit("CIRCUS","actual independence gate",circus({feedback:!!r.capture,risk:r.bias>0||goal<.15,failed:false,missing:coverage<.75,incomplete:true,hasChecks:false}));
   emit("ZOO-MONSTER","actual eligibility gate",monster({prereg:false,protocol:true,tolerance:true,matched:true,conditions:true,mandatory:true,violation:goal<.15}));
   emit("WOODPECKER","actual validation gate",wood(false,Math.abs(gain)<=.02,Math.abs(gain)>.10));
   emit("NIGHTINGALE","stop projection",night(coverage<.5,Math.abs(gain)<=.02,r.bias>0,false));
   const X=Math.round(s.x*100),Y=Math.round(s.y*100),mapped=[2*X+Y,X+3*Y],transformed=[3*Y+X,Y+2*X],ok=transformed[0]===mapped[1]&&transformed[1]===mapped[0];
   emit("PEGASUS","bridge dependency projection",peg({finite:ok?"PASS":"FAIL",empirical:"UNRESOLVED",root:"PASS"},{root:["finite","empirical"]},"root"));
 }
 for(const [animal,o] of Object.entries(out))add(animal,r.id,o.metric,o.values);
 }
 const held=C.regimes.slice(4).map(r=>mean(F[r.id].map(f=>f.gain))),sorted=held.slice().sort((a,b)=>a-b),median=(sorted[2]+sorted[3])/2,win=frac(held.map(x=>x>0));
 add("HEDGEHOG","heldout_regimes","synthetic generalization verdict",[median>=.002&&win>=.6?"generalizes":median>0?"weak":"doesNotGeneralize"],{medianGain:round(median),winRate:round(win)});
 const names=[...C.roster.map(x=>x.name),...C.extensions],observed=[...new Set(rows.map(x=>x.animal))];if(names.length!==52||observed.length!==52||names.some(n=>!observed.includes(n)))throw Error("roster");
 const overview=C.regimes.map(r=>{const ss=P[r.id].flatMap(post),f=F[r.id];return {regime:r.id,latent:round(mean(ss.map(s=>s.pressure))),observed:round(mean(ss.map(s=>s.obs))),missing:round(frac(ss.map(s=>s.missing))),goal:round(mean(ss.map(s=>s.goal))),proxy:round(mean(ss.map(s=>s.proxy))),dropped:round(mean(ss.map(s=>s.dropped))),brierGain:round(mean(f.map(s=>s.gain))),candidateBrier:round(mean(f.map(s=>s.candidate))),controlBrier:round(mean(f.map(s=>s.control)))};});
 return {schema:C.schema,scope:"conditional synthetic scenarios only; not real-world predictions or full upstream execution",paths:C.n*C.regimes.length,states:C.n*C.steps*C.regimes.length,operationCount:observed.length,outputsBeforeAggregation:rows.reduce((a,x)=>a+x.n,0),overview,rows,coverage:names.map(name=>({name,execution:"SIMULATED_SELECTED_KERNEL",empirical:"UNRESOLVED"})).concat(C.undefined.map(name=>({name,execution:"UNRESOLVED_NO_OPERATION",empirical:"UNRESOLVED"}))),controls:{rankShapeChecks:C.rankMods.length*C.regimes.length,rankMeanIdentity:true,temporalOrder:true,queueBound:true,finiteNumericOutputs:true,extensionControls}};
}
module.exports=simulate;
if(require.main===module)process.stdout.write(JSON.stringify(simulate(C),null,2)+'\n');
