#include "bank.hpp"
struct Face:D{
 using D::D;int u;using Vec=vector<pair<M,int>>;map<pair<M,int>,Vec>memo;map<pair<M,M>,pair<int,vector<int>>>pol;
 int price(M z){return mass(z)+!!(z&(1u<<u));}
 const Vec&opt(M g,int f){auto[it,nw]=memo.try_emplace({g,f});if(!nw)return it->second;auto&v=it->second;int best=-1;map<M,int>m;for(int w=1;w<=9;w++)if(f&bit(w))for(int j:by[w]){M win=0;for(M r:a[j].rows){auto t=g&r;if(pc(t)==1)win|=t;}int s=price(win);if(s>best)m.clear(),best=s;if(s==best)m.try_emplace(win,j);if(win==g)goto done;}done: for(auto[k,j]:m)v.push_back({k,j});return v;}
 void run(){assert(T.size()==19);u=find(T.begin(),T.end(),"046258317")-T.begin();assert(u<T.size());build();int tied=0,mx=0;for(int w=1;w<=9;w++)if(F&bit(w))for(int j:by[w]){auto&q=a[j];M two=0;vector<const Vec*>g;int v=0;for(M r:q.rows){if(pc(r)==1){two|=r;v+=2*price(r);}else{const Vec&x=opt(r,F&~bit(w));g.push_back(&x);v+=price(x[0].first);}}mx=max(mx,v);assert(v<=19);if(v!=19)continue;tied++;vector<int>seq;auto dfs=[&](auto&&self,int k,M one)->void{if(k==g.size()){pol.try_emplace({two,one},j,seq);return;}for(auto[m,i]:*g[k]){seq.push_back(i);self(self,k+1,one|m);seq.pop_back();}};dfs(dfs,0,0);}
 cerr<<"cheapMax "<<mx<<" tightFirstShapes "<<tied<<" distinctPureProfiles "<<pol.size()<<endl;
 for(auto&[mask,trace]:pol){auto[two,one]=mask;auto[j,idx]=trace;auto&q=a[j];string s="["+to_string(q.k)+",\""+q.q+"\",[";bool sep=false;int k=0;for(M r:q.rows)if(pc(r)>1){auto&h=a[idx[k++]];string sub="["+to_string(h.k)+",\""+h.q+"\",[";bool sep2=false;int ff=F&~bit(q.w)&~bit(h.w);for(M t:h.rows){auto v=t&r;if(pc(v)>1&&2*(1+!!(v&heavy))>mass(v)){assert(ff);if(sep2)sub+=",";sep2=true;sub+="[\""+T[lo(v)]+"\",[137,\""+string(1+lo(ff),'0')+"\",[]]]";}}sub+="]]";if(sep)s+=",";sep=true;s+="[\""+T[lo(r)]+"\","+sub+"]";}s+="]]";cout<<two<<" "<<one<<" "<<s<<"\n";}
 }
};int main(){Face s(6);s.run();}
