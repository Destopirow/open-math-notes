// Exact (or, for tiny LCS cells, optimistic) last paid read on actual pairs.
// A width-nine GREEN can pad with null-column letters, RED and LCS repeat the final letter,
// YELLOW pads with a universally present digit. Thus every shorter physical partition embeds at nine.
#include "half.hpp"
using Z=unsigned long long;
map<B,pair<int,string>>paidMemo;vector<Half> globalHalf[10][2];long long exactCalls=0;int statsLocal[5]{};set<B> unknowns;
pair<int,string> local(B g){auto it=paidMemo.find(g);if(it!=paidMemo.end())return it->second;auto ids=list_ids(g);int n=ids.size();assert(n>=2&&n<=12);exactCalls++;
 auto ret=[&](int k,string q){return paidMemo[g]={k,q};};string q(9,'0');
 // Parse label equality with row-nibble packed match counts (prefix and suffix separately).
 vector<pair<char,Z>>opts[9];for(int j=0;j<9;j++){map<Z,char>x;for(char c='0';c<='9';c++){Z m=0;for(int i=0;i<n;i++)if(P[ids[i]][c-48]==j)m|=1ull<<(4*i);x.emplace(m,c);}assert(x.count(0));for(auto [m,c]:x)opts[j].emplace_back(c,m);}
 for(int cut=1;cut<9;cut++){auto go=[&](auto&&self,int j,Z a,Z b)->bool{if(j==9){unsigned seen[10]{};for(int i=0;i<n;i++){int u=a&15,v=b&15;a>>=4;b>>=4;if(seen[u]>>v&1)return false;seen[u]|=1u<<v;}return true;}for(auto [c,m]:opts[j]){q[j]=c;if(self(self,j+1,a+(j<cut?m:0),b+(j>=cut?m:0)))return true;}return false;};if(go(go,0,0,0)){statsLocal[0]++;return ret(128+cut,q);}}
 // YELLOW: duplicate membership vectors force equal outputs for every word.
 set<unsigned>sets;for(int i:ids){unsigned m=0;for(int j=0;j<10;j++)if(P[i][j]>=0)m|=1u<<j;sets.insert(m);}if(sets.size()==n){auto go=[&](auto&&self,int j,int lo)->bool{if(j==9){unsigned mask=0;for(int i:ids){unsigned r=1u<<reply(137,q,i);if(mask&r)return false;mask|=r;}return true;}for(int c=lo;c<10;c++){q[j]='0'+c;if(self(self,j+1,c))return true;}return false;};if(go(go,0,0)){statsLocal[1]++;return ret(137,q);}}
 // The exact RED join rejects a physical candidate as soon as two rows have equal answers.
 struct L{Z z;int word;unsigned zero,one,two,near,front,back;};
 for(int d=0;d<10;d++){vector<L>ls[2];for(int side:{0,1}){if(globalHalf[d][side].empty())globalHalf[d][side]=halves(4,d,side==0);unordered_set<Z>seen;for(auto&x:globalHalf[d][side]){Z z=0;for(int i=0;i<n;i++)z|=Z(x.lab[ids[i]])<<(4*i);if(!seen.insert(z).second)continue;L a{z,stoi(x.q),0,0,0,0,0,0};for(int i=0;i<n;i++){int m=(z>>(4*i))&15,r=pc(m);unsigned bit=1u<<i;if(!r)a.zero|=bit;else if(r==1){a.one|=bit;if(m&1)a.front|=bit;if(m&8)a.back|=bit;}else if(r==2){a.two|=bit;if(m&(m>>1))a.near|=bit;}}ls[side].push_back(a);}}
 for(auto&p:ls[0])for(auto&s:ls[1]){auto many=[](unsigned x){return x&(x-1);};if(many(p.zero&s.zero)||many((p.one&s.zero)|(p.zero&s.one)))continue;unsigned both=(p.two&s.zero)|(p.zero&s.two)|(p.one&s.one),near=(p.near&s.zero)|(p.zero&s.near)|(p.back&s.front);if(many(near)||many(both&~near))continue;Z x=p.z,y=s.z;unsigned seen=0;bool ok=true;for(int i=0;i<n;i++,x>>=4,y>>=4){auto b=1u<<runs[(x&15)|((y&15)<<4)];if(seen&b){ok=false;break;}seen|=b;}if(ok){q=to_string((uint64_t)p.word*10000+s.word%10000);q=string(9-q.size(),'0')+q;statsLocal[2]++;return ret(139,q);}}}
 if(n<=9){if(n<6){unknowns.insert(g);return ret(-2,"optimistic");} // never reject unresolved tiny cells; reported individually.
 set<string>seq;for(int i:ids){auto&t=T[i];for(int m=0;m<(1<<t.size());m++)if(pc(m)==n){string x;for(int k=0;k<t.size();k++)if(m>>k&1)x+=t[k];seq.insert(x);}}for(auto&x:seq)for(int m=0;m<512;m++)if(pc(m)==n){auto go=[&](auto&&self,int j,int ptr)->bool{if(j==9){unsigned bits=0;for(int i:ids){auto y=1u<<reply(138,q,i);if(bits&y)return false;bits|=y;}return true;}if(m>>j&1){q[j]=x[ptr];return self(self,j+1,ptr+1);}for(char d='0';d<='9';d++){q[j]=d;if(self(self,j+1,ptr))return true;}return false;};if(go(go,0,0)){statsLocal[3]++;return ret(138,q);}}}
 statsLocal[4]++;return ret(-1,"no");}
