#include <bits/stdc++.h>
using namespace std;
constexpr int MX=134;
using U=uint64_t;
int N,H,weight[MX],pw[10],R[10],v[256],lead[256],trail[256],crossv[9][9],th;
string t[MX]; bool E[10][10][MX];
using Tab=vector<vector<int>>;
map<tuple<int,int,int>,Tab> memo;
Tab &price(int b,int F,int k=0);
Tab &price(int b,int F,int k){
 auto key=make_tuple(b,F,k);if(memo.count(key))return memo.at(key);
 Tab z(N+1,vector<int>(H+1,-1000000));
 if(k>1){
  auto&A=price(b,F,k/2);auto&B=price(b,F,k-k/2);
  for(int n=0;n<=N;n++)for(int h=0;h<=min(n,H);h++)for(int a=0;a<=n;a++)for(int x=max(0,h-n+a);x<=min(a,h);x++)z[n][h]=max(z[n][h],A[a][x]+B[n-a][h-x]);
 }else if(k==1)return price(b,F,0);
 else{
  z[0][0]=0;
  for(int n=1;n<=N;n++)for(int h=0;h<=min(n,H);h++)z[n][h]=max(0,(b+1)*(1+(h>0))-n-h);
  if(b>=3){int r=1;for(int w=1;w<=9;w++)if(!(F&(1<<w)))r=max(r,R[w]);auto&A=price(b-2,F,r);for(int n=0;n<=N;n++)for(int h=0;h<=min(n,H);h++)z[n][h]=max(z[n][h],A[n][h]);}
  if(b>=2)for(int w=1;w<=9;w++)if(F&(1<<w)){auto&A=price(b-1,F^(1<<w),R[w]);for(int n=0;n<=N;n++)for(int h=0;h<=min(n,H);h++)z[n][h]=max(z[n][h],A[n][h]);}
 }
 return memo.emplace(key,move(z)).first->second;
}
int lcs(string a,string b){int d[10]{};for(char c:a){int prev=0;for(int j=1;j<=int(b.size());j++){int x=d[j];d[j]=max({d[j],d[j-1],prev+(c==b[j-1])});prev=x;}}return d[b.size()];}
struct Half{array<int,MX>val{};array<unsigned char,MX>edge{};U mult=0;};
vector<Half>B[2][10];
void half(int side,int w){
 for(int d=0;d<10;d++){
  map<array<int,MX>,int> index;
  for(int q=0;q<pw[w-1];q++){
   string s=to_string(q);s=string(w-1-s.size()+(w==1),'0')+ (w==1?"":s);if(side)s=char('0'+d)+s;else s+=char('0'+d);
   Half a;array<int,MX> key{};a.mult=1;
   for(int i=0;i<N;i++){int mask=0;for(int j=1;j<w;j++)mask|=E[s[j-1]-48][s[j]-48][i]<<(j-1);
    a.val[i]=v[mask];int lev=0;if(side){while(lev<w-1&&(mask>>lev&1))lev++;}else{while(lev<w-1&&(mask>>(w-2-lev)&1))lev++;}
    a.edge[i]=lev;key[i]=a.val[i]*16+lev;
   }
   auto [i,ok]=index.emplace(key,B[side][d].size());if(ok)B[side][d].push_back(a);else B[side][d][i->second].mult++;
  }
 }
}
map<string,U> high,paid;set<string> named7;
U rankhist[MX+1]{},caphist[1024]{};
string canonical(const unsigned char* vals){int ren[128];fill(ren,ren+128,-1);int k=0;string a(N,'\0');for(int j=0;j<N;j++){int z=vals[j];if(ren[z]<0)ren[z]=k++;a[j]=ren[z];}return a;}
void checkfile(const string&file,const map<string,U>&a,bool green){
 ifstream in(file,ios::binary);assert(in);map<string,U> chk;int32_t x,y;string s(N,'\0');
 while(in.read((char*)&x,4)){assert(in.read((char*)&y,4)&&in.read(s.data(),N));chk[s]+=green?1:y;}
 if(green){assert(chk.size()==a.size());for(auto&[k,v]:chk)assert(a.count(k));}else assert(chk==a);
}
int main(int ac,char**av){
 int w=atoi(av[1]),split=atoi(av[2]),threshold=atoi(av[3]);string mode=av[4],base=av[5];while(cin>>t[N]>>weight[N]){H+=weight[N]-1;N++;if(N==MX)break;}assert(N==134||N==105);pw[0]=1;for(int i=1;i<=9;i++)pw[i]=pw[i-1]*10;
 for(int i=0;i<N;i++)for(int a=0;a<10;a++)for(int b=0;b<10;b++)E[a][b][i]=t[i].find(string{char(48+a),char(48+b)})!=string::npos;
 for(int x=0;x<256;x++)for(int len=1;len<=8;len++)for(int j=0;j<=8-len;j++)if(((x>>j)&((1<<len)-1))==((1<<len)-1))v[x]+=pw[len-1];
 for(int a=0;a<=8;a++)for(int b=0;b<=8-a;b++)crossv[a][b]=10LL*(pw[a]-1)*(pw[b]-1)/81;
 int D=0;set<string> sets;for(int i=0;i<N;i++){auto s=t[i];sort(s.begin(),s.end());sets.insert(s);for(int j=0;j<i;j++)D=max(D,int(max(t[i].size(),t[j].size()))-lcs(t[i],t[j]));}
 int variable[9]{};for(int j=0;j<9;j++){set<char>s;for(int i=0;i<N;i++)s.insert(j<int(t[i].size())?t[i][j]:'-');variable[j]=s.size()>1;}
 for(int j=1;j<=9;j++){set<int>r;for(int m=0;m<(1<<(j-1));m++)r.insert(v[m]);int green=2;for(int cut=1;cut<j;cut++)green=max(green,(1+accumulate(variable,variable+cut,0))*(1+accumulate(variable+cut,variable+j,0)));R[j]=max({int(r.size()),min(j+1,int(sets.size())),1+min(j,D),green});}R[1]=2;R[2]=3;R[3]=4;R[4]=5;R[7]=(N==134?12:14);
 auto &T=price(4,158);U mass=0,pairs=0;
 auto record=[&](const unsigned char*z,int kinds,U mul){int n[128]{},h[128]{};for(int i=0;i<N;i++){n[z[i]]++;h[z[i]]+=weight[i]-1;}int u=0;for(int i=0;i<128;i++)if(n[i])u+=T[n[i]][h[i]];rankhist[kinds]+=mul;caphist[u]+=mul;mass+=mul;if(w==7 && kinds>=7)named7.insert(canonical(z));if(kinds>=12||u>=threshold){auto a=canonical(z);if(kinds>=12)high[a]+=mul;if(u>=threshold)paid[a]+=mul;}};
 if(mode=="red"){
  vector<int> sigs;for(int m=0;m<(1<<(w-1));m++)sigs.push_back(v[m]);sort(sigs.begin(),sigs.end());sigs.erase(unique(sigs.begin(),sigs.end()),sigs.end());vector<unsigned char> lookup(sigs.back()+1,255);for(int i=0;i<(int)sigs.size();i++)lookup[sigs[i]]=i;
  half(0,split);half(1,w+1-split);
  for(int p=0;p<10;p++)for(auto&a:B[0][p])for(auto&b:B[1][p]){unsigned char lab[MX];U seen=0;for(int i=0;i<N;i++){int z=lookup[a.val[i]+b.val[i]+crossv[a.edge[i]][b.edge[i]]];assert(z!=255);lab[i]=z;seen|=U(1)<<z;}record(lab,__builtin_popcountll(seen),a.mult*b.mult);pairs++;}
  assert(mass==U(pw[w]));checkfile(base+"b"+to_string(w)+".bin",high,false);if(w!=7)checkfile(base+"p"+to_string(w)+".bin",paid,false);
 }else{
  struct O{array<unsigned char,MX> hits;int mul;};vector<O>opts[9];array<unsigned char,MX>sum[10]{};
  for(int j=0;j<w;j++){map<array<unsigned char,MX>,int>mp;for(char d='0';d<='9';d++){array<unsigned char,MX> h{};for(int i=0;i<N;i++)h[i]=j<int(t[i].size())&&t[i][j]==d;if(accumulate(h.begin(),h.end(),0)==N)h={};mp[h]++;}for(auto &[h,m]:mp)opts[j].push_back({h,m});}
  auto visit=[&](auto&&self,int j,U mul)->void{
   if(j==w){for(int c=1;c<w;c++){unsigned char z[MX];bool seen[128]{};int k=0;for(int i=0;i<N;i++){z[i]=10*sum[c][i]+sum[w][i]-sum[c][i];if(!seen[z[i]])seen[z[i]]=true,k++;}record(z,k,mul);}return;}
   for(auto &x:opts[j]){for(int i=0;i<N;i++)sum[j+1][i]=sum[j][i]+x.hits[i];self(self,j+1,mul*x.mul);}
  };visit(visit,0,1);assert(mass==U(pw[w])*(w-1));checkfile(base+"z"+to_string(w)+".bin",high,true);if(w!=7)checkfile(base+"gp"+to_string(w)+".bin",paid,true);
 }
 if(w==7){ofstream f(base+mode+"-named7.bin",ios::binary);for(auto&a:named7)f.write(a.data(),N);cout<<"named7 "<<named7.size()<<"\n";}cout<<N<<" "<<mode<<" w "<<w<<" split "<<split<<" pairs "<<pairs<<" mass "<<mass<<" high "<<high.size()<<" paid "<<paid.size()<<"\n";
 for(int j=0;j<=N;j++)if(rankhist[j])cout<<"rank "<<j<<" "<<rankhist[j]<<"\n";for(int j=0;j<1024;j++)if(caphist[j])cout<<"cap "<<j<<" "<<caphist[j]<<"\n";
}
