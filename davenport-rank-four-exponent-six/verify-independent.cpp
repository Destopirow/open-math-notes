#include <algorithm>
#include <array>
#include <bit>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <map>
#include <set>
#include <vector>
using namespace std;
using Quad=array<int,4>;
using Tr=array<int,3>;
using U=__uint128_t;
int N,dim,mode;
const int dp[4]={1,3,9,27};
int X[81][4], add[81][81], neg[81];
unsigned char T[81][81][81];
int B[12];
vector<vector<Tr>> cosetsAt[12];
vector<Quad> automorphisms;
set<array<int,5>> pairsets;
long long accepted, compatible;
void basis(int n,Quad g){
    if(n==dim){automorphisms.push_back(g);return;}
    assert(0<=n&&n<4);
    for(int y=1;y<N;y++){
        g[n]=y;
        bool good=true;
        for(int k=0;k<=n&&good;k++)for(int j=0;j<=k;j++)
            good&=T[g[j]][g[k]][g[n]]==T[dp[j]][dp[k]][dp[n]];
        if(good)basis(n+1,g);
    }
}
int image(const Quad& g,int x){
    int y=0;
    for(int i=0;i<dim;i++)for(int j=0;j<X[x][i];j++)y=add[y][g[i]];
    return y;
}
void setup(int md){
    mode=md;dim=min(4,mode);N=3*dp[dim-1];
    vector<Tr> basisEntries;
    for(int i=0;i<dim;i++)for(int j=0;j<dim;j++)for(int k=0;k<dim;k++){
        Tr is={i,j,k};
        sort(is.begin(),is.end());
        bool good=mode==2?is==Tr{0,0,1}:
          (is[0]<is[1]&&is[1]<is[2]&&(mode!=4||is[2]==3));
        if(good)basisEntries.push_back({i,j,k});
    }
    for(int a=0;a<N;a++)for(int i=0;i<dim;i++)X[a][i]=a/dp[i]%3;
    for(int a=0;a<N;a++)for(int b=0;b<N;b++){
        add[a][b]=0;
        for(int i=0;i<dim;i++)add[a][b]+=dp[i]*((X[a][i]+X[b][i])%3);
        if(!add[a][b])neg[a]=b;
        for(int c=0;c<N;c++){
            int e=0;
            for(auto [i,j,k]:basisEntries)e+=X[a][i]*X[b][j]*X[c][k];
            T[a][b][c]=e%3;
        }
    }
    automorphisms.clear();
    if(mode!=2)basis(0,{});
    for(auto g:automorphisms){
        set<int> images;
        for(int a=0;a<N;a++)images.insert(image(g,a));
        assert(int(images.size())==N);
    }
    if(mode==4){
        pairsets.clear();
        for(auto g:automorphisms)for(unsigned signs=0;signs<16;signs++){
            array<int,5> h{};
            for(int i=0;i<4;i++)h[i]=(signs>>i&1)?neg[g[i]]:g[i];
            h[4]=add[add[g[0]][g[1]]][g[2]];
            if(popcount(signs)%2)h[4]=neg[h[4]];
            sort(h.begin(),h.end());pairsets.insert(h);
        }
    }
}
void fourier(){
    vector<int> row(16);
    for(unsigned j=0;j<16;j++)for(unsigned i=0;i<12;i++)
        if(popcount(j&(i+4))%2)row[j]|=1<<i;
    map<int,vector<Tr>> cs;
    for(int i=0;i<12;i++)for(int j=i+1;j<12;j++)for(int k=j+1;k<12;k++){
        int b=(1<<i)|(1<<j)|(1<<k),key=4096;
        for(int s:row)key=min(key,b^s);
        cs[key].push_back({i,j,k});
    }
    map<int,int> profile;
    for(auto &[key,cl]:cs){
        int h=0;
        for(auto [i,j,k]:cl)h=max(h,k);
        cosetsAt[h].push_back(cl);profile[cl.size()]++;
    }
    assert((profile==map<int,int>{{1,28},{2,72},{3,16}}));
}
bool valid(int i){
    for(const auto& eq:cosetsAt[i]){
        int s=0;
        for(auto [a,b,c]:eq)s+=T[B[a]][B[b]][B[c]];
        if(s%3!=1)return false;
    }
    return true;
}
void hit(){
    accepted++;
    assert(mode==4);
    int sum=0;
    for(int z:B)sum=add[sum][z];
    for(auto h:pairsets){
        int t=sum;
        for(int z:h)t=add[t][z];
        if(t)continue;
        compatible++;
        array<bool,16*81> r{};
        r[0]=1;
        auto block=[&](int q,int v){
            auto s=r;
            for(int z=0;z<16*81;z++)if(s[z])
                r[(z/81^q)*81+add[z%81][v]]=true;
        };
        for(int i=0;i<12;i++)block(i+4,B[i]);
        for(int i=1;i<5;i++)block(0,h[i]);
        for(int q=4;q<16;q++)for(int u=0;u<81;u++){
            int v=add[h[0]][neg[u]];
            assert(r[q*81+neg[u]]||r[q*81+neg[v]]);
        }
    }
}
int first(U& w){
    auto low=(uint64_t)w;
    int i=low?countr_zero(low):64+countr_zero((uint64_t)(w>>64));
    w&=w-1;return i;
}
void lastFour(int i,const array<U,4>& opt){
    if(i==12){hit();return;}
    U w=opt[i-8];
    while(w){
        B[i]=first(w);
        if(valid(i))lastFour(i+1,opt);
    }
}
void solve(int md) {
    setup(md);
    accepted=compatible=0;
    vector<Quad> aa,bb;
    U match[81][81]{};
    for(int a=1;a<N;a++)for(int b=1;b<N;b++)for(int c=1;c<N;c++)
        if(T[a][b][c]==1)match[a][b]|=U(1)<<c;
    for(int a=1;a<N;a++)for(int b=a;b<N;b++)for(int c=b;c<N;c++){
        if(T[a][b][c]!=1)continue;
        for(int d=c;d<N;d++){
            if(T[a][b][d]!=1||T[b][c][d]!=1||T[a][c][d]!=1)continue;
            Quad q{a,b,c,d};
            bool canonical=true;
            for(const auto& g:automorphisms){
                Quad t;
                transform(q.begin(),q.end(),t.begin(),[&](int x){return image(g,x);});
                sort(t.begin(),t.end());
                if(t<q){canonical=false;break;}
            }
            if(canonical)aa.push_back(q);
            do bb.push_back(q);while(next_permutation(q.begin()+1,q.end()));
        }
    }
    for(const auto& a:aa){
        copy(a.begin(),a.end(),B);
        for(const auto& b:bb){
            array<U,4> opt;
            bool possible=true;
            for(int k=0;k<4;k++){
                opt[k]=match[a[0]][b[k]]&match[a[1]][b[1^k]]
                      &match[a[2]][b[2^k]]&match[a[3]][b[3^k]];
                if(!opt[k]){possible=false;break;}
            }
            if(!possible)continue;
            copy(b.begin(),b.end(),B+4);
            bool early=true;
            for(int i=0;i<8;i++)if(!valid(i)){early=false;break;}
            if(early)lastFour(8,opt);
        }
    }
    cout<<"mode="<<mode<<" autos="<<automorphisms.size()<<" visits="<<aa.size()<<','<<bb.size()
        <<" accepted="<<accepted<<" compatible="<<compatible<<endl;
    assert(accepted==(mode==4?25:0)&&compatible==(mode==4?11:0));
}
void odd(){
    map<int,int> counts;
    for(unsigned H=1;H<65536;H++){
        int m=popcount(H);
        if(m%2==0)continue;
        int target=(m-3)/2;
        unsigned r[16];
        for(unsigned f=0;f<16;f++){
            r[f]=0;
            for(unsigned v=0;v<16;v++)if(popcount(f&v)%2)r[f]|=1<<v;
        }
        bool covered=true;
        unsigned s=H;
        while(true){
            bool close=false;
            for(unsigned f:r)if(popcount((s^f)&H)<target){close=true;break;}
            if(!close){covered=false;break;}
            if(!s)break;
            s=(s-1)&H;
        }
        if(!covered)continue;
        unsigned t=0;
        for(unsigned v=0;v<16;v++)if(H>>v&1)t^=v;
        assert(!(H>>t&1));
        unsigned P=H|(1<<t);
        counts[m]++;
        if(m==7){
            bool ok=false;
            for(unsigned f:r)if(f==P)ok=true;
            assert(ok);
        }else{
            assert(m==11);
            unsigned Q=65535^P;
            assert(Q&1);
            for(int a=0;a<16;a++)for(int b=0;b<16;b++)
                if((Q>>a&1)&&(Q>>b&1))assert(Q>>(a^b)&1);
        }
    }
    assert((counts==map<int,int>{{7,120},{11,420}}));
    cout<<"odd-support exceptions: "<<counts[7]<<','<<counts[11]<<endl;
}
int main(){
#ifdef NDEBUG
#error This finite proof requires active assertions.
#endif
    odd();fourier();for(int i=2;i<=5;i++)solve(i);cout<<"No remaining instances."<<endl;}
