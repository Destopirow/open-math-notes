#define main auxiliary_main
#include "base.cpp"
#undef main
struct Row{int k;string w;int r,e,back,solo,arity;vector<int>g;};
int main(int ac,char**av){ifstream f(av[1]);ofstream out(av[2]),se(av[3]);string ad,q,t;int b,M,old,k0,n;
while(f>>ad>>b>>M>>old>>k0>>q>>n){vector<Tgt>T;vector<int>O(n);map<int,int>oldtab;Q focus(k0,q);int W=0;for(int i=0;i<n;i++){f>>t;T.emplace_back(t);int y=obs(focus,T.back());auto it=oldtab.emplace(y,oldtab.size()).first;O[i]=it->second;W+=T.back().w;}int A=oldtab.size();
for(int w=1;w<=5;w++)if(!(M>>w&1))for(int type=0;type<4;type++){
 unordered_set<string> seen;vector<Row> near;int raw=0,eq=0,finer=0,coarse=0,inc=0,rmin=1e9,emin=1e9,smax=-1;int allr=INT_MAX,alle=INT_MAX,rk=0,ek=0;string rw,ew;int minhead=1e9;string wr,er;int kr=0,ke=0;vector<pair<int,string>> allEq;
 // RED packed histogram may reach 2^21; compress integer labels by first occurrence, with timestamped lookup.
 vector<int>stamp(4096,-1);vector<unsigned char>label(4096);int serial=0;
 string s(w,'0');int mm[64][64]{},m[64],nm[64],nz[64],mx[64],ob[64];
 function<void(int)>go=[&](int pos){if(pos<w){for(char d='0';d<='9';d++){s[pos]=d;go(pos+1);}return;}
 for(int k=(type?136+type:128+(w!=1));k<=(type?136+type:128+w-1);k++){++raw;Q a(k,s);int ar=0;string code(n,' ');memset(m,0,sizeof m);memset(nm,0,sizeof nm);memset(nz,0,sizeof nz);memset(mx,0,sizeof mx);memset(ob,0,sizeof ob);++serial;
 for(int i=0;i<n;i++){int y=obs(a,T[i]);if(stamp[y]!=serial){stamp[y]=serial;label[y]=ar++;}int v=label[y],o=O[i];code[i]=char(v);if(!mm[v][o]){nz[v]++;ob[o]++;}mx[v]=max(mx[v],mm[v][o]+=T[i].w);m[v]+=T[i].w;nm[v]++;}
 if(seen.insert(code).second){int rb=0,e=0,sol=0,bk=0;for(int i=0;i<ar;i++){if(nz[i]>1)rb+=m[i];e+=m[i]-mx[i];if(nm[i]==1)sol+=m[i];}for(int i=0;i<A;i++)bk+=ob[i]>1;
 if(!rb&&!bk){eq++;allEq.push_back({k,s});}else if(!rb){finer++;allEq.push_back({k,s});}else if(!bk)coarse++;else inc++;
 if(rb){if(rb<allr){allr=rb;rk=k;rw=s;}if(e<alle){alle=e;ek=k;ew=s;}}
 if(rb&&bk){if(rb<rmin){rmin=rb;wr=s;kr=k;}if(e<emin){emin=e;er=s;ke=k;}smax=max(sol,smax);}
 if(ar>=2){if(near.size()<4000||rb<W*0.85||e<W*0.17||!rb)near.push_back({k,s,rb,e,bk,sol,ar,{}});}
 }
 for(int i=0;i<ar;i++)memset(mm[i],0,A*sizeof(int));}};go(0);
 out<<ad<<" "<<w<<" "<<type<<" "<<raw<<" "<<seen.size()<<" "<<eq<<" "<<finer<<" "<<coarse<<" "<<inc<<" "<<(inc?rmin:-1)<<" "<<kr<<" "<<(inc?wr:"-")<<" "<<(inc?emin:-1)<<" "<<ke<<" "<<(inc?er:"-")<<" "<<(allr==INT_MAX?-1:allr)<<" "<<rk<<" "<<(rw.empty()?"-":rw)<<" "<<(alle==INT_MAX?-1:alle)<<" "<<ek<<" "<<(ew.empty()?"-":ew)<<" "<<(allEq.empty()?0:allEq[0].first)<<" "<<(allEq.empty()?"-":allEq[0].second)<<endl;
 set<pair<int,string>>taken;for(auto&x:allEq)taken.insert(x);
 for(int mode=0;mode<4;mode++){auto cmp=[&](const Row&a,const Row&b){auto val=[&](const Row&z){if(mode==0)return z.r*10+z.e; if(mode==1)return z.e*10+z.r; if(mode==2)return z.r*3-z.solo*8-z.arity*6;return z.e*4-z.solo*12-z.arity*9;};return make_tuple(val(a),a.k,a.w)<make_tuple(val(b),b.k,b.w);};stable_sort(near.begin(),near.end(),cmp);for(int i=0;i<min(15,int(near.size()));i++)taken.insert({near[i].k,near[i].w});}
 for(auto&[k,s]:taken)se<<ad<<" "<<k<<" "<<s<<endl;
 }}return 0;}
