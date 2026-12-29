#define main old_p
#include "caps/portfolio.cpp"
#undef main
// Coupon compilation on a fixed observable tree. The bank supplies lower bounds only.
int main(int ac,char**av){ifstream f(av[1]);ofstream o(av[2]);string ad,q,t;int b,M,k,n,nn=0;while(f>>ad>>b>>M>>k>>q>>n){vector<Tgt>T;for(int i=0;i<n;i++){f>>t;T.emplace_back(t);}Q raw(k,q);map<int,vector<int>> groups;for(int i=0;i<n;i++)groups[obs(raw,T[i])].push_back(i);
 vector<int> reps,ids,checks;for(auto&[x,c]:groups){reps.push_back(c[0]);checks.push_back(c[0]);ids.push_back(reps.size()-1);}for(int h=1;h<n;h++) {bool ok=false;int j=-1;for(auto&[x,c]:groups){j++;if(h<(int)c.size()){checks.push_back(c[h]);ids.push_back(j);ok=true;}}if(!ok)break;}assert((int)checks.size()==n);
 auto fit=[&](int j,string s){Q a(j,s);int vals[100];for(int i=0;i<n;i++){int y=obs(a,T[checks[i]]);if(i<(int)reps.size()){for(int h=0;h<i;h++)if(vals[h]==y)return false;vals[i]=y;}else if(vals[ids[i]]!=y)return false;}return true;};
 for(int w=1;w<=9;w++){pair<int,string>best{-1,""};auto test=[&](int j,string s){if(best.first<0&&fit(j,s))best={j,s};};
 if(w==(int)q.size())best={k,q};else{
  // direct deletion, prefixes, repeated-letter padding, all uniform suffixes, all cuts and modes
  vector<string>Q0;string base=q.substr(0,w);if(w>int(q.size())){for(char c='0';c<='9';c++)Q0.push_back(q+string(w-q.size(),c));}else{Q0.push_back(base);for(int j=0;j+w<=(int)q.size();j++)Q0.push_back(q.substr(j,w));}
  auto each=[&](string s){if(k>=137||((k-128>=1&&k-128<w)||(w==1&&k==128)))test(k,s);for(int c=w==1?0:1;c<w;c++)test(128+c,s);for(int j=137;j<=139;j++)test(j,s);};
  for(auto&s:Q0){if(best.first>=0)break;each(s);}
  // available smaller phrasings, and physical columns/collisions on the true node
  int lim=w<=3?int(pow(10,w)):w==4&&n<=130?10000:w==5&&n>=13&&n<=64?100000:0;
  for(int z=0;z<lim&&best.first<0;z++){string s=to_string(z);s=string(w-s.size(),'0')+s;each(s);}
 }
 if(best.first>=0)o<<ad<<" "<<w<<" "<<best.first<<" "<<best.second<<'\n';
 }nn++;}cerr<<"compiled "<<nn<<endl;}
