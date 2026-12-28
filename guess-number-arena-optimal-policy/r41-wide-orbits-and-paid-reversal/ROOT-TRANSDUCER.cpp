// Separate full width-nine enumeration on the 16-name real R8075643 reply.
// Keys contain the complete normalized vector and literal active suffix; no vector interning/cache.
#include <bits/stdc++.h>
using namespace std;
using Key=array<int,17>;using V=array<int,16>;using Part=array<unsigned char,16>;
struct Hash{template<class T>size_t operator()(T const&x)const noexcept{size_t h=0x9e3779b97f4a7c15ULL;for(auto a:x)h=(h^static_cast<unsigned int>(a))*1099511628211ULL;return h;}};
int main(){vector<string>T;string s;int w;while(cin>>s>>w)T.push_back(s);assert(T.size()==16);
vector<string>D{""};map<string,int>id{{"",0}};for(auto t:T)for(int i=0;i<(int)t.size();i++)for(int l=1;i+l<=(int)t.size();l++){auto x=t.substr(i,l);if(!id.count(x)){id[x]=D.size();D.push_back(x);}}
vector<array<pair<int,V>,10>>tr(D.size());for(int a=0;a<(int)D.size();a++)for(int d=0;d<10;d++){string z=D[a]+char('0'+d);V v{};int p=1;for(int l=2;l<=(int)z.size();l++){auto q=z.substr(z.size()-l);for(int i=0;i<16;i++)if(T[i].find(q)!=string::npos)v[i]+=p;p*=10;}int h=v[0];for(auto&x:v)x-=h;while(!id.count(z))z.erase(0,1);tr[a][d]={id[z],v};}
unordered_map<Key,uint64_t,Hash>cur,next;cur[Key{}]=1;
for(int k=1;k<=9;k++){next.clear();next.reserve(cur.size()*5);for(auto const&[key,n]:cur)for(auto const&[a,v]:tr[key[16]]){Key x;for(int i=0;i<16;i++)x[i]=key[i]+v[i];x[16]=k==9?0:a;next[x]+=n;}cur.swap(next);next.clear();unordered_set<V,Hash>vectors;unordered_set<Part,Hash>parts;uint64_t tot=0;for(auto const&[x,n]:cur){V v;copy_n(x.begin(),16,v.begin());if(vectors.insert(v).second){Part a{};int r=0;for(int i=0;i<16;i++){int j=0;while(j<i&&v[j]!=v[i])j++;a[i]=j==i?r++:a[j];}parts.insert(a);}tot+=n;}cout<<k<<" "<<cur.size()<<" "<<vectors.size()<<" "<<parts.size()<<" "<<tot<<endl;assert(tot==(uint64_t)llround(pow(10,k)));}
}
