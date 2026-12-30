#include "bank.hpp"
int main(){for(int id:{1,6}){D d(id);int maxArity=id==1?15:16;int rr[256];map<vector<int>,int>dict;for(int m=0;m<256;m++){vector<int>v;int h=0;for(int e=0;e<=8;e++)if(m>>e&1)h++;else if(h)v.push_back(h),h=0;sort(v.begin(),v.end());rr[m]=dict.try_emplace(v,dict.size()).first->second;}
 for(int w:{4,5,6,7,8,9}){int gmax=0;string q(w,'0');auto greens=[&](auto&& self,int j)->void{if(j==w){for(int k=1;k<w;k++){int seen[100]{},cnt=0;for(auto&p:d.pos)if(++seen[d.val(k+128,q,p)]==1)cnt++;gmax=max(gmax,cnt);}return;}set<char> ds;for(auto&t:d.T)if(j<t.size())ds.insert(t[j]);for(char c='0';c<='9';c++)if(!ds.count(c)){ds.insert(c);break;}for(char c:ds)q[j]=c,self(self,j+1);};greens(greens,0);assert(gmax<=maxArity);
 int K=0,cap=0;for(;K<w;K++){set<int>s;for(int m=0;m<1<<(w-1);m++)if(pc(m)<=K)s.insert(rr[m]);if(s.size()>maxArity)break;cap=s.size();}
 unordered_set<int>words;if(K<w)for(auto&t:d.T)for(int m=0;m<1<<(w-1);m++)if(pc(m)==K){vector<pair<int,int>>r;for(int j=0;j<w-1;)if(m>>j&1){int h=j;while(m>>h&1)h++;r.push_back({j,h-j+1});j=h;}else j++;
 string a(w,'?');auto fill=[&](auto&&self,int j,int v)->void{if(j==w){words.insert(v);return;}if(a[j]=='?')for(int c=0;c<10;c++)self(self,j+1,v*10+c);else self(self,j+1,v*10+a[j]-'0');};
 auto match=[&](auto&&self,int j)->void{if(j==r.size()){fill(fill,0,0);return;}auto[off,len]=r[j];for(int x=0;x+len<=t.size();x++){for(int k=0;k<len;k++)a[off+k]=t[x+k];self(self,j+1);}};match(match,0);}
 int red=0;for(auto nn:words){for(int t=w-1;t>=0;t--){q[t]='0'+nn%10;nn/=10;}int seen[256]{},h=0;for(auto&p:d.pos){int m=0;for(int j=1;j<w;j++)if(p[q[j]-48]>=0&&p[q[j]-48]==p[q[j-1]-48]+1)m|=1<<(j-1);if(++seen[rr[m]]==1)h++;}red=max(red,h);}
 int total=max({gmax,10,cap,red});assert(total<=maxArity);cout<<id<<" "<<w<<" green "<<gmax<<" red-low "<<cap<<" k "<<K<<" exceptional "<<words.size()<<" max "<<red<<" arityUB "<<total<<" signedUB "<<total-1+pc(d.heavy)<<endl;
 }}}
