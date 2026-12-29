#include <bits/stdc++.h>
using namespace std;const int bad=-10000000;int K;struct Node{int b,s,h;vector<int>ch,ids,V;int W,H;int i(int k,int a,int d){assert(k>=0&&k<=K&&a>=0&&a<W&&d>=0&&d<H);return (k*W+a)*H+d;}int get(int k,int a,int d){if(a> s||d>h||a+d>K-k)return bad;return V[i(k,a,d)];}};vector<Node>T;vector<int>wt,col;int length0;
struct Triple{int k,a,d;};
void combine(int i,int k,vector<int>&A,vector<vector<pair<int,int>>>* history=nullptr){int L=K-k;auto&u=T[i];int W=min(L,u.s)+1,H=min(L,u.h)+1;A.assign(W*H,bad);A[0]=0;int curS=0,curH=0;for(int j:u.ch){auto&v=T[j];vector<int>B(W*H,bad);vector<pair<int,int>> best;if(history)best.resize(W*H,{-1,-1});
 for(int a=0;a<=min(L,curS);a++)for(int d=0;d<=min({L-a,curH,H-1});d++){int z=A[a*H+d];if(z<0)continue;
 for(int aa=0;aa<=min({L-a-d,v.s,W-1-a});aa++)for(int dd=0;dd<=min({L-a-d-aa,v.h,H-1-d});dd++){int nv=v.get(k,aa,dd);if(nv<0)continue;int ix=(a+aa)*H+d+dd;if(B[ix]<z+nv){B[ix]=z+nv;if(history)best[ix]={aa,dd};}}}if(history)history->push_back(move(best));curS+=v.s;curH+=v.h;A.swap(B);}}
void table(int i){auto&u=T[i];u.W=min(K,u.s)+1;u.H=min(K,u.h)+1;u.V.assign((K+1)*u.W*u.H,bad);for(int k=0;k<=K;k++){int L=K-k,H=min(L,u.h)+1;vector<int>A;if(u.ch.size())combine(i,k,A);
 for(int a=0;a<=min(L,u.s);a++)for(int d=0;d<=min(L-a,u.h);d++){int v=u.ch.size()?A[a*H+d]:(k>0||u.s+u.h==a+d?0:bad);
 if(!k && u.s+u.h!=a+d)v=bad;
 if(k>0&&a<u.s){int z=u.get(k-1,a+1,d);if(z>=0)v=max(v,u.b+z);}
 if(k>0&&d<u.h){int z=u.get(k-1,a,d+1);if(z>=0)v=max(v,2*u.b+z);}
 u.V[u.i(k,a,d)]=v;}}}
void trace(int i,vector<int> colors,vector<int>si,vector<int>di){auto &u=T[i];int k=colors.size(),a=si.size(),d=di.size();while(k){int v=u.get(k,a,d);if(a<u.s&&u.get(k-1,a+1,d)>=0&&u.b+u.get(k-1,a+1,d)==v){si.push_back(colors.back());colors.pop_back();a++;k--;}else if(d<u.h&&u.get(k-1,a,d+1)>=0&&2*u.b+u.get(k-1,a,d+1)==v){di.push_back(colors.back());colors.pop_back();k--;d++;}else break;}
 if(u.ch.empty()){for(int a:u.ids){auto&l=wt[a]==1?si:di;if(!l.empty()){col[a]=l.back();l.pop_back();}else{assert(k);col[a]=colors[0];}}assert(si.empty()&&di.empty());return;}
 vector<int>A;vector<vector<pair<int,int>>> history;combine(i,k,A,&history);int H=min(K-k,u.h)+1;assert(A[a*H+d]==u.get(k,a,d));for(int z=u.ch.size()-1;z>=0;z--){auto [aa,dd]=history[z][a*H+d];assert(aa>=0&&dd>=0);vector<int>ss(si.end()-aa,si.end()),ds(di.end()-dd,di.end());si.resize(a-=aa);di.resize(d-=dd);trace(u.ch[z],colors,ss,ds);}assert(a==0&&d==0);}

vector<int> exact(int g,vector<int>& group,int colors){string file=g?"work/treeB.txt":"work/tree.txt"; ifstream f(file);T.clear();while(1){Node u;int nc,nn;if(!(f>>u.b>>u.s>>u.h>>nc))break;u.s=u.h=0;u.ch.resize(nc);for(auto&i:u.ch)f>>i;f>>nn;for(int j=0;j<nn;j++){int i;f>>i;if(group[i]==g){u.ids.push_back(i);if(wt[i]==1)u.s++;else u.h++;}}T.push_back(move(u));}
 K=colors;for(int i=T.size()-1;i>=0;i--){auto&n=T[i];for(int z:n.ch){n.s+=T[z].s;n.h+=T[z].h;}table(i);}
 vector<int>pal(K);iota(pal.begin(),pal.end(),0);col.assign(wt.size(),-1);trace(0,pal,{},{});return col;
}
struct Nd{int b,d=0;vector<int>ch,n;};
vector<Nd>t[2];vector<vector<int>> path[2];int Ktot;
struct Book{vector<int> lab,layout; vector<vector<int>> num,sum; int value=0;
Book(vector<int>ll,vector<int>tr):lab(ll),layout(tr){for(int c=0;c<Ktot;c++){num.emplace_back(t[layout[c]].size());sum.emplace_back(t[layout[c]].size());}for(int i=0;i<wt.size();i++)plus(i,lab[i],1);}
int change(int i,int c,int s,bool apply){int g=layout[c],d=0;for(int j:path[g][i]){int x=num[c][j],w=sum[c][j]; d+=t[g][j].d*((x+s==1?w+s*wt[i]:0)-(x==1?w:0));if(apply){num[c][j]=x+s;sum[c][j]=w+s*wt[i];}}return d;}
void plus(int i,int c,int s){value+=change(i,c,s,true);}
void set(int i,int c){if(lab[i]==c)return;plus(i,lab[i],-1);lab[i]=c;plus(i,c,1);}
};
void init(int z){ifstream f(z?"work/treeB.txt":"work/tree.txt");auto&v=t[z];while(1){int n,a,b,nn;Nd u;if(!(f>>u.b>>a>>b>>n))break;u.ch.resize(n);for(auto&i:u.ch)f>>i;f>>nn;u.n.resize(nn);for(auto&i:u.n)f>>i;v.push_back(u);}path[z].resize(wt.size());function<void(int,vector<int>)>dfs=[&](int j,vector<int>p){auto& u=v[j];u.d=u.b-(u.ch.empty()?0:v[u.ch[0]].b);if(u.d)p.push_back(j);for(int i:u.n)path[z][i]=p;for(int i:u.ch)dfs(i,p);};dfs(0,{});}

int main(int ac,char**av){int k0=atoi(av[1]),k1=atoi(av[2]),seed=atoi(av[3]),epochs=atoi(av[4]);Ktot=k0+k1;mt19937 rng(seed);ifstream f("work/world.txt");string t0;int w,z;while(f>>t0>>w>>z)wt.push_back(w);init(0);init(1);vector<double>prob(wt.size());for(auto&x:prob)cin>>x;vector<int>ord(wt.size());iota(ord.begin(),ord.end(),0);vector<int>tr(Ktot);fill(tr.begin()+k0,tr.end(),1);vector<int>bestlab;int best=-1;uniform_real_distribution<double>rand01(0.,1.);
 auto save=[&](Book&s){if(s.value>best){best=s.value;bestlab=s.lab;cout<<seed<<" "<<best<<endl;ofstream out("work/win-"+to_string(k0)+"-"+to_string(k1)+"-"+to_string(seed)+".txt");for(int v:s.layout)out<<v<<" ";out<<endl;for(int v:s.lab)out<<v<<" ";out<<endl;}};
 for(int e=0;e<epochs;e++){vector<int>g(wt.size());for(int i:ord){if(e==0||rng()%7==0)g[i]=rand01(rng)<prob[i];else g[i]=bestlab[i]>=k0;}vector<int>c0=exact(0,g,k0),c1=exact(1,g,k1),start(g.size());for(int i:ord)start[i]=g[i]?k0+c1[i]:c0[i];Book st(start,tr);save(st);
 for(int it=0;it<45;it++){shuffle(ord.begin(),ord.end(),rng);int before=st.value;bool plateau=it%3==1;
 for(int i:ord){int c=st.lab[i],upl=st.change(i,c,-1,false),bestd=0,j=c,ties=1;for(int s=0;s<Ktot;s++)if(s!=c){int v=upl+st.change(i,s,1,false);if(v>bestd){bestd=v;j=s;ties=1;}else if(v==bestd&&plateau&&rng()%(++ties)==0)j=s;}st.set(i,j);}save(st);if(st.value==before&&it%3==2)break;}
 }}
