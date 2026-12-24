// Independent actual finite block census; no author bank or candidate shape data.
function enumerate(r,v,a){
const n=(1<<(8-r))/v,T=(1<<(r-1))*v,delta=j=>j===0?3:0;let groups=[];
const good=(c,d)=>c>=0&&d>=0&&c<=15&&d<=14&&((2*c+d)%v===0)&&(!(r===5&&v<=2)||(d%2===0&&(2*c+d)%(2*v)===0));
if(a===0){for(let i=0;i<n;i++){let opts=[];for(let c=0;c<=15;c++)for(let d=0;d<=14;d++)if(5*c+4*d===T+delta(i)&&good(c,d))opts.push([c,d]);groups.push(opts.map(x=>[x]));}}else{for(let i=0;i<n;i++)if(!(i&1)){let opts=[];for(let c=0;c<=15;c++)for(let d=0;d<=14;d++)for(let e=0;e<=15-c;e++)for(let f=0;f<=14-d;f++)if(c+2*d+4*e+2*f===T+delta(i)&&e+2*f+4*c+2*d===T+delta(i+1)&&good(c,d)&&good(e,f))opts.push([[c,d],[e,f]]);groups.push(opts)}}
let acc=[];let dfs=(i,c,d,arr)=>{if(i===groups.length){if(c===15&&d===14)acc.push(arr);return}for(let a of groups[i]){let x=c+a.reduce((s,z)=>s+z[0],0),y=d+a.reduce((s,z)=>s+z[1],0);if(x<=15&&y<=14)dfs(i+1,x,y,[...arr,...a])}};dfs(0,0,0,[]);return {r,v,a,n,T,opts:groups.slice(0,2),solutions:acc.length,examples:acc.slice(0,10)}
}
let out=[];for(let r of [4,5])for(let v of [1,2,4])for(let a of [0,1])out.push(enumerate(r,v,a));
console.log(JSON.stringify(out,null,2));
