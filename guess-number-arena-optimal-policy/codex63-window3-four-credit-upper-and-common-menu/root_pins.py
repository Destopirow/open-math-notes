import json, urllib.request,sys
from pathlib import Path
root=Path(sys.argv[1]); base='https://api.github.com/repos/Destopirow/open-math-notes/git/trees/3fca4a5d28e0076ded4664ace63eb502c435b0c4?recursive=1'
req=urllib.request.Request(base,headers={'User-Agent':'Demiuleo-public-research-audit','Accept':'application/vnd.github+json'})
with urllib.request.urlopen(req,timeout=45) as r: tree=json.load(r)
assert not tree['truncated']; by={x['path']:x['sha'] for x in tree['tree'] if x['type']=='blob'}
count=0
for f in root.glob('pins/*/meta-*.json'):
 d=json.loads(f.read_text()); prefix=d['d'];
 for name,h,_,_ in d['names']:
  matches=[(p,v) for p,v in by.items() if p.endswith('/'+prefix+name)]; assert len(matches)==1 and matches[0][1]==h,(prefix,name,h,matches);count+=1
print('source path/SHA verified at pinned public commit',count)
