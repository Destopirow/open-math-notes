int main(){int n,m,ng;cin>>n>>m>>ng;vector<string> C(n);for(auto&s:C)cin>>s;vector<pair<M,int>>g(ng);for(auto&[s,v]:g)cin>>s>>v;
 int kk[]={1,2,m},A=(1<<1)|(1<<2)|(1<<m);Engine e(C,1022^A);e.build();map<pair<M,int>,int>mem2;map<tuple<M,int,int>,int>mem3;map<M,int>fees;
 auto two=[&](M s,int k){auto key=make_pair(s,k);auto it=mem2.find(key);if(it!=mem2.end())return it->second;int best=e.hold(s,2),cap=e.cap(s,2);for(auto&r:e.bank[k]){if(best==cap)break;int u=0;for(M p:r.p)if(s&p)u+=e.hold(s&p,1);best=max(u,best);}return mem2[key]=best;};
 auto ordered=[&](M s,int k,int h){auto key=make_tuple(s,k,h);auto it=mem3.find(key);if(it!=mem3.end())return it->second;int v=e.hold(s,3),cap=e.cap(s,3);for(auto&r:e.bank[k]){if(v==cap)break;int u=0;for(M p:r.p)if(s&p)u+=two(s&p,h);v=max(v,u);}return mem3[key]=v;};
 auto fee=[&](M s){auto it=fees.find(s);if(it!=fees.end())return it->second;int u=e.mass(s).W;for(auto[t,v]:g)u=min(u,v+e.mass(s^t).W);return fees[s]=max(e.hold(s,3),u);};
 array<int,5>best{};int cnt=0;for(int r=0;r<3;r++){int i=kk[(r+1)%3],j=kk[(r+2)%3];for(auto&row:e.bank[kk[r]]){cnt++;int x=0,y=0;array<int,5>p{};map<vector<int>,pair<int,int>>b;
 for(M s:row.p){int a=ordered(s,i,j),c=ordered(s,j,i),v=max(a,c),h=fee(s);vector<int>f;for(int t=0;t<n;t++)if(s>>t&1)f.push_back(e.w[t]);sort(f.begin(),f.end());auto&[g,h1]=b[f];g+=v;h1+=h;x+=a;y+=c;p[0]+=max(v,h);p[2]+=h;p[3]+=v;}for(auto&kv:b)p[1]+=max(kv.second.first,kv.second.second);p[4]=max(x,y);for(int z=0;z<5;z++)best[z]=max(best[z],p[z]);}}
 cout<<n<<" "<<m<<" "<<cnt<<" "<<ng;for(int v:best)cout<<" "<<v;cout<<"\n";}
