#define main census_unused_main
#include "../up/widths.cpp"
int paidR=30;
#undef main
// The root census may use the 1<->2 orbit because its whole posterior is invariant.
// A conditioned child need not be invariant. Prices here include BOTH a bank row and its conjugate.
struct BR{int w;vector<Mask> g;};vector<BR> small[10],large;map<pair<Mask,int>,int> cache;
Mask image(Mask m){Mask z;static int perm[192];static bool ready=false;if(!ready){for(int i=0;i<N;i++){auto s=T[i];for(auto&c:s)if(c=='1')c='2';else if(c=='2')c='1';perm[i]=find(T,T+N,s)-T;assert(perm[i]<N);}ready=true;}for(int k=0;k<3;k++){u64 a=m.a[k];while(a){int i=64*k+__builtin_ctzll(a);a&=a-1;z.put(perm[i]);}}return z;}
void makeSmall(){for(int w=1;w<=4;w++){set<vector<Mask>>uniq;for(int q=0;q<p10(w);q++)for(int m=0;m<max(4,w+2);m++)uniq.insert(partition(w,q,m));for(auto &gs:uniq)small[w].push_back({w,gs});cerr<<"small "<<w<<" "<<small[w].size()<<endl;}}
int lowR=7;set<vector<Mask>>unik;
void addLarge(vector<Mask>g){if((int)g.size()<=lowR)return;sort(g.begin(),g.end());if(unik.insert(g).second)large.push_back({7,g});}
void rl7(int len,int prev,int orbit){if(len==7){array<Mask,32>bin{};unsigned labmask=0;for(int i=0;i<N;i++)labmask|=1u<<lab[7][st[len].R[i]];if(__builtin_popcount(labmask)>lowR){for(int i=0;i<N;i++)bin[lab[7][st[len].R[i]]].put(i);vector<Mask>g;for(auto z:bin)if(z.nz())g.push_back(z);addLarge(g);if(orbit==2){for(auto&z:g)z=image(z);addLarge(g);}}return;}for(int d=0;d<10;d++){if(orbit==1&&d==2)continue;int bit=len?1<<(len-1):0;for(int i=0;i<N;i++)st[len+1].R[i]=st[len].R[i]|(bit&adj[prev][d][i]);rl7(len+1,d,orbit==2||d==1?2:1);}}
void makeLarge(){for(int i=0;i<N;i++)for(int x=0;x<10;x++)for(int d=0;d<10;d++)adj[x][d][i]=(posi[i][x]&&posi[i][d]==posi[i][x]+1)?65535:0;rl7(0,0,1);
 int w=7;vector<vector<int>>opt(w);for(int j=0;j<w;j++){map<Mask,int>groups;for(int d=0;d<10;d++){Mask z;for(int i=0;i<N;i++)if(posi[i][d]==j+1)z.put(i);if(z==all)z={};groups.emplace(z,d);}for(auto&[x,d]:groups)opt[j].push_back(d);}
 function<void(int,int)>rec=[&](int j,int q){if(j==w){for(int m=3;m<w+2;m++)addLarge(partition(w,q,m));return;}for(auto d:opt[j])rec(j+1,q*10+d);};rec(0,0);
 int lcs=1+min(w,dist());set<int>ys;for(int i=0;i<N;i++){int v=0;for(char c:T[i])v|=1<<(c-'0');ys.insert(v);}assert(lcs<=lowR&&ys.size()<=size_t(lowR));unik.clear();sort(large.begin(),large.end(),[](auto&a,auto&b){return a.g.size()>b.g.size();});cerr<<"large>r "<<lowR<<" rows "<<large.size()<<endl;}
int one(Mask m,int b,int F){if(auto it=cache.find({m,F});it!=cache.end())return it->second;
 auto s=feature(m);int cap=rt(b,F)[s.n][s.h],hi=max(stop(m,b),split(b-2,F,paidR)[s.n][s.h]);if(hi==cap||s.n<=1)return cap;
 for(int w:{1,2,3,4,7})if(F>>w&1){int f=F^(1<<w);auto&t=rt(b-1,f);if(w==7)hi=max(hi,split(b-1,f,lowR)[s.n][s.h]);if(hi>=cap)break;
  auto&bank=w==7?large:small[w];vector<int>rlim(rankCap[w]+1);for(int r=1;r<=rankCap[w];r++)rlim[r]=split(b-1,f,r)[s.n][s.h];
  for(const auto&a:bank){if(rlim[a.g.size()]<=hi){if(w==7)break;continue;}int v=0;for(auto g:a.g){auto z=feature(g&m);v+=t[z.n][z.h];}hi=max(hi,v);if(hi==cap)break;}}
 return cache[{m,F}]=hi;}

map<tuple<Mask,int,int>,int>solv;
vector<vector<unsigned short>> sevenLabels;map<Mask,vector<int>> sevenMemo;vector<unsigned short> sevenScratch;size_t sevenStored=0;
void sevenInit(){if(!sevenLabels.empty())return;sevenLabels.assign(N,vector<unsigned short>(large.size()));for(int j=0;j<(int)large.size();j++){auto&g=large[j].g;assert(g.size()<=16);for(int k=0;k<(int)g.size();k++)for(int l=0;l<3;l++)for(u64 a=g[k].a[l];a;a&=a-1)sevenLabels[64*l+__builtin_ctzll(a)][j]=1u<<k;}}
const vector<int>&sevenList(Mask s,vector<int>&tmp){if(auto it=sevenMemo.find(s);it!=sevenMemo.end())return it->second;sevenInit();sevenScratch.assign(large.size(),0);for(int k=0;k<3;k++)for(u64 a=s.a[k];a;a&=a-1){auto*h=sevenLabels[64*k+__builtin_ctzll(a)].data();auto*v=sevenScratch.data();for(size_t j=0;j<large.size();j++)v[j]|=h[j];}for(size_t j=0;j<large.size();j++){int r=__builtin_popcount(sevenScratch[j]);if(r>lowR)tmp.push_back(int(j)*32+r);}if(sevenStored+tmp.size()<16000000){sevenStored+=tmp.size();return sevenMemo.emplace(s,move(tmp)).first->second;}return tmp;}
int multi(Mask m,int b,int F){
 auto k=make_tuple(m,b,F);if(auto it=solv.find(k);it!=solv.end())return it->second;
 auto s=feature(m);int cap=rt(b,F)[s.n][s.h],best=stop(m,b);
 if(s.n<=1||b<=1)return best;
 if(b>=3)best=max(best,split(b-2,F,paidR)[s.n][s.h]);
 if((F>>7)&1)best=max(best,split(b-1,F^(1<<7),lowR)[s.n][s.h]);
 if(best==cap)return cap;
 struct Gate{int u,w;const BR* row;};vector<Gate> candidates;
 for(int w:{1,2,3,4,7})if(F>>w&1){int f=F^(1<<w);auto&t=rt(b-1,f);vector<int>lim(rankCap[w]+1);for(int r=1;r<=rankCap[w];r++)lim[r]=split(b-1,f,r)[s.n][s.h];
 auto test=[&](const BR&a,int r){if(lim[r]<=best)return;int u=0,l=0,n=0;for(Mask g:a.g){Mask z=m&g;auto h=feature(z);u+=t[h.n][h.h];l+=hold(h.n,h.h,b-1);n+=h.n!=0;}if(n<2)return;best=max(best,l);if(u>best)candidates.push_back({u,w,&a});};
 if(w<7){for(auto&a:small[w]){test(a,a.g.size());if(best==cap)return solv[k]=best;}}
 else if(lim.back()>best){vector<int>tmp;auto&sel=sevenList(m,tmp);for(auto key:sel){auto&a=large[key/32];if(lim[a.g.size()]<=best)break;test(a,key%32);if(best==cap)return solv[k]=best;}}}
 sort(candidates.begin(),candidates.end(),[](auto&a,auto&b){return a.u>b.u;});set<pair<int,vector<Mask>>>seen;
 for(auto &e:candidates){if(e.u<=best)break;int f=F^(1<<e.w);auto&t=rt(b-1,f);vector<Mask>gs;for(auto g:e.row->g)if((g=g&m).nz())gs.push_back(g);sort(gs.begin(),gs.end());if(!seen.emplace(f,gs).second)continue;int u=e.u;for(auto z:gs){auto h=feature(z);u+=multi(z,b-1,f)-t[h.n][h.h];if(u<=best)break;}best=max(best,u);}
 return solv[k]=best;
}
int runPrice(int argc,char**argv){init();safeRanks();loadrank(argv[1]);int y=stoi(argv[2]),F=158;lowR=stoi(argv[3]);makeSmall();makeLarge();for(int w:{1,2,3,4,7}){string line;ifstream in("work/g"+to_string(y)+"-"+to_string(w)+".out");int n=0,best=0,cut=0,expected=-1;while(getline(in,line)){istringstream is(line);string tag;is>>tag;if(tag=="gate"){is>>cut>>expected;continue;}if(tag!="candidate")continue;int ww,q,m,old;is>>ww>>q>>m>>old;assert(ww==w);auto gs=partition(w,q,m);int z=0,f=F^(1<<w);for(auto g:gs)z+=multi(g,5,f);assert(z<=old);best=max(best,z);n++;cout<<"look "<<w<<" "<<q<<" "<<m<<" "<<old<<" "<<z<<"\n";}
 assert(n==expected);cout<<"end "<<w<<" "<<cut<<" "<<n<<" "<<best<<" "<<max(cut-1,best)<<endl;}
 cerr<<"cached "<<solv.size()<<endl;return 0;}
#ifndef R41_EMBED
int main(int argc,char**argv){return runPrice(argc,argv);}
#endif
