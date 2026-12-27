// Finite *achievable* search. Never uses game code. Sampled probe optimization only proposes real queries;
// every retained option is regrouped on the entire branch with its exact inherited width mask.
#include <bits/stdc++.h>
using namespace std;
struct Tgt{string s;int w,pos[10],bm[10];}; struct Q{char k;string s;int c;};vector<Tgt>T;
int rsp(const Q&q,const Tgt&t){
 if(q.k=='Y'){int r=0;for(char d:q.s)r+=t.pos[d-48]>=0;return r;}
 if(q.k=='G'){int a=0,b=0;for(int i=0;i<(int)q.s.size();i++)if(t.pos[q.s[i]-48]==i)(i<q.c?a:b)++;return 10*a+b;}
 if(q.k=='L'){unsigned r=0;for(char d:q.s){auto x=r|t.bm[d-48];r=x&~(x-((r<<1)|1));}return __builtin_popcount(r);}
 int run=0,last=-4,z[10]={};for(char d:q.s){int i=t.pos[d-48];run=i<0?0:i==last+1?run+1:1;last=i<0?-4:i;for(int j=2;j<=run;j++)z[j]++;}int r=0;for(int j=2;j<=(int)q.s.size();j++)r=r*10+z[j];return r;
}
using Set=vector<int>;struct V{int v;string p;};struct Opt{double score;Q q;};
int mode(char c){return c=='G'?0:c=='R'?1:c=='L'?2:3;}int tag(Q q){return q.k=='G'?128+q.c:q.k=='R'?139:q.k=='L'?138:137;}
uint32_t seed=771,flavor=0;uint32_t rand32(){seed^=seed<<13;seed^=seed>>17;return seed^=seed<<5;}
long long calls=0,tests=0;int rootn,rootb;unordered_map<string,V>mem;
string code(const Set&s,int b,int M){string k;k+=char(b);k+=char(M);k+=char(M>>8);for(int i:s){k+=char(i);k+=char(i>>8);}return k;}
int base(int w,int h,int b){return max(0,(b+1)*h-w);}double price(int num,int w,int h,int b){
 if(num==1)return w*b;if(num==2)return max(double(base(w,h,b)),(b-1.)*w);
 double effort=1.+max(0.,log2((num+1.)/5.5))*(0.48+0.035*(flavor%4));return max(double(base(w,h,b)),(b-effort)*w);}
string phy(Q q,const vector<pair<int,string>>&sub){string p="["+to_string(tag(q))+",\""+q.s+"\",[";bool f=1;for(auto &a:sub){if(!f)p+=",";f=0;p+="[\""+T[a.first].s+"\","+a.second+"]";}return p+"]]";}
V solve(const Set&S,int b,int M,bool root=false){
 int n=S.size(),W=0,h=0;for(int i:S){W+=T[i].w;h=max(h,T[i].w);}
 int floor=base(W,h,b),ceil=max(floor,(b-1)*W);if(b<=1||ceil==floor)return{floor,"null"};
 string id=code(S,b,M);auto it=mem.find(id);if(it!=mem.end())return it->second;calls++;V ans{floor,"null"};
 Set sample=S;int samp=root?260:140;if(n>samp){for(int j=0;j<samp;j++)swap(sample[j],sample[j+rand32()%(n-j)]);sample.resize(samp);}int sn=sample.size();
 vector<Opt> el[4][10];unordered_set<string>seen;bool resolved=false; vector<vector<int>> g;int direct=floor;Q dq{'Y',"0",0};
 auto test=[&](Q q){int k=q.s.size(),r=b-1-(M>>k&1);if(!r||r<0||resolved)return;string sig=to_string(tag(q))+":"+q.s;if(!seen.insert(sig).second)return;
  unordered_map<int,array<int,3>> cells;for(int i:sample){auto&a=cells[rsp(q,T[i])];a[0]++;a[1]+=T[i].w;a[2]=max(a[2],T[i].w);}if(cells.size()<2)return;tests++;
  double e=0;int one=0;for(auto&[_,a]:cells){e+=price(a[0],a[1],a[2],r);one+=base(a[1],a[2],r);}
  if(sn==n&&one>direct){direct=one;dq=q;if(direct==ceil){resolved=true;ans={direct,phy(q,{})};return;}}
  // Keep complementary physical modes and fees in separate slots; breaks plateaux with sum of squares.
  double pen=0;for(auto&[_,a]:cells)pen+=double(a[1])*a[1];e-=.00035*pen/sn;
  auto&v=el[mode(q.k)][k];int lim=n>=500?5:3;if((int)v.size()>=lim&&e<=v.back().score)return;v.push_back({e,q});stable_sort(v.begin(),v.end(),[](auto&a,auto&b){return a.score>b.score;});if((int)v.size()>lim)v.pop_back();
 };
 auto name=[&]()->const string&{return T[S[rand32()%n]].s;};
 auto fresh=[&](int k){string s(k,'0'), t=name();int pat=rand32()%6;for(int j=0;j<k;j++){const auto&u=(pat<=1?t:name());s[j]=j<(int)u.size()?u[j]:u[rand32()%u.size()];}if(pat==1)reverse(s.begin(),s.end());if(pat==2||pat==3){int j=0;while(j<k){auto u=name();int a=rand32()%u.size(),v=1+rand32()%4;while(j<k&&a<(int)u.size()&&v-->0)s[j++]=u[a++];}}if(pat==4)for(char&c:s)c='0'+rand32()%10;return s;};
 int reps=root?180:n>=100?70:n>=10?40:27;
 for(int z=0;z<reps&&!resolved;z++)for(int k=1;k<=9&&!resolved;k++){
  if(b<=1+(M>>k&1))continue;string s=fresh(k);char kind="GRLY"[z%4];if(z>=12&&z%3!=0){auto&e=el[mode(kind)][k];if(!e.empty()){auto q=e[rand32()%e.size()].q;int j=rand32()%k,a=rand32()%k;auto t=s;s=q.s;switch(rand32()%6){case 0:swap(s[j],s[a]);break;case 1:reverse(s.begin()+min(j,a),s.begin()+max(j,a)+1);break;case 2:for(int l=min(j,a);l<=max(j,a);l++)s[l]=t[l];break;default:s[j]=t[j];break;}}}int c=k==1?0:1+rand32()%(k-1);test({kind,s,c});
 }
 if(resolved)return mem[id]=ans;if(direct>ans.v)ans={direct,phy(dq,{})};
 vector<Opt>options;for(int m=0;m<4;m++)for(int k=1;k<=9;k++)options.insert(options.end(),el[m][k].begin(),el[m][k].end());stable_sort(options.begin(),options.end(),[](auto&a,auto&b){return a.score>b.score;});
 int tries=root?11:n>=140?2:n>=10?3:4;set<string>part;int passed=0;
 for(auto&o:options){auto q=o.q;int k=q.s.size(),r=b-1-(M>>k&1),mask=M|1<<k;map<int,Set>cells;for(int i:S)cells[rsp(q,T[i])].push_back(i);if(cells.size()<2)continue;
  string sig=to_string(k)+"/";int up=0;vector<Set> groups;for(auto&[_,H]:cells){int w=0,h=0;for(int i:H){w+=T[i].w;h=max(h,T[i].w);}up+=max(base(w,h,r),(r-1)*w);groups.push_back(H);}if(up<=ans.v)continue;sort(groups.begin(),groups.end());for(const Set&H:groups){sig+=code(H,1,0);sig+=';';}if(!part.insert(sig).second)continue;
  int val=0;vector<pair<int,string>>sub;for(auto&H:groups){auto v=solve(H,r,mask);val+=v.v;if(v.p!="null")sub.push_back({H[0],v.p});}if(val>ans.v){ans={val,phy(q,sub)};if(val==ceil)break;}if(++passed>=tries)break;
 }
 return mem[id]=ans;
}
int main(int argc,char**argv){int M,c;char op;string stub;cin>>rootn>>M>>op>>stub>>c;rootb=stoi(argv[1]);if(argc>2)flavor=stoi(argv[2]);seed+=flavor*3221;Set S;for(int i=0;i<rootn;i++){Tgt t;cin>>t.s;fill(t.pos,t.pos+10,-1);fill(t.bm,t.bm+10,0);for(int j=0;j<(int)t.s.size();j++){t.pos[t.s[j]-48]=j;t.bm[t.s[j]-48]=1<<j;}t.w=1;for(int j=2;j<=9-(int)t.s.size();j++)t.w*=j;S.push_back(i);T.push_back(t);}auto v=solve(S,rootb,M,true);cout<<"{\"n\":"<<rootn<<",\"b\":"<<rootb<<",\"M\":"<<M<<",\"v\":"<<v.v<<",\"calls\":"<<calls<<",\"tests\":"<<tests<<",\"plan\":"<<v.p<<"}\n";}
