const fs=require('fs'),path=require('path'),{obs,weight}=require('../inputs/native.cjs');
const d=process.argv[2],side=process.argv[3],op=side==='A'?'B':'A',base=path.join(__dirname,'../inputs');
function table(file){return Object.fromEntries(fs.readFileSync(file,'utf8').trim().split('\n').map(x=>{let [ad,b,M,v,k,w,n,...T]=x.split(' ');return [ad,{b:+b,M:+M,v:+v,T}];}));}
let tabs={},roots={},orig={};for(let s of [side,op]){tabs[s]=table(d+'/'+s+'.nodes');orig[s]=JSON.parse(fs.readFileSync(base+'/'+s+'.best.json'));roots[s]=JSON.parse(fs.readFileSync(d+'/'+s+'.hull.json'));}
function split(T,k,q){let m=new Map;for(let t of T){let y=obs(k,q,t);if(!m.has(y))m.set(y,[]);m.get(y).push(t);}return m;}
function getPlans(P,T,ad,out){if(!P||T.length<7)return;out[ad]=P;let k=P[0],q=P[1],h=split(T,k,q),ch=new Map(P[2].map(([t,x])=>[obs(k,q,t),x]));let ord=[...h.keys()].sort((a,b)=>a-b);for(let i=0;i<ord.length;i++)getPlans(ch.get(ord[i]),h.get(ord[i]),ad+'.'+i,out);}
let menus={};for(let s of [side,op]){menus[s]=[{},{}];getPlans(orig[s],tabs[s].r.T,'r',menus[s][0]);getPlans(roots[s],tabs[s].r.T,'r',menus[s][1]);}
function hold(T,b){let W=0,h=1;for(let t of T){let w=weight(t);W+=w;h=Math.max(h,w);}return Math.max(0,(b+1)*h-W);}
function adapt(T,b,M,P,phi){let H=hold(T,b);if(!P||T.length<=1||b<=1)return [H,null];let[k,q,ch]=P,w=[...q].map(c=>phi[c]).join(''),r=b-1-((M>>w.length)&1);if(r<0)return [H,null];let h=split(T,k,w);if(h.size<2)return [H,null];let bind=new Map(ch.map(([t,p])=>[obs(k,q,t),p])),v=0,cc=[];for(let[y,ts]of h){let[u,z]=adapt(ts,r,M|1<<w.length,bind.get(y),phi);v+=u;if(z)cc.push([ts[0],z]);}return v>H?[v,[k,w,cc]]:[H,null];}
let offers=JSON.parse(fs.readFileSync(d+'/'+side+'.stage.json')),add=0,str=new Set(offers.map(x=>JSON.stringify(x[4]))),best={};let phis=[];function rec(s,rem){if(rem.length){for(let c of rem)rec(s+c,rem.replace(c,''));}else{let q=[...'0123456789'];[...'1279'].forEach((x,i)=>q[+x]=s[i]);phis.push(q);}}rec('','1279');for(let[ad,{b,M,v,T}]of Object.entries(tabs[side])){if(T.length>520)continue;let vv=v;
 for(let s of [side,op])for(let menu of menus[s]){let P=menu[ad];if(!P)continue;for(let phi of phis){let[u,z]=adapt(T,b,M,P,phi);vv=Math.max(vv,u);if(!z||u<v-1)continue;let k=JSON.stringify(z);if(!str.has(k)){offers.push([ad,T.length,v,u,z]);str.add(k);add++;}}}
 if(vv>v)best[ad]=[v,vv];
}console.log(side,'add',add,'improved',JSON.stringify(best));fs.writeFileSync(d+'/'+side+'.rebind.json',JSON.stringify(offers)+'\n');
