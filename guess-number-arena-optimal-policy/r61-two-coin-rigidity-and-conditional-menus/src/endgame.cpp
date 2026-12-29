#include "sieve.cpp"
struct T{
 O s;using bank=vector<Act>;bank A[10];map<pair<Z,int>,P>memo;int n,bb,mm;
 P mk(int v,const Act* a=nullptr,vector<pair<string,P>>ch={}){return make_shared<Plan>(Plan{v,a?a->k:-1,a?a->q:"",ch});}
 void init(){s.full=(1ull<<s.n)-1;for(int i=0;i<s.n;i++)if(s.T[i].w==2)s.heavy|=1ull<<i;s.gen.seed(61079);for(int w=1;w<=9;w++){
 if(s.MM>>w&1){if(s.bb==3)s.randw(w,w==1?0:500);}else s.exact(w);set<vector<Z>>uniq;for(auto&a:s.A){sort(a.g.begin(),a.g.end());if(uniq.insert(a.g).second)A[w].push_back(move(a));}s.A.clear();s.seen.clear();stable_sort(A[w].begin(),A[w].end(),[](auto&a,auto&b){return a.g.size()>b.g.size();});
 }}
 P E2(Z z,int ex){auto key=make_pair(z,ex);if(memo.count(key))return memo[key];int W=s.W(z);P best=mk(s.H(z,2));if(best->v>=W)return best;for(int w=1;w<=9;w++)if(w!=ex&&!(s.MM>>w&1))for(auto&a:A[w]){int v=0;for(auto g:a.g)if(Z q=g&z)v+=s.H(q,1);if(v>best->v)best=mk(v,&a);if(v==W)return memo[key]=best;}return memo[key]=best;}
 void run(string ad,ostream&out){int W=s.W(s.full);int fresh=0,paid=0;
 P p;if(s.bb==2){p=E2(s.full,0);fresh=p->v;paid=0;}
 else {P f=mk(s.H(s.full,3)),r=mk(0);for(int w=1;w<=9;w++)for(auto&a:A[w]){
 if(s.MM>>w&1){if(r->v>=W)break;int v=0;for(auto z:a.g)v+=s.H(z,1);if(v>r->v)r=mk(v,&a);}
 else{if(f->v>=2*W)break;int up=0;for(auto z:a.g)up+=max(s.H(z,2),s.W(z));if(up<=f->v)continue;vector<pair<string,P>>kids;int v=0;for(auto z:a.g){auto t=E2(z,w);up-=max(s.H(z,2),s.W(z))-t->v;v+=t->v;if(up<=f->v)break;if(t->k>=0)kids.emplace_back(s.T[fz(z)].t,t);}if(up>f->v&&v>f->v)f=mk(v,&a,kids);}}
 fresh=f->v;paid=r->v;p=f->v>=r->v?f:r;}
 int cap=s.bb==2?p->v:max(p->v,W);out<<ad<<" "<<s.n<<" "<<s.inc<<" "<<p->v<<" "<<cap<<" "<<fresh<<" "<<paid<<" ";emit(out,p);out<<endl;}
};
int main(int ac,char**av){ifstream f(av[1]);ofstream o(av[2]);string ad,t;while(f>>ad){T x;O&s=x.s;f>>s.bb>>s.MM>>s.inc>>s.mode>>s.word>>s.n;for(int i=0;i<s.n;i++){f>>t;s.T.emplace_back(t);}x.init();x.run(ad,o);}}
