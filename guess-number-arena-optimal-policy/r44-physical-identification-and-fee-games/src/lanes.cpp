#include <bits/stdc++.h>
using namespace std; using U=uint64_t;
struct Key{U lo;unsigned hi; bool operator==(const Key&o)const{return lo==o.lo&&hi==o.hi;}};
struct Hash{size_t operator()(Key k)const{return (k.lo^(U(k.hi)*11400714819323198485ull))*0xc2b2ae3d27d4eb4full;}};
struct Pat{int n;array<int,3> cuts;int mult;};
string P,D;vector<string>T,S;static const int N=18;int posi[10][18];uint16_t bits[10][18];uint8_t val[10][18],res[18];int dd[10],pw[10];long long totals[10],patterns[10],physical=0,actual=0;
vector<Pat> ptn[10]; map<pair<int,array<int,3>>,int> prof[10];unordered_map<Key,int,Hash> rows;
unordered_map<Key,int,Hash>canon;ofstream out;
void makepat(int j,int k,int state,int reached,array<int,3> a){if(j==9){prof[k][{reached,a}]++;return;}makepat(j+1,k+1,state,reached,a);makepat(j+1,k,state,reached,a);for(int i=0;i<int(P.size());i++){int x=state|(1<<i);int b=x&~(x-((state<<1)|1));int z=__builtin_popcount((unsigned)b);auto c=a;if(z>reached)c[reached]=k;makepat(j+1,k,b,z,c);}}
Key key(uint8_t*v){U l=0;unsigned h=0;for(int j=15;j>=0;j--)l=(l<<4)|v[j];h=v[16]+16*v[17];return {l,h};}
void visit(int k){for(auto&p:ptn[k]){auto indices=p.cuts;for(int t=0;t<N;t++){int z=val[k][t];for(int l=0;l<p.n;l++)z=max(z,1+l+int(val[k-indices[l]][t]));res[t]=z;}actual++;physical+=p.mult;totals[k]+=p.mult;
 if(rows.emplace(key(res),0).second){uint8_t ra[18],ch[10];memset(ch,0xff,sizeof ch);int nr=0;for(int t=0;t<N;t++){int a=res[t];if(ch[a]==255)ch[a]=nr++;ra[t]=ch[a];}
 if(canon.emplace(key(ra),0).second){string q;int a=0;for(int j=0;j<=k;j++){while(a<p.n&&indices[a]==j)q.push_back(P[a++]);if(j<k)q.push_back('0'+dd[k-j-1]);}q+=string(9-q.size(),'9');int hd[3]={9,1,stoi(q)};out.write((char*)hd,12);out.write((char*)ra,N);}
 }}
 if(k==9)return;
 for(char c:D){int d=c-'0';dd[k]=d;for(int t=0;t<N;t++){unsigned st=bits[k][t],x=st|posi[d][t];unsigned v=x&~(x-((st<<1)|1));bits[k+1][t]=v;val[k+1][t]=__builtin_popcount(v);}visit(k+1);}}
int main(int ac,char**av){string s;int m;while(cin>>s>>m)T.push_back(s);assert(T.size()==N);P=T[0];for(auto t:T){int i=0;while(i<int(P.size())&&P[i]==t[i])i++;P.resize(i);}assert(P=="806");set<char>dset(T[0].begin()+P.size(),T[0].end());D=string(dset.begin(),dset.end());assert(D=="123457");for(int t=0;t<N;t++){auto a=T[t].substr(P.size());sort(a.begin(),a.end());assert(a==D);for(int j=P.size();j<9;j++)posi[T[t][j]-48][t]=1<<(8-j);}
 makepat(0,0,0,0,{});for(int k=0;k<=9;k++){for(auto &[z,n]:prof[k])ptn[k].push_back({z.first,z.second,n});patterns[k]=ptn[k].size();}
 out.open(av[1],ios::binary);visit(0);for(int k=0;k<=9;k++)cout<<"suffix "<<k<<" cut profiles "<<patterns[k]<<" physical "<<totals[k]<<'\n';cout<<"padded9 L canonical "<<actual<<" exact physical "<<physical<<" raw vectors "<<rows.size()<<" partitions "<<canon.size()<<endl;assert(physical==1000000000);}
