#include "bank.hpp"
// b=3 or less. Last paid read at two coins cannot pay positively.
// At the three-coin parent an unrestricted paid first returns at most mass(C).
struct DP:D{
 using D::D;bool safe;map<tuple<M,int,int>,pair<int,int>>memo;
 int terminal(M z,int b){if(pc(z)==1)return b*mass(z);return safe?0:max(0,(b+1)*(1+!!(z&heavy))-mass(z));}
 pair<int,int> go(M z,int b,int f){
 if(pc(z)==1||b<=1)return {terminal(z,b),-1};
 auto key=make_tuple(z,b,f);if(auto it=memo.find(key);it!=memo.end())return it->second;
 int best=terminal(z,b),I=-1,ub=max(best,(b-1)*mass(z));
 for(int w=1;w<=9&&best<ub;w++)if(f&bit(w))for(int i:by[w]){int s=0,h=0;for(M r:a[i].rows)if(M v=r&z){s+=go(v,b-1,f&~bit(w)).first;h++;}if(h>=2&&s>best){best=s;I=i;if(best==ub)break;}}
 return memo[key]={best,I};}
 string tree(M z,int b,int f){int i=go(z,b,f).second;if(i<0){
 if(safe&&pc(z)>1&&(b+1)*(1+!!(z&heavy))>mass(z)){assert(b==1&&f);return "[137,\""+string(1+lo(f),'0')+"\",[]]";}
 return "null";}auto&q=a[i];string s="["+to_string(q.k)+",\""+q.q+"\",[";bool sep=false;for(M r:q.rows)if(M v=r&z){auto t=tree(v,b-1,f&~bit(q.w));if(t!="null"){if(sep)s+=",";sep=true;s+="[\""+T[lo(v)]+"\","+t+"]";}}return s+"]]";}
};
int main(){for(int id=0;id<18;id++){DP s(id);s.build();for(int safe:{0,1}){s.safe=safe;s.memo.clear();auto [v,i]=s.go(s.all,3,s.F);int up=s.n==1?v:max(v,s.mass(s.all));cout<<id<<" "<<safe<<" "<<v<<" "<<up<<" "<<s.tree(s.all,3,s.F)<<endl;}}}
