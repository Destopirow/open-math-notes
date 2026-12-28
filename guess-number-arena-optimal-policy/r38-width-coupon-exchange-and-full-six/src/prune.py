from pathlib import Path
import sys
src=Path(sys.argv[1]).read_text()
sig='int solve(U m,int b,int F,int goal,bool root=false)'
head=r'''
// R38: root-only dominance. The exact sorted vector of nonempty reply
// fibres is the key. Paddedness is inherited by all posterior subsets.
long long freshDominated=0,paidDominated=0,freshDistinct=0;
bool padded(U m){bool yd=false;for(int d=0;d<10;d++){int n=0;for(U a=m;a;a&=a-1)n+=!!pos[ix(a)][d];if(!n||n==pc(m))yd=true;}if(!yd)return false;
for(int j=1;j<9;j++){bool ok=false;for(int d=0;d<10;d++){int n=0;for(U a=m;a;a&=a-1)n+=pos[ix(a)][d]==j+1;if(!n||n==pc(m))ok=true;}if(!ok)return false;}return true;}
'''
assert sig in src
src=src.replace(sig,head+sig)
src=src.replace('states++;auto take=',r'''states++;map<vector<U>,int> firstWidth;bool lift=root&&padded(m);
auto take=''')
src=src.replace('int target=max(goal,z.lb+1);if(famU<target)return false;',r'''if(root&&!(F>>w&1)){auto e=gs;sort(e.begin(),e.end());if(firstWidth.count(e)){paidDominated++;return false;}}
int target=max(goal,z.lb+1);if(famU<target)return false;''')
src=src.replace('int u=0,gcount=0,hold=0;for(U g:row.bins)',r'''if(root){auto e=cells(m,r);sort(e.begin(),e.end());auto z=firstWidth.emplace(e,w);if(z.second)freshDistinct++;else if(lift&&z.first->second<w){freshDominated++;continue;}}
int u=0,gcount=0,hold=0;for(U g:row.bins)''')
assert src.count('firstWidth')==3
Path(sys.argv[2]).write_text(src)
