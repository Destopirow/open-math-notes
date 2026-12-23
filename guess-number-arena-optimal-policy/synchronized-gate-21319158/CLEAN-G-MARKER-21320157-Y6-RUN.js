function runY6({wrap,transferY,sky,tables,native}){
 const j0=wrap.lastIndexOf("for(let t of [550000n])");if(j0<0)throw Error("extract");
 const JOINT=(v,r,mode,a,p)=>r!==0||!["1,1,1,3","1,1,2,2"].includes(p.join())?-1:a===6?0:tables[v.map(x=>+(x===0)).join("")].best[mode][a];
 let src=transferY(new Function("IN","JOINT",wrap.slice(0,j0)+"return source;")([],JOINT));
 src=src.slice(0,src.indexOf("let all6="))+"return {proof,E,P6};";
 const needle="let b=8- +(u===9),M=(1<<9)|(1<<u),A=[],B=[],L=[];";
 if(native.split(needle).length!==2)throw Error("native stage");
 const CUT=new Function("module",native.replace(needle,"let b=8- +(u===6),M=(1<<6)|(1<<u),A=[],B=[],L=[];")+";return CUT;")({});
 const LOG=[],BEFORE=new Map;let n=0;
 const {proof,E,P6}=new Function("sky","manifest","CAP","CAP7","CAP43","TAX","UNIFORM","PRECISE","JOINT","SELECT","BEFORE","MARKER","LOG","CUT",src)(sky,{},614741430516n,270409302672n,429175290192n,550000n,false,true,JOINT,null,BEFORE,21320158000000,LOG,(...args)=>{n++;return CUT(...args)});
 const groups=[];for(let p of E.partitions(6)){let i=LOG.length,z=proof(6,p,[],P6);groups.push({p,n:z.count,max:z.max,win:z.win,old:z.old,active:LOG.length-i});}
 let physical=groups.reduce((s,x)=>s+x.n,0),max=Math.max(...groups.map(x=>x.max)),band=LOG.filter(o=>o.base<21320718000000);
 if(physical!==5005||LOG.length!==266||band.length!==7||n!==19988||max!==21320145652199)throw Error('not the frozen Y6');
 return {physical,max,n,band,groups,named:LOG.map(o=>[o.v.join(''),o.p.join(),o.base,o.common])};
}