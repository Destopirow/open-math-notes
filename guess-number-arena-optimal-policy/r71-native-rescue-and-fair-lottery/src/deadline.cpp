#define COVER_LIB
#include "coverage.cpp"
int main(){S s(4);s.build();s.signedfirst=true;for(int j=0;j<s.n;j++)if(s.orig[j]==0){int cnt=0,mx=-1;for(int w=1;w<=9;w++)if(s.F&bit(w))for(int i:s.by[w]){auto &rows=s.a[i].rows;if(find(rows.begin(),rows.end(),1U<<j)==rows.end())continue;cnt++;int e=0;for(M u:rows)e+=s.get(u,2,s.F&~bit(w)).e;mx=max(mx,e/64);}cout<<s.T[j]<<" freshSingletonPartitions "<<cnt<<" bestScoreWithTargetPayoffTwo "<<mx<<endl;}}
