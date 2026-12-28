#define R41_EMBED
#include "../up/multi.cpp"
// Project true split onto weighted cells only when its still-unpriced upper can meet T.
struct Gate43{int m,q,w,u;vector<Mask> g;};
int main(int ac,char**av){init();safeRanks();loadrank(av[1]);int y=atoi(av[2]),th=atoi(av[3]),F=158;lowR=atoi(av[4]);makeSmall();makeLarge();auto&t=rt(4,F);vector<Gate43>buf;set<vector<Mask>>seen;
 for(int w:{5,6,8,9})for(string f:{"p","gp"}){ifstream in("work/"+f+to_string(y)+"-"+to_string(w)+".bin",ios::binary);assert(in);int hd2[2];vector<uint8_t>v(N);
 while(in.read((char*)hd2,8)){assert(in.read((char*)v.data(),N));int r=1+*max_element(v.begin(),v.end());vector<Mask>g(r);for(int i=0;i<N;i++)g[v[i]].put(i);sort(g.begin(),g.end());if(!seen.insert(g).second)continue;int u=0;for(Mask z:g){auto a=feature(z);u+=t[a.n][a.h];}assert(u>=th);buf.push_back({f=="p"?2:hd2[1],hd2[0],w,u,g});}}
 sort(buf.begin(),buf.end(),[](auto&a,auto&b){return make_tuple(-a.u,a.w,a.m,a.q)<make_tuple(-b.u,b.w,b.m,b.q);});
 map<Mask,int>early,full;int maxv=th-1,cmax=th-1,n=0;map<int,int> survivors;
 for(auto&e:buf){int u=e.u;auto gs=e.g;sort(gs.begin(),gs.end(),[](auto&a,auto&b){return W(a)>W(b);});for(Mask g:gs){if(u<th)break;auto a=feature(g);if(!early.count(g))early[g]=one(g,4,158);u+=early[g]-t[a.n][a.h];}int u1=u;cmax=max(cmax,u1);
 for(Mask g:gs){if(u<th)break;if(!full.count(g))full[g]=multi(g,4,158);assert(full[g]<=early[g]);u+=full[g]-early[g];}maxv=max(maxv,u);if(u>=th){survivors[u]++;cout<<"keep "<<e.w<<" "<<e.q<<" "<<e.m<<" "<<e.u<<" "<<u1<<" "<<u<<"\n";}n++;}
 cout<<"summary "<<y<<" "<<th<<" rows "<<n<<" single "<<cmax<<" full "<<maxv<<" early "<<early.size()<<" late "<<full.size()<<endl;for(auto [v,c]:survivors)cout<<"kept "<<v<<" "<<c<<endl;}
