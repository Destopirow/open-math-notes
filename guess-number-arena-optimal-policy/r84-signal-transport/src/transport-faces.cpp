#define main unused_trans
#include "trans.cpp"
#undef main
int main(){init();bank();for(string a:{"162","758"}){auto b=a=="162"?"758":"162";for(int l:{1,2,3}){V g;for(int i:all)if(reply(138,a,i)==l)g.push_back(i);Cell c;c.init0(g,b);
 map<M,int>masks;int ok=0;for(int j=0;j<c.qs.size();j++){auto&q=c.qs[j];if(q.w>2)continue;bool yes=true;M win=0;for(M x:q.p){if(c.pure(x))win|=x;else if(c.best2(x,3^bit(q.w))<0){yes=false;break;}}if(yes){ok++;masks.emplace(win,j);}}
 cout<<"summary "<<a<<" "<<l<<" "<<ok<<" "<<masks.size()<<endl;for(auto [h,j]:masks){bool max=true;for(auto [v,k]:masks)if(h!=v&&!(h&~v)){max=false;break;}if(!max)continue;cout<<"face "<<a<<" "<<l<<" "<<h<<" "<<ct(h)<<" "<<desc(c.qs[j]);for(M v=h;v;v&=v-1)cout<<" "<<g[fst(v)];cout<<"\n";}
 }}}
