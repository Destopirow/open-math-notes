#include <algorithm>
#include <cassert>
#include <iostream>
#include <vector>
int pc(unsigned z){return __builtin_popcount(z);}
int lo(int n){return (1<<n)-1;}
long long C(int n,int k){
  if(k<0||k>n)return 0;
  long long v=1;
  for(int j=1;j<=k;j++)v=v*(n+1-j)/j;
  return v;
}
int tail(int z,int L){int i=L-1;while(i>=0&&((z>>i)&1))--i;return L-i-1;}
int complete(int bits,int D,int t){
  int z=0,s=0,i=0,L=D+1;
  for(;i<D;i++){
    if((bits>>i)&1)z|=1<<i;
    else if(++s==L-t){++i;break;}
  }
  if(s!=L-t)++i;
  z|=lo(L)^lo(i);
  assert(pc(z)==t);return z;
}
int height_in(int a,int b,int D,int i){
  int L=D+1,t=pc(a);
  return i<0?L-2*t+i+2*pc(a&lo(-i)):L-2*t-i+2*pc(b&lo(i));
}
bool positive(int a,int b,int D){
  for(int i=-D;i<=D;i++)if(height_in(a,b,D,i)>0)return true;
  return false;
}
long long w(int e,int f,int m,int D){
  int h=m-D-2;
  long long v=0;
  for(int j=0;j<=std::min(e,f);j++)v+=C(m+j-2,j)*C(h+e,e-j)*C(h+f,f-j);
  return v;
}
void weights(int D,int m){
  int L=D+1,M=1<<L,N=1<<m;
  std::vector<long long> count(M*M);
  std::vector<int> rev(N);
  for(int n=0;n<N;n++)for(int j=0;j<D;j++)rev[n]|=((n>>(m-1-j))&1)<<j;
  std::vector<std::vector<int>> cmp(D+1,std::vector<int>(1<<D,-1));
  for(int t=0;t<=D;t++)for(int a=0;a<(1<<D);a++)if(pc(a)<=t)cmp[t][a]=complete(a,D,t);
  count[cmp[0][0]*M+cmp[0][0]]=1;
  for(int p=1;p<N;p++)if(pc(p)<=D){
    int left=(N-1)^p;
    for(int n=left;n;n=(n-1)&left)if(pc(n)<=D){
      int A=p&lo(D),B=rev[n],s=pc(p),q=pc(n);
      for(int t=std::max(s,q);t<=D;t++)count[cmp[t][A]*M+cmp[t][B]]+=C(t-1,s-1)*C(t-1,q-1);
    }
  }
  long long size=0;
  int checked=0,overflow=0;
  for(int a=0;a<M;a++)for(int b=0;b<M;b++)if(pc(a)==pc(b)&&positive(a,b,D)){
    int e=tail(a,L),f=tail(b,L),t=pc(a);
    assert(e+f<=D);
    long long expected=w(e,f,m,D),diff=0;
    if(m==2*D-1&&e<=1&&f<=1&&(t>0)&&pc(a&lo(D-1))==t-1&&pc(b&lo(D-1))==t-1)
      diff=(e!=f?1:-1);
    assert(count[a*M+b]==expected+diff);
    ++checked;overflow+=(diff!=0);
    if(height_in(a,b,D,-(D%2))>0)size+=count[a*M+b];
  }
  long long M_D=0;
  for(int i=0;i<=D/2;i++)M_D+=C(m-1,i)*C(D/2,i)*C(m-1-i+(D+1)/2,(D+1)/2);
  assert(size==M_D);
  std::cout<<"D="<<D<<" m="<<m<<" classes="<<checked<<" corrected="<<overflow<<" M="<<size<<std::endl;
}
void lifts(int D,int m){
  int K=m-1,L=D+1,h=K-L,M=1<<L;
  for(int direction:{-1,1})for(int j=0;j<=D/2;j++){
    int b=h+j,T=h+2*j+1,time=K+direction*(D%2),total=0;
    std::vector<int> count(M*M);
    for(int z=0;z<(1<<(2*K));z++)if(pc(z)==K&&2*pc(z&lo(time))-time>=T){
      std::vector<bool> word(j,false);
      int ups=b,downs=K-b;
      for(int i=0;i<2*K;i++){
        if((z>>i)&1){if(ups) --ups;else word.push_back(true);}
        else if(downs){--downs;word.push_back(false);}
      }
      for(int k=0;k<j;k++)word.push_back(true);
      assert(int(word.size())==2*L);
      int a=0,c=0;
      for(int i=0;i<L;i++){if(!word[L-1-i])a|=1<<i;if(word[L+i])c|=1<<i;}
      assert(pc(a)==pc(c)&&height_in(a,c,D,direction*(D%2))>0);
      ++count[a*M+c];++total;
    }
    for(int a=0;a<M;a++)for(int c=0;c<M;c++)if(pc(a)==pc(c)){
      int e=tail(a,L),f=tail(c,L),expected=0;
      if(height_in(a,c,D,direction*(D%2))>0&&e>=j&&f>=j)
        expected=C(h+e,e-j)*C(h+f,f-j);
      assert(count[a*M+c]==expected);
    }
    if(direction==-1)std::cout<<"central D="<<D<<" m="<<m<<" j="<<j<<" lifts="<<total<<std::endl;
  }
}
int main(){
  for(int D=3;D<=7;D++)for(int m=2*D-1;m<=2*D+1;m++)if(m>=2*D||D>=4)weights(D,m);
  for(int D=3;D<=5;D++)for(int m=2*D-1;m<=2*D;m++)if(m>=2*D||D>=4)lifts(D,m);
}
