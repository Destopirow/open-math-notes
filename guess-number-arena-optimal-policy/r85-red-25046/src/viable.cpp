#define main base_main
#include "price.cpp"
#undef main
int main(int argc,char**argv){assert(argc==3);int label=stoi(argv[1]),md=stoi(argv[2]);opening="25046";init();bank();stock=7;freshW={1,2,3};V g;for(int i:all)if(reply(139,opening,i)==label)g.push_back(i);Ctx c;c.setup(g,label);c.which=md;c.opt=true;c.x.assign(g.size(),1);
 set<pair<int,vector<M>>>seen;for(int w:freshW)for(int a:c.fresh[w]){auto&q=c.bank[a];int f=stock^bit(w);V dead;vector<O>rows;int r=0;for(M p:q.p){O z=c.three(p,f);if(z[0].v<0)dead.push_back(rows.size());if(z[md].v<0||dead.size()>1)break;rows.push_back(z);}if(rows.size()!=q.p.size())continue;cout<<"possible "<<q.k<<" "<<q.q<<" "<<dead.size()<<" cells";for(int j=0;j<rows.size();j++){auto&z=rows[j];M p=q.p[j];cout<<" "<<p<<":"<<cnt(p)<<":"<<z[0].v<<":"<<z[md].v<<":"<<z[0].fake<<":"<<z[md].fake;}cout<<"\n";}}
