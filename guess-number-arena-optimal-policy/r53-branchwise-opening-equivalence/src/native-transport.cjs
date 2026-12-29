// R52 authors' own local exhaustive checker; no contestant program.
const fs=require('fs'),path=require('path'),A=require('../inputs/native.cjs')
const dir=path.resolve(__dirname,'..'), W=JSON.parse(fs.readFileSync(dir+'/inputs/names.json')), P=JSON.parse(fs.readFileSync(dir+'/inputs/r52-native.json'));
const d='0123456789', rule=new Map(Object.entries({'1':'4','2':'5','4':'1','5':'2'})), map=s=>Array.from(s,c=>rule.get(c)||c).join('');
const tree=p=>!p?null:[p[0],map(p[1]),p[2].map(([t,a])=>[map(t),tree(a)])];let Z=W.map(map),T=tree(P),q='000012368',g=map('80655437'),k=(1<<8)|(1<<9);
const mk=(id,y,g,C)=>({id,transcript:[['Y',y,0,[9]],['G',g,4,[1,2]]],M:k,b:8,C});
// Route separately because the two genuine roots differ.
const res=[A.route([mk('source','000344568','80655437',W)]),A.route([mk('translated',q,g,Z)])];
const a=A.signed(W,8,k,P),b=A.signed(Z,8,k,T),c=A.score(Z,8,k,T),v=A.score(W,8,k,P);
if(v!==21989||c!==v||a[0]!==v||b.join()!=a.join())throw Error('native mismatch');
console.log(JSON.stringify({source:['Y000344568=9','G80655437/c4=1,2',P.slice(0,2)],translated:['Y'+q+'=9','G'+g+'/c4=1,2',T.slice(0,2)],prefix_routes:res,source_signed:a,translated_signed:b,translated_score:c,global_gain_claimed:0},null,2));
