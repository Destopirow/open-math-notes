struct Cand{Q q;vector<M> masks;int roof,iso,ss;};
int main(int argc,char**argv){
 int n,M0,c,B=stoi(argv[1]);string o,old;cin>>n>>M0>>o>>old>>c;vector<string>C(n);for(auto&s:C)cin>>s;assert(n<63&&!(M0>>7&1));
 Engine e(C,M0|(1<<7));e.build();int a=0;for(int k:e.widths)a|=1<<k;
 vector<Cand>pool;map<vector<M>,int>dict;int N=0;uint32_t seed=7261345;auto rnd=[&](){seed^=seed<<13;seed^=seed>>17;seed^=seed<<5;return seed;};
 int red[64],pop[512];for(int i=0;i<512;i++)pop[i]=__builtin_popcount(i);for(int m=0;m<64;m++)red[m]=Engine::rlabel(m,7);map<int,int>codes;for(int&m:red){auto [it,ok]=codes.emplace(m,codes.size());m=it->second;}
 auto add=[&](Q q){if(q.q.size()!=7)return;N++;M cells[100]={};int ix[64],h=0;
 for(int i=0;i<n;i++){int lab=0,adj=0,prev=-3,mask=0,lc=0;
 for(int j=0;j<7;j++){int p=e.pos[q.q[j]-'0'][i];if(q.o=='R'){if(p>=0&&p==prev+1)adj|=(j?1<<(j-1):0);prev=p<0?-3:p;}else if(q.o=='G'){if(p==j)mask|=1<<j;}else if(q.o=='L'){int z=lc|(p<0?0:1<<p);lc=z&~(z-((lc<<1)|1));}else lab+=p>=0;}
 if(q.o=='R')lab=red[adj];if(q.o=='G'){int m=(1<<q.c)-1;lab=10*pop[mask&m]+pop[mask&~m];}if(q.o=='L')lab=pop[lc];
 if(!cells[lab])ix[h++]=lab;cells[lab]|=1ull<<i;}
 vector<M> row;int roof=0,iso=0,ss=0;for(int j=0;j<h;j++){M s=cells[ix[j]];int w=e.mass(s).W;roof+=e.cap(s,5);iso+=(!(s&(s-1)))*w;ss+=w*w;row.push_back(s);}if(roof<=B||h<2)return;sort(row.begin(),row.end());auto[it,ok]=dict.emplace(row,pool.size());if(!ok)return;pool.push_back({q,row,roof,iso,ss});};
 add({o[0],old,c});string q(7,'0');vector<string>edge[10];for(auto&t:C)for(int j=1;j<(int)t.size();j++)edge[t[j-1]-'0'].push_back(t.substr(j-1,2));
 for(int k=0;k<18000;k++){int d=rnd()%10;for(int i=0;i<7;i++){if(k%4<=1){auto&v=edge[d];if(v.size()&&rnd()%8)d=v[rnd()%v.size()][1]-'0';else d=rnd()%10;}else{auto &t=C[rnd()%n];d=i<(int)t.size()?t[i]-'0':rnd()%10;}q[i]='0'+d;}
  add({'R',q,0});if(k%3==0)add({'L',q,0});if(k%2==0)add({'G',q,1+(int)(rnd()%6)});}
 for(auto&t:C)for(auto&u:C)for(int j=1;j<7;j++){auto q=(t.substr(0,j)+u.substr(j)).substr(0,7);if(q.size()==7){add({'R',q,0});add({'L',q,0});for(int c=1;c<7;c++)add({'G',q,c});}}
 vector<int>I(pool.size());iota(I.begin(),I.end(),0);set<int>vis;int best=B,idx=-1,checked=0;for(int kind=0;kind<3;kind++){
 sort(I.begin(),I.end(),[&](int i,int j){auto&v=pool[i],&w=pool[j];auto key=[&](auto&r){return kind==0?-r.ss:kind==1?50*r.iso-r.ss:3*(int)r.masks.size()*n-r.ss;};return key(v)!=key(w)?key(v)>key(w):i<j;});
 for(int u=0;u<min(1300,(int)I.size());u++){int i=I[u];if(!vis.insert(i).second||pool[i].roof<=best)continue;int l=0;for(M s:pool[i].masks)l+=e.val(s,5,a).lo;checked++;if(l>best){best=l;idx=i;}}}
 cout<<"RESERVED "<<N<<" "<<pool.size()<<" "<<checked<<" "<<B<<" "<<best<<"\n";
 if(idx>=0){auto&r=pool[idx];cout<<"NODE 0 "<<e.all<<" 6 "<<(a|(1<<7))<<" "<<best<<" "<<e.cap(e.all,6)<<" "<<r.q<<"\n";for(M s:r.masks)e.plan(s,5,a,1);cout<<"END\n";}
}
