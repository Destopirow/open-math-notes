#define main old_entry
#include "portfolio.cpp"
#undef main
using Z=uint64_t;int pc(Z x){return __builtin_popcountll(x);}int fz(Z x){return __builtin_ctzll(x);}
struct Act{int k,w;string q;vector<Z>g;};
struct O{
 vector<Tgt>T;int n,bb,MM,inc,mode;string word;Z heavy=0,full;mt19937 gen;vector<Act>A;set<pair<int,string>>seen;int tiny,mid;
 int W(Z x){return pc(x)+pc(x&heavy);}int H(Z x,int b){return max(0,(b+1)*(1+!!(x&heavy))-W(x));}
 void put(int k,string q){if(!seen.emplace(k,q).second)return;Q t(k,q);int labs[65],ar=0;vector<Z>g;for(int i=0;i<n;i++){int v=obs(t,T[i]),j=0;for(;j<ar;j++)if(labs[j]==v)break;if(j==ar){labs[ar++]=v;g.push_back(0);}g[j]|=1ULL<<i;}if(ar>1)A.push_back({k,(int)q.size(),q,move(g)});}
 void exact(int w){string s(w,'0');function<void(int)>fn=[&](int j){if(j==w){for(int c=w==1?0:1;c<w;c++)put(128+c,s);if(is_sorted(s.begin(),s.end()))put(137,s);put(138,s);if(w>1)put(139,s);return;}for(char d='0';d<='9';d++){s[j]=d;fn(j+1);}};fn(0);}
 void randw(int w,int count){for(int j=0;j<count;j++){string s;auto&x=T[gen()%n].t;int st=j%8;if(st==0)s=x;else if(st<=2){for(int k=0;k<w;k++){auto&a=T[gen()%n].t;s+=k<(int)a.size()?a[k]:'0'+gen()%10;}}else if(st<=4){while((int)s.size()<w){auto&x=T[gen()%n].t;int l=2+gen()%4;s+=x.substr(gen()%(x.size()-l+1),l);}}else if(st<=6){s=x;rotate(s.begin(),s.begin()+gen()%s.size(),s.end());if(st==6)swap(s[gen()%s.size()],s[gen()%s.size()]);}while((int)s.size()<w)s+=48+gen()%10;s.resize(w);if(!(j%3))s[gen()%w]=48+gen()%10;int c=1+gen()%(w-1);put(128+c,s);if(j%3==0)for(c=1;c<w;c++)put(128+c,s);put(138,s);put(139,s);}}
 vector<int>S[10];unordered_map<Z,array<int,10>>seals;
 void init(){full=n==64?~0ULL:(1ULL<<n)-1;for(int i=0;i<n;i++)if(T[i].w==2)heavy|=1ULL<<i;
 put(mode,word);for(int w=1;w<=3;w++)exact(w);for(int w=4;w<=9;w++)randw(w,80);tiny=A.size();
 for(int w=4;w<=9;w++)randw(w,600);mid=A.size();
 for(int i=0;i<mid;i++)S[A[i].w].push_back(i);for(int w=1;w<=9;w++)stable_sort(S[w].begin(),S[w].end(),[&](int i,int j){return A[i].g.size()>A[j].g.size();});
 for(int w=4;w<=5;w++)if(!(MM>>w&1))exact(w);for(int w=4;w<=9;w++)randw(w,3500);}
 int sep(Z z,int w){auto[it,ok]=seals.try_emplace(z);if(ok)it->second.fill(-2);int&i=it->second[w];if(i!=-2)return i;int sz=pc(z);for(int j:S[w]){if((int)A[j].g.size()<sz)break;bool yes=true;for(Z x:A[j].g){Z y=x&z;if(y&(y-1)){yes=false;break;}}if(yes)return i=j;}return i=-1;}
 P node(int v,int i,vector<pair<string,P>>c={}){if(i<0)return make_shared<Plan>(Plan{v,-1,"",{}});return make_shared<Plan>(Plan{v,A[i].k,A[i].q,move(c)});}
 map<tuple<Z,int,int,int>,P>memo;
 struct Cand{double rate;int i,ub;Z sig;};double lv[65][3]{};
 P dp(Z z,int b,int M,int depth,int cutoff=0){int h=H(z,b),sz=pc(z),W0=W(z),ceil=(b-1)*W0;if(h>=ceil)return node(h,-1);auto key=make_tuple(z,b,M,depth);if(auto it=memo.find(key);it!=memo.end())return it->second;
 P best=node(h,-1);if(sz<=15)for(int rp=0;rp<=1;rp++){for(int w=1;w<=9;w++)if((M>>w&1)==rp){int i=sep(z,w);if(i>=0){int sc=(b-1-rp)*W0;if(sc>best->v)best=node(sc,i);if(!rp)return memo[key]=best;break;}}}
 int K=depth==3?42:depth==2?9:depth==1?3:1, len=depth==3?A.size():depth==2?mid:tiny;vector<Cand>beams[5];
 for(int i=0;i<len;i++){auto&a=A[i];int b2=b-1-(M>>a.w&1);if(b2*W0<=max(best->v,cutoff))continue;int ar=0,ub=0,v=0,mx=0;double val[3]{};Z hash=0;for(Z c:a.g){Z y=c&z;if(y){ar++;int m=W(y),j=pc(y),h2=H(y,b2);v+=h2;ub+=max(h2,(b2-1)*m);mx=max(mx,j);hash+=y*(y^(y>>29))*0x94d049bb133111ebULL;for(int u=0;u<3;u++)val[u]+=m*lv[j][u];}}
 if(v>best->v)best=node(v,i);if(ar<2||ub<=max(best->v,cutoff))continue;double fee=(b-b2)*W0;double rat[5]={-fee-val[0],-fee-val[1],-fee-val[2],ub-0.09*mx-.003*fee,v-.43*val[0]-.22*fee};
 for(int u=0;u<5;u++){auto&vec=beams[u];if((int)vec.size()>=K&&vec.back().rate>=rat[u])continue;bool dup=false;for(auto&c:vec)if(c.sig==hash&&A[c.i].w==a.w){dup=true;break;}if(dup)continue;Cand c{rat[u],i,ub,hash};vec.insert(lower_bound(vec.begin(),vec.end(),c,[](auto&x,auto&y){return x.rate>y.rate;}),c);if((int)vec.size()>K)vec.pop_back();}}
 set<int>tried;for(auto&vv:beams)for(auto&x:vv){if(x.ub<=max(best->v,cutoff)||!tried.insert(x.i).second)continue;auto&a=A[x.i];int b2=b-1-(M>>a.w&1),ub=x.ub,v=0;vector<pair<string,P>>ch;bool dead=false;for(Z c:a.g){Z y=c&z;if(!y)continue;int up=max(H(y,b2),(b2-1)*W(y));auto p=dp(y,b2,M|1<<a.w,max(0,depth-1));v+=p->v;ub-=up-p->v;if(ub<=max(best->v,cutoff)){dead=true;break;}if(p->k>=0)ch.emplace_back(T[fz(y)].t,p);}if(!dead&&v>best->v)best=node(v,x.i,move(ch));}
 return memo[key]=best;}
};
int sieve_main(int ac,char**av){ifstream f(av[1]);ofstream out(av[2]);string addr,t;while(f>>addr){O s;f>>s.bb>>s.MM>>s.inc>>s.mode>>s.word>>s.n;assert(s.n<=64);for(int i=0;i<s.n;i++){f>>t;s.T.emplace_back(t);}for(int j=2;j<=64;j++)for(int u=0;u<3;u++)s.lv[j][u]=1.+max(0.,log(j/(u==0?4.:u==1?2.:7.))/log(4.+u));s.gen.seed(57039);s.init();auto p=s.dp(s.full,s.bb,s.MM,3,s.inc);out<<addr<<" "<<s.n<<" "<<s.inc<<" "<<p->v<<" ";emit(out,p);out<<endl;cerr<<addr<<" "<<s.n<<" "<<s.inc<<" -> "<<p->v<<" bank "<<s.A.size()<<" memo "<<s.memo.size()<<endl;}return 0;}
