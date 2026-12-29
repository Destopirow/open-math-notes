#include "literal.hpp"
using Mask=uint64_t;
int main(int ac,char**av){
 ifstream f(av[1]);ofstream out(av[2],ios::binary);vector<Tgt>T;string t;while(f>>t)T.emplace_back(t);int n=T.size();assert(n&&n<=63);
 unsigned char rcode[32768]{};int nxt=0;
 
 vector<pair<int,string>> targets;
 if(ac>3){ifstream z(av[3]);string tag,word;int id,k;while(z>>tag){if(tag=="ROOT"){z>>id>>k>>word;targets.emplace_back(k,word);}getline(z,word);}}
vector<unordered_map<int,int>> cv;vector<ofstream> by;int base=0;
 if(ac>=5){for(int i=4;i<ac;i++){cv.emplace_back();ifstream c(av[i]);int j,d;while(c>>j>>d)cv.back()[j]=d;by.emplace_back(string(av[i])+".bin",ios::binary);}}
 for(int w=1,lim=10;w<=6;w++,lim*=10){
 unordered_map<string,int> mp;vector<tuple<int,int,int,int>> rep;vector<string> keys;
 map<string,pair<int,string>> marked;
 for(auto[k,z]:targets)if(z.size()==w){map<int,int>v;string k0(n,' ');Q x(k,z);for(int i=0;i<n;i++)k0[i]=v.emplace(obs(x,T[i]),v.size()).first->second;marked[k0]={k,z};}
 string s(w,'0'),key(n,0);vector<vector<unsigned char>> lb(w+3,vector<unsigned char>(n));
 for(int raw=0;raw<lim;raw++){int num=raw;for(int i=w-1;i>=0;i--){s[i]=48+num%10;num/=10;} Q q(0,s);int ng=max(1,w-1),k0=w==1?128:129;
 for(int j=0;j<n;j++){auto&a=T[j];int h=0,pos=0,mask=0,prev=-4,run=0,red=0,mem=0;for(int i=0;i<w;i++){int v=a.p[q.d[i]];h+=v==i;mask|=(v==i)<<i;mem+=v>=0;
 unsigned x=pos|(v>=0?1u<<v:0u);pos=x&~(x-((pos<<1)|1));if(v>=0&&v==prev+1)run++;else{if(run>=2)red+=1<<(3*(run-2));run=v>=0;}prev=v;}
 if(run>=2)red+=1<<(3*(run-2));if(!rcode[red])rcode[red]=++nxt;
 for(int i=0;i<ng;i++){int cut=k0+i-128,x=__builtin_popcount(mask&((1<<cut)-1));lb[i][j]=x*10+(h-x);}
 lb[ng][j]=mem;lb[ng+1][j]=__builtin_popcount(pos);lb[ng+2][j]=rcode[red];}
 for(int mode=0;mode<ng+3;mode++){unsigned char h[96]{};int a=0;for(int i=0;i<n;i++){int x=lb[mode][i];if(!h[x])h[x]=++a;key[i]=h[x]-1;}
 if(!marked.empty()){auto it=marked.find(key);if(it!=marked.end())cout<<"MATCH "<<it->second.first<<" "<<it->second.second<<" "<<(mode<ng?k0+mode:137+mode-ng)<<" "<<s<<"\n";}
 auto ins=mp.emplace(key,rep.size());int id=ins.first->second;if(ins.second){rep.emplace_back(mode<ng?k0+mode:137+mode-ng,raw,1,a);keys.push_back(key);}else ++get<2>(rep[id]);for(int g=0;g<cv.size();g++){auto it=cv[g].find(base+id);uint16_t d=(it==cv[g].end()?0:it->second);by[g].write((char*)&d,2); }}
 }int m=rep.size();base+=m;out.write((char*)&m,4);long long hist[256]{};for(int i=0;i<m;i++){auto[k,raw,cnt,a]=rep[i];for(int x:{k,raw,cnt,a})out.write((char*)&x,4);out.write(keys[i].data(),n);hist[a]+=cnt;}
 cout<<w<<" "<<lim*(max(1,w-1)+3)<<" "<<m<<" arity";for(int i=1;i<=n;i++)if(hist[i])cout<<" "<<i<<":"<<hist[i];cout<<endl;}
}
