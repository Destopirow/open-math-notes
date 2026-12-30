#define R71_LIB
#include "rescue.cpp"
int main(){D d(4);d.build();assert(d.n==19&&d.B==3);for(int w=1;w<=9;w++)if(!(d.F&bit(w))){int bank=0;for(int i:d.by[w])bank=max(bank,(int)d.a[i].rows.size());assert(bank<18);int rc[256];map<vector<int>,int>hash;for(int m=0;m<256;m++){vector<int>r;int run=0;for(int j=0;j<=8;j++)if(m>>j&1)run++;else if(run)r.push_back(run),run=0;sort(r.begin(),r.end());rc[m]=hash.try_emplace(r,hash.size()).first->second;}
 int K=0,lowa=0;for(;K<w;K++){set<int>s;for(int m=0;m<1<<(w-1);m++)if(pc(m)<=K)s.insert(rc[m]);if(s.size()>=18)break;lowa=s.size();}
 unordered_set<int>words;long long draws=0;if(K<w){for(auto&t:d.T)for(int m=0;m<1<<(w-1);m++)if(pc(m)==K){vector<pair<int,int>>r;for(int j=0;j<w-1;)if(m>>j&1){int h=j;while(m>>h&1)h++;r.push_back({j,h-j+1});j=h;}else j++;
 string q(w,'?');auto fill=[&](auto&&self,int j,int v)->void{if(j==w){words.insert(v);draws++;return;}if(q[j]=='?')for(int c=0;c<10;c++)self(self,j+1,v*10+c);else self(self,j+1,v*10+q[j]-'0');};
 auto match=[&](auto&&self,int j)->void{if(j==r.size()){fill(fill,0,0);return;}auto[off,len]=r[j];for(int a=0;a+len<=t.size();a++){for(int k=0;k<len;k++)q[off+k]=t[a+k];self(self,j+1);}};match(match,0);}}
 int mx=0;for(int p:words){string q=to_string(p);q=string(w-q.size(),'0')+q;set<int>s;for(auto &p:d.pos)s.insert(d.val(139,q,p));mx=max(mx,(int)s.size());}assert(max(lowa,mx)<18);cout<<w<<" completeGREEN-bankMax "<<bank<<" RED needEdges "<<K<<" lowArity "<<lowa<<" draws "<<draws<<" exceptionWords "<<words.size()<<" maxExceptionArity "<<mx<<"\n";}}
