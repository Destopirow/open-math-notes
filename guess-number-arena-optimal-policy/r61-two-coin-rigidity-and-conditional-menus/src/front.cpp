#define main previous_main
#include "base.cpp"
#undef main
// Exact occurrence labels of the two-level reference experiment plus co-observation conflict graph.
struct Panel {
 vector<Tgt>T;int n,m,l,b,M;vector<Q>menu;vector<vector<int>> lab;vector<int>L,ord;int arr[10]{};
 Panel(string file){ifstream f(file);f>>n>>m>>l>>b>>M;string s;int k,w,a;for(int j=0;j<m;j++){f>>k>>s;menu.emplace_back(k,s);}
 for(int i=0;i<n;i++){f>>s>>w>>a;T.emplace_back(s);assert(w==T.back().w);L.push_back(a);}
 for(auto&q:menu){map<int,int>tab;vector<int>v;for(auto&t:T){v.push_back(tab.emplace(obs(q,t),tab.size()).first->second);}lab.push_back(v);}
 // Cycle over different old labels early, then over every remaining name.
 vector<vector<int>> by(l);for(int i=0;i<n;i++)by[L[i]].push_back(i);mt19937 rng(61043);for(auto &v:by)shuffle(v.begin(),v.end(),rng);
 for(int j=0;(int)ord.size()<n;j++)for(auto&v:by)if(j<v.size())ord.push_back(v[j]);
 // Upper bound on the SECOND observation alphabet for a single physical read.
 for(w=1;w<=9;w++){set<vector<int>>red;for(int e=0;e<(1<<(w-1));e++){int run=0;V a;for(int j=0;j<w;j++){if(e>>j&1)run++;else{if(run)a.push_back(run);run=0;}}sort(a.begin(),a.end());red.insert(a);}arr[w]=max({int(red.size()),w+1,(1+w/2)*(1+(w+1)/2)});}
 }
 struct Out{uint64_t count=0,nov=0,match=0,cap[2]{},exist[2]{},fixed[2]{},firstonly=0;};
 int compact(int v){return v>=1<<15?32767:v;} // not used; packed RED remapped via lookup.
 int red[1<<22]{};int col(int a,int k){if(k!=139)return a; if(!red[a])red[a]=++redn;return red[a];}ofstream capfile; int redn=0; // RED codes compact across all words
 // Complete or early-veto traversals. Two budgets: 2 total and unrestricted two legal reads.
 void scan(Q&q,Out&o,ostream&surv){
   o.count++; int w=q.n, fee=1+(M>>w&1);int K0=0;for(int u=1;u<=9;u++)if(fee+1+(M>>u&1 || w==u)<=2)K0=max(K0,arr[u]);
   bool cap0=fee<=2,cap1=true;uint64_t seen[100][2]{};int cnt[100]{},prev[100],num=0;fill(prev,prev+100,-1);bool nov=false;
   vector<unsigned char>F(n);
   for(int i:ord){int a=col(obs(q,T[i]),q.k);assert(a<100);F[i]=a;int j=L[i];uint64_t bit=1ull<<(j%64); if(!(seen[a][j/64]&bit)){seen[a][j/64]|=bit;int d=++cnt[a];if(d>K0)cap0=false;if(d>arr[9])cap1=false;}
    int y=lab[0][i];if(prev[a]==-1)prev[a]=y;else if(prev[a]!=y)nov=true;
    if(nov&&!cap1&&!cap0){o.nov++;return;}
   }
   if(nov)o.nov++;else o.match++; // nondecoding/decoding of first old marginal
   if(!cap1&&!cap0)return;
   if(cap0)capfile<<q.n<<" "<<q.k<<" "<<q.s<<"\n";for(int h=0;h<2;h++){if(!(h?cap1:cap0))continue;o.cap[h]++;}bool only=1;for(auto v:cnt)if(v>1)only=0;o.firstonly+=only;
   int possible[100]{},all=(1<<m)-1;for(int a=0;a<100;a++)possible[a]=all;
   for(int j=0;j<m;j++){short pair[100][100];memset(pair,-1,sizeof(pair));
    for(int i:ord){int a=F[i];if(!(possible[a]>>j&1))continue;short &v=pair[a][lab[j][i]];if(v==-1)v=L[i];else if(v!=L[i])possible[a]^=1<<j;}
   }
   for(int h=0;h<2;h++){if(!(h?cap1:cap0))continue;int allow=0,common=all;for(int j=0;j<m;j++)if(h||fee+1+((M>>menu[j].n&1)||menu[j].n==w)<=2)allow|=1<<j;
    bool good=true;for(int a=0;a<100;a++)if(cnt[a]>1){if(!(possible[a]&allow)){good=false;break;}common&=possible[a]&allow;}
    if(good){o.exist[h]++;o.fixed[h]+=!!common;surv<<q.n<<" "<<q.k<<" "<<q.s<<" "<<h<<" "<<nov<<" "<<common;for(int a=0;a<100;a++)if(cnt[a])surv<<" "<<a<<":"<<cnt[a]<<":"<<(possible[a]&allow);surv<<"\n";}
   }
 }
};
int main(int ac,char**av){auto pp=make_unique<Panel>(av[1]);Panel&p=*pp;int lo=atoi(av[2]),hi=atoi(av[3]);ofstream surv(av[4]);p.capfile.open(string(av[4])+".cap");for(int w=lo;w<=hi;w++){
 string q(w,'0');map<int,Panel::Out>res;int z=1;for(int i=0;i<w;i++)z*=10;int lower=ac>5?atoi(av[5])*z/10:0, end=ac>5?(atoi(av[5])+1)*z/10:z; if(ac>5)q[0]=48+atoi(av[5]);for(int i=lower;i<end;i++){for(int k=128+(w>1);k<=139;k++){if(k<137&&k>=128+w)continue;Q a(k,q);p.scan(a,res[k],surv);}int j=w-1;while(j>=0&&q[j]=='9')q[j--]='0';if(j>=0)q[j]++;}
 for(auto&[k,s]:res)cout<<w<<" "<<k<<" "<<s.count<<" "<<s.nov<<" "<<s.match<<" "<<s.firstonly<<" "<<s.cap[0]<<" "<<s.exist[0]<<" "<<s.fixed[0]<<" "<<s.cap[1]<<" "<<s.exist[1]<<" "<<s.fixed[1]<<"\n";cout.flush();} }
