function terminalCheck(){
 const par=x=>{let p=0;while(x){x&=x-1;p^=1}return p};
 // Explicit actual quotient population as literal repeated names and direct signed sums.
 function expand(pairs){let a=[];for(let [x,v] of pairs)for(let j=0;j<v;j++)a.push(x);return a}
 function spec(a,t){let z=0;for(let x of a)z+=par(x&t)?-1:1;return z}
 function check(r,a,c,K,pair){let N=1<<(7-r),u=1<<(r+1),A=expand(a),C=expand(c),out={pass:0,integerOnly:0,zeroAny:0};for(let b=0;b<N;b++){let Kb=expand(K);if(pair!==null)Kb.push(b^pair,b^pair);if(Kb.length!==6)throw 'mass';let badZ=false,badI=false;for(let t=0;t<N;t++){let s=par(t&b)?-1:1,at=spec(A,t),ct=spec(C,t),kt=spec(Kb,t),D=2*at+2*s,R=(t?0:2*u*N)+3*kt-(at+4*s)*ct;if(D===0){if(R!==0)badZ=true}else if(R%(2*D)!==0||Math.abs(R)>20*Math.abs(D))badI=true}if(badZ)out.zeroAny++;else if(badI)out.integerOnly++;else out.pass++}return out}
 let small=[];
 small.push({n:5,r:3,...check(3,[[0,5],[1,2],[2,2]],[[0,6],[4,2],[8,2]],[[0,2],[4,2],[8,2]],null)});
 small.push({n:7,r:5,...check(5,[[0,7],[1,2]],[[0,8],[2,2]],[[0,4]],2)});
 small.push({n:7,r:4,...check(4,[[0,7],[1,2]],[[0,6],[2,2],[4,2]],[[0,2],[2,2]],4)});
 small.push({n:9,r:6,...check(6,[[0,9]],[[0,6],[1,4]],[[0,2],[1,4]],null)});
 let rels=0,tot={pass:0,integerOnly:0,zeroAny:0};for(let rel=1;rel<64;rel++){
 // Choose last relation coordinate as dependent, reverse basis labels relative to author's first-pivot method.
 let pivot=31-Math.clz32(rel),v=Array(6).fill(0),p=4;for(let i=0;i<6;i++)if(i!==pivot)v[i]=1<<p--;for(let i=0;i<6;i++)if(i!==pivot&&(rel>>i&1))v[pivot]^=v[i];
 let L=[0,...v.slice(3)];if(new Set(L).size!==4)continue;rels++;let out=check(2,[[0,3],...v.slice(0,3).map(x=>[x,2])],L.map((x,i)=>[x,i<2?3:2]),L.map((x,i)=>[x,i<2?1:2]),null);
 for(let k of Object.keys(tot))tot[k]+=out[k]}
 return {small,alpha3:{rels,...tot}}
}

console.log(JSON.stringify(terminalCheck()));