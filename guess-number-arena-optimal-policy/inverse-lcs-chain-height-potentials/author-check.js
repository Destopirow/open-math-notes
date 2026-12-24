// Literal permutation LCS subset ranks, pair-specific inverse-query diagnostics.
const rank=(w,S)=>{let d=[];for(let x of w)if(S.includes(x)){let i=d.findIndex(y=>y>=x);if(i<0)d.push(x);else d[i]=x;}return d.length;};
function report(A,B,C=''){
 let names=[...new Set(A+B)].sort().join(''),sep=[],fixed=[];
 for(let m=0;m<1<<names.length;m++){let S=[...names].filter((_,i)=>m>>i&1).join(''),a=rank(A,S),b=rank(B,S);if(a>b)sep.push({S,a,b,d:names.length-S.length});}
 sep.sort((x,y)=>x.d-y.d||x.S.localeCompare(y.S));let H=Math.max(...sep.map(x=>x.a)),d=sep[0].d,dH=Math.min(...sep.filter(x=>x.a===H).map(x=>x.d));
 return {A,B,names,root:[rank(A,names),rank(B,names)],d,H,dH,best:sep.filter(x=>x.d===d),bestH:sep.filter(x=>x.a===H&&x.d===dH),count:sep.length};
}
let hard=[];
for(let n=4;n<=9;n++){
 let names='012345678'.slice(0,n),a=names[0],b=names.at(-1),rest=names.slice(1,-1);
 for(let ell=2;ell<n;ell++){
  // prefix with LIS ell-1: ell-2 increasing minima, remaining decreasing.
  let pre=rest.slice(0,ell-2)+[...rest.slice(ell-2)].reverse().join('');
  let r=report(pre+a+b,pre+b+a);
  if(r.d!==n-2||r.root[0]!==ell||r.root[1]!==ell||r.count!==1)throw Error('sharp family');
  hard.push(r);
 }
}
// Rank labels 0..7 are abstract common names. Map to real native nozero support, k8 forbids8.
let map='12345679',phys=w=>[...w].map(x=>map[+x]).join('');
let counter=report('04732156','40732156'),native=report(phys(counter.A),phys(counter.B));
if(counter.d!==2||counter.H!==4||counter.dH!==3)throw Error('witness restriction');
let P='543127',Q1='435217',Q2='354217',C='127',s='123457',best=-1,win=[];
for(let m=0;m<64;m++){let S=[...s].filter((_,i)=>m>>i&1).join('');if([...C].every(x=>S.includes(x))&&rank(Q1,S)<=2&&rank(Q2,S)<=2){if(S.length>best){best=S.length;win=[];}if(S.length===best)win.push(S);}}
let val=x=>C.includes(x)?1:.5;
function maxWeightedChain(w){let a=[...w],d=[];for(let i=0;i<a.length;i++)d[i]=val(a[i])+Math.max(0,...d.filter((_,j)=>j<i&&a[j]<a[i]));return Math.max(...d);}
let multi={P,Q1,Q2,C,roots:[P,Q1,Q2].map(w=>rank(w,s)),best,win,fractional:4.5,cap:[maxWeightedChain(Q1),maxWeightedChain(Q2)]};
if(best!==4||multi.cap.some(x=>x>2))throw Error('multi');
console.log(JSON.stringify({hard,counter,native,multi}));
