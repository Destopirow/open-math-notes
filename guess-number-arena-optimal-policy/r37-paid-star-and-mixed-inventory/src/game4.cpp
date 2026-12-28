// Bounded menu of ordinary numerical game queries; solve its four-credit tail without a beam.
#include "../up/kernel/game.hpp"
using ll=long long;struct MenuRec{int v,r;};unordered_map<U,MenuRec> memo[5][32];
vector<int> fresh[4],paidHeads;int nvis[5]{},maxb;ll scans[5]{},hit1,cheap;
int upper2(U a){return max(stop(a,2),mass(a));} // one credited split left, every target clear at b=1.
int ub(U a,int b){if(b<=1)return stop(a,b);if(b==2)return upper2(a);return max(stop(a,b),(b-1)*mass(a));}
MenuRec go(U m,int b,int F){if(pc(m)<=1||b<=1)return{stop(m,b),-1};auto &memoB=memo[b][F];auto got=memoB.find(m);if(got!=memoB.end())return got->second;MenuRec best{stop(m,b),-1};int cap=ub(m,b),ms=mass(m);
auto eval=[&](int id,int bb,int ff){++scans[b];auto &r=R[id];int u=0;for(U a:r.bins)if(a&=m)u+=ub(a,bb);if(u<=best.v)return;int v=0;if(bb==1)v=u;else for(U a:r.bins)if(a&=m){int s=go(a,bb,ff).v;v+=s;u+=s-ub(a,bb);if(u<=best.v)return;}if(v>best.v)best={v,id};};
for(int w=3;w>=1&&best.v<cap;w--)if(F>>w&1)for(int id:bank[w]){eval(id,b-1,F^(1<<w));if(best.v==cap)break;}
if(b>=3&&best.v<(b-2)*ms){for(int id:paidHeads){int w=R[id].w;if(F>>w&1)continue;eval(id,b-2,F);if(best.v>=(b-2)*ms)break;}}
++nvis[b];memoB[m]=best;return best;}
string plan(U m,int b,int F){auto p=go(m,b,F);if(p.r<0)return"null";auto &r=R[p.r];int c=fee(r.w,F);string s="["+to_string(r.k)+",\""+r.q+"\",[";bool first=true;for(U a:r.bins)if(a&=m){auto t=plan(a,b-c,F&~(1<<r.w));if(t!="null"){if(!first)s+=",";first=false;s+="[\""+T[ix(a)]+"\","+t+"]";}}return s+"]]";}
int main(int argc,char**argv){string s;int w,c;while(cin>>s>>w>>c){T.push_back(s);W.push_back(w);col.push_back(c);H+=w==2;}N=T.size();assert(N>0&&N<=47);init();if(argc>=4){ifstream f(argv[3]);int k;while(f>>k>>s)add(k,s);}for(int w=1;w<=9;w++)for(int i:bank[w])paidHeads.push_back(i);sort(paidHeads.begin(),paidHeads.end(),[](int x,int y){return R[x].bins.size()!=R[y].bins.size()?R[x].bins.size()>R[y].bins.size():x<y;});int F=stoi(argv[1]),b=stoi(argv[2]);assert((F&~14)==0&&b<=4);auto res=go(all,b,F);cout<<res.v<<" "<<ub(all,b)<<" "<<plan(all,b,F)<<endl;cerr<<"bank "<<paidHeads.size()<<" visits ";for(int j=2;j<=4;j++)cerr<<nvis[j]<<"/"<<scans[j]<<" ";cerr<<"\n";return 0;}
