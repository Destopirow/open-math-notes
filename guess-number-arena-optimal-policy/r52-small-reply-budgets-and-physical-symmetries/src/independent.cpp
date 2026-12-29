#include <bits/stdc++.h>
using namespace std;
using V=vector<int>;struct Nm{string s;int h;};vector<Nm>N;struct Query{int w,mode,c;string s;vector<unsigned char>obs;};
int measure(const Query&q,const string&t){if(q.mode==0){int x=0,y=0;for(int k=0;k<q.w&&k<(int)t.size();k++)if(q.s[k]==t[k])(k<q.c?x:y)++;return 10*x+y;}
 if(q.mode==1){int v=0;for(auto d:q.s)v+=t.find(d)!=string::npos;return v;}
 if(q.mode==2){int f[4][11]{};for(int i=1;i<=q.w;i++)for(int j=1;j<=t.size();j++)f[i][j]=max({f[i-1][j],f[i][j-1],f[i-1][j-1]+(q.s[i-1]==t[j-1])});return f[q.w][t.size()];}
 int z=0;for(int l=q.w;l>=2;l--){int v=0;for(int k=0;k+l<=q.w;k++)v+=t.find(q.s.substr(k,l))!=string::npos;z=z*10+v;}return z;}
int main(){ifstream in("work/world.txt");string s;int h,unused;while(in>>s>>h>>unused)N.push_back({s,h});array<vector<Query>,4>B;for(int w=1;w<=3;w++){int m=w==1?10:w==2?100:1000;
 for(int x=0;x<m;x++){s=to_string(m+x).substr(1);for(int mode=0;mode<4;mode++){int c0=(!mode&&w>1)?1:0,c1=mode?0:w-1;for(int c=c0;c<=c1;c++){Query q{w,mode,c,s};for(auto&t:N)q.obs.push_back(measure(q,t.s));B[w].push_back(move(q));}}}}
 for(int d=0;d<3;d++){for(int w=1;w<=3;w++){int best=INT_MAX,n=0;for(auto&q:B[w]){int a[64][2]{};for(int k=0;k<N.size();k++)a[q.obs[k]][N[k].s[d]=='8']+=N[k].h;int z=0;for(auto&v:a)z+=min(v[0],v[1]);if(z<best)best=z,n=0;if(z==best)n++;}cout<<"bit "<<d<<" "<<w<<" "<<best<<" "<<n<<"\n";}}
 // Independent Bellman enumeration with an impossibly strong perfect second step; then check actual witnesses separately.
 V best(7633,INT_MAX);int earlyS=INT_MAX,earlyD=INT_MAX,late=INT_MAX,never=INT_MAX;
 for(auto&q:B[3]){int a[64][2][2]{};for(int i=0;i<N.size();i++)a[q.obs[i]][N[i].h-1][N[i].s[1]=='8']+=N[i].h;int er=0,ss=0,dd=0;vector<pair<int,int>>front={{0,0}};
 for(auto&v:a){int x=v[0][0]+v[1][0],y=v[0][1]+v[1][1],l=x+y,err=min(x,y);ss+=min(v[0][0],v[0][1]);dd+=min(v[1][0],v[1][1]);er+=err;if(!err)continue;
 auto old=front;for(auto&[cu,r]:front)r+=err;for(auto [cu,r]:old)front.push_back({cu+l,r});}
 earlyS=min(earlyS,ss);earlyD=min(earlyD,dd);late=min(late,ss+dd);never=min(never,er);for(auto [u,r]:front)best[u]=min(best[u],r);}
 int z=INT_MAX;for(int i=0;i<=7632;i++)if(best[i]<z){z=best[i];cout<<"front "<<i<<" "<<z<<"\n";}cout<<"timing "<<earlyS<<" "<<earlyD<<" "<<late<<" "<<never<<"\n";
 const char*first[]={"889","986","089","189","889"};int cuts[]={1,2,1,1,1},trig[]={-1,10,1,1,1};const char*sec[]={"000","080","009","009","009"};int c2[]={1,2,1,1,1};
 for(int j=0;j<5;j++){Query q{3,0,cuts[j],first[j]},p{3,0,c2[j],sec[j]};map<pair<int,int>,array<int,2>>fib;int m=0;for(auto&t:N){int a=measure(q,t.s),b=a==trig[j]?measure(p,t.s):-1;if(a==trig[j])m+=t.h;fib[{a,b}][t.s[1]=='8']+=t.h;}int z=0;for(auto&[_,x]:fib)z+=min(x[0],x[1]);cout<<"witness "<<j<<" "<<m<<" "<<z<<"\n";}
}
