#include <bits/stdc++.h>
using namespace std;
struct T {string s; int pos[10],w,old; T(string x):s(x),w(x.size()==7?2:1),old(0){fill(pos,pos+10,-1);for(int i=0;i<(int)x.size();i++)pos[x[i]-48]=i;}};
int green(const vector<int>& q,int c,const T&t){int x=0,y=0;for(int i=0;i<(int)q.size();i++)if(t.pos[q[i]]==i){if(i<c)x++;else y++;}return x*10+y;}
int yellow(const vector<int>&q,const T&t){int x=0;for(int d:q)x+=t.pos[d]>=0;return x;}
int lcs(const vector<int>&q,const T&t){int a[10]={},b[10];for(int x:q){b[0]=0;for(int j=1;j<=(int)t.s.size();j++)b[j]=max({a[j],b[j-1],a[j-1]+int(t.s[j-1]-48==x)});copy(b,b+t.s.size()+1,a);}return a[t.s.size()];}
int red(const vector<int>&q,const T&t){int v=0;for(int i=0;i<(int)q.size();i++){int p=t.pos[q[i]];if(p<0)continue;int code=1;for(int j=i+1;j<(int)q.size()&&t.pos[q[j]]==p+j-i;j++){v+=code;code*=6;}}return v;}
struct F{int mass[8][64][10]{},n[8][64]{};};
int main(int argc,char**argv){ifstream in(argv[1]);string ad,q,t;int b,M,old,k,n;
while(in>>ad>>b>>M>>old>>k>>q>>n){vector<T> ts;map<int,int> labels;vector<int> q0;for(char x:q)q0.push_back(x-'0');for(int i=0;i<n;i++){in>>t;ts.emplace_back(t);int lab=green(q0,k-128,ts.back());if(!labels.count(lab))labels[lab]=labels.size();ts.back().old=labels[lab];}
for(int w=1,z=10;w<=5;w++,z*=10){int rb=INT_MAX,er=INT_MAX,ref=0,eq=0;vector<int> word(w);for(int code=0;code<z;code++){int zz=code;for(int i=w-1;i>=0;i--){word[i]=zz%10;zz/=10;}
 int modes=max(1,w-1)+3;for(int m=0;m<modes;m++){int mm[2000][10]={};int used[2000],nu=0,seen[2000]={};int bucket_for_old[10];fill(bucket_for_old,bucket_for_old+10,-1);bool split=false;
 for(auto& x:ts){int y=m<max(1,w-1)?green(word,w==1?0:m+1,x):m==modes-3?yellow(word,x):m==modes-2?lcs(word,x):red(word,x);assert(y>=0&&y<2000);if(!seen[y]){seen[y]=1;used[nu++]=y;}mm[y][x.old]+=x.w;if(bucket_for_old[x.old]<0)bucket_for_old[x.old]=y;else if(bucket_for_old[x.old]!=y)split=true;}
 int R=0,E=0;for(int i=0;i<nu;i++){int y=used[i],sum=0,mx=0,c=0;for(int j=0;j<(int)labels.size();j++){int x=mm[y][j];sum+=x;mx=max(mx,x);c+=x>0;}if(c>1)R+=sum;E+=sum-mx;}
 if(!R){if(split)ref++;else eq++;}else{rb=min(rb,R);er=min(er,E);}
 }
}cout<<ad<<" "<<w<<" "<<rb<<" "<<er<<" "<<ref<<" "<<eq<<endl;}
}
}
