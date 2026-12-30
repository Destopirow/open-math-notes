#include <bits/stdc++.h>
using namespace std;using V=vector<int>;using U=uint64_t;
struct Tgt{string t;int n,w,p[10];Tgt(string s):t(s),n(s.size()),w(n==7?2:1){fill(p,p+10,-2);for(int i=0;i<n;i++)p[t[i]-48]=i;}};
struct Q{int k,n,d[9];string s;Q(int k_,string w):k(k_),n(w.size()),s(w){for(int i=0;i<n;i++)d[i]=s[i]-48;}};
int obs(Q const&q,Tgt const&t){
 if(q.k<137){int a=0;for(int i=0;i<q.n;i++)if(t.p[q.d[i]]==i)a+=i<q.k-128?10:1;return a;}
 if(q.k==137){int a=0;for(int i=0;i<q.n;i++)a+=t.p[q.d[i]]>=0;return a;}
 if(q.k==138){unsigned r=0;for(int i=0;i<q.n;i++){int p=t.p[q.d[i]];unsigned x=r|(p<0?0u:1u<<p);r=x&~(x-((r<<1)|1));}return __builtin_popcount(r);}
 // Multiset of lengths of runs >=2, packed by terminal run lengths (same partition as RED histogram).
 int h=0,prev=-5,run=0;for(int i=0;i<q.n;i++){int p=t.p[q.d[i]];if(p>=0&&p==prev+1)++run;else{if(run>=2)h+=1<<(3*(run-2));run=p>=0;}prev=p;}if(run>=2)h+=1<<(3*(run-2));return h;
}
