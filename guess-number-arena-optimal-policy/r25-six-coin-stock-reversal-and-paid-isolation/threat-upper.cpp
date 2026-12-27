// Independent adversarial ceiling: literal decimal words, LIS, run segments and finite information horizon.
#include<bits/stdc++.h>
using namespace std;using U=uint64_t;using Key=tuple<U,int,int,int>;struct D{int k; vector<U> p,m; U single=0; string word; char op; int cut=0;}; U doubletons=0;
int N,M,threshold;U full;int wt[63],posi[63][10],fac[]={1,1,2,6,24,120,720,5040,40320,362880};
vector<string> names;vector<int> Ks;vector<D> rows[10];map<Key,int> tab;unordered_map<U,pair<int,int>> sizes;long long node=0,explore=0;
pair<int,int> sizesof(U s){if(!s)return {0,0};auto it=sizes.find(s);if(it!=sizes.end())return it->second;auto z=sizesof(s&(s-1));int f=wt[__builtin_ctzll(s)];return sizes[s]={z.first+f,max(z.second,f)};}
int settle(U s,int b){auto [w,m]=sizesof(s);return max(0,(b+1)*m-w);}
int clair(U s,int b){return max(settle(s,b),max(b-1,0)*sizesof(s).first);}
void grammar(int k){
 unordered_set<string> different;int d[10],t[10][63]={};int cuts=max(1,k-1),end=1;for(int h=0;h<k;h++)end*=10;
 for(int l=0;l<end;l++){
 int rem=l;for(int j=k;j-->0;){d[j]=rem%10;rem/=10;}
 for(int i=0;i<N;i++){
 int tail[10],sz=0,ys=0,run=1,red=0,match=0,prev=-2;for(int j=0;j<k;j++){int x=posi[i][d[j]];if(x>=0){ys++;int h=lower_bound(tail,tail+sz,x)-tail;tail[h]=x;if(h==sz)sz++;if(x==j)match|=1<<j;}
 if(j){if(x>=0&&prev>=0&&x==prev+1)run++;else{if(run>1)red+=1<<(3*run);run=1;}}prev=x;}if(run>1)red+=1<<(3*run);
 t[0][i]=ys;t[1][i]=sz;t[2][i]=red;int tot=__builtin_popcount(match);for(int j=0;j<cuts;j++){int left=k==1?0:__builtin_popcount(match&((1<<(j+1))-1));t[3+j][i]=10*left+tot-left;}}
 for(int o=0;o<3+cuts;o++){string code(N,' ');int dict[63],u=0;for(int i=0;i<N;i++){int a=t[o][i],j=0;while(j<u&&dict[j]!=a)++j;if(j==u)dict[u++]=a;code[i]=j;}
 if(different.insert(code).second){vector<U> P(u,0);for(int i=0;i<N;i++)P[(int)code[i]]|=1ull<<i;D row;row.k=k;row.p=P;for(int j=0;j<k;j++)row.word.push_back(48+d[j]);row.op=string("YLRG")[min(o,3)];row.cut=o<3||k==1?0:o-2;for(U z:P){if(z&(z-1))row.m.emplace_back(z);else row.single|=z;}rows[k].push_back(move(row));}}}
 stable_sort(rows[k].begin(),rows[k].end(),[](auto&l,auto&r){return l.p.size()>r.p.size();});cout<<"BANK "<<k<<" "<<(3+cuts)*end<<" "<<different.size()<<'\n';}
int ceiling(U s,int b,int avail,int d){
 int ideal=clair(s,b),safe=settle(s,b);if(!d||safe==ideal||b<2)return ideal;
 auto key=make_tuple(s,b,avail,d);auto it=tab.find(key);if(it!=tab.end())return it->second;node++;
 if(d==1&&b>=4){int z=0,c=__builtin_popcountll(s),heavy=__builtin_popcountll(s&doubletons),target=c+heavy;
 for(int k:Ks)if(avail>>k&1)for(auto &r:rows[k]){int rank=r.p.size(),v=c<=rank?c:rank-1;if(v+min(v,heavy)<=z)break;U freebits=r.single&s;for(auto block:r.m){U t=s&block;if((t&(t-1))==0)freebits|=t;}z=max(z,__builtin_popcountll(freebits)+__builtin_popcountll(freebits&doubletons));if(z==target)return tab[key]=ideal;}
 return tab[key]=max(safe,(b-2)*target+z);}
 int best=max(safe,max(0,b-2)*sizesof(s).first);int c=__builtin_popcountll(s);
 for(auto i=Ks.rbegin();i!=Ks.rend();i++){int k=*i;if(!(avail>>k&1))continue;for(auto&r:rows[k]){if((int)r.p.size()<c)break;bool ok=true;for(U p:r.p){U z=p&s;if(z&(z-1)){ok=false;break;}}if(ok)return tab[key]=ideal;}}
 for(auto i=Ks.rbegin();i!=Ks.rend();i++){int k=*i;if(!(avail>>k&1))continue;set<vector<U>> done;
 for(auto&r:rows[k]){int sum=0;vector<U>part;for(U p:r.p)if(p&s){p&=s;sum+=clair(p,b-1);part.push_back(p);}if(sum<=best)continue;
 if(d>1){sort(part.begin(),part.end());if(!done.insert(part).second)continue;for(auto z:part){sum+=ceiling(z,b-1,avail^(1<<k),d-1)-clair(z,b-1);if(sum<=best)break;}}
 best=max(best,sum);if(best==ideal)return tab[key]=ideal;}}
 return tab[key]=best;}
int main(int argc,char**argv){threshold=stoi(argv[1]);int budget=argc>3?stoi(argv[3]):6;int cut;string o,w;cin>>N>>M>>o>>w>>cut;full=(1ull<<N)-1;for(int i=0;i<N;i++){string t;cin>>t;names.push_back(t);wt[i]=fac[9-t.size()];assert(wt[i]==1||wt[i]==2);if(wt[i]==2)doubletons|=1ull<<i;for(int j=0;j<10;j++)posi[i][j]=t.find('0'+j)==string::npos?-1:(int)t.find('0'+j);}int avail=0;vector<pair<int,int>>live;for(int k=1;k<=9;k++)if(!(M>>k&1)){Ks.push_back(k);grammar(k);avail|=1<<k;for(int i=0;i<(int)rows[k].size();i++)live.emplace_back(k,i);}int paid=argc>2?stoi(argv[2]):(budget-2)*sizesof(full).first;cout<<"INDEPENDENT "<<N<<" threshold "<<threshold<<" paid "<<paid<<" settle "<<settle(full,budget)<<'\n';int cap=clair(full,budget);for(int level=0;level<=(argc>4?stoi(argv[4]):4)&&!live.empty();level++){vector<pair<int,int>>next;int maxsurv=0,closed=0,by[10]={};for(auto [k,i]:live){auto&r=rows[k][i];int u=0;for(auto s:r.p)u+=ceiling(s,budget-1,avail^(1<<k),level);maxsurv=max(maxsurv,u);if(u>threshold){if(level>=2 && (argc>5||next.size()<40))cout<<"CAND "<<level<<" "<<u<<" "<<k<<" "<<r.op<<" "<<r.word<<" "<<r.cut<<"\n";next.emplace_back(k,i);by[k]++;}else closed=max(closed,u);}cap=max({min(threshold,cap),maxsurv,paid,settle(full,budget)});cout<<"HORIZON "<<level<<" input "<<live.size()<<" above "<<next.size()<<" max "<<maxsurv<<" maxClosed "<<closed<<" totalCap "<<cap<<" states "<<node<<" by";for(int k:Ks)cout<<" "<<k<<":"<<by[k];cout<<"\n"<<flush;live=move(next);}return cap<=threshold?0:2;}
