#include "../up/rank.hpp"
using Vv=vector<U>;struct A{int w,m,q;Vv g;};vector<A>sm[5],pay;int cutoff;bool allRanks=false;array<set<Vv>,5> uniq;set<Vv> pp;
Vv canonical(Vv v){sort(v.begin(),v.end());return v;}
void add(int w,int m,int q,Vv g){g=canonical(g);if(g.size()<2)return;if(w<=4){if(uniq[w].insert(g).second)sm[w].push_back({w,m,q,g});}else if(pp.insert(g).second)pay.push_back({w,m,q,g});}
void literal(int w,int m,int q){int d[10];for(int j=w-1,z=q;j>=0;j--){d[j]=z%10;z/=10;}observe(w,d,10);map<int,U>g;for(int i=0;i<N;i++)g[repl[m][i]]|=U(1)<<i;Vv v;for(auto&z:g)v.push_back(z.second);add(w,m,q,v);}
struct Sol{short l,h;const A* ac;};using Key=tuple<U,int,int,int>;map<Key,Sol> dp;
int firstfee=0; // when nonzero, restrict only this step (or stop)
Sol solve(U s,int b,int F,int only=0){
 if(pc(s)<=1||b<=1){int v=stop(s,b);return {(short)v,(short)v,0};}
 Key k{s,b,F,only};if(auto it=dp.find(k);it!=dp.end())return it->second;
 int l=stop(s,b),h=l;const A* best=nullptr;int cap=val(rt(b,F),s);
 if((only==0||only==5)&&b>=3)h=max(h,val(al(b-2,F,cutoff-1),s)); // unretained long paid actions only
 struct Try{int upper,lo,c,f;const A*a;};vector<Try>cand;
 auto scan=[&](const vector<A>&bank,int c,int f){if(b<=c)return;auto&t=rt(b-c,f);vector<int>lim(N+1);for(int r=1;r<=N;r++)lim[r]=val(al(b-c,f,r),s);for(auto&a:bank){
 if(l==cap)break;if(lim[a.g.size()]<=l)break;int u=0,v=0,n=0;for(U z:a.g)if((z&=s)){u+=val(t,z);v+=stop(z,b-c);n++;}
 if(n<2)continue;if(v>l){l=v;best=&a;}if(u>l)cand.push_back({u,v,c,f,&a});}};
 for(int w=1;w<=4;w++)if(!only||only==w)scan(sm[w],(F>>w&1)?1:2,F&~(1<<w));if(!only||only==5)scan(pay,2,F);sort(cand.begin(),cand.end(),[](auto a,auto b){return make_pair(-a.upper,-a.lo)<make_pair(-b.upper,-b.lo);});
 set<tuple<int,int,Vv>>seen;
 for(auto e:cand){if(e.upper<=l)break;Vv gs;for(auto z:e.a->g)if(z&s)gs.push_back(z&s);sort(gs.begin(),gs.end());if(!seen.emplace(e.c,e.f,gs).second)continue;int u=e.upper,v=0;auto&t=rt(b-e.c,e.f);
 for(U g:gs){Sol q=solve(g,b-e.c,e.f);u+=q.h-val(t,g);v+=q.l;if(u<=l)break;}if(u>l){h=max(h,u);if(v>l){l=v;best=e.a;}}}
 return dp[k]={(short)l,(short)max(l,h),best};
}
string plan(U s,int b,int F,int only=0){auto z=solve(s,b,F,only);if(!z.ac)return "null";auto&a=*z.ac;int f=F&~(1<<a.w),c=1+!(F>>a.w&1);auto q=to_string(a.q);q=string(a.w-q.size(),'0')+q;
 string p="["+to_string(K(a.m,a.w))+",\""+q+"\",[";bool first=true;for(auto g:a.g)if(g&s){g&=s;auto ch=plan(g,b-c,f);if(ch!="null"){if(!first)p+=",";first=false;p+="[\""+T[ix(g)]+"\","+ch+"]";}}return p+"]]";}
int main(int ac,char**av){setup();assert(H<10);string path=av[1];cutoff=atoi(av[2]);for(int w=1;w<=4;w++){build(w);for(int j=0;j<(int)B[w].q.size();j++){int z=B[w].q[j].code;add(w,z%10,z/10,cells(ALL,w,j));}}
 ifstream f(path+".bank",ios::binary);assert(f);int h[3];vector<unsigned char>v(N);while(f.read((char*)h,12)){assert(f.read((char*)v.data(),N));U row[64]{};for(int i=0;i<N;i++)row[v[i]]|=U(1)<<i;Vv g;for(auto z:row)if(z)g.push_back(z);add(h[0],h[1],h[2],g);}
 ifstream old(path+".words");int k;string q;while(old>>k>>q)literal(q.size(),k>=137?k-137:q.size()==1?3:k-126,stoi(q));mt19937 rng(430131);
 for(int w=5;w<=9;w++){int pw=1;for(int i=0;i<w;i++)pw*=10;for(int i=0;i<1000;i++){int q=rng()%pw;for(int m=0;m<w+2;m++)literal(w,m,q);}
 for(auto t:T){for(int j=0;j+w<=(int)t.size();j++){int q=stoi(t.substr(j,w));for(int m=0;m<w+2;m++)literal(w,m,q);}}}
 auto sortbank=[](vector<A>&v){stable_sort(v.begin(),v.end(),[](auto&a,auto&b){return a.g.size()>b.g.size();});};
 for(int w=1;w<=4;w++)sortbank(sm[w]);sortbank(pay);cerr<<"long "<<pay.size()<<endl;
 for(int only:{1,2,3,4,5}){auto v=solve(ALL,5,30,only);string P=plan(ALL,5,30,only);int w=only,fee=only==5?2:1,FF=30&~(1<<w);
 // Under a *restricted first width* an uninformative legal first action can
 // be better than stopping: it consumes the token and unlocks the later policy.
 // All targets here share digit 0; the literal yellow 0...0 is constant at each w.
 for(auto&t:T)assert(t.find('0')!=string::npos);
 auto idle=solve(ALL,5-fee,FF);v.h=max(v.h,idle.h);
 if(idle.l>v.l){v.l=idle.l;auto next=plan(ALL,5-fee,FF);P="[137,\""+string(w,'0')+"\",["+(next=="null"?string(""):"[\""+T[0]+"\","+next+"]")+"]]";}
 cout<<"fee "<<only<<" "<<v.l<<" "<<v.h<<" "<<P<<endl;}
}
