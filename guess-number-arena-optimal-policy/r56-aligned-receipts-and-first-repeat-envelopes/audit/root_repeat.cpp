#include <bits/stdc++.h>
using namespace std; using V=vector<int>;
int W,N; vector<string>T; vector<int>weight; int floorv,maximum; long long pairs,greens;
int price(const V &lab){map<int,pair<int,int>>bucket;int penalty=0;
 for(int i=0;i<N;i++){auto &[mass,m]=bucket[lab[i]];penalty-=min(mass,3*(mass-m));mass+=weight[i];m=max(m,weight[i]);penalty+=min(mass,3*(mass-m));if(2*W-penalty<=maximum)return 2*W-penalty;}
 return 2*W-penalty;
}
void consider(const V &l){maximum=max(maximum,price(l));}
int n10(int n){int r=1;while(n--)r*=10;return r;}
int direct(const string&q,const string&t){int val=0,base=1;for(int len=2;len<=int(q.size());len++,base*=10)for(int i=0;i+len<=int(q.size());i++)if(t.find(q.substr(i,len))!=string::npos)val+=base;return val;}
array<set<V>,10> profiles(int n,bool left){array<set<V>,10> result;for(int x=0;x<n10(n);x++){string u=to_string(x);u=string(n-u.size(),'0')+u;V a;
 for(auto&t:T){a.push_back(direct(u,t));int length=0;for(int k=1;k<=n;k++)if(t.find(left?u.substr(n-k):u.substr(0,k))!=string::npos)length=k;a.push_back(length);}
 result[(left?u.back():u.front())-'0'].insert(a);
 }return result;}
void red(int w){auto A=profiles(w/2,true),B=profiles(w-w/2,false);int cross[6][6]{};int pow10[9];pow10[0]=1;for(int i=1;i<9;i++)pow10[i]=10*pow10[i-1];for(int a=1;a<=5;a++)for(int b=1;b<=5&&a+b<=9;b++)for(int i=1;i<=a;i++)for(int j=1;j<=b;j++)cross[a][b]+=pow10[i+j-2];
 V lab(N);for(int d=0;d<10;d++)for(int f=0;f<10;f++){string edge;edge+=char('0'+d);edge+=char('0'+f);vector<bool>contains;for(auto&t:T)contains.push_back(t.find(edge)!=string::npos);
 for(auto&x:A[d])for(auto&y:B[f]){pairs++;for(int i=0;i<N;i++)lab[i]=x[2*i]+y[2*i]+(contains[i]?cross[x[2*i+1]][y[2*i+1]]:0);consider(lab);}}
}
void green(int w){vector<vector<int>> columns(w);for(int j=0;j<w;j++){set<int>mask;for(char d='0';d<='9';d++){int v=0;for(int i=0;i<N;i++)if(j<int(T[i].size())&&T[i][j]==d)v|=1<<i;mask.insert(v);}columns[j]={mask.begin(),mask.end()};}
 vector<int>q(w);V lab(N);
 function<void(int)> go=[&](int j){if(j<w){for(int m:columns[j]){q[j]=m;go(j+1);}return;}for(int c=1;c<w;c++){greens++;fill(lab.begin(),lab.end(),0);for(int i=0;i<w;i++)for(int z=0;z<N;z++)if(q[i]>>z&1)lab[z]+=(i<c?10:1);consider(lab);}};go(0);
}
int main(){string line;while(getline(cin,line)){istringstream f(line);string side,ad,head,t;int b,mask;f>>side>>ad>>head>>b>>mask>>floorv>>N;T.clear();while(f>>t)T.push_back(t);assert(int(T.size())==N&&b==4&&mask==1008);weight.clear();W=0;for(auto&t:T){weight.push_back(t.size()==7?2:1);W+=weight.back();}
 maximum=floorv;pairs=greens=0;for(int w=4;w<=9;w++){red(w);green(w);cerr<<side<<" "<<ad<<" width "<<w<<" max "<<maximum<<endl;}cout<<side<<" "<<ad<<" independentRepeatBound "<<max(maximum,2*W-(N-9+1))<<" RED joined "<<pairs<<" GREEN "<<greens<<endl;
 }}
