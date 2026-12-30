#define main main_price
#include "price.cpp"
#undef main
// Collect the entire signed/erasure antichain generator for a forced actual defect cell.
// Signatures: one bitset of paid-middle singleton wins (+1), terminal pair, optional direct mate bonus.
struct Sub{bool strict=false;map<M,int> witness;int ia=-1;};
int main(int argc,char**argv){assert(argc==2);opening=argv[1];init();bank();stock=23^bit(3);freshW={1,2,5};
 V ids;for(int i:all)if(reply(138,opening,i)==2)ids.push_back(i);Ctx c;c.setup(ids,2);c.opt=true;c.which=2;c.x.assign(ids.size(),1);
 O no=c.four(true);cout<<"fresh-bound "<<no[0].v<<" "<<no[2].v<<"\n";assert(no[0].v<0&&no[2].v<0);
 map<M,Sub>memo;auto get=[&](M g)->Sub{if(memo.count(g))return memo[g];Sub sub;if(cnt(g)==1){sub.strict=true;return memo[g]=sub;}if(cnt(g)==2)sub.witness[g]=-1;
 for(auto w:freshW)for(auto ai:c.fresh[w]){auto&ps=c.bank[ai].p;if((int)ps.size()<cnt(g)-1)break;M pair=0;bool valid=true;for(M p:ps){M x=p&g;if(cnt(x)>=2){if(pair||cnt(x)>2){valid=false;break;}pair=x;}}if(!valid)continue;
 if(!pair){sub.strict=true;sub.ia=ai;return memo[g]=sub;}sub.witness.try_emplace(pair,ai);}return memo[g]=sub;};
 int wins=0;set<tuple<M,M,bool>>sigs;for(int ai:c.paid){auto&q=c.bank[ai];int ov=0;for(M p:q.p)ov+=max(0,cnt(p)-7);if(ov>1)continue;
 vector<Sub>rs;int fail=-1;bool ok=true;M single=0;for(M p:q.p){auto v=get(p);if(!v.strict){if(fail>=0||v.witness.empty()){ok=false;break;}fail=rs.size();}if(cnt(p)==1)single|=p;rs.push_back(v);}if(!ok)continue;assert(fail>=0);wins++;
 for(auto [p,mid]:rs[fail].witness){bool direct=mid<0;if(!sigs.emplace(single,p,direct).second)continue;cout<<"sig "<<single<<" "<<p<<" "<<direct<<" "<<q.k<<" "<<q.q;for(int j=0;j<rs.size();j++){M g=q.p[j];if(cnt(g)==1)continue;int act=j==fail?mid:rs[j].ia;cout<<" "<<ids[first(g)]<<":";if(act<0)cout<<"pair";else cout<<c.bank[act].k<<":"<<c.bank[act].q;}cout<<"\n";}
 }cout<<"count "<<opening<<" active-middle-partitions "<<wins<<" envelopes "<<sigs.size()<<"\n";
}
