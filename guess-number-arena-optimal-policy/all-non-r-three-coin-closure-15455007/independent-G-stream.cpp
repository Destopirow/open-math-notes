#include <bits/stdc++.h>
#include <omp.h>
using namespace std;
struct Row{int idx,n,base,upper,expected;vector<string>C;};
int weight(const string&t){static int W[]={362880,40320,5040,720,120,24,6,2,1,1};return W[t.size()];}
using Counts=unordered_set<string>;
Counts extend(Counts const &prev,vector<string>const &inc){Counts next;next.reserve(prev.size()*min((size_t)3,inc.size()));for(auto&a:prev)for(auto&b:inc){string z=a;for(int i=0;i<(int)a.size();i++)z[i]=(signed char)a[i]+(signed char)b[i];next.insert(move(z));}return next;}
string canonical(const string &x){int ren[32];fill(ren,ren+32,-1);int ct=0;string z(x.size(),0);for(int i=0;i<(int)x.size();i++){int t=(int)(signed char)x[i]+15;if(ren[t]<0)ren[t]=ct++;z[i]=ren[t];}return z;}
Counts parts(Counts const &raw){Counts P;P.reserve(raw.size());for(auto &x:raw)P.insert(canonical(x));return P;}
struct Part{int k; uint64_t a[10][9], h[10][9];};
Part pack(const string &x,vector<int>const &heavy){Part p{};int n=x.size();for(int i=0;i<n;i++){int j=(unsigned char)x[i];p.k=max(p.k,j+1);p.a[j][i/64]|=1ull<<(i%64);if(heavy[i])p.h[j][i/64]|=1ull<<(i%64);}return p;}
template<int N> int score(Part const&a,Part const&b,int ratio,int unit){
 int v=0;for(int i=0;i<a.k;i++)for(int j=0;j<b.k;j++){int count=0,h=0;for(int z=0;z<N;z++){uint64_t x=a.a[i][z]&b.a[j][z];count+=__builtin_popcountll(x);if(ratio>1)h+=__builtin_popcountll(a.h[i][z]&b.h[j][z]);if(h>=2)break;}
 if(ratio==1){v+=count==1;}else if(h==0)v+=count==1;else if(h==1)v+=max(0,ratio-(count-1));}return v*unit;}
pair<int,array<long long,3>> solve(Row &g){
 int n=g.n;vector<vector<string>>col(9);vector<int>w(n);for(int i=0;i<n;i++)w[i]=weight(g.C[i]);int unit=*min_element(w.begin(),w.end()),ratio=*max_element(w.begin(),w.end())/unit;vector<int>heavy(n);for(int i=0;i<n;i++){if(w[i]!=unit&&w[i]!=unit*ratio)abort();heavy[i]=w[i]!=unit;}
 for(int p=0;p<9;p++){set<string>S;for(char d='0';d<='9';d++){string z(n,0);int base=(p<(int)g.C[0].size()&&g.C[0][p]==d);for(int i=0;i<n;i++)z[i]=(p<(int)g.C[i].size()&&g.C[i][p]==d)-base;S.insert(z);}col[p].assign(S.begin(),S.end());}
 int best=g.base;long long states=0,pcount=0,joins=0;int buckets=(n+63)/64;if(buckets>9)abort();
 for(int c=1;c<9;c++){
 auto prod=[&](int a,int b){int64_t p=1;for(int i=a;i<b;i++)p*=col[i].size();return p;};int sa=0,sb=c,la=c,lb=9;if(prod(sa,sb)>prod(la,lb)){swap(sa,la);swap(sb,lb);}
 Counts bank{string(n,0)};for(int p=sa;p<sb;p++){bank=extend(bank,col[p]);states+=bank.size();}Counts pp=parts(bank);vector<Part> packed;packed.reserve(pp.size());for(auto &x:pp)packed.push_back(pack(x,heavy));pcount+=pp.size();bank.clear();pp.clear();
 auto eval=[&](const string&x){auto P=pack(x,heavy);for(auto &A:packed){int v=0;switch(buckets){case 1:v=score<1>(A,P,ratio,unit);break;case 2:v=score<2>(A,P,ratio,unit);break;case 3:v=score<3>(A,P,ratio,unit);break;case 4:v=score<4>(A,P,ratio,unit);break;case 5:v=score<5>(A,P,ratio,unit);break;case 6:v=score<6>(A,P,ratio,unit);break;case 7:v=score<7>(A,P,ratio,unit);break;case 8:v=score<8>(A,P,ratio,unit);break;case 9:v=score<9>(A,P,ratio,unit);break;}best=max(best,v);joins++;if(best>=g.upper)return;}};
 // For long operands stream literal reduced choices. Smaller sets use exact simultaneous count and partition dedup.
 if(prod(la,lb)<=40000){Counts longbank{string(n,0)};for(int p=la;p<lb;p++){longbank=extend(longbank,col[p]);states+=longbank.size();}Counts lp=parts(longbank);pcount+=lp.size();for(auto &x:lp){eval(x);if(best>=g.upper)break;}}
 else{vector<string>tmp(lb-la+1,string(n,0));function<void(int)>go=[&](int p){if(best>=g.upper)return;if(p==lb){pcount++;eval(canonical(tmp[p-la]));return;}for(auto &z:col[p]){auto &next=tmp[p-la+1];auto &now=tmp[p-la];for(int i=0;i<n;i++)next[i]=(signed char)now[i]+(signed char)z[i];go(p+1);if(best>=g.upper)return;}};go(la);}
 if(best>=g.upper)break;
 }return {best,{states,pcount,joins}};
}
int main(){ifstream f("nonr-input.txt");vector<Row>V;Row r;while(f>>r.idx>>r.n>>r.base>>r.upper>>r.expected){r.C.resize(r.n);for(auto&t:r.C)f>>t;V.push_back(r);}vector<array<long long,4>>out(V.size());atomic<int>bad=0,done=0;
#pragma omp parallel for schedule(dynamic,1)
for(int i=0;i<V.size();i++){auto &g=V[i];auto [v,s]=solve(g);out[i]={v,s[0],s[1],s[2]};if(v!=g.expected){bad++;cerr<<"Mismatch "<<g.idx<<" "<<v<<" "<<g.expected<<"\n";}int D=++done;
#pragma omp critical
{ofstream o("nonr-G-stream-ledger.tsv",ios::app);o<<g.idx<<" "<<v<<" "<<s[0]<<" "<<s[1]<<" "<<s[2]<<"\n";if(D%100==0)cerr<<"done "<<D<<" bad "<<bad<<"\n";}}
long long states=0,parts=0,joins=0;ofstream o("nonr-G-results.tsv");for(int i=0;i<V.size();i++){auto a=out[i];o<<V[i].idx<<" "<<a[0]<<" "<<a[1]<<" "<<a[2]<<" "<<a[3]<<"\n";states+=a[1];parts+=a[2];joins+=a[3];}cout<<V.size()<<" roles; "<<states<<" full normalized states; "<<parts<<" endpoint occurrences; "<<joins<<" common partition joins; "<<bad<<" mismatches\n";return bad?1:0;}
