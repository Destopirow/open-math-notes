const assert=(x)=>{if(!x)throw Error('assert')};
const roots=['023456789','02345678','002344578'];
const rows=[];
for(const q of roots){
 const a=Array(10).fill(0);for(const d of q)a[+d]++;
 const bins=Array.from({length:10},()=>[]);
 for(let S=0;S<1024;S++){let k=0,r=0;for(let i=0;i<10;i++)if(S>>i&1){k++;r+=a[i];}
 if(k<10&&!(S>>k&1))bins[r].push({S,k});}
 const fact=n=>n<2?1:n*fact(n-1);
 for(let r=2;r<=7;r++){const group={total:0,ambiguous:0,impossible:0};for(const {S,k} of bins[r]){
 const Ext=bins[r].filter(t=>t.k>k&&(t.S&S)===S);
 const w=fact(k)*fact(9-k);
 group.total+=w;if(Ext.length){group.ambiguous+=w;const C=Ext.reduce((u,t)=>u&t.S,1023)&~S;if(!C)group.impossible+=w;}}
 rows.push([q,r,group]);}}
console.log(JSON.stringify(rows));