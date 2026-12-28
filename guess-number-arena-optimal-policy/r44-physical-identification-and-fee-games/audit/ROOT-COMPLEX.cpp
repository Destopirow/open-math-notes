#include <bits/stdc++.h>
using namespace std;
constexpr int N=18,ALL=(1<<N)-1;
using Row=array<uint8_t,N>;
vector<string> names;
vector<Row> pool;
vector<vector<uint8_t>> fam(6,vector<uint8_t>(ALL+1));
int reply(string const&t,int w,int m,int x){
 string q=to_string(x);q=string(w-q.size(),'0')+q;
 if(m==0){int v=0;for(char c:q)v+=t.find(c)!=string::npos;return v;}
 if(m==1){int a[10]={};for(char c:q){int old=0;for(int j=1;j<=int(t.size());j++){int p=a[j];a[j]=max({a[j],a[j-1],old+(c==t[j-1])});old=p;}}return a[t.size()];}
 if(m==2){int v=0;for(int l=2;l<=w;l++){int c=0;for(int j=0;j+l<=w;j++)c+=t.find(q.substr(j,l))!=string::npos;v=10*v+c;}return v;}
 int c=w==1?1:m-2,l=0,r=0;for(int j=0;j<w;j++)if(j<int(t.size())&&q[j]==t[j]){if(j<c)l++;else r++;}return 10*l+r;
}
Row observe(int w,int m,int q){
 Row row{};int distinct[N],n=0;for(int i=0;i<N;i++){int a=reply(names[i],w,m,q);int j=0;while(j<n&&distinct[j]!=a)j++;if(j==n)distinct[n++]=a;row[i]=j;}return row;
}
void admit(int f,Row const&r){
 int mask[N]={};for(int i=0;i<N;i++)mask[r[i]]|=1<<i;
 vector<int> g;int single=0;for(int x:mask)if(x){if((x&(x-1))==0)single|=x;else g.push_back(x);}
 auto search=[&](auto&& s,int k,int d)->void{if(k==int(g.size())){fam[f][d]=1;return;}for(int a=g[k];a;a&=a-1)s(s,k+1,d|(a&-a));};search(search,0,single);
}
int main(int argc,char**argv){
 string t;int a;while(cin>>t>>a)names.push_back(t);assert(names.size()==18);
 for(int i=1;i<=2;i++){ifstream in(argv[i],ios::binary);assert(in);int w,m,q;Row r;long long count=0;while(in.read((char*)&w,4)){assert(in.read((char*)&m,4)&&in.read((char*)&q,4)&&in.read((char*)r.data(),N));assert(w>=5&&w<=9&&r==observe(w,m,q));pool.push_back(r);count++;}cout<<"literal bank "<<i<<" "<<count<<endl;}
 sort(pool.begin(),pool.end());pool.erase(unique(pool.begin(),pool.end()),pool.end());assert(pool.size()==2005071);cout<<"distinct paid partition union "<<pool.size()<<endl;
 for(auto const&r:pool)admit(0,r);
 for(int w=1,limit=10;w<=4;w++,limit*=10){set<Row> rows;for(int q=0;q<limit;q++)for(int m=0;m<max(4,w+2);m++)rows.insert(observe(w,m,q));for(auto const&r:rows)admit(w,r);}
 for(int f=0;f<5;f++)for(int i=0;i<N;i++)for(int m=0;m<=ALL;m++)if(!(m&(1<<i)))fam[f][m]|=fam[f][m|(1<<i)];
 for(int m=0;m<=ALL;m++)for(int f=1;f<5;f++)fam[5][m]|=fam[f][m];
 for(int f=0;f<6;f++){long long feasible=0,maximal=0,circuit=0;int minrank=20,maxrank=0;for(int m=0;m<=ALL;m++){if(fam[f][m]){feasible++;bool ext=false;for(int a=ALL^m;a;a&=a-1)if(fam[f][m|(a&-a)]){ext=true;break;}if(!ext){maximal++;minrank=min(minrank,__builtin_popcount((unsigned)m));maxrank=max(maxrank,__builtin_popcount((unsigned)m));}}else{bool all=true;for(int a=m;a;a&=a-1)if(!fam[f][m^(a&-a)]){all=false;break;}if(all)circuit++;}}cout<<"complex "<<f<<" feasible "<<feasible<<" maximal "<<maximal<<" circuit "<<circuit<<" maximal rank span "<<minrank<<" "<<maxrank<<endl;ofstream o("root-family-"+to_string(f)+".bin",ios::binary);o.write((char*)fam[f].data(),ALL+1);}
}
