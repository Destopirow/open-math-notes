#define main oldmain
#include "alias.cpp"
#undef main
struct B:Site{
 struct Res{int k;string q;int h;int sq;};map<string,Res>reps[10];int lim=14;
 void attempt(int k,const string&q){int w=q.size(),s=0,cc=0;unordered_map<int,pair<int,int>> dat;vector<int> cnt(n);string l;for(int t=0;t<n;t++){int y=val(k,q,pos[t]);auto [it,ok]=dat.try_emplace(y,lbl[t],cc);if(ok)cc++;else if(it->second.first!=lbl[t])return;int j=it->second.second;s+=2*++cnt[j]-1;l+=char(j);}if(!cc)return;auto &u=reps[w];if(!u.count(l))u.emplace(l,Res{k,q,cc,s});if(u.size()>4*lim){vector<pair<pair<int,int>,string>> v;for(auto&[x,a]:u)v.push_back({{a.sq,-a.h},x});sort(v.begin(),v.end());while(v.size()>2*lim){u.erase(v.back().second);v.pop_back();}}}
 void allmode(const string&q){int w=q.size();for(int j=w==1?0:1;j<w;j++)attempt(128+j,q);for(int k:{137,138,139})attempt(k,q);}
 void process(int id){rng.seed(730005+n);for(int w=1;w<=9;w++){
 for(auto [k,q]:qs){const int old=q.size();if(old==w){attempt(k,q);for(int j=0;j<w;j++)for(char d='0';d<='9';d++){string s=q;s[j]=d;allmode(s);}}else if(old>w){for(int j=0;j+w<=old;j++)allmode(q.substr(j,w));}else {for(int a=0;a<10;a++)for(int i:{0,old}){string s=q;s.insert(i,string(w-old,48+a));allmode(s);}}}
 for(auto&t:T)if(t.size()>=w){for(int j=0;j+w<=t.size();j++)allmode(t.substr(j,w));}
 const int N=w<4?int(pow(10,w)):n<=30?500:n<=130?3500:2500;
 for(int i=0;i<N;i++){string s;if(w<4){s=to_string(i);s=string(w-s.size(),'0')+s;}else{while(s.size()<w){auto&t=T[rng()%n];if(i%3==0)s+=char(48+rng()%10);else if(i%3==1)s+=t[s.size()%t.size()];else s+=t.substr(rng()%t.size(),1+rng()%4);}s.resize(w);}allmode(s);}
 }
 cout<<id;for(auto[k,q]:qs)cout<<" "<<k<<":"<<q;for(int w=1;w<=9;w++){vector<tuple<int,int,string,int,string>> x;for(auto&[s,r]:reps[w])x.emplace_back(r.sq,-r.h,s,r.k,r.q);sort(x.begin(),x.end());int j=0;for(auto&[v,h,s,k,q]:x){if(j++>=lim)break;cout<<" "<<k<<":"<<q;}}cout<<'\n';}
};int main(){ifstream f("work/app");int n,m,h,id=0;while(f>>n>>m>>h){B s;s.n=n;s.h=h;for(int i=0;i<n;i++){string t;int j;f>>t>>j;s.T.push_back(t);s.lbl.push_back(j);array<int,10>p;p.fill(-2);for(int j=0;j<t.size();j++)p[t[j]-48]=j;s.pos.push_back(p);}for(int j=0;j<m;j++){int k;string q;f>>k>>q;s.qs.emplace_back(k,q);}s.process(id++);}}
