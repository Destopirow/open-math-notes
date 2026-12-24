function perms(A){if(!A.length)return[""];let out=[];for(let i=0;i<A.length;i++)for(let q of perms(A.slice(0,i)+A.slice(i+1)))out.push(A[i]+q);return out}
function G(q,c,t){let a=0,b=0;for(let i=0;i<q.length;i++)if(q[i]===t[i]){if(i<c)a++;else b++}return 10*a+b}
function solve(k){let T=[],P=perms("012");for(let j=0;j<3;j++)for(let v of P){let R="",B="";for(let i=0;i<3;i++){let red=k===1?i===j:i!==j,z="789"[i];R+=red?v[i]:z;B+=red?z:v[i]}T.push({t:R+B,c:j,p:P.indexOf(v)})}
 let banks=Array.from({length:8},()=>[]),N=18,all=(1<<N)-1,pc=x=>{let s=0;while(x){x&=x-1;s++}return s};
 for(let w=1;w<=6;w++){let H=new Map;function rec(q){if(q.length===w){for(let c=1;c<=(w===1?1:w-1);c++){let M=new Map,V=T.map(x=>G(q,c,x.t));for(let i=0;i<N;i++)M.set(V[i],(M.get(V[i])||0)|1<<i);let C=[...M.values()].sort((a,b)=>a-b);if(C.length<2)continue;let key=C.join();if(!H.has(key)){let pureC=T.every((x,i)=>V[i]===V[x.c*6]),pureP=T.every((x,i)=>V[i]===V[x.p]);H.set(key,{q,c,w,C,pureC,pureP,max:Math.max(...C.map(pc))})}}return}
 for(let d of "0126789")rec(q+d)}
 rec("");banks[w]=[...H.values()]}
 // cut6 physical width7 already paid; only all-active single-lane partitions (most coarser)
 let maxFan=Math.max(...banks.slice(1).flatMap(B=>B.map(a=>a.C.length))),memo=new Map;
 function sep(S,w,local){let key=S+"|"+w+"|"+local,old=memo.get(key);if(old!==undefined)return old;let best=null;for(let u=1;u<=5&&!best;u++)if(u!==w)for(let a of banks[u]){if(local&&!a.pureC&&!a.pureP)continue;if(a.C.every(x=>!((x&S)&((x&S)-1)))){best=a;break}}memo.set(key,best);return best}
 let root=null,localRoot=null;for(let w=1;w<=5;w++)for(let a of banks[w]){if(a.max>12)continue;let children=[];for(let S of a.C){let x=pc(S)<=1?{stop:true}:sep(S,w,false);if(!x){children=null;break}children.push({S,a:x})}if(children&&(!root||a.C.length>root.a.C.length))root={a,children};
 if(a.pureC||a.pureP){let C=[];for(let S of a.C){let x=pc(S)<=1?{stop:true}:sep(S,w,true);if(!x){C=null;break}C.push({S,a:x})}if(C&&!localRoot)localRoot={a,children:C}}
 }
 return {k,T,bankCounts:banks.map(x=>x.length),maxFan,root,localRoot,memo:memo.size,pure:[1,2,3,4,5,6].map(w=>[banks[w].filter(a=>a.pureC).length,banks[w].filter(a=>a.pureP).length,Math.max(0,...banks[w].filter(a=>a.pureP).map(a=>a.C.length))])}
}
console.log(JSON.stringify([solve(1),solve(2)],null,2));