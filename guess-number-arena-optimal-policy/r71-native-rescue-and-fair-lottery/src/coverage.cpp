#define R71_LIB
#include "rescue.cpp"
struct S:D{
 M must=0;bool signedfirst=false;
 using D::D;struct R{int e,i;};map<tuple<M,int,int>,R>mem;
 // 64 is larger than the maximum total score, so ordering is (positive count, then weighted payoff).
 R get(M z,int b,int f){if(pc(z)==1)return {b?(signedfirst?64*b*mass(z)+1:64+b*mass(z)):(z&must?-100000:0),-1};if(b<=1)return {z&must?-100000:0,-1};auto key=make_tuple(z,b,f);if(auto it=mem.find(key);it!=mem.end())return it->second;R best{z&must?-100000:0,-1};for(int w=1;w<=9;w++){int bb=b-2+!!(f&bit(w));if(bb<=0)continue;for(int i:by[w]){int v=0,h=0;for(M r:a[i].rows)if(M u=r&z){h++;auto e=get(u,bb,f&~bit(w)).e;if(e<0){v=-100000;break;}v+=e;}if(h>1&&v>best.e)best={v,i};}}
 return mem[key]=best;}
 string tree(M z,int b,int f){auto x=get(z,b,f);if(x.i<0){if(pc(z)==1||!b||((b+1)*(1+!!(z&heavy))<=mass(z)))return "null";
 // Force zero at a one-coin non-singleton when the canonical immediate guess would carry a loss.
 assert(b==1&&f);int w=1+lo(f);return "[137,\""+string(w,'0')+"\",[]]";}
 auto&q=a[x.i];int bb=b-2+!!(f&bit(q.w));string s="["+to_string(q.k)+",\""+q.q+"\",[";bool sep=false;for(M r:q.rows)if(M u=r&z){string t=tree(u,bb,f&~bit(q.w));if(t!="null"){if(sep)s+=",";sep=true;s+="[\""+T[lo(u)]+"\","+t+"]";}}return s+"]]";}
};
#ifndef COVER_LIB
int main(){S s(4);s.build();auto x=s.get(s.all,s.B,s.F);cout<<x.e/64<<" "<<x.e%64<<" "<<s.tree(s.all,s.B,s.F)<<endl; // Fresh-root maximum separately, fully enumerated; cost-2 with one coin left resolves only singletons.
 int best=0;for(int w=1;w<=9;w++)if(s.F&bit(w))for(int i:s.by[w]){int v=0;for(M r:s.a[i].rows)v+=s.get(r,2,s.F&~bit(w)).e;best=max(v,best);}cout<<"fresh "<<best/64<<" "<<best%64<<endl;}

#endif
