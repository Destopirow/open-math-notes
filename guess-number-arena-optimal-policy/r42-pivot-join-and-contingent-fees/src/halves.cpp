#include "../up/kernel.hpp"
// Split a red word at a shared digit. Preserve the centered factor-count vector plus the
// absolute trailing (leading) match run. The spans crossing the shared digit depend only on those runs.
struct Half { vector<int> v; vector<int8_t> a; int q,n;};int base[10],crossTerm[9][9]; using Bank=vector<Half>;Bank L[10],R[10];
void buildHalf(int w,bool left,Bank dest[]){map<vector<int>,int> ids[10];int mult=p10(w);for(int q=0;q<mult;q++){auto s=digits(w,q);int d=(left?s.back():s.front())-'0';vector<int>V(N),key(N);vector<int8_t>A(N);for(int i=0;i<N;i++){int a=0,x=0,lo=0;for(int k=1;k<w;k++){int j=left?k:w-k;bool hit=(posi[i][s[j-1]-'0']&&posi[i][s[j]-'0']==posi[i][s[j-1]-'0']+1);a=hit?a+1:0; if(a)x+=base[a];}V[i]=x;A[i]=a;}for(int i=N-1;i>=0;i--){V[i]-=V[0];key[i]=V[i]*8+A[i];}auto p=ids[d].emplace(key,dest[d].size());if(p.second)dest[d].push_back({V,A,q,1});else dest[d][p.first->second].n++;}}
struct Pair{u64 a,b;};int main(int ac,char**av){init();int w=ac>1?atoi(av[1]):9,cut=ac>2?atoi(av[2]):11;assert(1<=w&&w<=9);int l=(w+1)/2,r=w+1-l;for(int i=1;i<=8;i++)base[i]=10*base[i-1]+1;for(int a=1;a<8;a++)for(int b=1;b<8;b++)if(a+b<=8){for(int i=1;i<=a;i++)for(int j=1;j<=b;j++)crossTerm[a][b]+=p10(i+j-1);}
buildHalf(l,true,L);buildHalf(r,false,R);long long pairs=0,done=0,hist[64]{},phys=0;for(int i=0;i<10;i++){pairs+=1LL*L[i].size()*R[i].size();cerr<<"half "<<i<<" "<<L[i].size()<<" "<<R[i].size()<<endl;}cerr<<"pairs "<<pairs<<endl;
struct Hi{int q,n;};map<vector<uint8_t>,Hi> bank;bool save=ac>3;
for(int d=0;d<10;d++){for(auto&x:L[d])for(auto&y:R[d]){int vals[68],labels[68],k=0;long long mult=1LL*x.n*y.n;for(int i=0;i<N;i++){int v=x.v[i]+y.v[i]+crossTerm[x.a[i]][y.a[i]],j=0;for(;j<k&&v!=vals[j];j++);if(j==k)vals[k++]=v;labels[i]=j;}hist[k]+=mult;phys+=mult;done++;if(save&&k>=cut){vector<uint8_t>z(labels,labels+N);int q=x.q*p10(r-1)+y.q%p10(r-1);auto p=bank.emplace(z,Hi{q,0});p.first->second.n+=mult;}}}
cout<<"sum "<<w<<" "<<pairs<<" "<<done<<" "<<phys<<" "<<bank.size()<<endl;
for(int i=1;i<64;i++)if(hist[i])cout<<"rank "<<i<<" "<<hist[i]<<endl;
if(save){ofstream o(av[3],ios::binary);for(auto&[z,s]:bank){o.write((char*)&s,sizeof(s));o.write((char*)z.data(),N);}}assert(done==pairs&&phys==p10(w));}
