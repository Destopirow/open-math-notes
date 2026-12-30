#include <bits/stdc++.h>
using namespace std;
struct Name{string t;int site,wt,tar;array<int,10> pos;array<unordered_set<int>,6> code;};
vector<Name> a;vector<pair<int,int>> edges;
int enc(string s){int x=0;for(char c:s)x=x*10+c-'0';return x;}
int reply(const Name& n, string const& q, int kind, int cut){
 if(kind==0){int x=0,y=0;for(int i=0;i<(int)q.size();i++)if(n.pos[q[i]-48]==i)(i<cut?x:y)++;return x*16+y;}
 if(kind==1){int x=0;for(char d:q)x+=n.pos[d-48]>=0;return x;}
 if(kind==2){int tails[5],len=0;for(char d:q){int p=n.pos[d-48];if(p<0)continue;int j=lower_bound(tails,tails+len,p)-tails;tails[j]=p;if(j==len)len++;}return len;}
 int z=0;for(int len=2;len<=int(q.size());len++){int v=0;for(int j=0;j+len<=int(q.size());j++){int qn=0;for(int p=j;p<j+len;p++)qn=10*qn+q[p]-48;v+=n.code[len].count(qn);}z=z*6+v;}return z;
}
struct Q{int width,kind,cut;string q,p;int ns;};
vector<Q> bank;
using V=vector<int>;
vector<V> split(Q const& q,V const& g){vector<V> out(q.ns);for(int i:g)out[(unsigned char)q.p[i]].push_back(i);return out;}
int toll(Q const&q,V const&g,int e){int seen[100],mass[100]={};bool bad[100]={};fill(seen,seen+100,-1);for(int i:g){int l=(unsigned char)q.p[i];mass[l]+=a[i].wt;if(seen[l]>=0 && seen[l]!=a[i].tar)bad[l]=true;seen[l]=a[i].tar;}for(int k=0;k<7;k++)if((e>>k)&1){auto [x,y]=edges[k];if(q.p[x]==q.p[y])bad[(unsigned char)q.p[x]]=true;}int z=0;for(int l=0;l<q.ns;l++)if(bad[l])z+=mass[l];return z;}
int main(){ifstream in("cert/site.txt");string l;while(getline(in,l)){istringstream s(l);int site;s>>site;string t;while(s>>t){Name n;n.t=t;n.site=site;n.pos.fill(-1);n.wt=1;for(int j=2;j<=9-(int)t.size();j++)n.wt*=j;for(int i=0;i<t.size();i++)n.pos[t[i]-48]=i;for(int k=2;k<=5;k++)for(int i=0;i+k<=t.size();i++)n.code[k].insert(enc(t.substr(i,k)));n.tar=site==1?100+reply(n,"25046",3,0):site;a.push_back(move(n));}}
 vector<pair<string,string>> E={{"026351478","026758341"},{"026351874","0264583"},{"026351874","026758341"},{"026351874","026857341"},{"026451873","026457381"},{"026458317","026758314"},{"026758314","026857341"}};auto idx=[&](string t){for(int i=0;i<a.size();i++)if(a[i].t==t)return i;abort();};for(auto [x,y]:E)edges.push_back({idx(x),idx(y)});V all;for(int i=0;i<375;i++)all.push_back(i);
 int total=0;vector<string> exactH;map<int,vector<Q>> cand;V H;string targetGate(375,0);map<int,int> gmap;for(int i=0;i<375;i++){int x=reply(a[i],"4860",0,2);if(!gmap.count(x))gmap[x]=gmap.size();targetGate[i]=gmap[x];if(a[i].site==1)H.push_back(i);}int gate4=0;int bestH[128],countsH[128]={};fill(bestH,bestH+128,999);
 for(int width=1,lim=10;width<=5;width++,lim*=10){unordered_set<string> known;for(int i=0;i<lim;i++){string q=to_string(i);q=string(width-q.size(),'0')+q;for(int k=0;k<4;k++)for(int cut=(k==0&&width>1?1:0);cut<(k==0&&width>1?width:1);cut++){
  total++;int m[1300];fill(m,m+1300,-1);int next=0;string p(375,0);for(int j=0;j<375;j++){int r=reply(a[j],q,k,cut);assert(r>=0&&r<1300);if(m[r]<0)m[r]=next++;p[j]=m[r];}
  Q x{width,k,cut,q,p,next};if(width==4&&p==targetGate){gate4++;assert(q=="4860"&&k==0&&cut==2);}if(width!=4){for(int e:{0,1,2,4,8,16,32,64,127}){int z=toll(x,H,e);if(z<bestH[e])bestH[e]=z,countsH[e]=0;if(z==bestH[e])countsH[e]++;}}if(!known.insert(p).second)continue;
  bank.push_back(x);
  for(int e:{0,1,2,4,8,16,32,64,127})if(toll(x,all,e)<=(e?185:138))cand[e].push_back(x);
 }}cerr<<"width "<<width<<" count "<<known.size()<<"\n";}
 assert(total==765440&&gate4==1);for(int e:{0,1,2,4,8,16,32,64,127}){assert(bestH[e]==(e?47:0)&&countsH[e]==1);cout<<"H raw "<<e<<" best "<<bestH[e]<<" count "<<countsH[e]<<"\n";}cout<<"independent raw "<<total<<" partitions "<<bank.size()<<"\n";
 for(int e:{0,1,2,4,8,16,32,64,127}){
  int surv=0;
  for(auto &q:cand[e]){int first=toll(q,all,e),add=0;
   for(auto &g:split(q,all)){int eg=0,mass=0;for(int k=0;k<7;k++)if((e>>k)&1){auto[x,y]=edges[k];if(find(g.begin(),g.end(),x)!=g.end()&&find(g.begin(),g.end(),y)!=g.end())eg|=1<<k;}bool mixed=eg;for(int i:g){mixed|=a[i].tar!=a[g[0]].tar;mass+=a[i].wt;}if(!mixed)continue;int best=mass;for(auto &t:bank)if(t.width!=q.width){best=min(best,toll(t,g,eg));if(best==0)break;}add+=best;if(first+add>(e?185:138))break;}
   if(first+add<=(e?185:138)){surv++;cout<<e<<" "<<q.width<<" "<<q.kind<<" "<<q.q<<" "<<q.cut<<" "<<first<<" "<<add<<"\n";assert(q.q=="4860"&&q.kind==0&&q.cut==2&&first==138&&add==(e?47:0));}
  }cout<<"candidates "<<e<<" "<<cand[e].size()<<" survivors "<<surv<<"\n";assert(cand[e].size()==(e?7:2)&&surv==1);
 }
}
