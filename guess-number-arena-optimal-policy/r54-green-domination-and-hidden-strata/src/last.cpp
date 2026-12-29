// Independent literal whole-parent evaluator: never treat a selected branch as a whole opening.
#include <bits/stdc++.h>
using namespace std;struct Name{array<int8_t,10>pos;string t;int sh;};struct A{int k;string q;};
int ob(const Name&t,const A&a){string q=a.q;int x=t.pos[q[0]-48], y=q.size()>1?t.pos[q[1]-48]:-1;if(a.k==0)return x>=0?1+(q.size()>1&&y>=0):q.size()>1&&y>=0;if(a.k==1)return (x>=0||y>=0)+(x>=0&&x<y);if(a.k==2)return x>=0&&y==x+1;return q.size()==1?(x==0):2*(x==0)+(y==1);}
int main(int ac,char**av){vector<Name>W;for(int n:{7,9}){for(int mask=0;mask<1024;mask++){if(__builtin_popcount((unsigned)mask)!=n||(mask>>n&1))continue;string t;for(int i=0;i<10;i++)if(mask>>i&1)t+=48+i;bool keep=true;for(char c:string("034568"))keep&=(t.find(c)!=t.npos);if(!keep)continue;do{Name w;w.t=t;w.sh=n==7;w.pos.fill(-1);for(int j=0;j<n;j++)w.pos[t[j]-48]=j;W.push_back(w);}while(next_permutation(t.begin(),t.end()));}}
assert(W.size()==378000);vector<A>acts;for(int a=0;a<10;a++)for(int k:{0,3})acts.push_back({k,string(1,48+a)});for(int a=0;a<10;a++)for(int b=0;b<10;b++)for(int k=0;k<4;k++){string q;q+=48+a;q+=48+b;acts.push_back({k,q});}
vector<vector<uint8_t>> lab;for(auto& a:acts){vector<uint8_t>h;for(auto&t:W)h.push_back(2*ob(t,a)+t.sh);lab.push_back(move(h));}
ifstream in(av[1]);ofstream out(av[2]);string l;getline(in,l);out<<"q\treply\tlong\tshort\thold\twidth1\twidth12\tmode\tthird\n";
while(getline(in,l)){istringstream is(l);int cut;string q;is>>cut>>q;vector<uint8_t> y;int pop[25][2]={};for(auto&t:W){int a=0,b=0;for(int i=0;i<8;i++)if(t.pos[q[i]-48]==i)(i<cut?a:b)++;y.push_back(5*a+b);pop[y.back()][t.sh]++;}int best[25]={},win[25],v1[25]={};fill(win,win+25,-1);for(int j=0;j<25;j++)if(pop[j][0]+pop[j][1])best[j]=max(0,9*(pop[j][1]?2:1)-pop[j][0]-2*pop[j][1]); // terminal b=8
for(int i=0;i<acts.size();i++){int hist[25][8]={};auto&v=lab[i];for(int j=0;j<W.size();j++)hist[y[j]][v[j]]++;
for(int h=0;h<25;h++){int val=0;for(int z=0;z<8;z+=2){int a=hist[h][z],b=hist[h][z+1];if(a+b)val+=max(0,8*(b?2:1)-a-2*b);}if(val>best[h])best[h]=val,win[h]=i;}if(i==19)copy(best,best+25,v1);}
for(int h=0;h<25;h++)if(pop[h][0]+pop[h][1]){int j=win[h],hold=max(0,9*(pop[h][1]?2:1)-pop[h][0]-2*pop[h][1]);out<<q<<"\t"<<h/5<<h%5<<"\t"<<pop[h][0]<<"\t"<<pop[h][1]<<"\t"<<hold<<"\t"<<v1[h]<<"\t"<<best[h]<<"\t"<<(j<0?"hold":string(1,"YLRG"[acts[j].k]))<<"\t"<<(j<0?"-":acts[j].q)<<"\n";}}}
