#include "sieve.cpp"
int main(int ac,char**av){ifstream inp(av[1]),hp(av[2]);string ad,t;O s;inp>>ad>>s.bb>>s.MM>>s.inc>>s.mode>>s.word>>s.n;for(int i=0;i<s.n;i++){inp>>t;s.T.emplace_back(t);if(t.size()==7)s.heavy|=1ULL<<i;}int H[10][65]{};string line;while(getline(hp,line)){stringstream z(line);string addr,k;int w;z>>addr>>k>>w;if(k=="profile")for(int m=1;m<=s.n;m++)z>>H[w][m];}
 for(int w=1;w<=9;w++)if(!(s.MM>>w&1))s.exact(w);
 vector<int> banks[10];set<tuple<int,int,vector<Z>>> dedup; // separate four modes for certificate, same width shared in second-stage bank
 vector<int> all;set<pair<int,vector<Z>>>same;
 for(int i=0;i<(int)s.A.size();i++){auto&a=s.A[i];auto g=a.g;sort(g.begin(),g.end());int type=a.k<137?0:a.k-136;if(dedup.emplace(type,a.w,g).second)all.push_back(i);if(same.emplace(a.w,g).second)banks[a.w].push_back(i);}
 int F[10][10][65]{};for(int e=0;e<=9;e++)for(int p=0;p<=9;p++)for(int m=1;m<=s.n;m++)for(int w=1;w<=9;w++)if(w!=e&&w!=p)F[e][p][m]=max(F[e][p][m],H[w][m]);
 auto ub=[&](Z z,int b,int ex,int ex2){int h=pc(z&s.heavy),n=pc(z),W=n+h;if(n==1)return b*W;int q=F[ex][ex2][n];return max(s.H(z,b),(b-2)*W+q+min(q,h));};
 for(int w=1;w<=9;w++)stable_sort(banks[w].begin(),banks[w].end(),[&](int i,int j){return s.A[i].g.size()>s.A[j].g.size();});
 map<pair<Z,int>,int>cache;auto U4=[&](Z z,int used){if(pc(z)==1)return 4*s.W(z);auto key=make_pair(z,used);if(auto it=cache.find(key);it!=cache.end())return it->second;int cap=ub(z,4,used,0),best=max(s.H(z,4),2*s.W(z));
 for(int w:{5,3,2,1})if(w!=used){for(int i:banks[w]){auto&a=s.A[i];int v=0;for(Z c:a.g)if(Z y=c&z)v+=ub(y,3,used,w);best=max(best,v);if(best>=cap){if(best>cap)abort();return cache[key]=best;}}}
 return cache[key]=best;};ofstream o(av[3]);map<pair<int,int>,pair<int,int>> maxima;map<pair<int,int>,vector<int>>choices;
 for(int i:all){auto&a=s.A[i];int type=a.k<137?0:a.k-136;auto k=make_pair(a.w,type);choices[k].push_back(i);}
 for(auto&[key,list]:choices){vector<pair<int,int>>todo;for(int i:list){auto&a=s.A[i];int up=0;for(Z z:a.g)up+=ub(z,4,a.w,0);todo.emplace_back(up,i);}sort(todo.rbegin(),todo.rend());int best=-1,wi=-1,ev=0;
 for(auto [u,i]:todo){if(u<=s.inc)break;auto&a=s.A[i];ev++;int v=0;for(Z z:a.g){int actual=U4(z,a.w);v+=actual;u-=ub(z,4,a.w,0)-actual;if(u<=s.inc)break;}if(v>s.inc){o<<a.k<<" "<<a.q<<" "<<v;auto g=a.g;sort(g.begin(),g.end());for(Z z:g)o<<" "<<z;o<<endl;if(v>best){best=v;wi=i;}}}
 /* all passing first-action receipts recorded above */cerr<<ad<<" family "<<key.first<<":"<<key.second<<" -> "<<best<<" cache "<<cache.size()<<endl;}return 0;}
