#define main old_program
#include "base.cpp"
#undef main
struct F{V z;int le,W;};
struct A{
 vector<Tgt>T;vector<int>L;vector<F>fs;vector<Q>menu;int n,m,l,b,M;map<pair<int,int>,vector<vector<pair<int,int>>>>bad;
 A(string file){ifstream f(file);f>>n>>m>>l>>b>>M;int k;string s;for(int j=0;j<m;j++){f>>k>>s;menu.emplace_back(k,s);}map<int,V>grp;for(int i=0;i<n;i++){int h,x;f>>s>>h>>x;T.emplace_back(s);L.push_back(x);grp[obs(menu[0],T[i])].push_back(i);}
 for(auto&[a,z]:grp){set<int>y;int h=0;for(int i:z){y.insert(L[i]);h+=T[i].w;}if(y.size()>1)fs.push_back({z,(int)y.size(),h});}
 }
 void run(int w,int k,ostream&out){if(w==menu[0].n||(M>>w&1))return;
 set<V>rc;for(int e=0;e<(1<<(w-1));e++){int run=0;V a;for(int j=0;j<w;j++){if(e>>j&1)++run;else{if(run)a.push_back(run);run=0;}}sort(a.begin(),a.end());rc.insert(a);}
 V js;vector<vector<pair<int,int>>>pairs(fs.size());for(int j=0;j<fs.size();j++){auto&f=fs[j];int cap=k<137?(k-127)*(w-(k-128)+1):k==139?rc.size():w+1;if(f.le>cap)continue;map<string,int>tb;bool ok=true;if(k<138){for(int i:f.z){string s=T[i].t;if(k==137)sort(s.begin(),s.end());else s=s.substr(0,w);auto[it,nw]=tb.emplace(s,L[i]);if(!nw&&it->second!=L[i]){ok=false;break;}}}if(ok)js.push_back(j);}
 int num=1;for(int i=0;i<w;i++)num*=10;string q(w,'0');map<int,pair<int,string>>cov;vector<int>vdate(n),val(n),st(65536),re(65536);int gen=0;int mask0=0;
 for(int id=1;id<=num;id++){Q a(k,q);auto ob=[&](int i){if(vdate[i]!=id){vdate[i]=id;val[i]=obs(a,T[i]);}return val[i];};int mask=0;
 for(int j:js){bool veto=false;for(auto [u,v]:pairs[j])if(ob(u)==ob(v)){veto=true;break;}if(veto)continue;++gen;for(int i:fs[j].z){int y=ob(i);if(st[y]!=gen){st[y]=gen;re[y]=i;}else if(L[re[y]]!=L[i]){pairs[j].insert(pairs[j].begin(),{re[y],i});if(pairs[j].size()>12)pairs[j].pop_back();veto=true;break;}}if(!veto)mask|=1<<j;}
 auto&h=cov[mask];if(h.first++==0)h.second=q;
 int j=w-1;while(j>=0&&q[j]=='9')q[j--]='0';if(j>=0)q[j]++;}
 for(auto&[v,h]:cov)out<<w<<" "<<k<<" "<<v<<" "<<h.first<<" "<<h.second<<"\n";
 }
};
int main(int ac,char**av){A a(av[1]);for(int w=1;w<=6;w++)for(int k=128+(w>1);k<=139;k++)if(k>=137||k<128+w)a.run(w,k,cout);}
