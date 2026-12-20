
const F=[1,1,2,6,24,120,720,5040,40320,362880];
function get(Q){
let H=new Map;
for(let m=0;m<1024;m++){let k=m.toString(2).replaceAll("0","").length;if(k===10||m>>k&1)continue;
let r=Q.map(q=>[...q].reduce((z,d)=>z+(m>>d&1),0)).join(","),z=H.get(r)||[];z.push([m,k,F[k]*F[9-k]]);H.set(r,z);}
let A=[...H.values()].filter(z=>z.length===2),T=[...H.values()].filter(z=>z.length===3);
let lt=0,gt=0,n=0,ne=0,better=0,long=0;
for(let [S,T]of A){let a=[S,T].filter(([m,k,w])=>k>=2&&k<=6&&(m&~(m===S[0]?T[0]:S[0]))),l=[S,T].filter(([m,k,w])=>(m&~(m===S[0]?T[0]:S[0])).toString(2).replaceAll("0","").length>=2);
 let gv=Math.max(0,...a.map(x=>x[2])),lv=Math.max(0,...l.map(x=>x[2]));gt+=gv;lt+=lv;if(a.length)n++;if(S[1]===T[1])ne++;if(gv>lv)better++;}
return [A.length,T.length,n,ne,lt,gt,better,T.flat().reduce((z,x)=>z+x[2],0)];
}
console.log(get(["0112222","35566664","788999944"]),get(["011222","35566664","788999944"]));
