const T=Array.from({length:32},(_,i)=>i),Q=[0,1,2,4,8,16],p=3,bit=x=>(1<<x)>>>0;
function rec(S,a,out){if(S.length===4){let qu=0,F=Array(32).fill(0),ps=0,all=0;
for(let u of S){ps|=bit(p^u);for(let q of Q){let i=q^u;F[i]++;qu^=bit(i);all|=bit(i);}}
if((ps&all)||F.some(v=>v>2))return;out.push({S,qu:qu>>>0,F,ps:ps>>>0});return;}for(let x=a;x<=32-(4-S.length);x++)rec([...S,x],x+1,out);}
let U=[],V=[];rec([0],1,U);rec([],0,V);
let stat=[U.length,V.length,0,0,0],examples=[];
for(let e=1;e<32;e++){let D=s=>s.reduce((x,v)=>x^bit(v)^bit(v^e),0)>>>0;
let sig=new Map;for(let v of V){let key=v.qu+':'+D(v.S);(sig.get(key)??(sig.set(key,[]),sig.get(key))).push(v);}
for(let u of U){let a=sig.get(D(u.S)+':'+u.qu)??[];for(let v of a){stat[2]++;
const fits=(u,v)=>{let F=u.F.slice();for(let x of v.S)for(let y of [x,x^e])if((u.ps&bit(y))||++F[y]>2)return false;return true;};
if(!fits(u,v)||!fits(v,u))continue;stat[3]++;const plane=u.S.reduce((a,b)=>a^b,0)===0&&v.S.every(x=>u.S.includes(x^v.S[0]));if(!plane)throw Error('not parallel planes');}}}
if(JSON.stringify(stat)!=='[633,5064,216,216,0]')throw Error(JSON.stringify(stat));console.log(JSON.stringify(stat));