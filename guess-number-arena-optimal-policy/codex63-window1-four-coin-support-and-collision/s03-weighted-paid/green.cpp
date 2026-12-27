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
 using T=map<vector<M>,string>;
 T half(int a,int b){
  T A{{{all},""}};
  for(int k=a;k<b;k++){
   map<M,char> col;for(char d='0';d<='9';d++){M x=0;for(int i=0;i<n;i++)if(k<(int)C[i].size()&&C[i][k]==d)x|=1ULL<<i;col[x]=d;}
   T B;for(auto&[v,q]:A)for(auto [hit,d]:col){vector<M> z(v.size()+1);for(int i=0;i<(int)v.size();i++){z[i]|=v[i]&~hit;z[i+1]|=v[i]&hit;}B.emplace(move(z),q+d);}A.swap(B);
  }
  T F;for(auto&[v,q]:A){vector<M>z;for(M s:v)if(s)z.push_back(s);sort(z.begin(),z.end());F.emplace(move(z),q);}
  return F;
 }
 void solve(){
  for(int i=0;i<n;i++){cin>>C[i];int k=C[i].size();assert(6<=k&&k<=9);if(k==6)heavy|=1ULL<<i;if(k==7)medium|=1ULL<<i;}
  all=(1ULL<<n)-1;fresh();
  int best=-1,cut=0;string word;long long count=0;
  for(int c=1;c<=8;c++){
   T L=half(0,c),R=half(c,9);count+=L.size()*R.size();
   for(auto&[l,q]:L)for(auto&[u,p]:R){int val=0;for(M a:l)for(M b:u)if(a&b)val+=price(a&b);if(val>best){best=val;cut=c;word=q+p;}}
  }
  cout<<j<<" "<<old<<" "<<bank.size()<<" "<<r<<" "<<count<<" "<<memo.size()<<" "<<best<<" "<<word<<" "<<cut<<endl;
 }
};
int main(){for(;;){Case a;if(!(cin>>a.j>>a.n>>a.old))return 0;a.solve();}}
