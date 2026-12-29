#define main auxiliary_main
#include "base.cpp"
#undef main
struct Case{int n,b,M,k;string ad,q;vector<Tgt>T;vector<int>orig;int ng;
struct Cn{int mask;array<signed char,9>a,b;};
void run(int w,int c,ostream&out,ostream&offers){vector<vector<pair<int,int>>>op(w);for(int j=0;j<w;j++){map<string,pair<int,int>>options;for(int d=0;d<10;d++){string x;for(auto&t:T)x+=char(t.p[d]==j);auto[it,ok]=options.emplace(x,make_pair(d,0));it->second.second++;}for(auto&[_,p]:options)op[j].push_back(p);}
 map<string,Cn>uniq;for(int i=0;i<n;i++)for(int j=0;j<i;j++)if(orig[i]!=orig[j]){Cn x{};string aa,bb;int mask=0;for(int t=0;t<w;t++){int a=t<T[i].n?T[i].t[t]-48:10,b=t<T[j].n?T[j].t[t]-48:10;if(a==b)a=b=11;else mask|=1<<t;x.a[t]=a;x.b[t]=b;aa+=char(a+36);bb+=char(b+36);}x.mask=mask;string key=aa<bb?aa+bb:bb+aa;uniq.emplace(key,x);}
 vector<Cn>rules;for(auto&[_,r]:uniq)rules.push_back(r);stable_sort(rules.begin(),rules.end(),[](auto&a,auto&b){return __builtin_popcount(a.mask)<__builtin_popcount(b.mask);});
 if(!rules.empty()&&rules[0].mask==0){out<<ad<<" "<<w<<" "<<c<<" 0 0 0 0 0 0 -"<<endl;return;}
 vector<int>order;int fixed=0;for(int it=0;it<w;it++){int bj=-1;double bst=-1;for(int j=0;j<w;j++)if(!(fixed>>j&1)){double merit=0;for(auto&r:rules)if(r.mask>>j&1){int m=__builtin_popcount(r.mask&~fixed);merit+=1./(1ULL<<(5*(m-1)));}merit/=op[j].size();if(merit>bst){bj=j;bst=merit;}}order.push_back(bj);fixed|=1<<bj;}
 vector<vector<Cn>>checks(w);for(auto&r:rules){int last=0;for(int i=0;i<w;i++)if(r.mask>>order[i]&1)last=i;checks[last].push_back(r);}
 long long countEq=0,countF=0,classesExam=0,visited=0;set<string>eq,ff;string word(w,'0'),first="-";int digits[9]{};
 function<void(int,int)>go=[&](int lv,int mult){int pos=order[lv];for(auto[d,m]:op[pos]){digits[pos]=d;word[pos]=d+48;visited++;bool ok=true;
 for(auto&z:checks[lv]){int x=0;for(int h=z.mask;h;h&=h-1){int j=__builtin_ctz(h);x+=(j<c?10:1)*((digits[j]==z.a[j])-(digits[j]==z.b[j]));}if(!x){ok=false;break;}}if(!ok)continue;
 if(lv+1<w){go(lv+1,mult*m);continue;}classesExam++;Q qq(128+c,word);map<int,int>tab,decoder;string code;for(int i=0;i<n;i++){int y=obs(qq,T[i]);auto[d,yes]=decoder.emplace(y,orig[i]);assert(d->second==orig[i]);auto p=tab.emplace(y,tab.size()).first;code+=char(p->second);}
 if((int)tab.size()==ng){countEq+=mult*m;if(eq.insert(code).second)offers<<ad<<" "<<128+c<<" "<<word<<" EQ "<<ng<<endl;}else{countF+=mult*m;if(ff.insert(code).second){offers<<ad<<" "<<128+c<<" "<<word<<" FINE "<<tab.size()<<endl;}if(first=="-")first=word;}
 }};
 go(0,1);out<<ad<<" "<<w<<" "<<c<<" "<<countEq<<" "<<countF<<" "<<eq.size()<<" "<<ff.size()<<" "<<classesExam<<" "<<visited<<" "<<first<<endl;}
};
int main(int ac,char**av){ifstream f(av[1]);ofstream out(av[2]),offer(av[3]);string t;int old;Case s;while(f>>s.ad>>s.b>>s.M>>old>>s.k>>s.q>>s.n){s.T.clear();s.orig.clear();set<int>u;for(int i=0;i<s.n;i++){f>>t;s.T.emplace_back(t);int v=obs(Q(s.k,s.q),s.T.back());s.orig.push_back(v);u.insert(v);}s.ng=u.size();for(int w=1;w<=9;w++)for(int c=w==1?0:1;c<w;c++)s.run(w,c,out,offer);}return 0;}
