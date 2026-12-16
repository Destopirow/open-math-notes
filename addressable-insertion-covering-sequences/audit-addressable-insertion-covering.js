'use strict';
// Run: node audit-addressable-insertion-covering.js
const A=(b,s)=>{if(!b)throw Error(s)};
const words=(q,n)=>n?words(q,n-1).flatMap(x=>Array.from({length:q},(_,i)=>x+i)):[''];
const del=(s,j)=>s.slice(0,j)+s.slice(j+1);
const rot=(s,j)=>s.slice(j)+s.slice(0,j);
const add=(M,k,v)=>M.set(k,(M.get(k)||0)+v);
const stats={prefixObjectives:0,matrixCompletions:0,Tprefixes:0,TorderStatistics:0,targets:0,addresses:0,crossings:0,repeatedWindows:0};
function config(q,m,t){
  const b=Math.ceil(Math.log2(q)),w=1+b*m,W=w*t,qq=Array.from({length:q},(_,i)=>i);
  const sx=words(q,m),sy=words(q,m+1);
  const cols=H=>Array.from({length:w},(_,c)=>H.reduce((v,z,i)=>v|(((z>>c)&1)<<i),0));
  function syn(c,s){
    let h=c[0];
    for(let i=0;i<m;i++)for(let j=0;j<b;j++)if((Number(s[i])>>j)&1)h^=c[1+i*b+j];
    return h;
  }
  function dpMom(fixed){
    const full=Math.floor(fixed.length/w), partial=full<t, unknown=W-fixed.length;
    const c=cols(Array.from({length:t},(_,i)=>fixed.slice(i*w,(i+1)*w).reduce((s,x,j)=>s|x<<j,0)));
    function partcol(j){return partial&&full*w+j>=fixed.length;}
    function colAdd(s,d,j){return {s:s^(d?c[j]:0),p:!!d&&partcol(j)};}
    function count(indices){
      const ordinary=indices.length===0, k=Math.max(1,indices.length), L=ordinary?m:m+1;
      let f0=partcol(0)?(k===2?3:1):0;
      let M=new Map([[[-1,c[0],k===2?c[0]:0,f0].join(','),1]]);
      for(let pos=0;pos<L;pos++){
        const N=new Map();
        for(const [key,count] of M){
          const [prev,l,r,f]=key.split(',').map(Number);
          for(const x of qq){
            if(pos>0&&indices.includes(pos)&&prev===x)continue;
            let Ls=l,Rs=r,F=f;
            if(ordinary||pos>0){
              const i=ordinary?pos:pos-1;
              const z=ordinary?x:i<indices[0]?prev:x, v=k===2?(i<indices[1]?prev:x):0;
              for(let j=0;j<b;j++){
                const col=1+i*b+j;
                const u=colAdd(Ls,(z>>j)&1,col), v0=colAdd(Rs,(v>>j)&1,col);
                Ls=u.s;Rs=v0.s;
                if(u.p)F|=1;
                if(v0.p)F|=2;
                if(u.p!==v0.p&&k===2)F|=4;
              }
            }
            add(N,[x,Ls,Rs,F].join(','),count);
          }
        }
        M=N;
      }
      let total=0;
      for(const [key,count] of M){
        const [,l,r,f]=key.split(',').map(Number),lower=(1<<full)-1;
        if((l&lower)||(k===2&&(r&lower)))continue;
        if(!partial){total+=count;continue;}
        const e=l>>full&1,g=r>>full&1,lNZ=!!(f&1),rNZ=!!(f&2),diff=!!(f&4);
        if((!lNZ&&e)||(k===2&&!rNZ&&g)||(k===2&&lNZ&&rNZ&&!diff&&e!==g))continue;
        const rank=Number(lNZ)+Number(k===2&&rNZ&&(!lNZ||diff))+(t-full-1)*k;
        A(rank<=unknown,'constraint rank versus free bits');
        total+=count*(2**(unknown-rank));
      }
      return total;
    }
    let X=0,P=0;
    for(let j=0;j<=m;j++){
      X+=count([j]);
      for(let k=0;k<=m;k++)if(k!==j)P+=count([j,k]);
    }
    return [count([]),X,P];
  }
  function bruteMom(fixed){
    const R=Array.from({length:t},(_,i)=>fixed.slice(i*w,(i+1)*w).reduce((s,x,j)=>s|x<<j,0));
    const prefix=R.slice(), unknown=W-fixed.length;
    let S=0,X=0,P=0;
    for(let mask=0;mask<2**unknown;mask++){
      stats.matrixCompletions++;
      const H=prefix.slice();
      for(let bit=0;bit<unknown;bit++)if(mask>>bit&1){
        const x=bit+fixed.length;H[x/w|0]|=1<<(x%w);
      }
      const c=cols(H), valid=new Set(sx.filter(x=>syn(c,x)===0));
      S+=valid.size;
      for(const y of sy){
        const distinct=new Set();
        for(let j=0;j<=m;j++)distinct.add(del(y,j));
        const x=Array.from(distinct).filter(d=>valid.has(d)).length;
        X+=x;P+=x*(x-1);
      }
    }
    return [S,X,P];
  }
  function numerator(fixed){
    const M=dpMom(fixed),N=bruteMom(fixed);
    stats.prefixObjectives++;
    A(M.join()===N.join(),'exact conditional moments with enumerated matrices');
    const [S,X,P]=M.map(BigInt),a=BigInt(q+m*(q-1)),b=BigInt(q*(2**t));
    const nx=BigInt(sx.length),ny=BigInt(sy.length),den=1n<<BigInt(W-fixed.length);
    return {v:(1n<<BigInt(t))*S*ny*a*a+16n*nx*(a*a*ny*den-2n*a*b*X+b*b*(X+P)),den};
  }
  function choose(){
    let pref=[], objective=numerator(pref);
    while(pref.length<W){
      const z=numerator([...pref,0]),o=numerator([...pref,1]);
      A((z.v+o.v)*objective.den===2n*objective.v*z.den,'tower conditional objective');
      const bit=+(z.v>o.v);pref.push(bit);objective=bit?o:z;
    }
    return cols(Array.from({length:t},(_,i)=>pref.slice(i*w,(i+1)*w).reduce((s,x,j)=>s|x<<j,0)));
  }
  function Tcount(c,pref,track=false){
    function C(i,x){let s=0;for(let j=0;j<b;j++)if(x>>j&1)s^=c[1+i*b+j];return s;}
    let ans=0;
    for(let g=0;g<(1<<t);g++){
      if((g^c[0])===0)continue;
      let M=new Map([[[-1,g^c[0],0].join(','),1]]);
      for(let pos=0;pos<=m;pos++){
        const N=new Map();
        for(const [key,count] of M){
          const [last,d,s]=key.split(',').map(Number);
          for(const x of pos<pref.length?[Number(pref[pos])]:qq){
            const r=pos?d^C(pos-1,last)^C(pos-1,x):d;
            if(!r)continue;
            add(N,[x,r,pos?s^C(pos-1,x):s].join(','),count);
          }
        }
        M=N;
      }
      for(const [key,count] of M)if(Number(key.split(',')[2])===g)ans+=count;
    }
    if(track)stats.Tprefixes++;
    return ans;
  }
  function checkT(c){
    const direct=sy.filter(y=>Array.from({length:m+1},(_,j)=>del(y,j)).every(x=>syn(c,x)!==0));
    for(let p=0;p<=m+1;p++)for(const pref of words(q,p))
      A(Tcount(c,pref,true)===direct.filter(y=>y.startsWith(pref)).length,'T prefix counts');
    for(let r=0;r<direct.length;r++){
      let s='',z=r;
      while(s.length<m+1)for(const j of qq){
        const c0=Tcount(c,s+j);
        if(z<c0){s+=j;break;}z-=c0;
      }
      A(s===direct[r]&&z===0,'T lex unranking');
      let rr=0;
      for(let i=0;i<s.length;i++)for(let d=0;d<Number(s[i]);d++)rr+=Tcount(c,s.slice(0,i)+d);
      A(rr===r,'T lex ranking');stats.TorderStatistics++;
    }
  }
  return {choose,checkT,syn,sx,sy};
}
for(const [q,m,t] of [[2,4,2],[3,2,2]]){
  const Z=config(q,m,t),c=Z.choose(); Z.checkT(c);
  // Also require nontrivial T at a deliberately biased matrix.
  Z.checkT(c.map((_,i)=>i===1?1:0));
}
for(const [n,R] of [[5,1],[6,2],[8,2]]){
  const a=Math.floor(n/2),k=n-a,L=2*n-1;
  function plain(s){
    if(s<=2)return {C:words(2,s),cover:y=>[parseInt(y.slice(1),2),Array.from({length:s},(_,i)=>i+1)]};
    const m=Math.floor((s-1)/2),k=s-m-1,P=plain(k);
    const S=words(2,m).filter(w=>w[0]==='0');
    const T=words(2,m+1).filter(y=>Array.from({length:m+1},(_,j)=>del(y,j)).every(w=>!S.includes(w)));
    const full=words(2,k+1),B=S.flatMap(x=>full.map(y=>x+y));
    const C=B.concat(T.flatMap(x=>P.C.map(y=>x+y)));
    A(new Set(C).size===C.length,'exact T yields disjoint branches');
    return {C,cover:y=>{
      const u=y.slice(0,m+1),v=y.slice(m+1);
      for(let j=0;j<=m;j++){
        const si=S.indexOf(del(u,j));
        if(si>=0)return [si*full.length+full.indexOf(v),Array.from({length:s+1},(_,i)=>i).filter(i=>i!==j)];
      }
      const [b,tail]=P.cover(v);
      return [B.length+T.indexOf(u)*P.C.length+b,[...Array.from({length:m+1},(_,j)=>j),...tail.map(j=>j+m+1)]];
    }};
  }
  const s=Array.from({length:R},(_,j)=>Math.floor(k/R)+(j<k%R?1:0)), factors=s.map(plain);
  const tails=factors.reduce((Q,F)=>Q.flatMap(x=>F.C.map(v=>x+v)),['']);
  const prefixes=new Set();
  for(let d=1;d<=a;d++)for(const z of words(2,d))
    if(Array.from({length:d-1},(_,i)=>rot(z,i+1)).every(w=>z<w))prefixes.add(z.repeat(Math.ceil(a/d)).slice(0,a));
  const U=[...prefixes].sort(),B=U.flatMap(u=>tails.map(c=>{const x=u+c;return x+x.slice(0,n-1);}));
  const cycle=B.join(''), lookup=new Set();
  for(let z=0;z<cycle.length;z++){
    const i=Math.floor(z/L),o=z%L,w=(B[i].slice(o)+B[(i+1)%B.length]).slice(0,n);
    A(w===(cycle+cycle).slice(z,z+n),'all cyclic addresses');
    stats.addresses++;if(o+n>L)stats.crossings++;
    if(lookup.has(w))stats.repeatedWindows++;else lookup.add(w);
  }
  for(const y of words(2,n+R)){
    const y0=Array.from({length:n+R},(_,i)=>rot(y,i)).sort()[0];
    const j=Array.from({length:n+R},(_,i)=>i).find(i=>rot(y0,i)===y);
    const u=y0.slice(0,a);
    let tailIdx=0,off=a,e=Array.from({length:a},(_,i)=>i);
    for(let l=0;l<R;l++){
      const [t,keep]=factors[l].cover(y0.slice(off,off+s[l]+1));
      tailIdx=tailIdx*factors[l].C.length+t;e.push(...keep.map(x=>x+off));off+=s[l]+1;
    }
    const shift=e.filter(t=>t<j).length%n,i=U.indexOf(u)*tails.length+tailIdx;
    const expected=(e.filter(t=>t>=j).concat(e.filter(t=>t<j))).map(t=>y0[t]).join('');
    A(u===y0.slice(0,a)&&i>=0&&B[i].slice(shift,shift+n)===expected,'target locator and marks');
    const v=(cycle+cycle).slice(i*L+shift,i*L+shift+n);
    let z=0;for(const c of y)if(c===v[z])z++;
    A(z===n,'located window is subsequence of original target');stats.targets++;
  }
}
console.log(JSON.stringify(stats));
