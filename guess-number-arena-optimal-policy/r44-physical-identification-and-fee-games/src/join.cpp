#include "../up/kernel.hpp"
// In contrast to the scalar pivot sum, concatenate actual adjacent-link masks, quotienting
// by vector equality. One 256-entry table maps a full mask to a reply partition label.
struct Half{array<uint8_t,192> m{};int q,mult;};
vector<Half> bank[2][10];
void build(int z,int w){map<array<uint8_t,192>,int> ids[10];for(int q=0;q<p10(w);q++){auto s=digits(w,q);int p=(z?s.front():s.back())-'0';array<uint8_t,192>a{};for(int j=1;j<w;j++){int d=s[j-1]-'0',e=s[j]-'0';for(int i=0;i<N;i++)a[i]|=(posi[i][d]&&posi[i][e]==posi[i][d]+1)<<(j-1);}auto [it,b]=ids[p].emplace(a,bank[z][p].size());if(b)bank[z][p].push_back({a,q,0});bank[z][p][it->second].mult++;}}
int main(int ac,char**av){init();safeRanks();int w=atoi(av[1]),l=(w+1)/2,r=w+1-l,cut=atoi(av[3]);loadrank(av[2]);auto &t=rt(4,158);build(0,l);build(1,r);
 long long pairs=0;for(int p=0;p<10;p++)pairs+=1ll*bank[0][p].size()*bank[1][p].size();cerr<<"pairs "<<pairs<<endl;
 array<long long,64>rank{};array<long long,1024>caps{};int best=0,rep=0,rem=0;map<vector<uint8_t>,pair<int,int>> high;
 for(int p=0;p<10;p++)for(auto&x:bank[0][p])for(auto&y:bank[1][p]){uint8_t vals[192];uint8_t cnt[64]{},h[64]{};uint64_t seen=0;int mult=x.mult*y.mult;
 for(int i=0;i<N;i++){int v=lab[w][x.m[i]|(y.m[i]<<(l-1))];vals[i]=v;cnt[v]++;h[v]+=weights[i]-1;seen|=1ull<<v;}int k=__builtin_popcountll(seen),u=0;
 while(seen){int j=__builtin_ctzll(seen);seen&=seen-1;u+=t[cnt[j]][h[j]];}rank[k]+=mult;caps[u]+=mult;
 int q=x.q*p10(r-1)+y.q%p10(r-1);if(u>best)best=u,rep=q;if(k<cut)rem=max(rem,u);
 if(k>=cut){array<int8_t,64> ren;ren.fill(-1);int z=0;vector<uint8_t>a(N);for(int i=0;i<N;i++){if(ren[vals[i]]<0)ren[vals[i]]=z++;a[i]=ren[vals[i]];}auto[it,b]=high.emplace(a,make_pair(q,0));it->second.second+=mult;}}
 long long phys=accumulate(rank.begin(),rank.end(),0ll);assert(phys==p10(w));cout<<"sum "<<w<<" "<<pairs<<" "<<phys<<" "<<high.size()<<" best "<<best<<" "<<digits(w,rep)<<" below "<<cut<<" "<<rem<<endl;for(int j=1;j<64;j++)if(rank[j])cout<<"rank "<<j<<" "<<rank[j]<<endl;for(int j=0;j<1024;j++)if(caps[j])cout<<"cap "<<j<<" "<<caps[j]<<endl;
 ofstream f(av[4],ios::binary);for(auto&[a,x]:high){int header[]={x.first,x.second};f.write((char*)header,8);f.write((char*)a.data(),N);} }
