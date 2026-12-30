#include "hiindex.hpp"
// Deficit is number of names not won by an early submission; summation in decision trees.
map<tuple<B,int,int>,bool> m2,m3;map<pair<B,int>,bool> mp;map<tuple<B,int,int>,bool> m4;
bool last(B g,int f,int d){int n=nn(g);if(n<=1+d)return true;if(d==0)return one(g,f)>=0;
 auto key=make_tuple(g,f,d);if(auto it=m2.find(key);it!=m2.end())return it->second;
 auto I=list_ids(g);for(int w:{1,2,3,5})if(f&bit(w))for(int a:cheap[w]){auto&o=D[a];if(o.h<n-d)break;unsigned mask=0;int col=0;for(int i:I){unsigned b=1u<<o.l[i];if((mask&b)&&++col>d)break;mask|=b;}if(col<=d)return m2[key]=true;}return m2[key]=false;}
bool pay(B g,int d){int n=nn(g);if(n<=12+d)return true;if(n>20+d)return false;
 auto key=make_pair(g,d);if(auto it=mp.find(key);it!=mp.end())return it->second;V I=list_ids(g),keys;for(int k=1;k<n;k++)for(int j=k;j<n;j++)keys.push_back(I[j]*(I[j]-1)/2+I[j-k]);
 int mx=lim[n-d];for(int j=0;j*64<mx;j++){ll a=~0ull,b=~0ull;if(mx-j*64<64)a=b=(1ull<<(mx-j*64))-1;for(int k:keys){ll x=bad[k][j];if(d)b=(b&~x)|a;a&=~x;if(!(d?b:a))break;}if(d?b:a)return mp[key]=true;}return mp[key]=false;}
bool ok3(B g,int f,int d){int n=nn(g);if(n<=12+d)return true;if(n>24+d)return false;
 auto key=make_tuple(g,f,d);if(auto it=m3.find(key);it!=m3.end())return it->second;
 if(pay(g,d))return m3[key]=true;
 for(int w:{1,2,3,5})if(f&bit(w)){int ff=f^bit(w),h=H[__builtin_ctz(ff)+1];assert(__builtin_popcount(ff)==1);
 for(int a:cheap[w]){if(D[a].h*h<n-d)break;bool ok=true;B failed{};int fail=0;for(auto p:parts[a]){B t=meet(g,p);int s=nn(t);if(s>h+d){ok=false;break;}if(s<=1)continue;if(s>h||!last(t,ff,0)){failed=t;if(++fail>d){ok=false;break;}}}
 if(ok&&(!fail||last(failed,ff,d)))return m3[key]=true;}}return m3[key]=false;}
bool cheapmid(B c,int f,int d){auto key=make_tuple(c,f,d);if(auto it=m4.find(key);it!=m4.end())return it->second;
 int n=nn(c);for(int w:{1,2,3,5})if(f&bit(w)){int next=f^bit(w),cap=1;for(int t:{1,2,3,5})if(next&bit(t))cap*=H[t];cap=max(20,min(24,cap));for(int a:cheap[w]){if(D[a].h*cap<n-d)break;bool ok=true;B ug{};int fail=0;for(auto p:parts[a]){B g=meet(p,c);int s=nn(g);if(s>cap+d){ok=false;break;}if(s<=12)continue;if(s>cap||!ok3(g,next,0)){ug=g;if(++fail>d){ok=false;break;}}}if(ok&&(!fail||ok3(ug,next,d)))return m4[key]=true;}}return m4[key]=false;}
int main(){loadHi();assert(hi.size()==146700);ofstream f("work/roots.tsv");for(int w:{1,2,3,5}){int F=23^bit(w);map<int,int>counts;for(int a:cheap[w]){int term=0,j=0;B u{};for(B c:parts[a]){int n=nn(c);if(n<(w==5?38:44))break;if(!cheapmid(c,F,1)){u=c;term=n>(w==5?59:86)?2:1;break;}j++;}counts[term]++;f<<w<<" "<<D[a].k<<" "<<D[a].q<<" "<<term<<" "<<j<<" "<<nn(u);for(auto z:u)f<<" "<<hex<<z;f<<dec<<"\n";}cout<<"screen width "<<w<<" optimistic "<<counts[0]<<" conditional "<<counts[1]<<" excluded "<<counts[2]<<endl;}}
