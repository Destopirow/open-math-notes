#include <algorithm>
#include <array>
#include <fstream>
#include <iostream>
#include <map>
#include <numeric>
#include <set>
#include <vector>
using namespace std; using I=long long;using Row=array<I,5>;using Mat=array<Row,5>;
vector<pair<array<int,5>,int>> perms;
I det(const Mat&m){
 I d=0;for(auto [p,s]:perms){I u=s;for(int i=0;i<5;++i)u*=m[i][p[i]];d+=u;}return d;
}
int main(){
 array<int,5> p{0,1,2,3,4};do{int v=0;for(int i=0;i<5;i++)for(int j=i+1;j<5;j++)v+=p[i]>p[j];perms.push_back({p,v%2?-1:1});}while(next_permutation(p.begin(),p.end()));
 ifstream f("root-chart.txt");array<array<I,6>,24> rows{};for(auto&r:rows)for(auto&v:r)f>>v;
 int ct=0,nonsing=0,valid=0;set<vector<I>> vertices;
 for(int a=0;a<20;a++)for(int b=a+1;b<21;b++)for(int c=b+1;c<22;c++)for(int e=c+1;e<23;e++)for(int g=e+1;g<24;g++){
 ++ct;array<int,5> idx{a,b,c,e,g};Mat m;for(int i=0;i<5;i++)for(int j=0;j<5;j++)m[i][j]=rows[idx[i]][j+1];
 I d=det(m);if(!d)continue;++nonsing;Row x{};for(int j=0;j<5;j++){Mat n=m;for(int i=0;i<5;i++)n[i][j]=-rows[idx[i]][0];x[j]=det(n);}if(d<0){d=-d;for(auto&i:x)i=-i;}
 vector<I> v{d};bool ok=true;for(auto&r:rows){I y=d*r[0];for(int j=0;j<5;j++)y+=x[j]*r[j+1];if(y<0){ok=false;break;}v.push_back(y);}if(!ok)continue;++valid;I z=0;for(I y:v)z=gcd(z,y);for(I&y:v)y/=z;vertices.insert(v);
 }
 map<int,int> cnt;for(auto v:vertices){int support=0;for(int i=1;i<25;i++)support+=v[i]>0;++cnt[support];}
 cout<<"bases "<<ct<<" independent "<<nonsing<<" feasible "<<valid<<" vertices "<<vertices.size()<<endl;for(auto [s,n]:cnt)cout<<"support "<<s<<": "<<n<<endl;
 return !(ct==42504&&nonsing==5024&&valid==36&&vertices.size()==24&&cnt[16]==4&&cnt[17]==20);
}
