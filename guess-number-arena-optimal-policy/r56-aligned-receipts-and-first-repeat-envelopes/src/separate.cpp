#define main trainmain
#include "train.cpp"
#undef main
// Exact existence test for a perfectly separating physical G word of nominated width & cut.
// Emit an actual spelling, never an abstract response map. n<=31,<=465 pairs.
using U=uint32_t;
struct H{string word;vector<int> conflicts;};
vector<H> halves(const vector<Target>&X,int start,int end,int opposite){
 int n=X.size();vector<H>out;set<string>seen;vector<int>v(n);vector<vector<pair<char,U>>> options;string w(end-start,'0');for(int pos=start;pos<end;pos++){set<U>m;vector<pair<char,U>>c;for(int j=0;j<10;j++){U z=0;for(int i=0;i<n;i++)if(X[i].p[j]==pos)z|=1u<<i;if(m.insert(z).second)c.push_back({char(48+j),z});}options.push_back(c);}
 function<void(int)>rec=[&](int p){if(p<(int)w.size()){for(auto[d,z]:options[p]){w[p]=d;for(int j=0;j<n;j++)v[j]+=(z>>j)&1;rec(p+1);for(int j=0;j<n;j++)v[j]-=(z>>j)&1;}return;}
 array<int,10>labels,num{};labels.fill(-1);int ar=0;string code;for(int x:v){if(++num[x]>opposite+1)return;if(labels[x]<0)labels[x]=ar++;code+=char(1+labels[x]);}if(!seen.insert(code).second)return;vector<int>e;int o=0;for(int i=0;i<n;i++)for(int j=0;j<i;j++,o++)if(v[i]==v[j])e.push_back(o);out.push_back({w,e});};rec(0);return out;
}
string findG(const vector<Target>&X,int w,int c){int n=X.size();if(n>(w-c+1)*(c+1))return "";auto L=halves(X,0,c,w-c);if(L.empty())return "";auto R=halves(X,c,w,c);if(R.empty())return "";int n64=(R.size()+63)/64;vector<vector<uint64_t>>sep(n*(n-1)/2,vector<uint64_t>(n64,~0ULL));for(int i=0;i<(int)R.size();i++)for(int e:R[i].conflicts)sep[e][i/64]&=~(1ULL<<(i%64));
 stable_sort(L.begin(),L.end(),[](auto&a,auto&b){return a.conflicts.size()<b.conflicts.size();});
 for(auto&l:L)for(int j=0;j<n64;j++){uint64_t hits=~0ULL;for(int e:l.conflicts){hits&=sep[e][j];if(!hits)break;}if(hits){int i=64*j+__builtin_ctzll(hits);if(i<(int)R.size())return l.word+R[i].word;}}
 return "";
}
int main(int ac,char**av){ifstream in(av[1]);ofstream out(av[2]);string ad,head,s;int b,M,inc,n;while(in>>ad>>head>>b>>M>>inc>>n){vector<Target>x;int W=0;for(int i=0;i<n;i++){in>>s;x.emplace_back(s);W+=x.back().wt;}int best=inc;string q;int k=0;vector<pair<int,int>>considered;for(int w=9;w>=2;w--){int v=(b-1-((M>>w)&1))*W;if(v<=best)continue;vector<int>cs;for(int c=1;c<w;c++)cs.push_back(c);stable_sort(cs.begin(),cs.end(),[=](int a,int c){return abs(2*a-w)<abs(2*c-w);});for(int c:cs){considered.emplace_back(w,c);auto t=findG(x,w,c);if(t.empty())continue;q=t;k=128+c;best=v;Q test(k,q);set<int>r;for(auto&u:x)r.insert(obs(test,u));assert((int)r.size()==n);break;}}
 out<<ad<<"\t"<<head<<"\t"<<inc<<"\t"<<best<<"\t"<<k<<"\t"<<(q.empty()?"-":q)<<"\t"<<considered.size()<<"\n";}
}
