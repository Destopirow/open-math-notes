#include "sieve.cpp"
struct RR{
 O s; int pi[10][65]{},mp[1024][65]{}; vector<int>by[10];map<tuple<Z,int,int>,P>cache;
 int sorted,nodes=0;int U(Z z,int b,int mask){int n=pc(z),h=pc(z&s.heavy),W=n+h,hold=s.H(z,b);if(n==1||b<=1)return hold;int a=mp[mask][n];return max(hold,b==2?min(W,a+h):(b-2)*W+a+min(a,h));}
 void init(int seed){s.full=s.n==64?~0ULL:(1ULL<<s.n)-1;for(int i=0;i<s.n;i++)if(s.T[i].w==2)s.heavy|=1ull<<i;s.gen.seed(seed);s.put(s.mode,s.word);for(int w=1;w<=3;w++)s.exact(w);if(!(s.MM>>4&1))s.exact(4);for(int w=4;w<=9;w++){s.randw(w,w==5&&!(s.MM>>5&1)?4000:950);for(auto&t:s.T){string q=t.t;while(q.size()<w)q+=q;q.resize(w);s.put(139,q);s.put(138,q);for(int c=1;c<w;c++)s.put(128+c,q);}}
 vector<Act>unique;set<pair<int,vector<Z>>>done;for(auto&x:s.A){sort(x.g.begin(),x.g.end());if(done.emplace(x.w,x.g).second)unique.push_back(move(x));}s.A=move(unique);for(int i=0;i<s.A.size();i++){auto&a=s.A[i];by[a.w].push_back(i);V c;for(auto g:a.g)c.push_back(pc(g));sort(c.rbegin(),c.rend());int ar=c.size();V sum(ar+1);for(int j=0;j<ar;j++)sum[j+1]=sum[j]+c[j];
 for(int m=1;m<=s.n;m++){int r=min(ar,m);while(r>pi[a.w][m]&&m>r+sum[ar-r])--r;pi[a.w][m]=max(r,pi[a.w][m]);}}
 for(int mask=0;mask<1024;mask++)for(int w=1;w<=9;w++)if(mask>>w&1)for(int m=1;m<=s.n;m++)mp[mask][m]=max(mp[mask][m],pi[w][m]);
 for(int w=1;w<=9;w++)stable_sort(by[w].begin(),by[w].end(),[&](int i,int j){return s.A[i].g.size()>s.A[j].g.size();});
 }
 P dp(Z z,int b,int mask,int lvl){int W=s.W(z),C=U(z,b,mask);P best=s.node(s.H(z,b),-1);if(best->v>=C)return best;auto key=make_tuple(z,b,mask);if(cache.count(key))return cache.at(key);int n=pc(z);
 struct E{int k,up;double merit;};vector<E>Q;for(int paid=0;paid<2;paid++)for(int w=9;w>=1;w--)if(((mask>>w&1)==0)==paid&&best->v<C){int b2=b-1-paid,mask2=mask&~(1<<w);if(b2*W<=best->v)continue;int nb=0;for(int j:by[w]){auto&a=s.A[j];if(++nb>2400&&lvl>=1)break;int val=0,up=0,ar=0,big=0;double ent=0;for(Z g:a.g)if(Z y=g&z){val+=s.H(y,b2);up+=U(y,b2,mask2);ar++;big=max(big,pc(y));ent+=s.W(y)*log(double(pc(y)));}
 if(val>best->v){best=s.node(val,j);if(best->v==C)break;}if(b2<2||ar<2||up<=best->v)continue;Q.push_back({j,up,up-.05*ent-.3*big+.025*val});}}
 if(best->v<C&&!Q.empty()){int K=lvl==0?420:lvl==1?48:12;if(Q.size()>K){nth_element(Q.begin(),Q.begin()+K,Q.end(),[](auto&a,auto&b){return a.merit>b.merit;});Q.resize(K);}sort(Q.begin(),Q.end(),[](auto&a,auto&b){return a.merit>b.merit;});set<pair<int,vector<Z>>>seen;for(auto&e:Q){if(best->v==C)break;if(e.up<=best->v)continue;auto&a=s.A[e.k];vector<Z>g;for(auto t:a.g)if(Z y=t&z)g.push_back(y);sort(g.begin(),g.end());if(!seen.emplace(a.w,g).second)continue;int b2=b-1-!(mask>>a.w&1),m2=mask&~(1<<a.w);int up=e.up,v=0;vector<pair<string,P>>ch;sort(g.begin(),g.end(),[&](auto x,auto y){return pc(x)>pc(y);});for(Z y:g){auto t=dp(y,b2,m2,lvl+1);v+=t->v;up-=U(y,b2,m2)-t->v;if(up<=best->v)break;if(t->k>=0)ch.emplace_back(s.T[fz(y)].t,t);}if(up>best->v&&v>best->v)best=s.node(v,e.k,ch);}}
 return cache[key]=best;}
};
int main(int ac,char**av){ifstream f(av[1]);ofstream o(av[2]);string ad,t;int i=0;while(f>>ad){RR r;auto&s=r.s;f>>s.bb>>s.MM>>s.inc>>s.mode>>s.word>>s.n;for(int j=0;j<s.n;j++){f>>t;s.T.emplace_back(t);}r.init(61173);P p=r.dp(s.full,s.bb,1022^s.MM,0);o<<ad<<" "<<s.n<<" "<<s.inc<<" "<<p->v<<" ";emit(o,p);o<<endl;} }
