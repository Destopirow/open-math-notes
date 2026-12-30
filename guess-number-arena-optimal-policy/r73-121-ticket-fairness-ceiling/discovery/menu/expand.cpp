#define main oldmain
#include "alias.cpp"
#undef main
struct B:Site{
vector<int> L;array<map<string,pair<pair<int,int>,string>>,10> uniq;int nb;
void evalQ(int k,const string&q){int w=q.size(),maxn=0,sq=0;array<int,150>la{};int h=0;string lab;lab.reserve(n);vector<int>cnt(n+1);map<int,int> m;for(auto&p:pos){int v=val(k,q,p);auto [it,nw]=m.try_emplace(v,h);if(nw)h++;int x=it->second;int a=++cnt[x];maxn=max(maxn,a);sq+=2*a-1;lab+=char(x+32);}if(h<=1)return;
 auto rank=make_pair(sq,maxn);auto &u=uniq[w];if(u.count(lab))return;string str=to_string(k)+":"+q;u.emplace(lab,make_pair(rank,str));
 if(u.size()>2*nb){vector<pair<pair<int,int>,string>> vs;for(auto&[x,y]:u)vs.emplace_back(y.first,x);sort(vs.begin(),vs.end());while(vs.size()>nb){u.erase(vs.back().second);vs.pop_back();}}
}
void scan(int id,int stage){
 // stage 0: retained compatible library on observed boards; stage 1: small unseen children; stage 2: direct reveals only.
 if(stage==0&&n>42 || stage==1&&n>12 || stage>=2&&n>8){cout<<id<<"\n";return;}nb=stage==0?8:stage==1?3:1;
 rng.seed(730005+n);for(int w=1;w<=9;w++){auto add=[&](const string&s){for(int k=w==1?0:1;k<w;k++)evalQ(128+k,s);for(int k:{137,138,139})evalQ(k,s);};
 for(auto&t:T)if(t.size()>=w)for(int j=0;j+w<=t.size();j++)add(t.substr(j,w));
 int lim=w<=2?int(pow(10,w)):w==3?240:stage==0?160:stage==1?70:30;
 for(int j=0;j<lim;j++){string q;if(w<=2){q=to_string(j);q=string(w-q.size(),'0')+q;}else{while(q.size()<w){auto&t=T[rng()%n];if(j%3==0)q+=t[q.size()%t.size()];else if(j%3==1)q+=t.substr(rng()%t.size(),1+rng()%4);else q+=char(48+rng()%10);}q.resize(w);}add(q);}
 }
 cout<<id;for(int w=1;w<=9;w++){auto&u=uniq[w];vector<tuple<pair<int,int>,string,string>>vs;for(auto&[l,z]:u)vs.emplace_back(z.first,l,z.second);sort(vs.begin(),vs.end());int h=0;for(auto&[r,l,q]:vs){if(h++>=nb)break;if(stage<2||r.first==n)cout<<" "<<q;}}cout<<'\n';
}
};
int main(int ac,char**av){int n,id=0,stage=atoi(av[1]);while(cin>>n){B s;s.n=n;for(int i=0;i<n;i++){string t;cin>>t;s.T.push_back(t);array<int,10>p;p.fill(-2);for(int j=0;j<t.size();j++)p[t[j]-48]=j;s.pos.push_back(p);}s.scan(id++,stage);}}
