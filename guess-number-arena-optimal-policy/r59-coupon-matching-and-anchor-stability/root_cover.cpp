#include <bits/stdc++.h>
using namespace std;
struct T {string s; int pos[10],w,old; T(string x):s(x),w(x.size()==7?2:1),old(0){fill(pos,pos+10,-1);for(int i=0;i<(int)x.size();i++)pos[x[i]-48]=i;}};
int green(const vector<int>& q,int c,const T&t){int x=0,y=0;for(int i=0;i<(int)q.size();i++)if(t.pos[q[i]]==i){if(i<c)x++;else y++;}return x*10+y;}
int yellow(const vector<int>&q,const T&t){int x=0;for(int d:q)x+=t.pos[d]>=0;return x;}
int lcs(const vector<int>&q,const T&t){int a[10]={},b[10];for(int x:q){b[0]=0;for(int j=1;j<=(int)t.s.size();j++)b[j]=max({a[j],b[j-1],a[j-1]+int(t.s[j-1]-48==x)});copy(b,b+t.s.size()+1,a);}return a[t.s.size()];}
int red(const vector<int>&q,const T&t){int v=0;for(int i=0;i<(int)q.size();i++){int p=t.pos[q[i]];if(p<0)continue;int code=1;for(int j=i+1;j<(int)q.size()&&t.pos[q[j]]==p+j-i;j++){v+=code;code*=6;}}return v;}
int get(vector<int> q,int k,const T&t){if(k==137)return yellow(q,t);if(k==138)return lcs(q,t);if(k==139)return red(q,t);return green(q,k-128,t);}
vector<int> digits(string s){vector<int> v;for(char c:s)v.push_back(c-48);return v;}
int main(int ac,char**av){ifstream f(av[1]);string s;vector<T> Tt;while(f>>s)Tt.emplace_back(s);assert(Tt.size()==231);int kk[]={130,131,130,131,132,131};string words[]={"60823","60823","60824","60824","60825","6082"};int caps[]={540,542,550,553,519,566};int groups[6][231],size[6]={};for(int j=0;j<6;j++){map<int,int> z;for(int i=0;i<231;i++){int y=get(digits(words[j]),kk[j],Tt[i]);groups[j][i]=z.emplace(y,z.size()).first->second;}size[j]=z.size();assert(size[j]<=16);}
int old[231];for(int i=0;i<231;i++){int q=green(digits("6082"),2,Tt[i]);old[i]=q==0?0:q==1?1:q==10?2:3;}
for(int k:{129,130,131,132,137,138,139}){long long anchored=0,exact=0,noisy=0,non=0,rank8=0,dom=0,strict=0;
 for(int z=0;z<100000;z++){string q=to_string(z);q=string(5-q.size(),'0')+q;auto d=digits(q);int labels[231],remap[2000],arity=0;fill(remap,remap+2000,-1);int m[4][32]={};for(int i=0;i<231;i++){int raw=get(d,k,Tt[i]);assert(raw>=0&&raw<2000);if(remap[raw]<0)remap[raw]=arity++;int lab=labels[i]=remap[raw];m[old[i]][lab]+=Tt[i].w;}assert(arity<=30);bool a=true;for(int g=0;g<3;g++){bool ok=false;for(int y=0;y<arity;y++)if(m[g][y]==(g==0?52:g==1?57:55)&&m[(g+1)%3][y]+m[(g+2)%3][y]+m[3][y]==0)ok=true;a&=ok;}anchored+=a;
 int abs=9999,exactabs=9999,rel=9999;for(int j=0;j<6;j++){int hist[16][32]={};for(int i=0;i<231;i++)hist[groups[j][i]][labels[i]]+=Tt[i].w;int correct=0;for(int g=0;g<size[j];g++)correct+=*max_element(hist[g],hist[g]+arity);int err=235-correct;abs=min(abs,caps[j]+6*err);if(!err)exactabs=min(exactabs,caps[j]);rel=min(rel,(j==5?198:caps[j]-358)+6*err);}if(!a){dom+=rel<=198;strict+=rel<198;}if(abs<=577){if(exactabs<=577)exact++;else noisy++;non+=!a;rank8+=!a&&arity>=8;}}
 cout<<k<<" "<<anchored<<" "<<exact<<" "<<noisy<<" "<<non<<" "<<rank8<<" "<<dom<<" "<<strict<<endl;
}}
