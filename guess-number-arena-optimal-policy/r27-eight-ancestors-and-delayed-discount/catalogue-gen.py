from pathlib import Path
P=Path(__file__).resolve().parent;s=(P/'first-stock.cpp').read_text()
a=s.index('void feed(');b=s.index('void lr(')
s=s[:a]+r'''struct Row{int k;vector<U>p,m;U so;Q q;};vector<Row>F[10];unordered_set<string>seen;U heavy;int level,lbound;
void feed(char m,int k,int c,const int*lab,long long mult=1){auto&f=a[k][m=='Y'?0:m=='L'?1:m=='R'?2:3];f.raw+=mult;int dict[128]={},cnt=0;string code(n,0);U blocks[40]={};for(int i=0;i<n;i++){int&v=dict[lab[i]];if(!v)v=++cnt;code[i]=v;blocks[v-1]|=1ull<<i;}if(!seen.insert(code).second)return;Row row{k,{},{},0,{m,word,c}};for(int i=0;i<cnt;i++){auto v=blocks[i];row.p.push_back(v);if(v&(v-1))row.m.push_back(v);else row.so|=v;}stable_sort(row.p.begin(),row.p.end(),[](U x,U y){return __builtin_popcountll(x)>__builtin_popcountll(y);});F[k].push_back(move(row));}
int mass(U s){return __builtin_popcountll(s)+__builtin_popcountll(s&heavy);}int iso(U s,const Row&r){U v=s&r.so;for(auto p:r.m){U t=p&s;if(!(t&(t-1)))v|=t;}return mass(v);}unordered_map<U,int>memo1[10];long long calls[4]={},pc=0;
int isomax(U s,int k){auto&mem=memo1[k];auto it=mem.find(s);if(it!=mem.end())return it->second;int n=__builtin_popcountll(s),h=__builtin_popcountll(s&heavy),best=0;
 for(auto&r:F[k]){int bins=r.p.size(),m=n<=bins?n:bins-1;if(m+min(m,h)<=best)break;best=max(best,iso(s,r));}return mem[s]=best;}
int quick(U s,int b,int a){if(!(s&(s-1)))return b*mass(s);int best=0,W=mass(s);for(int k=8;k>=1;k--)if(a>>k&1){best=max(best,isomax(s,k));if(best==W)break;}return (b-2)*W+best;}
map<tuple<U,int,int,int>,int>dp;
int roof(U s,int b,int a,int d){if(!(s&(s-1)))return b*mass(s);if(d==0)return (b-1)*mass(s);if(d==1)return quick(s,b,a);auto key=make_tuple(s,b,a,d);if(auto it=dp.find(key);it!=dp.end())return it->second;calls[d]++;int W=mass(s),best=(b-2)*W;for(int k=8;k;k--)if(a>>k&1){for(auto&r:F[k]){int up=(b-2)*W+iso(s,r);if(up<=best)continue;for(U p:r.p){U t=p&s;if(!(t&(t-1)))continue;up+=roof(t,b-1,a^(1<<k),d-1)-(b-2)*mass(t);if(up<=best)break;}best=max(best,up);if(best==(b-1)*W)return dp[key]=best;}}return dp[key]=best;}
''' +s[b:];s=s.replace('int main(){int c;', 'int main(int argc,char**argv){lbound=stoi(argv[1]);level=stoi(argv[2]);int c;')
s=s.replace('W+=w[i];','W+=w[i];if(w[i]==2)heavy|=1ull<<i;')
s=s.replace("word.assign(k,'0');", "seen.clear();word.assign(k,'0');")
p=s.index(' for(int j=0;j<4;j++){auto&f=a[k][j];')
s=s[:p]+r''' long long mul=1;for(int j=0;j<k;j++)mul*=10;for(int m=0;m<4;m++)assert(a[k][m].raw==mul*(m==3?max(1,k-1):1));stable_sort(F[k].begin(),F[k].end(),[](auto&a,auto&b){return a.p.size()>b.p.size();});cout<<"BANK "<<k<<" "<<F[k].size()<<" "<<mul*(3+max(1,k-1))<<"\n"<<flush;}
 seen.clear();int a=0;vector<pair<int,int>>live;U all=(1ull<<n)-1;for(int k=1;k<10;k++)if(!(M>>k&1)){a|=1<<k;for(int i=0;i<int(F[k].size());i++)live.push_back({k,i});}
 for(int depth=0;depth<=level;depth++){vector<pair<int,int>>next;map<int,int> by;int maxF=0,emitted=0;for(auto[k,i]:live){auto&r=F[k][i];int w=4*W+iso(all,r);if(depth&&w>lbound){for(auto t:r.p){if(!(t&(t-1)))continue;w+=roof(t,5,a^(1<<k),depth)-4*mass(t);if(w<=lbound)break;}}if(w>lbound){next.push_back({k,i});by[k]++;if(depth==level){cout<<"LIVE "<<k<<" "<<w<<" "<<r.q.m<<" "<<r.q.s<<" "<<r.q.c<<"\n";emitted++;}}maxF=max(maxF,w);}
 // Originally exhausted or pruned policies are <=lbound, even when an early-exit ceiling is loose.
 cout<<"DEPTH "<<depth<<" input "<<live.size()<<" above "<<next.size()<<" upper "<<max(maxF,lbound)<<" paidTrivial "<<4*W<<" by";for(auto [k,ct]:by)cout<<" "<<k<<":"<<ct;cout<<"\n"<<flush;live=move(next);}
 cout<<"DONE "<<n<<" "<<W<<"\n";}
'''
(P/'catalogue.cpp').write_text(s)
