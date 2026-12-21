"use strict";
const check=(x,s)=>{if(!x)throw Error(s);};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const DIG="0123456789";
const fac=Array(11).fill(1);for(let n=1;n<11;n++)fac[n]=n*fac[n-1];
function choose(n,k){return k<0||k>n?0:fac[n]/fac[k]/fac[n-k];}
function pop(x){let z=0;for(;x;x&=x-1)z++;return z;}
const sums=a=>a.reduce((x,y)=>x+y,0);
const names=m=>[...DIG].filter((_,i)=>m>>i&1);
const ordinaryD=[0,0,2,3,7,7,7,7,7,7];
const MS=Array.from({length:10},()=>new Map());
function presentCoefficients(min,width,p){
  // Partition exact active width into literal positive coefficients, not into reply-bin sizes.
  const key=p.join(",");
  if(p.length){
    const c=new Map;for(const x of p)c.set(x,(c.get(x)??0)+1);
    const sizes=[...c.values()].sort((a,b)=>a-b);
    for(let n=p.length;n<=9;n++){
      const z=n-p.length,L=MS[n],sig=z+":"+sizes.join(",");
      const slot=L.get(sig)??{z,sizes,minWidth:width,c:p.slice()};
      if(width<slot.minWidth){slot.minWidth=width;slot.c=p.slice();}
      L.set(sig,slot);
    }
  }
  for(let i=min;i+width<=9;i++){p.push(i);presentCoefficients(i,width+i,p);p.pop();}
}
presentCoefficients(1,0,[]);
const book=Array.from({length:10},(_,n)=>[0,1].map(e=>[...MS[n].values()].filter(v=>v.sizes.length+Number(v.z+e>0)>1)));
const shortMem=new Map, sample=new Map;
function short(n,e,b,p){
  if(b<=0||n+e===0)return 0;
  if(n+e===1)return b*(e?9:1);
  const kk=n+10*e+20*b+220*p, cached=shortMem.get(kk);
  if(cached!==undefined)return cached;
  const weight=n+9*e, direct=Math.max(0,(b+1)*(e?9:1)-weight);let ans=direct, w=null;
  for(const z of book[n][e])for(let q=z.minWidth;q<=9;q++){
    const fee=1+(p>>q&1),B=b-fee,M=p|1<<q;
    if(B<=0)continue;
    let v=short(z.z,e,B,M);
    for(const a of z.sizes)v+=short(a,0,B,M);
    if(v>ans){ans=v;w=[q,z.c,z.z,z.sizes];}
  }
  shortMem.set(kk,ans);
  if(n+e>=9)sample.set(kk,w);
  return ans;
}
function forestSlow(k,N,S,B=8,A=1){
  const d=ordinaryD[k];let answer=0,h=0,u=A;
  for(let p=1;p<=N+S;p++){
    while(u<p){u*=d;h++;}
    const depth=h===0?0:h*p-Math.floor((u-p)/(d-1));
    answer=Math.max(answer,B*p+Math.min(p,S)-depth);
  }
  return answer;
}
// Compute max over all integer P, using range maxima without using the
// conjectured location of an optimizing P.
const forestTab=new Map;
function forest(k,N,S,B=8,A=1){
  const top=N+S;if(!top)return 0;
  const key=(k*16+B)*16+A;
  let T=forestTab.get(key);
  if(!T){
    const d=ordinaryD[k],end=fac[k]/2;let z=1;while(z<=end)z*=2;
    const tree=new Int32Array(2*z).fill(-1000000000), pref=new Int32Array(end+1);
    let u=A,h=0;
    for(let p=0;p<=end;p++){
      while(u<p){u*=d;h++;}
      const val=(B-h)*p+(h?Math.floor((u-p)/(d-1)):0);
      tree[z+p]=val;
      if(p)pref[p]=Math.max(pref[p-1],val+p);
    }
    for(let i=z-1;i>0;i--)tree[i]=Math.max(tree[2*i],tree[2*i+1]);
    T={tree,z,pref};forestTab.set(key,T);
  }
  const {tree,z,pref}=T;
  check(top<pref.length,"a real fibre cannot exceed number of pairs");
  let L=S+z,R=top+z,max=-1000000000;
  while(L<=R){if(L&1)max=Math.max(max,tree[L++]);if(!(R&1))max=Math.max(max,tree[R--]);L>>=1;R>>=1;}
  return Math.max(pref[S],max+S);
}
function unaryG(){
  const X=[];
  for(let d=0;d<10;d++){
    const sh=d===1?short(9,1,9,2):short(1,0,9,2)+short(8,1,9,2),byK=[];
    for(let k=2;k<=9;k++){
      const withDigit=d===k?0:choose(8,k-1),withoutDigit=choose(d===k?9:8,k);
      check(withDigit+withoutDigit===choose(9,k),"G true support omission");
      const N=fac[k]/2,s=fac[k-1], v=forestSlow(k,N,0),h=forestSlow(k,0,s),r=forestSlow(k,N-s,s);
      check(v===forest(k,N,0)&&h===forest(k,0,s)&&r===forest(k,N-s,s),"range max vs direct finite P sums");
      byK.push(fac[9-k]*(v*withoutDigit+(h+r)*withDigit));
    }
    X.push({digit:d,shortNormalized:sh,shortRaw:sh*40320,byK,raw:sh*40320+sums(byK)});
  }
  const best=X.reduce((a,b)=>b.raw>a.raw?b:a);
  check(best.raw===15165577&&X[0].shortRaw===5402880&&X[1].shortRaw===5160960,"G cap");
  return {best,X,shortBook:book.map(x=>x.map(y=>y.length)),normalized:[short(9,1,10,0),short(9,1,9,2),short(8,1,9,2)],memo:shortMem.size};
}
function shapeWords(m,lim){
  const words=[],q=[];
  function generate(n){
    if(q.length===m){words.push({q:q.slice(),n});return;}
    for(let d=0;d<=n&&d<lim;d++){q.push(d);generate(Math.max(n,d+1));q.pop();}
  }
  generate(0);return words;
}
const posCache=new Map;
function orientations(n,k){
  const key=n*10+k; if(posCache.has(key))return posCache.get(key);
  const out=[];
  for(let M=0;M<1<<n;M++){
    const h=pop(M),f=k-h;
    if(f<0||f>10-n)continue;
    const seq=Array.from({length:n},(_,i)=>i).filter(i=>M>>i&1),cuts=[];
    const p=new Int8Array(n).fill(-1);
    function pick(i,used){
      if(i===h){cuts.push(p.slice());return;}
      for(let j=0;j<k;j++)if(!(used>>j&1)){p[seq[i]]=j;pick(i+1,used|1<<j);p[seq[i]]=-1;}
    }
    pick(0,0);
    check(cuts.length===fac[k]/fac[f],"explicit positions cover all and retain gaps");
    out.push({M,h,f,cuts});
  }
  posCache.set(key,out);return out;
}
function windowDict(q){
  const W=new Map;
  for(let len=2;len<=q.length;len++)for(let j=0;j+len<=q.length;j++){
    const r=q.slice(j,j+len);if(new Set(r).size!==len)continue;
    const k=r.join("");W.set(k,(W.get(k)??0)+1);
  }
  return W;
}
function rootReceipts(W){
  const r=[...W].map(([key,v])=>({w:[...key].map(Number),point:v*16**(key.length-2)}));
  return function(p){
    let u=0,v=0;
    for(const {w,point} of r){
      const o=p[w[0]];if(o<0)continue;
      let j=1;while(j<w.length&&p[w[j]]===o+j)j++;if(j===w.length)u+=point;
      j=1;while(j<w.length&&o-j>=0&&p[w[j]]===o-j)j++;if(j===w.length)v+=point;
    }
    return [u,v];
  };
}
const palArity=Array.from({length:10},()=>Array.from({length:6},()=>Array(6).fill(1)));
function paletteCheck(){
  let count=0,placements=0;
  for(let m=1;m<=9;m++)for(const {q,n} of shapeWords((m+1)>>1,5)){
    const word=q.concat(q.slice(0,m>>1).reverse()), score=rootReceipts(windowDict(word));count++;
    for(let k=2;k<=9;k++)for(const {h,cuts} of orientations(n,k)){
      const s=new Set;
      for(const p of cuts){const [x,y]=score(p);check(x===y,"pal L/R family data: actual R reversal");s.add(x);placements++;}
      palArity[k][n][h]=Math.max(palArity[k][n][h],s.size);
    }
  }
  check(count===98,"98 mirrored half words");
  return {count,placements,arity:palArity};
}
function rootR(){
  const maxima=[];
  const examined={literal:0,unique:0,injections:0,positions:0};
  for(let width=1;width<=9;width++){
    const words=shapeWords(width,3), seen=new Set, best=Array(4).fill(null), m=1<<width;
    const shorts=[
      short(9,1,9,m), Math.max(...Array.from({length:6},(_,h)=>short(9-h,1,8,m)+short(h,0,8,m))),
      short(9,1,8,m), 72];
    for(const {q,n} of words){
      const W=windowDict(q), sig=n+":"+JSON.stringify([...W].sort());
      examined.literal++;
      if(seen.has(sig))continue;seen.add(sig);examined.unique++;
      const B=Array.from({length:4},()=>Array.from({length:10},()=>Array(n+1).fill(0))),score=rootReceipts(W);
      for(let k=2;k<=9;k++)for(const {M,f,cuts} of orientations(n,k)){
        const C=new Map;
        for(const p of cuts){const [x,y]=score(p),a=C.get(x)??[0,0];a[Number(x!==y)]++;C.set(x,a);examined.positions++;}
        const caps=Array(4).fill(0);
        for(const [x,[paircount,singlecount]] of C){
          const n2=paircount*fac[f],S=singlecount*fac[f];
          check(n2%2===0,"actual remained reversal pair");
          const N=n2/2;
          for(let mode=0;mode<4;mode++){
            if(!x&&mode===3)continue;
            caps[mode]+=fac[9-k]*(x||mode===2?forest(k,N,S):forest(k,N,S,7,mode===0?1:k===2?1:k<=4?2:3));
          }
        }
        for(let omitted=0;omitted<=n;omitted++){
          if(omitted<n&&(M>>omitted&1))continue;
          const v=choose(10-n-Number(omitted===n),f);
          for(let mode=0;mode<4;mode++)B[mode][k][omitted]+=v*caps[mode];
        }
      }
      const baseline=B.map(V=>sums(V.map(b=>b[n]))), sel=[];
      function injection(d,used,val){
        if(d===n){
          examined.injections++;
          for(let mode=0;mode<4;mode++){
            const raw=val[mode]+shorts[mode]*40320;
            if(best[mode]===null||raw>best[mode].raw){
              const mapping=sel.slice(), name=q.map(x=>mapping[x]).join("");
              const parts=B[mode].slice(2).map((w,j)=>{const a=mapping.indexOf(j+2);return w[a<0?n:a];});
              best[mode]={raw,word:name,n,shortNormalized:shorts[mode],longParts:parts};
            }
          }
          return;
        }
        for(let i=0;i<10;i++)if(!(used>>i&1)){
          sel[d]=i;
          injection(d+1,used|1<<i,val.map((v,mode)=>v+B[mode][i][d]-B[mode][i][n]));
        }
      }
      injection(0,0,baseline);
    }
    maxima.push({width,best});
  }
  const cap=Math.max(...maxima.flatMap(x=>x.best.map(y=>y.raw)));
  check(cap===15125077,"all up to three-name R literal cap");
  return {cap,maxima,examined};
}
function rootL2(){
  const S=[];
  for(let m=0;m<1024;m++){
    const k=pop(m);if(k>=2&&k<=9&&!(m>>k&1))S.push({m,k,w:fac[9-k]});
  }
  const palettes=Array.from({length:1024},(_,i)=>i).map(m=>({m,n:pop(m)})).filter(x=>x.n<=5);
  const mx=Array(10).fill(null),chosen=Array.from({length:10},()=>null);
  const pre=Array.from({length:10},(_,k)=>{
    if(k<2)return null;const p=fac[k]/2,w=fac[9-k];
    return Array.from({length:2},(_,s)=>({
      base:forest(k,s?0:p,s?p:0)*w,
      next:Array.from({length:8},(_,arity)=>arity?forest(k,s?0:p,s?p:0,7,arity)*w:0)
    }));
  });
  let checked=0;
  for(let a=0;a<10;a++)for(let b=a+1;b<10;b++){
    const pair=(1<<a)|(1<<b),hit=pair&~2,miss=1023&~(pair|2),H=pop(hit),J=9-H;
    let other=0;
    const group=[[],[]];
    for(const x of S){
      const h=pop(x.m&pair);
      if(h===2){group[1].push({...x,s:1});other+=pre[x.k][1].base;}
      else group[h].push({...x,s:0});
    }
    // Long-side maxima within the same physical second palette, bucketed
    // by actual short-membership split; width/mask only changes the short part.
    const options=group.map((paths,branch)=>{
      let bestR={cap:-1};
      const bestL=Array.from({length:6},()=>({cap:-1}));
      for(const p of palettes){
        const hits=pop(p.m&(branch?hit:miss));let vL=0,vR=0;
        for(const x of paths){
          const h=pop(p.m&x.m),next=pre[x.k][x.s].next;
          vL+=next[h<=2?1:h<=4?2:3];
          vR+=next[palArity[x.k][p.n][h]];
        }
        if(vL>bestL[hits].cap)bestL[hits]={cap:vL,palette:p.m};
        if(vR>bestR.cap)bestR={cap:vR,palette:p.m};
        checked++;
      }
      return {longY:sums(paths.map(x=>pre[x.k][x.s].next[1])),bestL,bestR};
    });
    for(let width=2;width<=9;width++){
      const mask=1<<width;
      const best=options.map(({longY,bestL,bestR},branch)=>{
        const n=branch?H:J,e=1-branch;
        const c=[
          {mode:"Y",raw:longY+short(n,e,9,mask)*40320},
          {mode:"S",raw:(e?81:9)*40320},
          {mode:"R",raw:bestR.cap+short(n,e,8,mask)*40320,palette:bestR.palette}
        ];
        for(let j=0;j<bestL.length;j++)if(bestL[j].cap>=0){
          c.push({mode:"L",raw:bestL[j].cap+(short(n-j,e,8,mask)+short(j,0,8,mask))*40320,palette:bestL[j].palette});
        }
        return c.reduce((a,b)=>a.raw>b.raw?a:b);
      });
      const value=other+best[0].raw+best[1].raw;
      if(mx[width]===null||value>mx[width]){mx[width]=value;chosen[width]={width,raw:value,names:[a,b],other,best};}
    }
  }
  const cap=Math.max(...mx.slice(2));
  check(cap===15270475,"all widths with true shared second palette L2 cap");
  return {cap,chosen:chosen.slice(2),nPalettes:palettes.length,checked,supports:S.length};
}

console.log(JSON.stringify({g:unaryG(),pal:paletteCheck(),l2:rootL2(),r:rootR()},null,2));
