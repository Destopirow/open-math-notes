
let qs=0,cases=0;function L(q,t){let D=Array(t.length+1).fill(0);for(let x of q){let p=0;for(let i=1;i<=t.length;++i){let z=D[i];D[i]=x==t[i-1]?p+1:Math.max(D[i-1],D[i]);p=z;}}return D[t.length]}
const targets=[];(function rec(t,D){targets.push(t);for(let x of D)rec(t+x,D.replace(x,''))})('','01234');
function word(q){if(q.length){qs++;for(let t of targets){let names=[...t].filter(x=>q.includes(x)),ok=names.length>0&&names.every((x,i)=>names.slice(i+1).every(y=>q.lastIndexOf(y)<q.indexOf(x)));if((L(q,t)==1)!=ok)throw Error(q+' '+t);cases++;}}if(q.length<6)for(let x of '0123')word(q+x);}
word('');text({qs,cases});