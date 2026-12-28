#include <bits/stdc++.h>
using namespace std;
constexpr int N=68,F=158;
string T[N];
int power[10],factor[256],rankcap[10],match[10][N],linkhit[10][10][N];
using Table=array<int,N+1>;
map<pair<int,int>,Table> value;
map<tuple<int,int,int>,Table> alloc;
vector<int> fresh={1,2,3,4,7};
const Table& V(int b,int stock);
const Table& A(int b,int stock,int r){
 auto id=make_tuple(b,stock,r);
 if(alloc.count(id))return alloc.at(id);
 const auto&v=V(b,stock);
 Table current{};for(int i=1;i<=N;i++)current[i]=-1000000;
 for(int k=0;k<r;k++){Table next{};for(int n=0;n<=N;n++){next[n]=-1000000;for(int j=0;j<=n;j++)next[n]=max(next[n],current[n-j]+v[j]);}current=next;}
 return alloc.emplace(id,current).first->second;
}
const Table& V(int b,int stock){
 auto k=make_pair(b,stock);
 if(value.count(k))return value.at(k);
 Table v{};for(int n=1;n<=N;n++)v[n]=max(0,b+1-n);
 if(b>=3){int r=1;for(int i=1;i<=9;i++)if(!(stock>>i&1))r=max(r,rankcap[i]);const auto&t=A(b-2,stock,r);for(int n=0;n<=N;n++)v[n]=max(v[n],t[n]);}
 if(b>=2)for(int i:fresh)if(stock>>i&1){const auto&t=A(b-1,stock^(1<<i),rankcap[i]);for(int n=0;n<=N;n++)v[n]=max(v[n],t[n]);}
 return value.emplace(k,v).first->second;
}
int literalLCS(string a,string b){
 int row[10]={},nxt[10];for(char c:a){nxt[0]=0;for(int j=0;j<(int)b.size();j++)nxt[j+1]=max({nxt[j],row[j+1],row[j]+(c==b[j])});copy(nxt,nxt+b.size()+1,row);}return row[b.size()];
}
int W;const Table* price;
map<int,uint64_t> hist;
set<string> gate,allparts; int perm[N]; set<string> targets; string uniqueTarget; uint64_t targetCount[2][4]{}; int lane=0;
void record(const int *labels,uint64_t mult){
 int counts[100]={},maplabel[100],r=0;fill(maplabel,maplabel+100,-1);
 for(int j=0;j<N;j++)counts[labels[j]]++;
 int cap=0;for(int j=0;j<100;j++)if(counts[j])cap+=(*price)[counts[j]];
 hist[cap]+=mult;
 int nclasses=0;for(int i:counts)nclasses+=i!=0;
 if(cap>=220 || W<7 || nclasses>6){
  string out(N,'\0');for(int j=0;j<N;j++){int v=labels[j];if(maplabel[v]<0)maplabel[v]=r++;out[j]=maplabel[v];}
  if(cap>=220)gate.insert(out);
  if(W==7&&targets.count(out))targetCount[out==uniqueTarget?0:1][lane]+=mult;
  if(W<7||nclasses>6){
   allparts.insert(out);
   if(lane==1||lane==2){string flip(N,'\0');int ids[100],z=0;fill(ids,ids+100,-1);for(int i=0;i<N;i++){int v=labels[perm[i]];if(ids[v]<0)ids[v]=z++;flip[i]=ids[v];}allparts.insert(flip);}
  }
 }
}
int run[10][N],lc[10][N];int factorLabel[256];
void visit(int j,int prev,bool swapSeen){
 if(j==W){
  int a[N],b[N];for(int i=0;i<N;i++){a[i]=__builtin_popcount(unsigned(lc[j][i]));b[i]=factorLabel[run[j][i]];}
  lane=1;record(a,swapSeen?2:1);lane=2;record(b,swapSeen?2:1);return;
 }
 for(int d=0;d<10;d++){if(!swapSeen&&d==2)continue;
  for(int i=0;i<N;i++){unsigned x=unsigned(lc[j][i])|match[d][i], y=unsigned(lc[j][i])*2+1;lc[j+1][i]=x&~(x-y);run[j+1][i]=run[j][i]|(j? linkhit[prev][d][i]<<(j-1):0);}
  visit(j+1,d,swapSeen||d==1);
 }
}
struct Option{array<unsigned char,N>v{};int count;};
vector<Option> options[9];unsigned char accum[10][N];
void green(int j,uint64_t count){
 if(j==W){for(int c=W==1?0:1;c<(W==1?1:W);c++){int a[N];for(int i=0;i<N;i++)a[i]=10*accum[c][i]+accum[W][i]-accum[c][i];lane=3;record(a,count);}return;}
 for(auto&p:options[j]){for(int i=0;i<N;i++)accum[j+1][i]=accum[j][i]+p.v[i];green(j+1,count*p.count);}
}
string directKey(string q,int m){
 int a[N];for(int i=0;i<N;i++){
  if(m==0){a[i]=0;for(char c:q)a[i]+=T[i].find(c)!=string::npos;}
  else if(m==1)a[i]=literalLCS(q,T[i]);
  else if(m==2){unsigned bits=0;for(int k=1;k<W;k++)bits|=(T[i].find(q.substr(k-1,2))!=string::npos)<<(k-1);a[i]=factorLabel[bits];}
  else{a[i]=0;int c=W==1?0:m-2;for(int k=0;k<W;k++)if(q[k]==T[i][k])a[i]+=k<c?10:1;}
 }
 string key(N,'\0');map<int,int> labels;for(int i=0;i<N;i++){auto p=labels.emplace(a[i],labels.size());key[i]=p.first->second;}return key;
}
int main(){
 int wt;for(auto &t:T){cin>>t>>wt;assert(wt==1);assert(t.size()==9);}
 power[0]=1;for(int w=1;w<=9;w++)power[w]=10*power[w-1];
 for(unsigned b=0;b<256;b++)for(int k=1;k<=8;k++)for(int j=0;j<=8-k;j++)if(((b>>j)&((1u<<k)-1))==((1u<<k)-1))factor[b]+=power[k-1];
 int diameter=0;for(auto &x:T)for(auto &y:T)diameter=max(diameter,9-literalLCS(x,y));
 for(int w=1;w<=9;w++){set<int> r;for(int m=0;m<(1<<(w-1));m++)r.insert(factor[m]);int greenmax=1;for(int c=w==1?0:1;c<(w==1?1:w);c++){int a=0,b=0;for(int j=0;j<w;j++){set<char> ch;for(auto &t:T)ch.insert(t[j]);if(ch.size()>1){if(j<c)a++;else b++;}}greenmax=max(greenmax,(a+1)*(b+1));}rankcap[w]=max({1,min(w,diameter)+1,(int)r.size(),greenmax});}
 int actual[5]={1,2,3,5,13};for(int i=0;i<5;i++)rankcap[fresh[i]]=actual[i];
 for(int i=0;i<N;i++)for(int a=0;a<10;a++){for(int j=0;j<9;j++)if(T[i][j]=='0'+a)match[a][i]|=1<<j;for(int b=0;b<10;b++)linkhit[a][b][i]=T[i].find(string{char('0'+a),char('0'+b)})!=string::npos;}
 // All targets share membership, so yellow has one class.
 for(int i=1;i<N;i++){auto a=T[0],b=T[i];sort(a.begin(),a.end());sort(b.begin(),b.end());assert(a==b);}
 for(int i=0;i<N;i++){string t=T[i];for(char&c:t){if(c=='1')c='2';else if(c=='2')c='1';}perm[i]=find(T,T+N,t)-T;assert(perm[i]<N);}
 for(W=1;W<=7;W++){if(!(F>>W&1))continue;
  hist.clear();gate.clear();allparts.clear(); price=&V(5,F^(1<<W));
  map<int,int> fl;for(int i=0;i<(1<<(W-1));i++)factorLabel[i]=fl.emplace(factor[i],fl.size()).first->second;
  if(W==7){uniqueTarget=directKey("8075643",2);targets={uniqueTarget,directKey("0156743",2),directKey("0256743",2)};assert(targets.size()==3);}
  int a[N]={};lane=0;record(a,power[W]);visit(0,0,false);
  for(int j=0;j<W;j++){options[j].clear();map<array<unsigned char,N>,int> vals;
   for(int d=0;d<10;d++){array<unsigned char,N>h{};for(int i=0;i<N;i++)h[i]=T[i][j]=='0'+d;if(accumulate(h.begin(),h.end(),0)==N)h={};vals[h]++;}
   for(auto&[h,n]:vals)options[j].push_back({h,n});
  }green(0,1);
  ifstream in("work/g21-"+to_string(W)+".out");assert(in);
  map<int,uint64_t> expected;set<string> keys;string l;
  while(getline(in,l)){istringstream is(l);string tag;is>>tag;if(tag=="cap"){int u;uint64_t n;is>>u>>n;expected[u]=n;}else if(tag=="candidate"){int w,q,m,u;is>>w>>q>>m>>u;string word=to_string(q);word=string(W-word.size(),'0')+word;assert(w==W&&u>=220);assert(keys.insert(directKey(word,m)).second);}}
  cout<<"width "<<W<<" independent bins "<<hist.size()<<" gate "<<gate.size()<<" expected "<<keys.size()<<endl;
  assert(hist==expected&&keys==gate);
  ofstream f("root-bank-"+to_string(W)+".bin",ios::binary);for(auto&k:allparts)f.write(k.data(),N);
  cout<<"independent complete fresh bank "<<W<<" rows "<<allparts.size()<<endl;
  if(W==7){
   for(int i=0;i<2;i++){cout<<"target "<<i;for(auto c:targetCount[i])cout<<" "<<c;cout<<endl;assert(targetCount[i][2]==uint64_t(i+1)&&targetCount[i][0]==0&&targetCount[i][1]==0&&targetCount[i][3]==0);}
  }
 }
}
