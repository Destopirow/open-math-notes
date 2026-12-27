function earn(g){
 let state=10171+g.j,rr=n=>{state^=state<<13;state^=state>>>17;state^=state<<5;return (state>>>0)%n},C=g.C,ds='0123456789',edges=Array.from({length:10},()=>[]),norm=[];
 for(let t of C)for(let i=1;i<t.length;i++)edges[+t[i-1]].push(t[i]);
 for(let p of g.bank.flat())if(p&&p[1].length===9)norm.push(p);
 let seeds=[];for(let i=0;i<(g.m<=3?2400:200);i++){
  let typ=i%7,o=['G','G','R','R','L','R','G'][typ],q='',c=0,t=C[rr(C.length)];
  if(typ===6&&norm.length){let z=norm[rr(norm.length)];o=z[0];q=z[1];q=q.slice(0,rr(8))+ds[rr(10)]+q.slice(-9);q=q.slice(0,9);c=z[2]}
  else if(typ===0||typ===1){for(let a=0;a<9;a++){let t=C[rr(C.length)];q+=a<t.length&&rr(7)?t[a]:ds[rr(10)];}c=1+rr(8);}
  else if(typ===2||typ===3){let d=ds[rr(10)];q=d;while(q.length<9){let v=edges[+d];d=v.length&&rr(8)?v[rr(v.length)]:ds[rr(10)];q+=d;}}
  else {while(q.length<9){let a=rr(t.length);q+=t.slice(a,a+1+rr(5));t=C[rr(C.length)]}}
  if(o==='G'&&!c)c=1+rr(8);seeds.push([o,q.slice(0,9),o==='G'?c:0]);}
 return seeds}
