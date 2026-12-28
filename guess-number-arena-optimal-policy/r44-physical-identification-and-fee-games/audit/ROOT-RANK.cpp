#include <bits/stdc++.h>
using namespace std;constexpr int N=18,A=(1<<N)-1;
int main(){for(int f:{0,1,2,3,4,5}){vector<uint8_t>b(A+1),r(A+1);ifstream in("root-family-"+to_string(f)+".bin",ios::binary);assert(in.read((char*)b.data(),A+1));for(int m=0;m<=A;m++)if(b[m])r[m]=__builtin_popcount((unsigned)m);
for(int m=0;m<=A;m++)for(int x=m;x;x&=x-1)r[m]=max(r[m],r[m^(x&-x)]);
int k=1,d=1,g0=0,s0=0;for(int g=1;g<=A;g++)if(b[g]){int s=A;for(int x=A^g;x;x&=x-1)if(b[g|(x&-x)])s^=x&-x;int n=__builtin_popcount((unsigned)g);if(n*d<k*r[s]){k=n;d=r[s];g0=g;s0=s;}}
cout<<"family "<<f<<" min rank quotient "<<k<<"/"<<d<<" maximal subset "<<g0<<" restriction "<<s0<<endl;assert(((f==0||f==3)&&3*k==2*d)||((f==4||f==5)&&5*k==3*d)||((f==1||f==2)&&k==d));}}
