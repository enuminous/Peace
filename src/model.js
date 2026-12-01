/* PEACE-SIM-001-R1: synthetic, nonnegative linear model. */
(function(root){'use strict';
function stable(a,d,b,c,p=100,q=100){const A=a*p,D=d*p,B=b*q,C=c*q;return A<1000&&D<1000&&(1000-A)*(1000-D)>B*C;}
function sweep(p=100,q=100){let count=0;for(let a=0;a<13;a++)for(let d=0;d<13;d++)for(let b=0;b<10;b++)for(let c=0;c<10;c++)count+=Number(stable(a,d,b,c,p,q));return {stable:count,total:16900,percent:100*count/16900};}
function radius(a,b,c,d){return (a+d+Math.sqrt((a-d)**2+4*b*c))/2;}
function trajectory(a,b,c,d,steps=20){let x=1,y=1,out=[[x,y]];for(let t=0;t<steps;t++){[x,y]=[a*x+b*y,c*x+d*y];out.push([x,y]);}return out;}
function verdict({evidence,independent,observed,violation,scope,remedy}){if(!scope)return "NOT APPLICABLE";if(!evidence||!independent||!observed)return "UNRESOLVED";if(violation||!remedy)return "FAIL";return "PASS";}
// Exact decimal classification for the browser's 0.01-step sliders.
// The radius() value remains a floating-point approximation for plotting/display.
function hundredths(value,max){
  if(typeof value!=="string"||!/^(?:0|[1-9]\d*)(?:\.\d{1,2})?$/.test(value))throw new RangeError("Expected a nonnegative decimal slider value with at most two fractional digits");
  const [whole,fraction=""]=value.split(".");
  const n=Number(whole)*100+Number(fraction.padEnd(2,"0"));
  if(!Number.isSafeInteger(n)||n>max)throw new RangeError("Slider value outside supported range");
  return n;
}
function classifySlider({a,b,c,d,p,q}){
  const P=hundredths(p,100),Q=hundredths(q,100);
  const A=hundredths(a,120)*P,D=hundredths(d,120)*P,B=hundredths(b,90)*Q,C=hundredths(c,90)*Q;
  const scale=10000;
  if(A>scale||D>scale)return "Divergent";
  const determinant=(scale-A)*(scale-D)-B*C;
  if(determinant<0)return "Divergent";
  if(determinant===0)return "Marginal";
  return "Convergent";
}
const api={stable,sweep,radius,trajectory,verdict,classifySlider};if(typeof module==='object'&&module.exports)module.exports=api;else root.PeaceModel=api;
})(typeof globalThis==='undefined'?this:globalThis);
