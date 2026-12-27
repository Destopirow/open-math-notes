#include<bits/stdc++.h>
using namespace std;using M=uint64_t;
struct Case{
 int j,n,old,r=0,pc[10]={},w[40];string C[40]; M all,heavy=0,medium=0;
 vector<vector<M>> bank;unordered_map<M,int> memo;
 int W(M s){return __builtin_popcountll(s)+__builtin_popcountll(s&medium)+5*__builtin_popcountll(s&heavy);}
 int H(M s){return s&heavy?6:s&medium?2:1;}
 int price(M s){
  if(!(s&(s-1)))return 2*H(s);
  auto it=memo.find(s);if(it!=memo.end())return it->second;
  int v=max(0,3*H(s)-W(s)),lim=W(s);
  for(auto&z:bank){int b=0;for(M a:z)if(a&s)b+=max(0,2*H(a&s)-W(a&s));v=max(v,b);if(v==lim)break;}
  return memo[s]=v;
 }
 void fresh(){
  set<vector<M>> rows;
  for(int k=1,N=10;k<=3;k++,N*=10)for(int x=0;x<N;x++){
   string q=to_string(N+x).substr(1);
   for(int op=-2;op<max(2,k);op++){
    map<int,M> part;
    for(int i=0;i<n;i++){
     auto&t=C[i];int y=0;
     if(op==-2){for(char d:q)y+=t.find(d)!=string::npos;}
     if(op==-1){for(int l=2;l<=k;l++){int z=0;for(int a=0;a+l<=k;a++)z+=t.find(q.substr(a,l))!=string::npos;y=10*y+z;}}
     if(op==0){int a[10]={};for(char d:q){int prev=0;for(int l=0;l<(int)t.size();l++){int b=a[l+1];a[l+1]=max({a[l],b,prev+(d==t[l])});prev=b;}}y=a[t.size()];}
     if(op>0)for(int l=0;l<k;l++)y+=(q[l]==t[l])*(l<op?10:1);
     part[y]|=1ULL<<i;
    }
    vector<M> v;for(auto [a,b]:part)v.push_back(b);sort(v.begin(),v.end());rows.insert(v);
   }
  }
  bank.assign(rows.begin(),rows.end());sort(bank.begin(),bank.end(),[](auto&a,auto&b){return a.size()>b.size();});r=bank[0].size();
 }

 using A=array<unsigned char,40>; A E[100]={};vector<int> nexts[10];
 int lab[256]={},upper[41]={},best=0,rankMax=0,nearMax=0;
 long long ct=0,passed=0,priceRows=0,invalid=0;string answer;
 int block[5]={},sz[5]={};
 void check(const A&x,int nb){
  ct++;M seen=0;
  for(int i=0;i<n;i++)seen|=1ULL<<lab[x[i]];
  int k=__builtin_popcountll(seen);rankMax=max(rankMax,k);
  if(upper[k]<best)return;passed++;
  M bins[64]={};for(int i=0;i<n;i++)bins[lab[x[i]]]|=1ULL<<i;
  int v=0;for(M b=seen;b;b&=b-1){M a=bins[__builtin_ctzll(b)];v+=max(3*H(a)-W(a),min(W(a),r*H(a)));}
  if(v<best)return;priceRows++;
  int exact=0;for(M b=seen;b;b&=b-1)exact+=price(bins[__builtin_ctzll(b)]);
  nearMax=max(nearMax,exact);
  if(exact<best||(!answer.empty()&&exact==best))return;
  vector<string>pieces;
  for(int i=0;i<nb;i++){string p=to_string(block[i]);pieces.emplace_back(string(sz[i]-p.size(),'0')+p);}
  sort(pieces.begin(),pieces.end());
  do{
   string s;bool ok=true;
   for(auto&p:pieces){
    if(s.size()&&E[(s.back()-48)*10+p.front()-48]!=A{}){ok=false;break;}
    s+=p;
   }
   if(ok){s.resize(9,s.back());answer=s;best=exact;return;}
  }while(next_permutation(pieces.begin(),pieces.end()));
  invalid++;
 }
 void path(int used,int nb,int len,int code,const A&x){
   int minLen=nb?sz[nb-1]:2;
   if(len>=minLen&&(!nb||len>minLen||code>=block[nb-1])){
    block[nb]=code;sz[nb]=len;check(x,nb+1);
    if(used+len<=9)for(int d=0;d<10;d++)path(used+1,nb+1,1,d,x);
   }
   if(used==9)return;
   for(int d:nexts[code%10]){
    A y;auto&e=E[10*(code%10)+d];for(int i=0;i<40;i++)y[i]=x[i]|(e[i]<<(used-1));
    path(used+1,nb,len+1,code*10+d,y);
   }
 }
 void solve(){
  vector<int>a;
  for(int i=0;i<n;i++){cin>>C[i];int l=C[i].size();assert(l>=6&&l<=9);if(l==6)heavy|=1ULL<<i;if(l==7)medium|=1ULL<<i;a.push_back(H(1ULL<<i));}
  all=(1ULL<<n)-1;fresh();sort(a.rbegin(),a.rend());
  int pre[41]={};for(int l=0;l<n;l++)pre[l+1]=pre[l]+a[l];
  for(int k=1;k<=n;k++)for(int s=0;s<=k;s++)upper[k]=max(upper[k],pre[s]+pre[min(n,s+(k-s)*r)]);
  for(int h=0;h<100;h++){string q=to_string(100+h).substr(1);for(int i=0;i<n;i++)E[h][i]=C[i].find(q)!=string::npos;if(E[h]!=A{})nexts[h/10].push_back(h%10);}
  map<vector<int>,int> ids;for(int q=0;q<256;q++){vector<int>v;for(int l=1;l<=8;l++){int t=0;for(int i=0;i<=8-l;i++)t+=((q>>i)&((1<<l)-1))==((1<<l)-1);v.push_back(t);}if(!ids.count(v))ids[v]=ids.size();lab[q]=ids.at(v);}assert(ids.size()<=64);
  best=old;assert(upper[1]<best);check(A{},0);
  for(int d=0;d<10;d++)path(1,0,1,d,A{});
  cout<<j<<" "<<old<<" "<<r<<" "<<ct<<" "<<rankMax<<" "<<passed<<" "<<priceRows<<" "<<memo.size()<<" "<<nearMax<<" "<<invalid<<" "<<best<<" "<<(answer.empty()?"-":answer)<<endl;
 }
};
int main(){for(;;){Case a;if(!(cin>>a.j>>a.n>>a.old))return 0;a.solve();}}
