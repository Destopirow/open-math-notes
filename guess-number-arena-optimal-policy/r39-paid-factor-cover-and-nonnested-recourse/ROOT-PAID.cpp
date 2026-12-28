// Independent red exception enumeration using the full contiguous-factor count vector.
#include <bits/stdc++.h>
using namespace std;
vector<string> C;vector<array<int,10>> pos;
int id[10][256];int maxRun(int m,int w){int a=0,r=0;for(int i=0;i<w-1;i++){a=m>>i&1?a+1:0;r=max(r,a);}return r;}
int code(int m,int w){int v=0;for(int len=w-1;len>=1;len--){int c=0;for(int i=0;i+len<w;i++)c+=((m>>i)&((1<<len)-1))==((1<<len)-1);v=v*10+c;}return v;}
string word(int x,int n){string s(n,'0');for(int i=n-1;i>=0;i--)s[i]+=x%10,x/=10;return s;}
vector<int> cover(int w,int e){set<string>f;for(auto t:C)for(int j=0;j+e<=(int)t.size();j++)f.insert(t.substr(j,e));int n=1;for(int j=e;j<w;j++)n*=10;vector<int>z;for(auto s:f)for(int i=0;i<=w-e;i++)for(int j=0;j<n;j++){auto u=word(j,w-e);z.push_back(stoi(u.substr(0,i)+s+u.substr(i)));}sort(z.begin(),z.end());z.erase(unique(z.begin(),z.end()),z.end());cout<<"factor "<<w<<" "<<e<<" "<<f.size()<<" "<<z.size()<<endl;return z;}
void uniq(vector<int>&z){sort(z.begin(),z.end());z.erase(unique(z.begin(),z.end()),z.end());}
int scan(int w,const vector<int>&z){array<int,64>h{};int best=0;for(int x:z){int q[9];for(int j=w-1;j>=0;j--)q[j]=x%10,x/=10;uint64_t r=0;for(auto&p:pos){int m=0;for(int i=0;i<w-1;i++)if(p[q[i]]>0&&p[q[i+1]]==p[q[i]]+1)m|=1<<i;r|=uint64_t(1)<<id[w][m];}int k=__builtin_popcountll(r);h[k]++;best=max(best,k);}cout<<"scanned "<<w<<" "<<z.size()<<" max "<<best<<" hist";for(int i=1;i<64;i++)if(h[i])cout<<" "<<i<<":"<<h[i];cout<<endl;return best;}
int main(int argc,char**argv){string s;int w;while(cin>>s>>w){C.push_back(s);array<int,10>a{};for(int i=0;i<(int)s.size();i++)a[s[i]-'0']=i+1;pos.push_back(a);}for(int k=1;k<=9;k++){map<int,int> cs;for(int m=0;m<(1<<(k-1));m++)id[k][m]=cs.emplace(code(m,k),cs.size()).first->second;assert(cs.size()<64);}
int n=C.size();cout<<"n "<<n<<endl;
if(n==49){auto z=cover(9,6);set<int>pairs;for(auto t:C)for(int a=0;a+4<=(int)t.size();a++)for(int b=0;b+5<=(int)t.size();b++){pairs.insert(stoi(t.substr(a,4)+t.substr(b,5)));pairs.insert(stoi(t.substr(b,5)+t.substr(a,4)));}assert(pairs.size()==2009);z.insert(z.end(),pairs.begin(),pairs.end());uniq(z);assert(z.size()==526281&&scan(9,z)==18);set<int>outside;for(int m=0;m<256;m++)if(maxRun(m,9)<=4)outside.insert(code(m,9));assert(outside.size()==23);outside.erase(code(0b11110111,9));assert(outside.size()==22);}
else if(n==28){auto z=cover(9,7);assert(z.size()==16686&&scan(9,z)==15);set<int>a;for(int m=0;m<256;m++)if(maxRun(m,9)<=5)a.insert(code(m,9));assert(a.size()==26);}
else if(n==21){auto a=cover(8,7);assert(scan(8,a)<=20);auto z=cover(9,5);assert(z.size()==2275678&&scan(9,z)<=13);set<int>o;for(int m=0;m<256;m++)if(maxRun(m,9)<=3)o.insert(code(m,9));assert(o.size()==18);}
else abort();
cout<<"PASS independent cover"<<endl;}
