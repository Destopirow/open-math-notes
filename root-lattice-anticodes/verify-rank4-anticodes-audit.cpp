// Independent direct A4 slab count. Build: c++ -std=c++17 -O3 this.cpp -o verify
// No input or dependencies. Uses three literal coordinates and an interval for the fourth.
#include <algorithm>
#include <array>
#include <cassert>
#include <iostream>
#include <vector>
using namespace std;
using I=long long;
using V=array<int,5>; using E=array<int,10>;
array<array<int,2>,10> es{};
int id[5][5]{};
vector<E> shapes;
void shape(int j,E p) {
    if(j==10){shapes.push_back(p);return;}
    auto [i,k]=es[j];
    for(int z=0;z<=(j==9?0:2);++z){
        bool ok=true;
        for(int h=0;h<j;++h){
            auto [a,b]=es[h];
            if((a==i||a==k||b==i||b==k)&&(p[h]<z||p[h]>z+1))ok=false;
        }
        if(ok){p[j]=z;shape(j+1,p);}
    }
}
int width(const E&p){return *max_element(p.begin(),p.end());}
int cmax(int k,const E&p){
    V c{};
    for(int j=0;j<5;++j)c[j]=-2*(j<k);
    for(int l=0;l<10;++l)for(int i:es[l])c[i]+=p[l];
    return *max_element(c.begin(),c.end());
}
int threshold2(int e,int q,const E&p,int k){
    return max({2*q+2*width(p)+2,e+2,2*e+2-2*q,4*q-e+cmax(k,p)});
}
struct Profile{int e,k,a,b; E p;};
vector<Profile> profiles(){
    vector<Profile> r;
    for(int e=0;e<2;++e)for(int k=0;k<=4;++k)for(const auto&p:shapes){
        int W=width(p), kk=k?5-k:0; E rev{};
        for(int f=0;f<10;++f)rev[f]=W-p[id[4-es[f][0]][4-es[f][1]]];
        for(int b=-6;b<=6;++b)for(int a=-8;a<=8;++a){
            if(2*b<=e-2*W-4||2*b>=e+4)continue;
            if(2*a>=threshold2(e,b,p,k)||
                2*(e-a-(k!=0))>=threshold2(e,e-b-W,rev,kk))continue;
            r.push_back({e,k,a,b,p});
        }
    }
    return r;
}
bool canon(const Profile&p){
    if(p.a||p.b)return false;
    if(!p.e)return p.k==0&&width(p.p)==0;
    if(p.k!=1&&p.k!=4)return false;
    for(int j=0;j<10;++j){ auto [a,b]=es[j];
        if(p.p[j]!=(p.k==1?(a==0):(b!=4)))return false;
    }
    return true;
}
I direct(const Profile&p,int r){
    const int D=2*r+p.e; V up{},lo{};
    for(int i=0;i<5;++i){up[i]=r+p.a+(i<p.k);lo[i]=up[i]-D;}
    int H[5][5]{};
    for(int j=0;j<10;++j){auto [a,b]=es[j];H[a][b]=H[b][a]=r+p.b+p.p[j];}
    I ans=0;
    for(int a=lo[0];a<=up[0];++a)
        for(int b=max(lo[1],H[0][1]-D-a);b<=min(up[1],H[0][1]-a);++b){
            const int ab=a+b;
            const int CL=max({lo[2],H[0][2]-D-a,H[1][2]-D-b,-H[3][4]-ab});
            const int CH=min({up[2],H[0][2]-a,H[1][2]-b,D-H[3][4]-ab});
            // Only length of the x_4 interval matters.  x_5=-a-b-c-x_4.
            const int L0=max({lo[3],H[0][3]-D-a,H[1][3]-D-b});
            const int U0=min({up[3],H[0][3]-a,H[1][3]-b});
            const int L1=max({-up[4]-ab,a-ab-H[0][4],b-ab-H[1][4]});
            const int U1=min({-lo[4]-ab,a-ab-H[0][4]+D,b-ab-H[1][4]+D});
            const int L2=-ab-H[2][4], U2=L2+D;
            for(int c=CL;c<=CH;++c){
                const int L=max({L0,L1-c,L2,H[2][3]-D-c});
                const int U=min({U0,U1-c,U2,H[2][3]-c});
                if(L<=U)ans+=U-L+1;
            }
        }
    return ans;
}
// Independent volume count: choose locations with positive and negative sign,
// then independently count positive compositions of each allowed signed mass.
I choose(int n,int k){
    if(k<0||k>n)return 0;
    I ans=1; for(int j=1;j<=k;++j)ans=ans*(n-j+1)/j; return ans;
}
I target(int r,int e){
    I n=0;
    for(int pos=0;pos<=4;++pos)for(int neg=0;neg<=4-pos;++neg)
        n+=choose(4,pos)*choose(4-pos,neg)*choose(r,pos)*choose(r+e,neg);
    return n;
}
using Row=array<int,4>;
using Mat=array<Row,4>;
int det3(const Mat&m,int row,int col){
    int z[9],i=0;
    for(int j=0;j<4;++j)if(j!=row)
        for(int k=0;k<4;++k)if(k!=col)z[i++]=m[j][k];
    return z[0]*(z[4]*z[8]-z[5]*z[7])-z[1]*(z[3]*z[8]-z[5]*z[6])+z[2]*(z[3]*z[7]-z[4]*z[6]);
}
int sum(const Row&r){return r[0]+r[1]+r[2]+r[3];}
int dot(const Row&r,const Row&s){
    return r[0]*s[0]+r[1]*s[1]+r[2]*s[2]+r[3]*s[3];
}
int upper(const Profile&p,int mask){
    V ids{};int n=0;
    for(int i=0;i<5;i++)if(mask>>i&1)ids[n++]=i;
    if(n==1)return p.a+(ids[0]<p.k);
    if(n==2)return p.b+p.p[id[ids[0]][ids[1]]];
    return p.e-upper(p,31^mask);
}
void geometry(const vector<Profile>&ps){
    array<Row,30> u{};
    for(int s=1;s<16;++s)for(int k=0;k<4;++k){
        u[s-1][k]=(s>>k)&1;u[14+s][k]=-u[s-1][k];
    }
    vector<array<int,30>> hs(ps.size());
    for(unsigned i=0;i<ps.size();++i)for(int s=1;s<16;++s){
        int a=upper(ps[i],s);
        assert(a>=-6&&a<=7&&ps[i].e-a>=-6&&ps[i].e-a<=7);
        hs[i][s-1]=26+a;hs[i][14+s]=26+ps[i].e-a;
    }
    int bases=0,cent=0;
    for(int a=0;a<30;++a)for(int b=a+1;b<30;++b)
    for(int c=b+1;c<30;++c)for(int d=c+1;d<30;++d){
        Mat A{u[a],u[b],u[c],u[d]},J{};
        for(int i=0;i<4;++i)for(int k=0;k<4;++k)J[k][i]=((i+k)&1?-1:1)*det3(A,i,k);
        int q=A[0][0]*J[0][0]+A[0][1]*J[1][0]+A[0][2]*J[2][0]+A[0][3]*J[3][0];
        if(!q)continue; ++bases;
        if(q<0){q=-q;for(auto&r:J)for(auto&i:r)i=-i;}
        Row slope{};for(int i=0;i<4;++i)slope[i]=sum(J[i]);
        vector<int> greater,less;
        for(int i=0;i<30;++i){
            int m=dot(u[i],slope);
            if(m>q)greater.push_back(i);
            if(m<q)less.push_back(i);
        }
        bool central=greater.empty();
        if(central){++cent;for(auto m:slope)assert(m%q==0);}
        for(const auto&rhs:hs){
            Row xy{}, y{rhs[a],rhs[b],rhs[c],rhs[d]};
            for(int i=0;i<4;++i)xy[i]=dot(J[i],y);
            if(central){for(int i:less)assert(dot(u[i],xy)<q*rhs[i]);}
            else {
                bool witness=false;
                for(int i:greater)if(dot(u[i],xy)>q*rhs[i]){witness=true;break;}
                assert(witness);
            }
        }
    }
    assert(bases==15040&&cent==1160);
    cout<<"geometry using direct proposed vertices: "<<bases<<" bases, "<<cent<<" central, "<<ps.size()<<" profiles\n";
}
void boundary(){
    int cases=0, min0=1000000;
    for(const auto&p:shapes)for(int k=0;k<5;++k)for(int ij=0;ij<10;++ij){
        ++cases; auto [i,j]=es[ij];
        int f=p[ij],C=cmax(k,p),W=width(p),Ai=(i<k),Aj=(j<k);
        int h=C+Ai+Aj-f,c=2*f,mi=0,mj=0;
        for(int l=0;l<10;++l){
            auto [x,y]=es[l];
            if(x!=i&&y!=i&&x!=j&&y!=j)c+=p[l];
            if(l!=ij&&(x==i||y==i))mi=max(mi,p[l]);
            if(l!=ij&&(x==j||y==j))mj=max(mj,p[l]);
        }
        // Use doubled quantities at v=2 and R=5v+c, without the expanded expressions.
        int R2=20+2*c, a2=R2+8+C-1, q2=R2-4+2-2*f;
        int capi=min(2*R2-a2-2*Ai,R2-4-2*mi);
        int capj=min(2*R2-a2-2*Aj,R2-4-2*mj);
        int needed=R2-12+2-2*h;
        assert(min({q2-2,capi,capj,capi+capj-q2+2})>=needed);
        assert(2+C>=2*W); // the first of the three maximum comparisons;
                           // the other two follow from C>=0.
        array<array<int,4>,3> dif{};
        for(int j=0;j<4;++j){
            int v2=4+j,A=v2+c+1-h,X=2*v2+c+3-f,B=4*v2+c+h,z=2-f+W+(k!=0);
            int K=3*z*(z-1);
            auto P=[&](int w){return (w+A)*((w+X)*(w+X-1)-K)-(w+B)*(w+2)*(w+1);};
            int Q=(P(2)-2*P(1)+P(0))/2,L=P(1)-P(0)-Q;
            assert(P(3)==9*Q+3*L+P(0));
            dif[0][j]=P(0);dif[1][j]=L;dif[2][j]=Q;
        }
        assert(dif[0][0]>0);min0=min(min0,dif[0][0]);
        for(auto v:dif)for(int s=0;s<4;++s){
            assert(v[0]>=0);
            for(int l=0;l<3-s;++l)v[l]=v[l+1]-v[l];
        }
    }
    assert(cases==1000&&min0==146);
    assert(direct(Profile{0,0,-2,2,{}},2)==1&&direct(Profile{0,0,-2,1,{}},2)==1);
    auto u=direct(Profile{0,0,0,2,{}},10),v=direct(Profile{0,0,0,1,{}},10);
    assert(v>u);
    cout<<"boundary tests "<<cases<<"; no-loss count 1; min constant "<<min0<<"; illustrative strict count "<<u<<" -> "<<v<<"\n";
}
int main(){
    int j=0;for(int a=0;a<5;++a)for(int b=a+1;b<5;++b){es[j]={a,b};id[a][b]=id[b][a]=j++;}
    shape(0,{});assert(shapes.size()==20);
    auto ps=profiles();assert(ps.size()==5366);
    boundary();geometry(ps);
    int n[2]={0,0}, nc=0, q=0; array<I,5> m{1LL<<60,1LL<<60,1LL<<60,1LL<<60,1LL<<60};
    I min_low=1LL<<60;
    for(const auto&p:ps){
        n[p.e]++;
        const bool ca=canon(p);nc+=ca;
        array<I,5> d{};
        for(int r=0;r<=30;++r){
            I g=target(r,p.e)-direct(p,r);++q;
            if(ca)assert(g==0);
            else {assert(g>0);min_low=min(min_low,g);}
            if(r>=26)d[r-26]=g;
        }
        for(int j=0;j<5;++j){
            if(ca)assert(d[0]==0);
            else{assert(d[0]>=0&&(j||d[0]>0));m[j]=min(m[j],d[0]);}
            for(int i=0;i<4-j;++i)d[i]=d[i+1]-d[i];
        }
    }
    assert(n[0]==2244&&n[1]==3122&&nc==3&&min_low==1);
    assert((m==array<I,5>{729,55,2,0,0}));
    cout<<"profiles: "<<n[0]<<' '<<n[1]<<"; canonical "<<nc<<"; exact direct counts "<<q<<"; min small gap "<<min_low<<"\nNewton minima:";
    for(auto i:m)cout<<' '<<i;cout<<'\n';
}
