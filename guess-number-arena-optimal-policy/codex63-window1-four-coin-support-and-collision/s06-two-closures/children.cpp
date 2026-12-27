#include<bits/stdc++.h>
using namespace std;using M=uint64_t;
struct Case{
 int j,n,old,r=0,pc[10]={},w[40];string C[40]; M all,heavy=0,medium=0;
 vector<vector<M>> bank;unordered_map<M,int> memo;
 int W(M s){return __builtin_popcountll(s)+__builtin_popcountll(s&medium)+5*__builtin_popcountll(s&heavy);}
 int H(M s){return s&heavy?6:s&medium?2:1;}
map<vector<M>,pair<int,string>> rows[4];int R;
 void fresh(){
  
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
    vector<M> v;for(auto [a,b]:part)v.push_back(b);sort(v.begin(),v.end());rows[k].emplace(v, make_pair(op,q));
   }
  }
 }

 int H0(M s,int b){return max(0,(b+1)*H(s)-W(s));}
 unordered_map<M,int>cache[4],paid;
 int two(M s,int k){
  if(!(s&(s-1)))return 2*H(s);
  auto it=cache[k].find(s);if(it!=cache[k].end())return it->second;
  int v=H0(s,2),lim=W(s);
  for(auto&[row,q]:rows[k]){if(v>=lim)break;int x=0;for(auto z:row)if(z&s)x+=H0(z&s,1);v=max(v,x);}
  return cache[k][s]=v;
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
 using A=array<unsigned char,40>; A E[100]={};vector<int> nexts[10];
 int lab[256]={},upper[41]={},best=0,rankMax=0,nearMax=0;
 long long ct=0,passed=0,priceRows=0,invalid=0;string answer;
 int block[5]={},sz[5]={};
 void check(const A&x,int nb){

  ct++;M bins[64]={},seen=0;int v=0;
  for(int i=0;i<n;i++){int k=lab[x[i]];bins[k]|=1ULL<<i;seen|=1ULL<<k;}
  while(seen){v+=H0(bins[__builtin_ctzll(seen)],1);seen&=seen-1;}
  nearMax=max(nearMax,v);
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

 int F=H0(all,3),G=0;string word;int cut=0;
 for(int d=1;d<=3;d++)if(d!=old)for(auto&[v,q]:rows[d]){int t=0;for(M a:v)t+=two(a,6-old-d);F=max(F,t);}
 for(int d=1;d<=8;d++){T l=half(0,d),u=half(d,9);for(auto&[L,p]:l)for(auto&[U,q]:u){int t=0;for(auto a:L)for(auto b:U)if(a&b)t+=H0(a&b,1);
 if(t>G){G=t;word=p+q;cut=d;}}}
 if(n>5){check(A{},0);for(int d=0;d<10;d++)path(1,0,1,d,A{});}
 cout<<j<<" "<<n<<" "<<old<<" "<<W(all)<<" "<<F<<" "<<G<<" "<<word<<" "<<cut<<" "<<ct<<" "<<nearMax<<endl;
 }
};
int main(){for(;;){Case a;if(!(cin>>a.j>>a.n>>a.old))return 0;a.solve();}}
