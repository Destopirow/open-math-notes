const assert=require('node:assert/strict');const a=(()=>{let states=new Set(['2;;']),stats=[];
for(let d=0;d<9;d++){
 let out=new Set;
 for(let st of states){let [u,last,run,...A]=st.split(';');u=+u;let X=Array.from({length:Math.min(u+1,9)},(_,i)=>i).concat(9);
 for(let x of X){let a=A,t=run;if(last===''||x===9||last==='9'||x===+last){if(t)a=[...A,t].sort();t='';}else t=t?t+x:last+x;
 if(d===8){if(t)a=[...a,t].sort();out.add(a.join(','));}
 else out.add([x===9?u:Math.max(u,x+1),x,t,...a].join(';'));
 }}
 states=out;stats.push(states.size);
}return stats;})(),b=(()=>{let Q=[],L=new Set,seen=0;function r(u){if(Q.length===9){seen++;let A=[],t='';for(let j=1;j<9;j++){let x=Q[j-1],y=Q[j];if(x===y||x===9||y===9){if(t)A.push(t);t='';}else t=t?t+y:''+x+y;}if(t)A.push(t);L.add(A.sort().join(','));return;}
for(let x=0;x<=u&&x<9;x++){Q.push(x);r(Math.max(u,x+1));Q.pop();}Q.push(9);r(u);Q.pop();}
r(2);return [seen,L.size];})();assert.deepEqual(a,[4,12,49,205,953,4854,26652,156886,636734]);assert.deepEqual(b,[2409773,636734]);console.log({a,b});