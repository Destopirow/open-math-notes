#define main unused_oldmain
#include "base.cpp"
#undef main
struct S{
 vector<Tgt>T;vector<Q>menu;vector<int>L;int n,m,l,b,M;map<pair<V,int>,pair<int,string>>cache;
 S(string f1){ifstream f(f1);f>>n>>m>>l>>b>>M;int k;string s;for(int j=0;j<m;j++){f>>k>>s;menu.emplace_back(k,s);}for(int i=0;i<n;i++){int h,x;f>>s>>h>>x;T.emplace_back(s);L.push_back(x);}}
 pair<int,string> solve(V const&z,int stock){
 auto key=make_pair(z,stock);if(cache.count(key))return cache[key];set<int> labs;for(int i:z)labs.insert(L[i]);int le=labs.size();if(le==1)return cache[key]={-1,"-"};
 auto valid=[&](const Q&q){map<int,int>seen;for(int i:z){auto[it,f]=seen.emplace(obs(q,T[i]),L[i]);if(!f&&it->second!=L[i])return false;}return true;};
 for(auto&q:menu)if(!(stock>>q.n&1)&&valid(q))return cache[key]={q.k,q.s};
 // Checking disjoint labels on one fiber: list of failed-pair witnesses prefilters words, but every positive
 // witness is read on all names. Unlike a label/card bound, all physical second experiments are allowed.
 for(int w=1;w<=9;w++)if(!(stock>>w&1)){int gc=(1+w/2)*(1+(w+1)/2);map<string,int>prefix,settab;bool okG=le<=gc,okY=le<=w+1;for(int i:z){auto[it,g]=prefix.emplace(T[i].t.substr(0,w),L[i]);if(!g&&it->second!=L[i])okG=false;string s=T[i].t;sort(s.begin(),s.end());auto[j,y]=settab.emplace(s,L[i]);if(!y&&j->second!=L[i])okY=false;}
 set<V>rc;for(int e=0;e<(1<<(w-1));e++){int run=0;V a;for(int j=0;j<w;j++){if(e>>j&1)run++;else{if(run)a.push_back(run);run=0;}}sort(a.begin(),a.end());rc.insert(a);}
 for(int k=128+(w>1);k<=139;k++){if(k<137&&(k>=128+w||!okG||le>(1+k-128)*(1+w-(k-128))))continue;if(k==137&&!okY)continue;if(k==138&&le>w+1)continue;if(k==139&&le>rc.size())continue;
 vector<pair<int,int>>bad;int N=1;for(int i=0;i<w;i++)N*=10;string str(w,'0');int memo[1<<16]{},rep[1<<16]; // only widths <=6 appear in this experiment; largest RED key is 4,096
 for(int id=1;id<=N;id++){Q q(k,str);bool skip=false;for(auto [x,y]:bad)if(obs(q,T[x])==obs(q,T[y])){skip=true;break;}if(!skip){int x=-1,y=-1;for(int i:z){int h=obs(q,T[i]);assert(h>=0&&h<65536);if(memo[h]!=id){memo[h]=id;rep[h]=i;}else if(L[rep[h]]!=L[i]){x=rep[h];y=i;break;}}if(x<0)return cache[key]={k,str};bad.insert(bad.begin(),{x,y});if(bad.size()>16)bad.pop_back();}
 int p=w-1;while(p>=0&&str[p]=='9')str[p--]='0';if(p>=0)str[p]++;}
 }}
 return cache[key]={-2,"!"};}
};
int main(int ac,char**av){S s(av[1]);ifstream f(av[2]);int w,k;string q;while(f>>w>>k>>q){Q a(k,q);map<int,V>h;for(int i=0;i<s.n;i++)h[obs(a,s.T[i])].push_back(i);vector<pair<int,V>>g(h.begin(),h.end());stable_sort(g.begin(),g.end(),[&](auto&a,auto&b){return a.second.size()>b.second.size();});bool ok=true;vector<string>rec;for(auto&[j,ts]:g){auto [k2,q2]=s.solve(ts,s.M|1<<w);if(k2<-1){cout<<w<<" "<<k<<" "<<q<<" NO "<<j<<" "<<ts.size()<<"\n";ok=false;break;}rec.push_back(to_string(j)+":"+to_string(k2)+":"+q2);}if(ok){cout<<w<<" "<<k<<" "<<q<<" YES";for(auto&v:rec)cout<<" "<<v;cout<<"\n";}}
}
