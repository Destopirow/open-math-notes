const T=[];function go(w,m){if(w.length===5){T.push(w);return;}for(let i=0;i<5;i++)if(!(m>>i&1))go([...w,i],m|1<<i);}go([],0);
let best=[0];for(let q=0;q<7776;q++){let v=q;let w=[];for(let j=0;j<5;j++){w.push(v%6);v=Math.floor(v/6);}
if(w[4]!==5)continue;for(let c=0;c<=4;c++){let a=new Uint16Array(36);for(let t of T){let x=0,y=0;for(let j=0;j<5;j++)if(w[j]===t[j])j<c?x++:y++;a[6*x+y]++;}let z=0;for(let n of a)if(n)z+=Math.max(8,7*Math.min(n,11));if(z>best[0])best=[z,w,c];}}
console.log(best);
