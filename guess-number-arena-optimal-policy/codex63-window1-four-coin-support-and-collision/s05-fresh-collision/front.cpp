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
 int green(M s){
  int t=0;int cnt[9]={},m[9]={};
  for(int p=0;p<9;p++){
   int occ[10]={};for(M a=s;a;a&=a-1){auto&z=C[__builtin_ctzll(a)];if(p<(int)z.size())occ[z[p]-48]++;}
   int h=*max_element(occ,occ+10);if(h&&h<__builtin_popcountll(s)){cnt[p]=1;m[p]=h;}
  }
  for(int cut=1;cut<9;cut++){
   int x=accumulate(cnt,cnt+cut,0),y=accumulate(cnt+cut,cnt+9,0);
   int u=accumulate(m,m+cut,0),v=accumulate(m+cut,m+9,0),bound=(x+1)*(y+1);
   for(auto [a,b]:vector<pair<int,int>>{{1,0},{0,1},{1,1},{1,2},{2,1},{3,1},{1,3}}){
    vector<int>cost;
    for(int l=0;l<=x;l++)for(int r=0;r<=y;r++)cost.push_back(l*a+r*b);
    sort(cost.begin(),cost.end());int rem=u*a+v*b,j=0;while(j<(int)cost.size()&&cost[j]<=rem)rem-=cost[j++];
    bound=min(bound,j);
   }t=max(t,bound);
  }return t;
 }
 int roof(M s){
  if(__builtin_popcountll(s)<=R)return W(s);
  if(paid.count(s))return paid[s];
  int k=max(R,green(s));vector<int>a;
  for(M x=s;x;x&=x-1)a.push_back(H(x&-x));sort(a.rbegin(),a.rend());
  if(k>=(int)a.size())return paid[s]=W(s);
  int top=accumulate(a.begin(),a.begin()+k,0);return paid[s]=max(top-a[k-1],2*top-W(s));
 }
 void solve(){
  cin>>R;assert(R>=10);
  for(int i=0;i<n;i++){cin>>C[i];int l=C[i].size();assert(l>=6&&l<=9);if(l==6)heavy|=1ULL<<i;if(l==7)medium|=1ULL<<i;}all=(1ULL<<n)-1;fresh();
  for(int k=1;k<=3;k++){
   int num=0,before=0,best=0,bare=0,bcheap=0;string list;
   for(auto&[row,q]:rows[k]){
    int u=0,h=0,l=0;
    for(M s:row){
     int v=H0(s,3);
     for(int d=1;d<=3;d++)if(d!=k)for(auto&[z,qq]:rows[d]){int y=0;for(auto t:z)if(t&s)y+=two(t&s,6-k-d);v=max(v,y);}
     l+=v;u+=max(v,roof(s));h+=max(v,W(s));
    }
    best=max(best,u);bare=max(bare,h);bcheap=max(bcheap,l);before+=h>old;
    if(u>old){num++;list+=" "+to_string(q.first)+"/"+q.second+"/"+to_string(u);}
   }
   cout<<j<<" "<<old<<" "<<k<<" "<<rows[k].size()<<" "<<before<<" "<<num<<" "<<bcheap<<" "<<bare<<" "<<best<<list<<endl;
  }
 }
};
int main(){for(;;){Case a;if(!(cin>>a.j>>a.n>>a.old))return 0;a.solve();}}
