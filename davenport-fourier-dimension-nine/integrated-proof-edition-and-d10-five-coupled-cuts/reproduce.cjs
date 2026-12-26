'use strict';
// Offline, read-only on the supplied clone. Project code is run only by an explicit --run.
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const L=JSON.parse(fs.readFileSync(path.join(__dirname,'d9-proof-lock.json'),'utf8'));
const root=process.argv[2],mode=process.argv[3]||'--check';
if(!root||!['--check','--book','--dossier','--run'].includes(mode))throw Error('Usage: node reproduce.cjs /path/to/open-math-notes [--check | --book | --dossier | --run [1:24]]');
const exec=(cmd,args,options={})=>cp.execFileSync(cmd,args,{maxBuffer:128*1024*1024,...options});
const git=(...args)=>exec('git',['-C',root,...args]),rev=obj=>git('rev-parse','--verify',obj).toString().trim();
const obj=p=>git('show',L.commit+':'+p);
const blob=b=>crypto.createHash('sha1').update(Buffer.from('blob '+b.length+'\0')).update(b).digest('hex');
assert.equal(rev(L.commit+'^{tree}'),L.tree);
const notes=[],byPath=new Map;
const put=(p,h)=>{if(byPath.has(p))assert.equal(byPath.get(p),h);byPath.set(p,h)};
for(let p of L.preliminaries){put(p.path,p.sha);notes.push(p.path)}
for(let s of L.stages){
 assert.equal(rev(L.commit+':'+s.dir),s.tree);if(s.release){assert.match(s.release,/^[0-9a-f]{40}$/);assert.equal(s.historicalVerifierSha,s.files.find(f=>f.name==='verify.cjs').sha);}
 assert(s.stageInputs.every(id=>id<s.id&&L.stages[id].id===id));
 let rows=git('ls-tree','-z',s.tree).toString().split('\0').filter(Boolean).map(z=>{let [tag,n]=z.split('\t');let [m,t,sha]=tag.split(' ');assert.equal(t,'blob');return[n,sha]});
 let ix=new Map(rows);assert.equal(ix.size,s.files.length);
 for(let f of s.files){assert.match(f.name,/^[^/\\]+$/);assert(!['.','..'].includes(f.name));assert.equal(ix.get(f.name),f.sha);let p=s.dir+'/'+f.name;put(p,f.sha);let b=obj(p);assert.equal(b.length,f.size);assert.equal(blob(b),f.sha);}
 notes.push(s.dir+'/README.md');for(let n of ['AUDIT.md','INDEPENDENT-AUDIT.md'])if(ix.has(n))notes.push(s.dir+'/'+n);
 if(s.id>0){let s0=obj(s.dir+'/results.json').toString();JSON.parse(s0);assert(ix.has('verify.cjs'))}
}
for(let pre of L.preliminaries)assert.equal(blob(obj(pre.path)),pre.sha);
const nfiles=L.stages.reduce((a,s)=>a+s.files.length,0),bytes=L.stages.flatMap(s=>s.files).reduce((a,f)=>a+f.size,0);
const summary={publicCommit:L.commit,rootTree:L.tree,preliminaryChapters:L.preliminaries.length,stageDirectories:L.stages.length,materializedInventoryFiles:nfiles,stageBytes:bytes,standardReplayModules:L.stages.length-1,mode};
if(mode==='--check')console.log(JSON.stringify(summary,null,2));
const url='https://github.com/'+L.repo+'/blob/'+L.commit+'/';
if(mode==='--book'||mode==='--dossier'){
 let paths=[...new Set(notes)];
 if(mode==='--dossier'){
  // A deliberately over-inclusive textual appendix; NOT a claim that every archived
  // D9 exploration or every historical failed route is an input of the theorem.
  const core=/^(?:d9-[^/]+|davenport-fourier-dimension-(?:eight-exact-thirty|nine)|davenport-binary-eight-bent-obstruction|four-role-parity-adjoint|physical-modular-projection-defect-cap|odd-cover-parity-adjoint)\//;
  let all=git('ls-tree','-r','-z','--name-only',L.commit).toString().split('\0').filter(p=>p.endsWith('.md')&&core.test(p));paths=[...new Set(paths.concat(all))];
 }
 process.stdout.write(fs.readFileSync(path.join(__dirname,'D9-INTEGRATED.md'),'utf8')+'\n\n# Fixed source chapters\n\n');
 for(let p of paths){let b=obj(p),h=blob(b);
   // Make relative Markdown links work in this single document and preserve historical pins.
   let body=b.toString('utf8').replace(/\]\((?![a-z]+:|\/|#)([^)\s]+)\)/gi,(all,t)=>{let [rel,...fragment]=t.split('#');let pp=path.posix.normalize(path.posix.join(path.posix.dirname(p),rel));let target=url+pp+(fragment.length?'#'+fragment.join('#'):'');return ']('+target+')'});
   process.stdout.write('\n\n---\n\n## Original source: '+p+'\n\n[Fixed public file]('+url+p+'), blob '+h+'. Historical status statements are at their own scope/date.\n\n'+body+'\n');
 }
}
if(mode==='--run'){
 let range=process.argv[4]||'1:24';if(!/^\d+(?::\d+)?$/.test(range))throw Error('expected inclusive ids 1:24');let [start,end=start]=range.split(':').map(Number);assert(start>=1&&end<=24&&start<=end);
 for(let s of L.stages.slice(start,end+1)){
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'d9-proof-'));
  try{for(let f of s.files){let p=s.dir+'/'+f.name;fs.writeFileSync(path.join(dir,f.name),obj(p),{flag:'wx'})}
   let got=exec(process.execPath,[path.join(dir,'verify.cjs')],{cwd:dir}),want=fs.readFileSync(path.join(dir,'results.json'));
   assert.deepEqual(JSON.parse(got),JSON.parse(want));console.log('PASS stage '+s.id+' '+s.dir);
  }finally{fs.rmSync(dir,{recursive:true,force:true})}
 }
}
