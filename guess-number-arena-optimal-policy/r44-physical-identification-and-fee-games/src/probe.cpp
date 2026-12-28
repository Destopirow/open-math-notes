#include "../up/rank.hpp"
// Upper-only Bellman: an upper for an omitted family may serve as incumbent when
// pruning competing upper bounds. It never has to be counted as a feasible policy.
struct R{vector<U> g;};vector<R> S[5],P;vector<vector<unsigned>>hits;vector<unsigned>scratch;map<U,vector<int>>lists;int PR,depth=4;long long stored=0,seen=0;
void prep(const string&p){setup();for(int w=1;w<=4;w++){build(w);for(int i=0;i<int(B[w].q.size());i++){auto g=cells(ALL,w,i);if(g.size()>=2)S[w].push_back({g});}}
 ifstream f(p,ios::binary);assert(f);int hd[3];uint8_t a[64];while(f.read((char*)hd,12)){assert(f.read((char*)a,N));vector<U>gs(1+*max_element(a,a+N));for(int i=0;i<N;i++)gs[a[i]]|=U(1)<<i;assert(gs.size()>=9&&gs.size()<32);P.push_back({move(gs)});}
 sort(P.begin(),P.end(),[](auto&a,auto&b){return a.g.size()>b.g.size();});PR=8;if(!P.empty())PR=P[0].g.size();
 // A previously used width 1-4 is also paid. These true small ranks are <=8.
 for(int w=1;w<=4;w++)assert(ranks[w]<=8);
 if(depth==5)return;hits.assign(N,vector<unsigned>(P.size()));for(int j=0;j<int(P.size());j++)for(int k=0;k<int(P[j].g.size());k++)for(U m=P[j].g[k];m;m&=m-1)hits[ix(m)][j]=1u<<k;}
void select(U m,vector<int>&z){scratch.assign(P.size(),0);for(U a=m;a;a&=a-1){auto*h=hits[ix(a)].data(),*x=scratch.data();for(int j=0;j<int(P.size());j++)x[j]|=h[j];}for(int j=0;j<int(P.size());j++){int r=pc(scratch[j]);if(r>=9)z.push_back(j*32+r);}}
map<tuple<U,int,int>,int>memo;
int price(U s,int b,int F,int floor=0){if(pc(s)<=1||b<=1)return max(floor,stop(s,b));auto key=make_tuple(s,b,F);if(!floor)if(auto it=memo.find(key);it!=memo.end())return it->second;
 int best=max(floor,stop(s,b)),cap=val(rt(b,F),s);
 if(cap<=best)return best;
 if(b>=3)best=max(best,val(al(b-2,F,min(b<depth?PR:8,N)),s));
 auto eval=[&](const R&r,int c,int f){auto&t=rt(b-c,f);int v=0;U zs[32];int n=0;for(U g:r.g)if(U m=g&s){v+=val(t,m);zs[n++]=m;}if(n<2||v<=best)return;
 for(int j=0;j<n&&v>best;j++){U m=zs[j];v+=price(m,b-c,f)-val(t,m);}best=max(best,v);};
 for(int w=1;w<=4&&best<cap;w++)if(F>>w&1){int f=F^(1<<w);if(val(al(b-1,f,ranks[w]),s)<=best)continue;for(auto&r:S[w]){eval(r,1,f);if(best>=cap)break;}}
 if(b>=depth&&best<cap&&val(al(b-2,F,PR),s)>best){int lim[32];for(int r=9;r<=PR;r++)lim[r]=val(al(b-2,F,r),s);
 if(s==ALL){for(auto&r:P){if(lim[r.g.size()]<=best)break;eval(r,2,F);}}
 else{vector<int>tmp;const vector<int>*list=&tmp;auto it=lists.find(s);if(it!=lists.end())list=&it->second;else{select(s,tmp);if(stored+tmp.size()<4000000){stored+=tmp.size();list=&lists.emplace(s,move(tmp)).first->second;}}
 for(int v:*list){auto&r=P[v/32];if(lim[r.g.size()]<=best)break;if(lim[v%32]>best)eval(r,2,F);}}}
 assert(best<=max(floor,cap));seen++;if(!floor)memo[key]=best;return best;}
int main(int ac,char**av){depth=atoi(av[3]);assert(depth==4||depth==5);prep(av[1]);int floor=atoi(av[2]);int u=price(ALL,5,30,floor);cout<<"upper "<<u<<" floor "<<floor<<" paid "<<P.size()<<" rank "<<PR<<" memo "<<memo.size()<<endl;}
