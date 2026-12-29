#include <bits/stdc++.h>
using namespace std;using V=vector<int>;using U=uint64_t;
struct Tgt{string t;int n,w,p[10];Tgt(string s):t(s),n(s.size()),w(n==7?2:1){fill(p,p+10,-2);for(int i=0;i<n;i++)p[t[i]-48]=i;}};
struct Q{int k,n,d[9];string s;Q(int k_,string w):k(k_),n(w.size()),s(w){for(int i=0;i<n;i++)d[i]=s[i]-48;}};
int obs(Q const&q,Tgt const&t){
 if(q.k<137){int a=0;for(int i=0;i<q.n;i++)if(t.p[q.d[i]]==i)a+=i<q.k-128?10:1;return a;}
 if(q.k==137){int a=0;for(int i=0;i<q.n;i++)a+=t.p[q.d[i]]>=0;return a;}
 if(q.k==138){unsigned r=0;for(int i=0;i<q.n;i++){int p=t.p[q.d[i]];unsigned x=r|(p<0?0u:1u<<p);r=x&~(x-((r<<1)|1));}return __builtin_popcount(r);}
 // Multiset of lengths of runs >=2, packed by terminal run lengths (same partition as RED histogram).
 int h=0,prev=-5,run=0;for(int i=0;i<q.n;i++){int p=t.p[q.d[i]];if(p>=0&&p==prev+1)++run;else{if(run>=2)h+=1<<(3*(run-2));run=p>=0;}prev=p;}if(run>=2)h+=1<<(3*(run-2));return h;
}
struct Plan{int v,k;string w;vector<pair<string,shared_ptr<Plan>>>ch;};using P=shared_ptr<Plan>;
struct Cand{double merit;int idx,cap;U sig;};
struct Solver{
 vector<Tgt> T;int n,B,M0;mt19937 rng;vector<Q>a;set<pair<int,string>>present;vector<vector<unsigned char>>labels;map<tuple<V,int,int,int>,P>memo;int coreSz=0;int budget=800; // top bank
 void add(int k,string s){if(present.emplace(k,s).second)a.emplace_back(k,s);}
 void randoms(int w,int cnt){for(int j=0;j<cnt;j++){string s;auto pick=[&]()->const string&{return T[rng()%n].t;};auto pad=[&](){while((int)s.size()<w)s+=48+rng()%10;s.resize(w);};int style=j%9;
 if(style==0){pad();}else if(style<=2){for(int i=0;i<w;i++){auto&x=pick();s+=i<(int)x.size()?x[i]:48+rng()%10;}}
 else if(style<=4){s=pick();pad();for(int k=0;k<style-2;k++)s[rng()%w]=48+rng()%10;}
 else if(style<=6){while((int)s.size()<w){auto&x=pick();int l=2+rng()%4;s+=x.substr(rng()%(x.size()-l+1),l);}pad();}
 else if(style==7){auto x=pick();int z=rng()%x.size();rotate(x.begin(),x.begin()+z,x.end());s=x;pad();}
 else{auto x=pick();shuffle(x.begin(),x.end(),rng);s=x;pad();}
 int c=w==1?0:1+rng()%(w-1);add(128+c,s);if(!(j%7))for(int b=1;b<w;b++)add(128+b,s);add(139,s);add(138,s);if(!(j%15))add(137,s);
 }}
 void init(){for(int w=1;w<=3;w++)for(int z=0;z<int(pow(10,w));z++){auto s=to_string(z);s=string(w-s.size(),'0')+s;for(int c=w==1?0:1;c<w;c++)add(128+c,s);for(int k=137;k<=139;k++)add(k,s);}
 for(int w=4;w<=9;w++)randoms(w,200);coreSz=a.size();
 for(int w=4;w<=9;w++)randoms(w,budget);
 for(auto&q:a){vector<unsigned char>L(n);map<int,int>tab;for(int i=0;i<n;i++){auto [it,ok]=tab.emplace(obs(q,T[i]),tab.size());L[i]=it->second;}labels.push_back(move(L));}}
 int weight(const V&z){int v=0;for(int i:z)v+=T[i].w;return v;}
 // one physical read plus hold; homogeneous groups can choose read-certification at zero
 int hold(int W,int h,int b){return max(0,(b+1)*h-W);}
 P dp(const V&z,int b,int M,int depth){
 int W=weight(z),mx=1;for(int i:z)mx=max(mx,T[i].w);int h=hold(W,mx,b),cap=max(h,(b-1)*W);
 auto best=make_shared<Plan>(Plan{h,-1,"",{}});if(h>=cap)return best;
 auto key=make_tuple(z,b,M,depth);if(auto it=memo.find(key);it!=memo.end())return it->second;
 // Tiny remaining states: explicit exact single-shot separating witnesses, the ideal upper is attained if fresh.
 int hist[96]{},mass[96]{},hi[96]{},grp[96];U mix[96]{};
 auto setBest=[&](int v,int id,vector<pair<string,P>> children){if(v>best->v)best=make_shared<Plan>(Plan{v,a[id].k,a[id].s,move(children)});};
 vector<vector<Cand>> beams(6);int limit=depth>=2?7:depth==1?3:1;
 int nact=depth>=2?(int)a.size():coreSz;int available=0;for(int w=1;w<=9;w++)if(!(M>>w&1))available+=w;
 for(int i=0;i<nact;i++){
  int w=a[i].n,b2=b-1-((M>>w)&1);if(b2<0||b2*W<=best->v)continue;
  int ar=0;for(int x:z){int y=labels[i][x];if(!hist[y])grp[ar++]=y;hist[y]++;mass[y]+=T[x].w;hi[y]=max(hi[y],T[x].w);mix[y]+=U(x+17)*U(x+7919)*0x9e3779b97f4a7c15ULL;}
  int ub=0,hv=0,largest=0,single=0;double costs[3]{};U sig=0;
  for(int k=0;k<ar;k++){int l=grp[k],sz=hist[l],mw=mass[l],hk=hold(mw,hi[l],b2);hv+=hk;ub+=max(hk,(b2-1)*mw);sig+=mix[l]*mix[l];largest=max(largest,sz);if(sz==1)single+=mw;else{costs[0]+=mw*(1+max(0.,log(sz/3.2)/log(4.2)));costs[1]+=mw*(1+max(0.,log(sz/6.)/log(5.)));costs[2]+=mw*(1+max(0.,log(sz/2.)/log(3.)));}
   hist[l]=mass[l]=hi[l]=0;mix[l]=0;}
  setBest(hv,i,{});if(best->v==cap)break;if(ar<=1||ub<=best->v)continue;
  double fc=(b-b2)*W+.006*w*W;double v[6]={-fc-costs[0],-fc-costs[1],-fc-costs[2],double(ub)-0.03*largest-0.007*w,double(hv)-0.4*costs[0]-0.2*fc,-fc-costs[0]-0.32*largest};
  for(int u=0;u<6;u++){auto&K=beams[u];double mer=v[u];if((int)K.size()==limit&&mer<=K.back().merit)continue;bool dup=false;for(auto&c:K)if(c.sig==sig&&a[c.idx].n==w){dup=true;break;}if(dup)continue;Cand Z{mer,i,ub,sig};K.insert(lower_bound(K.begin(),K.end(),Z,[](auto&x,auto&y){return x.merit>y.merit;}),Z);if((int)K.size()>limit)K.pop_back();}
 }
 if(best->v<cap){set<pair<U,int>>seen;for(auto&K:beams)for(auto&c:K){if(c.cap<=best->v)continue;int i=c.idx,w=a[i].n;if(!seen.emplace(c.sig,w).second)continue;map<unsigned,V>g;for(int x:z)g[labels[i][x]].push_back(x);
 vector<pair<string,P>>ch;int v=0;for(auto&[l,y]:g){P p=dp(y,b-1-(M>>w&1),M|1<<w,min<int>(z.size()>12?max(0,depth-1):0,1));v+=p->v;if(p->k>=0)ch.emplace_back(T[y[0]].t,p);}
 setBest(v,i,move(ch));}}
 return memo[key]=best;
 }
};
void emit(ostream&o,P p){if(p->k<0){o<<"null";return;}o<<"["<<p->k<<",\""<<p->w<<"\",[";bool first=true;for(auto&[s,x]:p->ch){if(!first)o<<",";first=false;o<<"[\""<<s<<"\",";emit(o,x);o<<"]";}o<<"]]";}
int main(int ac,char**av){ifstream f(av[1]);ofstream o(av[2]);int seed=ac>3?atoi(av[3]):57037,budget=ac>4?atoi(av[4]):800;string ad,q,t;int b,M,old,k,n;while(f>>ad>>b>>M>>old>>k>>q>>n){Solver s;s.B=b;s.M0=M;s.n=n;s.rng.seed(seed);s.budget=budget;V all;for(int i=0;i<n;i++){f>>t;s.T.emplace_back(t);all.push_back(i);}s.add(k,q);s.init();P p=s.dp(all,b,M,2);o<<ad<<" "<<n<<" "<<old<<" "<<p->v<<" ";emit(o,p);o<<endl;cerr<<ad<<" "<<n<<" "<<old<<" -> "<<p->v<<" memo "<<s.memo.size()<<endl;}return 0;}
