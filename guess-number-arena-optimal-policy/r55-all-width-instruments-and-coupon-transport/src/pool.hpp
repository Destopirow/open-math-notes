#include <bits/stdc++.h>
using namespace std;const string letters="0123456789";
struct Q{int k;string w;};int L(const string&s,const string&t){int a[10]{};for(char c:s){int d=0;for(int j=1;j<=int(t.size());j++){int v=a[j];a[j]=max({a[j],a[j-1],d+(c==t[j-1])});d=v;}}return a[t.size()];}
uint64_t obs(const Q&q,const string&t){auto w=q.w;int k=q.k,n=w.size();if(k==10){int s=0;for(char d:w)s+=t.find(d)!=string::npos;return s;}if(k==11)return L(w,t);if(k==12){uint64_t v=0;for(int i=0;i<n;i++){size_t p=t.find(w[i]);if(p==string::npos)continue;for(int j=1;j+i<n&&p+j<t.size()&&w[i+j]==t[p+j];j++)v+=1ULL<<(4*(j-1));}return v;}int a=0,b=0;for(int i=0;i<min(n,(int)t.size());i++)if(w[i]==t[i])(i<k?a:b)++;return 10*a+b;}
struct P{Q q;string lab;int ar,ones;};using V=vector<int>;
vector<P> bank(const vector<string>&X){
 set<string> words;for(char a:letters){words.insert(string(1,a));for(char b:letters){words.insert(string{a,b});for(char c:letters)words.insert(string{a,b,c});}}
 // Ordered subsequences/target substrings up to width seven, and positional probes masking up to two slots.
 for(auto t:X){int n=t.size();for(int z=1;z<(1<<n);z++)if(__builtin_popcount((unsigned)z)<=7){string w;for(int j=0;j<n;j++)if(z>>j&1)w+=t[j];words.insert(w);}
 for(int k=2;k<=7;k++){auto u=t.substr(0,k);for(int j=0;j<k;j++)for(char c:letters){string v=u;v[j]=c;words.insert(v);}}}
 vector<P>A;set<pair<int,string>>seen;for(const string&w:words){int len=w.size();for(int k=0;k<=12;k++){if(k<10&&!((len==1&&k==0)||(k>=1&&k<len)))continue;
 map<uint64_t,char>id;string lab;V counts(X.size()),mass(X.size());for(auto&t:X){uint64_t v=obs({k,w},t);auto it=id.emplace(v,(char)id.size()).first;int g=(unsigned char)it->second;lab+=it->second;counts[g]++;mass[g]+=t.size()==7?2:1;}
 if(id.size()<2||!seen.emplace(len,lab).second)continue;int ones=0;for(int j=0;j<(int)id.size();j++)if(counts[j]==1)ones+=mass[j];A.push_back({{k,w},lab,int(id.size()),ones});
 }}stable_sort(A.begin(),A.end(),[](const auto&a,const auto&b){return make_pair(a.ones,a.ar)>make_pair(b.ones,b.ar);});return A;}
