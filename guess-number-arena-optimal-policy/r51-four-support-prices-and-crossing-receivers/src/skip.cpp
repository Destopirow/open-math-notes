#include <bits/stdc++.h>
using namespace std;
struct N{int w=0;vector<int>ch,ids;};vector<N>T[4];vector<vector<int>>paths[4];vector<int>weights;struct Cell{int n=0,k=0;};
void init(int g){ifstream f("work/full"+(g==0?string():string(1,"ABCD"[g]))+".txt");int w,a,b,k,m;auto&t=T[g];while(f>>w>>a>>b>>k){N n;n.w=w;n.ch.resize(k);for(int&j:n.ch)f>>j;f>>m;n.ids.resize(m);for(int&i:n.ids)f>>i;t.push_back(n);}assert(t.size()>8000);for(int v=t.size()-1;v>=0;v--)for(int ch:t[v].ch)t[v].ids.insert(t[v].ids.end(),t[ch].ids.begin(),t[ch].ids.end());
 paths[g].resize(weights.size());for(int v=0;v<t.size();v++)for(int i:t[v].ids)paths[g][i].push_back(v);}
struct Solve{int K;vector<vector<Cell>> tab;vector<int>lab,g;int score=0;
 Solve(vector<int>layout,vector<int>start):K(layout.size()),lab(weights.size(),-1),g(layout){for(int gg:g)tab.emplace_back(T[gg].size()); for(int i=0;i<weights.size();i++){raw(i,start[i],1);lab[i]=start[i];}for(int i=0;i<weights.size();i++)score+=pay(i,lab[i]);}
 int pay(int i,int c){auto&path=paths[g[c]][i];auto& R=tab[c];if(R[path.back()].n!=1)return 0;int dep=0,M=768;for(int u:path){if(R[u].k<2)continue;int w=T[g[c]][u].w;dep+=1+((M>>w)&1);M|=1<<w;}return weights[i]*max(0,6-dep);}
 void raw(int i,int c,int d){int last=-1;auto& R=tab[c];for(int u:paths[g[c]][i]){int prev=R[u].n;R[u].n+=d;if(last>=0)R[last].k+=(R[u].n>0)-(prev>0);last=u;}}
 int delta(int i,int c,int d,bool use){auto&p=paths[g[c]][i];auto& R=tab[c];int hit=-1;
 for(int j=0;j+1<p.size();j++){auto u=p[j],v=p[j+1];if((d==1&&R[v].n==0&&R[u].k==1)||(d==-1&&R[v].n==1&&R[u].k==2)){hit=u;break;}}
 if(hit==-1&&((d==1&&R[p.back()].n==1)||(d==-1&&R[p.back()].n==2)))hit=p.back();
 vector<int>affected={i};if(hit>=0)for(int t:T[g[c]][hit].ids)if(lab[t]==c&&t!=i)affected.push_back(t);
 int val=0;for(int j:affected)if(j!=i||d<0)val-=pay(j,c);raw(i,c,d);
 for(int j:affected)if(j!=i||d>0)val+=pay(j,c);
 if(!use)raw(i,c,-d);else{score+=val;lab[i]=d<0?-1:c;}return val;}
 void move(int i,int j){if(lab[i]!=j){delta(i,lab[i],-1,1);delta(i,j,1,1);}}
};
int main(int argc,char** av){int K=atoi(av[1]),seed=atoi(av[2]),epochs=atoi(av[3]);ifstream f("work/world.txt");string s;int w,z;while(f>>s>>w>>z)weights.push_back(w);for(int g=0;g<4;g++)init(g);mt19937 rng(seed);vector<int>ord(weights.size()),tr(K),ll(weights.size());iota(ord.begin(),ord.end(),0);for(int i:ord)ll[i]=rng()%K;for(int c=0;c<K;c++)tr[c]=c%4;if(argc>4){ifstream start(av[4]);for(auto&x:tr)start>>x;for(auto&x:ll)start>>x;assert(start);}int best=-1;vector<int>L=ll,G=tr;for(int e=0;e<epochs;e++){ll=L;tr=G;if(e&&e%4==0)tr[rng()%K]=rng()%4;Solve st(tr,ll);for(int j=0;j<(e?250:0);j++)st.move(rng()%ord.size(),rng()%K);
 for(int it=0;it<32;it++){int before=st.score;shuffle(ord.begin(),ord.end(),rng);bool tie=it%3==1;for(int i:ord){int a=st.lab[i],v=st.delta(i,a,-1,false),bj=a,bd=0,nt=1;for(int c=0;c<K;c++){if(c==a)continue;int d=v+st.delta(i,c,1,false);if(d>bd){bj=c;nt=1;bd=d;}else if(d==bd&&tie&&rng()%(++nt)==0)bj=c;}st.move(i,bj);}if(st.score>best){best=st.score;L=st.lab;G=st.g;cout<<e<<" "<<it<<" "<<best<<endl;ofstream h("work/skip-"+to_string(K)+"-"+to_string(seed)+".txt");for(int x:G)h<<x<<" ";h<<endl;for(int i:L)h<<i<<" ";h<<endl;}if(it%3==2&&before==st.score)break;}
 int sanity=0;for(int i:ord)sanity+=st.pay(i,st.lab[i]);assert(sanity==st.score);}
}
