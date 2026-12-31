// Independent exhaustive cheap partition filter, with raw names and separate feedback encoding.
#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <map>
#include <numeric>
#include <set>
#include <string>
#include <unordered_set>
#include <vector>
using namespace std;
struct Name{string s;int mass,mask;array<int,10> pos;};
vector<Name> names;
using I=vector<int>;
vector<pair<int,int>> pairs7;
vector<int> signal;
struct Query{int width;string command,labels;};
vector<Query> bank;
int fact(int x){int r=1;for(int i=2;i<=x;i++)r*=i;return r;}
void make_names(){
 for(int len=6;len<=9;len++){
  string d="0123456789";d.erase(d.begin()+len);
  do{
   string t=d.substr(0,len);
   if(t.find_first_not_of("0123456789")!=string::npos)abort();
   const string needed="034568";if(any_of(needed.begin(),needed.end(),[&](char c){return t.find(c)==string::npos;}))continue;
   auto hit=[&](const string&q,int l,int r){int v=0;for(int j=l;j<min({r,len,(int)q.size()});j++)v+=t[j]==q[j];return v;};
   if(hit("80655437",0,4)!=1||hit("80655437",4,8)!=2||hit("8016513",0,5)!=1||hit("8016513",5,7)!=1||hit("815164",0,6)!=0)continue;
   Name n{t,fact(9-len),0,{}};n.pos.fill(-1);
   for(int i=0;i<len;i++){n.pos[t[i]-'0']=i;n.mask|=1<<(t[i]-'0');}
   names.push_back(n);
  }while(next_permutation(d.begin(),d.end()));
 }
 sort(names.begin(),names.end(),[](auto&a,auto&b){return a.s<b.s;});
 names.erase(unique(names.begin(),names.end(),[](auto&a,auto&b){return a.s==b.s;}),names.end());
 assert(names.size()==375);int mass=0;for(auto&n:names)mass+=n.mass;assert(mass==400);
}
// kind 0=Green, 1=Yellow, 2=LCS, 3=Red; RED packs distinct run-count vectors in radix 6.
int ans(const Name& n,const string&w,int kind,int cut){
 int z=0,L=w.size();
 if(kind==0){
  int x=0,y=0;for(int i=0;i<L&&i<(int)n.s.size();i++)if(w[i]==n.s[i]){if(i<cut)x++;else y++;}
  return 10*x+y;
 }
 if(kind==1){for(char c:w)z+=n.pos[c-'0']>=0;return z;}
 if(kind==2){
  unsigned row=0;
  for(char c:w){int p=n.pos[c-'0'];unsigned x=row|(p>=0?1u<<p:0),y=(row<<1)|1;row=x&~(x-y);}
  return __builtin_popcount(row);
 }
 for(int k=L;k>=2;k--){
  int hits=0;
  for(int i=0;i+k<=L;i++){
   int p=n.pos[w[i]-'0'];if(p<0||p+k>(int)n.s.size())continue;
   bool ok=true;for(int j=1;j<k;j++)if(n.s[p+j]!=w[i+j]){ok=false;break;}hits+=ok;
  }
  z=6*z+hits;
 }
 return z;
}
template<class Fn>string canonical(Fn f,const I& ids){
 // Small vectors: RED radix-6 may reach 6^4 but only realized labels matter.
 array<int16_t,1296> map{};int n=0;string out(ids.size(),0);
 for(size_t i=0;i<ids.size();i++){int r=f(ids[i]);assert(r>=0&&r<(int)map.size());if(!map[r])map[r]=++n;out[i]=char(map[r]-1);}
 return out;
}
void build(const I& all){
 for(int w=1,n=10;w<=5;w++,n*=10){
  unordered_set<string> seen;
  for(int j=0;j<n;j++){
   string t=to_string(j);t=string(w-t.size(),'0')+t;
   auto add=[&](int k,int c,string prefix){string label=canonical([&](int i){return ans(names[i],t,k,c);},all);
    if(seen.insert(label).second){bank.push_back({w,prefix+" "+t+(k==0&&w>1?" "+to_string(c):""),move(label)});}
   };
   if(w==1)add(0,0,"G");else for(int c=1;c<w;c++)add(0,c,"G");
   add(1,0,"Y");add(2,0,"L");add(3,0,"R");
  }
  cout<<"width "<<w<<" canonical partitions "<<seen.size()<<endl;
  assert((seen.size()==vector<int>{0,14,239,2297,24360,216414}[w]));
 }
}
struct Cell{
 I ids;
 vector<pair<int,int>> edges;
 int mass=0;
 explicit Cell(I x):ids(move(x)){
  bool present[375]{};for(int i:ids){mass+=names[i].mass;present[i]=true;}
  for(auto[a,b]:pairs7)if(present[a]&&present[b])edges.push_back({a,b});
 }
 bool dirty()const{
  if(ids.empty())return false;
  if(!edges.empty())return true;
  return any_of(ids.begin(),ids.end(),[&](int i){return signal[i]!=signal[ids[0]];});
 }
};
int charge(const Query&q,const Cell& c){
 uint16_t weight[128]{};int seen[128];fill(begin(seen),end(seen),-1);bool mixed[128]{};
 int h=0;
 for(int i:c.ids){int l=(unsigned char)q.labels[i];assert(l<128);h=max(h,l);weight[l]+=names[i].mass;if(seen[l]==-1)seen[l]=signal[i];else if(seen[l]!=signal[i])mixed[l]=true;}
 for(auto[a,b]:c.edges)if(q.labels[a]==q.labels[b])mixed[(unsigned char)q.labels[a]]=true;
 int s=0;for(int j=0;j<=h;j++)if(mixed[j])s+=weight[j];return s;
}
vector<Cell> cells(const Query&q,const Cell& c){
 vector<I> parts(128);for(int i:c.ids)parts[(unsigned char)q.labels[i]].push_back(i);
 vector<Cell> out;for(auto&x:parts)if(!x.empty())out.emplace_back(move(x));return out;
}
map<pair<int,I>,int> memo;
int lower_next(const Cell&c,int excluded){
 auto key=make_pair(excluded,c.ids);auto p=memo.find(key);if(p!=memo.end())return p->second;
 int best=c.mass;
 for(auto& q:bank)if(!(excluded&(1<<q.width))){best=min(best,charge(q,c));if(!best)break;}
 return memo.emplace(move(key),best).first->second;
}
vector<string> filter(const Cell& c,int spent,int cap,int* firstCount){
 vector<string> survive;
 vector<unordered_set<string>> dedup(6);
 *firstCount=0;
 for(auto&q:bank){
  if(spent&(1<<q.width))continue;
  if(spent){
   string s=canonical([&](int i){return (unsigned char)q.labels[i];},c.ids);
   if(!dedup[q.width].insert(move(s)).second)continue;
  }
  int d=charge(q,c);if(d>cap)continue;
  ++*firstCount;
  for(auto& child:cells(q,c))if(child.dirty()){d+=lower_next(child,spent|(1<<q.width));if(d>cap)break;}
  if(d<=cap){survive.push_back(q.command);cout<<"pass "<<spent<<" "<<q.command<<" cost-extra "<<d<<endl;}
 }
 return survive;
}
int main(){
 make_names();I all(names.size());iota(all.begin(),all.end(),0);I h;
 for(int i:all)if(ans(names[i],"4860",0,2)==1)h.push_back(i);
 assert(h.size()==129);
 for(auto[a,b]:vector<pair<int,int>>{{0,8},{1,5},{1,8},{1,11},{2,4},{6,7},{7,11}})pairs7.emplace_back(h[a],h[b]);
 for(int i:all){int x=ans(names[i],"4860",0,2);signal.push_back(x*2000+(x==1?ans(names[i],"25046",3,0):0));}
 build(all);int n;auto root=filter(Cell(all),0,270,&n);cout<<"root first "<<n<<" survivors "<<root.size()<<endl;
 assert((n==18&&root.size()==2&&set<string>(root.begin(),root.end())==set<string>{"G 4860 2","G 48005 2"}));
 memo.clear();auto h4=filter(Cell(h),1<<4,132,&n);
 cout<<"H width4 first "<<n<<" survivors "<<h4.size()<<endl;
 assert((n==1748&&h4.size()==2&&set<string>(h4.begin(),h4.end())==set<string>{"R 25046","R 50462"}));
 memo.clear();auto h5=filter(Cell(h),1<<5,132,&n);
 cout<<"H width5 first "<<n<<" survivors "<<h5.size()<<endl;
 assert(n==170&&h5.empty());
 cout<<"R88 independent exhaustive opening filter PASS"<<endl;
}
