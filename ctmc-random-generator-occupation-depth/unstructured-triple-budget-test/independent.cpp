#include<bits/stdc++.h>
using namespace std;
int dist(long long x,int q){int r=x%q;return min(r,q-r);}
double check(vector<int> a,int q,int D){double best=0;for(int d=1;d<=D;d++){double z=1e9;for(int x:a){int t=min(q,D*dist(x,q));if(t)z=min(z,double(dist(1LL*d*x,q))/t);}best=max(best,z);}if(best<1e-4)throw runtime_error("adversarial dilation");return best;}
int main(){long long tests=0;double low=1;for(int q=2;q<=25;q++)for(int a=0;a<=q/2;a++)for(int b=0;b<=q/2;b++)for(int c=0;c<=q/2;c++)for(int D=1;D<=min(20,q+2);D++){low=min(low,check({a,b,c},q,D));tests++;}
mt19937 gen(298101);long long randoms=0,edge=0;double ratio=1e99;
for(int i=0;i<50000;i++){int q=1000+gen()%100000,D=1+gen()%300,m=2+gen()%6;vector<int>a(m);for(int&x:a)x=(i%3==0?1+gen()%max(1,q/D):gen()%q);low=min(low,check(a,q,D));randoms++;if(i%2==0){int a=1+gen()%(q-1),b=1+gen()%(q-1);if(a==b)continue;vector<int>x{dist(a,q),dist(b,q),dist((a-b+q)%q,q)};sort(x.begin(),x.end());int B=2+gen()%900,eff=min(B/2,q/x[0]);double best=0;for(int d=1;d<=eff;d++){double z=1e9;for(int v:x)z=min(z,double(dist(1LL*d*v,q))/min(q,B*v));best=max(best,z);}assert(best>1e-4);ratio=min(ratio,best);edge++;}}
cout<<tests<<" exhaustive rational triples; "<<randoms<<" clustered/mixed random families, min ratio "<<low<<"; "<<edge<<" actual three-edge menus, min ratio "<<ratio<<endl;
}
