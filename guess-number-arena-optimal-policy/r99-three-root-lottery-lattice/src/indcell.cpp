// Verifier II: independent, no global high-arity input. Distinct target-subset responses, not named terminal submissions.
#include <bits/stdc++.h>
using namespace std;using U=uint32_t;using V=uint64_t;using A=array<unsigned char,24>;int n,K,lo;V C,dd=(1ull<<22)|(1ull<<31);vector<int>index_;
vector<string>name_;set<A> partitions;
void add(A raw){A t{};int seen[100]={},a=0;for(int i=0;i<n;i++){int k=raw[i];if(!seen[k])seen[k]=++a;t[i]=seen[k];if(n-i-1+a<lo)return;}partitions.insert(t);}
int main(int ac,char**av){assert(ac==4);C=stoull(av[1]);K=stoi(av[2]);ifstream f(av[3]);string q;for(int i=0;f>>q;i++)if(C>>i&1){name_.push_back(q);index_.push_back(i);}n=name_.size();lo=n-K;assert(n<=24&&lo>=12);
 // First family. For each side of a positional cut, retain unique SUMS of position indicators.
 for(int cut=1;cut<9;cut++){vector<set<A>>sets(2);for(int b=0;b<2;b++){sets[b].insert(A{});for(int j=b?cut:0;j<(b?9:cut);j++){set<A>next;for(A a:sets[b])for(char d='0';d<='9';d++){A y=a;for(int i=0;i<n;i++)y[i]+=j<name_[i].size()&&name_[i][j]==d;next.insert(y);}sets[b].swap(next);}}
  for(A const&x:sets[0])for(A const&y:sets[1]){A z{};for(int i=0;i<n;i++)z[i]=10*x[i]+y[i];add(z);}
 }
 // Second family. Tabulate the complete signature: counts of intervals of all edges set, classified by interval length.
 map<array<int,8>,int> intervid;unsigned char tab[16][16];
 for(int l=0;l<16;l++)for(int h=0;h<16;h++){int v=l+(h<<4);array<int,8>lens{};
 for(int i=0;i<8;i++)for(int j=i;j<8;j++){int sub=((1<<(j-i+1))-1)<<i;if((v&sub)==sub)lens[j-i]++;}
 tab[l][h]=intervid.try_emplace(lens,intervid.size()).first->second;}assert(intervid.size()==30);
 long long it=0;
 for(int c=0;c<10;c++){vector<set<A>>half(2);for(int b=0;b<2;b++)for(int w=0;w<10000;w++){
  string a=to_string(w+10000).substr(1);string s=b?char(48+c)+a:a+char(48+c);A pat{};
  for(int e=0;e<4;e++){auto sub=s.substr(e,2);for(int i=0;i<n;i++)pat[i]|=(name_[i].find(sub)!=string::npos)<<e;}
  half[b].insert(pat);}
 // Classify by columns indexed with unordered local pattern pairs; no representative query is needed here.
 vector<A>left(half[0].begin(),half[0].end()),right(half[1].begin(),half[1].end());
 for(auto const&l:left)for(auto const&r:right){A z;for(int i=0;i<n;i++)z[i]=tab[l[i]][r[i]];add(z);}
 it+=(long long)left.size()*right.size();
 }
 // Enumerate every desired B loss subset of mass K, then test if any of the partitions is injective on its complement.
 V avail=C&~4095ull;vector<vector<U>>conf;for(auto const&row:partitions){vector<U>cl;
 for(int j=0;j<n;j++)for(int k=0;k<j;k++)if(row[j]==row[k])cl.push_back((1u<<j)|(1u<<k));conf.push_back(cl);}
 int yes=0;for(V l=avail;;l=(l-1)&avail){if(__builtin_popcountll(l)+__builtin_popcountll(l&dd)==K){U win=0;
  for(int i=0;i<n;i++)if(!(l>>index_[i]&1))win|=1u<<i;
  bool possible=false;for(auto const&family:conf){bool ok=true;for(U p:family)if((p&win)==p){ok=false;break;}if(ok){possible=true;break;}}
  if(possible){cout<<C<<" "<<l<<"\n";yes++;}}
  if(!l)break;}
 cerr<<C<<" canonical-qualified-partitions "<<partitions.size()<<" edge-vector-joins "<<it<<" compatible-target-sets "<<yes<<"\n";
}
