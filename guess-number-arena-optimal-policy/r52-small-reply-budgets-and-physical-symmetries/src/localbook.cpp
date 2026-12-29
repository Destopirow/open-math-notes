#include <bits/stdc++.h>
using namespace std;
using V=vector<int>;using Book=array<V,3>;using Fam=vector<vector<Book>>;int D=15,K,NC;vector<int>options;struct Proof{Fam L;array<int,3>N;map<pair<int,int>,Book>M;
 Book recur(int b,int stock,bool save=true){auto key=make_pair(b,stock);if(save&&M.count(key))return M[key];Book z;
 for(int t=0;t<3;t++){z[t]=V(K,0);int top=t==2?(N[1]?2:(N[0]?1:0)):bool(N[t]);for(int p=0;p<K;p++)z[t][p]=max(0,b*D-p)*top;}
 for(int w=1;w<=9;w++){int bb=b-1-(stock>>w&1);if(bb<=0) continue;auto C=recur(bb,stock|(1<<w));int F=bb*D;
  for(auto&ls:L[w]){Book y;for(int t=0;t<3;t++){auto&v=y[t];v=V(F+1,0);for(int u:ls[t]){int best=v[F]+C[t][F]+u*F;for(int p=F;p>=0;p--){best=min(best,v[p]+C[t][p]+u*p);v[p]=best-u*p;}}}
  if(!save){options.push_back(min(y[2][0],y[0][0]+y[1][0])/D);}for(int p=0;p<=F;p++){y[2][p]=min(y[2][p],y[0][p]+y[1][p]);for(int t=0;t<3;t++)z[t][p]=max(z[t][p],y[t][p]);}}}
 for(int t=0;t<3;t++){int best=INT_MAX;for(int p=K-1;p>=0;p--){best=min(best,z[t][p]+N[t]*p);z[t][p]=best-N[t]*p;}}
 for(int p=0;p<K;p++)z[2][p]=min(z[2][p],z[0][p]+z[1][p]);if(save)M[key]=z;return z;}
};
int main(int ac,char**av){D=atoi(av[1]);NC=atoi(av[2]);K=6*D+1;ifstream f("layout.txt");vector<vector<int>>ns(10);for(int w=1;w<=9;w++){int k;f>>k;while(k--){int h;f>>h;ns[w].push_back(h);}}
 ifstream a("profiles.bin",ios::binary);vector<Fam>G(NC,Fam(10));vector<short>z(128);
 for(int w=1;w<=9;w++)for(int n:ns[w])for(int i=0;i<NC;i++){Book b;for(int t=0;t<3;t++){a.read((char*)z.data(),n*2);b[t]=V(z.begin(),z.begin()+n);}G[i][w].push_back(move(b));}
 assert(a.peek()==EOF);ifstream gr(av[3]);int i;ofstream sums(av[4]),ss(av[5],ios::binary);while(gr>>i){Proof p;p.L=G[i];for(int t=0;t<3;t++)p.N[t]=p.L[1][0][t].back();options.clear();auto v=p.recur(6,768,false);sums<<i<<" "<<min(v[2][0],v[0][0]+v[1][0])/D;for(int z:options)sums<<" "<<z;sums<<'\n';ss.write((char*)&i,4);for(int w=5;w<=7;w++){auto v=p.recur(5,768|1<<w);for(auto&u:v)ss.write((char*)u.data(),4*u.size());}}}
