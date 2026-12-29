#define main freshmain
#include "independent.cpp"
#undef main
int main(int argc,char**argv){
 ifstream t(argv[1]);string s;while(t>>s)T.push_back(s);fresh();upper();
 ifstream f(argv[2]);uint64_t a,b;int stock,n,cap;map<pair<M,int>,int> price;int i=0;
 while(f>>a>>b>>stock>>n>>cap){
  M z=M(a)|(M(b)<<64);assert(pc(z)==n);
  int v=fresh4(z,stock),u=cap<0?max(v,2*n):max(v,cap);
  assert(cap<0||v<=cap);
  price[{z,stock}]=u;
  cout<<"cell "<<++i<<" "<<n<<" fresh "<<v<<" revised "<<u<<endl;
 }
 assert(i==1021);
 ifstream roots(argv[3]);int k,base,ar;int best=0,count=0;
 while(roots>>k>>s>>base>>ar){
  int u=0;for(int j=0;j<ar;j++){f.clear();roots>>a>>b>>stock;u+=price.at({M(a)|(M(b)<<64),stock});}u=min(u,base);assert(u<=163);best=max(best,u);count++;cout<<"root "<<k<<" "<<s<<" "<<u<<endl;
 }
 assert(count==258);
 cout<<"PASS all 1021 independent physical fresh continuation bounds + priced or anonymous repeat cap, 258 roots, max "<<best<<endl;
}
