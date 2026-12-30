#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
vector<string>N;
set<pair<int,int>> E;
long long cnt[3]={}; int inj[3]={};
void add(const array<int,12>& a,int m){cnt[m]++;int p=-1,q=-1;for(int i=0;i<12;i++)for(int j=i+1;j<12;j++)if(a[i]==a[j]){if(p!=-1)return;p=i;q=j;}if(p==-1)inj[m]++;else E.emplace(p,q);}
int sig(int bits){int code=0;for(int i=0;i<8;){if(!(bits>>i&1)){i++;continue;}int j=i;while(j<8&&(bits>>j&1))j++;code+=1<<(4*(j-i-1));i=j;}return code;}
int main(){string s;while(cin>>s)N.push_back(s);assert(N.size()==12);
int lookup[256];for(int i=0;i<256;i++)lookup[i]=sig(i);
vector<vector<U>> pos(9);for(int j=0;j<9;j++){set<U>z;for(char c='0';c<='9';c++){U mask=0;for(int i=0;i<12;i++)if(j<N[i].size()&&N[i][j]==c)mask|=1ull<<(4*i);z.insert(mask);}assert(z.count(0));pos[j]={z.begin(),z.end()};}
for(int cut=1;cut<9;cut++){auto go=[&](auto&&self,int j,U l,U r)->void{if(j==9){array<int,12>a;for(int i=0;i<12;i++)a[i]=10*((l>>(4*i))&15)+((r>>(4*i))&15);add(a,0);return;}for(U v:pos[j])self(self,j+1,l+(j<cut?v:0),r+(j>=cut?v:0));};go(go,0,0,0);}
array<int,12>a{};auto y=[&](auto&&self,int j,int lo)->void{if(j==9){add(a,1);return;}for(int c=lo;c<10;c++){for(int i=0;i<12;i++)a[i]+=N[i].find(char('0'+c))!=string::npos;self(self,j+1,c);for(int i=0;i<12;i++)a[i]-=N[i].find(char('0'+c))!=string::npos;}};y(y,0,0);
for(int d=0;d<10;d++){vector<set<U>> half(2);for(int z=0;z<10000;z++){string w=to_string(z);w=string(4-w.size(),'0')+w;
for(int side=0;side<2;side++){string seq=side?char('0'+d)+w:w+char('0'+d);U packed=0;for(int i=0;i<12;i++)for(int k=0;k<4;k++)if(N[i].find(seq.substr(k,2))!=string::npos)packed|=1ull<<(4*i+k);half[side].insert(packed);}}
for(U x:half[0])for(U y:half[1]){array<int,12>a;for(int i=0;i<12;i++)a[i]=lookup[((x>>(4*i))&15)|(((y>>(4*i))&15)<<4)];add(a,2);}}
set<pair<int,int>> expected={{0,8},{1,5},{1,8},{1,11},{2,4},{6,7},{7,11}};
assert(E==expected&&inj[0]==0&&inj[1]==0&&inj[2]==0);
cout<<"GREEN "<<cnt[0]<<" YELLOW "<<cnt[1]<<" joined RED "<<cnt[2]<<" injections 0 edges ";for(auto [a,b]:E)cout<<a<<","<<b<<" ";cout<<"\n";
}
