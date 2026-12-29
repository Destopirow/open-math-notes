#include "caps/sieve.cpp"
struct R{
 map<Z,int> actualSpectrum; struct Profile{Z core; vector<int>H;};vector<Profile>profiles;
 int project(Z z){int deficit=0;vector<pair<Z,int>>hit;int n=pc(z);for(const auto&p:profiles){Z h=p.core&z;int m=pc(h);int d=m-p.H[m];if(d<=0)continue;deficit=max(deficit,d);hit.push_back({h,d});}
 // disjoint pairs can be added; overlap may pay both inequalities, at most once per shared point.
 for(int i=0;i<hit.size();i++)for(int j=0;j<i;j++)deficit=max(deficit,hit[i].second+hit[j].second-pc(hit[i].first&hit[j].first));
 int k=n-deficit;return k+min(pc(z&s.heavy),k);
 }
 O s;int H[10][65]{},F[1024][65]{};vector<int>B[10],rep[10];int freshM=0;bool upper;map<tuple<Z,int,int>,P>memo;
 int cap(Z z,int b,int mask){int n=pc(z),h=pc(z&s.heavy),W=n+h;if(n==1)return b*W;if(b<=1)return s.H(z,b);int m=F[mask][n];return max(s.H(z,b),b==2?min(W,m+h):(b-2)*W+m+min(h,m));}
 P calc(Z z,int b,int mask){int H0=s.H(z,b),W=s.W(z);if(b<=1||pc(z)==1||H0>=(b-1)*W)return s.node(H0,-1);auto key=make_tuple(z,b,mask);if(auto it=memo.find(key);it!=memo.end())return it->second;int C=cap(z,b,mask);P best=s.node(H0,-1);if(upper){int rep=(b-2)*W;if(b>=3)rep=min(rep,(b-3)*W+project(z)+(b==3?pc(z&s.heavy):0)); best=s.node(max(H0,rep),-1);}else if(b>=3&&best->v<(b-2)*W){for(int w=9;w>=1&&best->v<(b-2)*W;w--)if(!(mask>>w&1))for(int i:rep[w]){auto&a=s.A[i];int v=0;for(Z g:a.g)if(Z y=z&g)v+=s.H(y,b-2);if(v>best->v)best=s.node(v,i);if(v==(b-2)*W)break;}}
 for(int w:{4,3,2,1})if(mask>>w&1&&best->v<C){int m=mask^(1<<w);
 for(int i:B[w]){auto&a=s.A[i];Z gs[64];int k=0,ub=0;
 for(Z p:a.g)if(Z y=z&p){gs[k++]=y;ub+=cap(y,b-1,m);}
 if(k<=1||ub<=best->v)continue;int v=0;vector<pair<string,P>>ch;for(int j=0;j<k;j++){Z y=gs[j];auto p=calc(y,b-1,m);v+=p->v;ub-=cap(y,b-1,m)-p->v;if(ub<=best->v)break;if(!upper&&p->k>=0)ch.emplace_back(s.T[fz(y)].t,p);}
 if(v>best->v)best=s.node(v,i,move(ch));if(best->v>=C){if(best->v>C)abort();break;}}}
 return memo[key]=best;}
};
int main(int ac,char**av){ifstream inp(av[1]),hp(av[2]),ef(av[3]);ofstream o(av[4]);string ad,t,line;R r;auto&s=r.s;inp>>ad>>s.bb>>s.MM>>s.inc>>s.mode>>s.word>>s.n;r.upper=atoi(av[5]);s.full=(1ULL<<s.n)-1;s.gen.seed(57037);for(int i=0;i<s.n;i++){inp>>t;s.T.emplace_back(t);if(t.size()==7)s.heavy|=1ULL<<i;}while(getline(hp,line)){stringstream z(line);string a,k;int w;z>>a>>k>>w;if(k=="profile")for(int j=1;j<=s.n;j++)z>>r.H[w][j];}
 if(ac>6){ifstream f(av[6]);Z m;string ln;while(getline(f,ln)){stringstream ls(ln);ls>>m;vector<int> p(1);int a;while(ls>>a)p.push_back(a);assert(p.size()==pc(m)+1);r.profiles.push_back({m,p});}}
 for(int w=1;w<=9;w++)if(!(s.MM>>w&1)){r.freshM|=1<<w;s.exact(w);}for(int mask=0;mask<1024;mask++)for(int w=1;w<=9;w++)if(mask>>w&1)for(int j=1;j<=s.n;j++)r.F[mask][j]=max(r.F[mask][j],r.H[w][j]);
 set<pair<int,vector<Z>>>seen;for(int i=0;i<(int)s.A.size();i++){auto g=s.A[i].g;sort(g.begin(),g.end());if(seen.emplace(s.A[i].w,g).second)r.B[s.A[i].w].push_back(i);}if(!r.upper){for(int w=1;w<=9;w++){if(s.MM>>w&1)s.randw(w,2700);}for(int i=0;i<(int)s.A.size();i++)r.rep[s.A[i].w].push_back(i);}
 for(int w=1;w<=9;w++){auto cmp=[&](int i,int j){return s.A[i].g.size()>s.A[j].g.size();};stable_sort(r.B[w].begin(),r.B[w].end(),cmp);stable_sort(r.rep[w].begin(),r.rep[w].end(),cmp);}
 int bx=0;while(getline(ef,line)){stringstream z(line);int k,v;string q;z>>k>>q>>v;int sc=0;auto p=make_shared<Plan>(Plan{0,k,q,{}});Z y;while(z>>y){auto a=r.calc(y,4,r.freshM^(1<<q.size()));sc+=a->v;if(!r.upper&&a->k>=0)p->ch.push_back({s.T[fz(y)].t,a});}if(sc>v)abort();p->v=sc;bx=max(bx,sc);
 if(r.upper)o<<k<<" "<<q<<" "<<v<<" "<<sc<<endl;else{o<<ad<<" "<<s.n<<" "<<s.inc<<" "<<sc<<" ";emit(o,p);o<<endl;}}
 cerr<<"max "<<bx<<" memo "<<r.memo.size()<<endl;return 0;}
