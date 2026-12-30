#define R71_LIB
#include "rescue.cpp"
struct C{uint64_t s;int word;};int main(){D d(0);assert(d.n==8);int response[256];map<vector<int>,int>hash;for(int m=0;m<256;m++){vector<int>r;int h=0;for(int j=0;j<=8;j++)if(m>>j&1)h++;else if(h)r.push_back(h),h=0;sort(r.begin(),r.end());response[m]=hash.try_emplace(r,hash.size()).first->second;}uint64_t E[10][10]={};for(int i=0;i<8;i++){auto&t=d.T[i];for(int j=1;j<t.size();j++)E[t[j-1]-48][t[j]-48]|=1ull<<(8*i);}
 vector<C>cur[10];for(int c=0;c<10;c++)cur[c].push_back({0,c});for(int w=2;w<=9;w++){vector<C>re[10];long long checked=0,saved=0;int ma=0;string wit="-";for(int next=0;next<10;next++){unordered_set<uint64_t>seen;
 for(int prev=0;prev<10;prev++){auto edge=E[prev][next]<<(w-2);for(auto [s,p]:cur[prev]){auto z=s|edge;if(!seen.insert(z).second)continue;int word=p*10+next;checked++;uint32_t labels=0;for(int j=0;j<8;j++)labels|=1U<<response[(z>>(8*j))&255];int h=pc(labels);if(h>ma){ma=h;wit=to_string(word);wit=string(w-wit.size(),'0')+wit;}if(w<9)re[next].push_back({z,word});}}
 saved+=re[next].size();}cout<<w<<" states "<<checked<<" maxArity "<<ma<<" witness "<<wit<<endl;if(ma==8)return 0;for(int i=0;i<10;i++)cur[i].swap(re[i]);}}
