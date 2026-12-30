#include "relaxed.hpp"
struct Close:Oracle{using Oracle::Oracle;
map<tuple<M,int,int>,int> trace;
int tree(M z,int b,int F){
 auto ky=make_tuple(z,b,F);auto it=trace.find(ky);if(it!=trace.end())return it->second;int u=get(z,b,F);if(u==term(z,b))return trace[ky]=-1;
 for(int w=1;w<=9;w++)if(((F&bit(w))?b-1:b-2)*mass(z)==u && b>=((F&bit(w))?1:2)){int sepId=sep(z,w);if(sepId>=0)return trace[ky]=sepId;}
 vector<pair<int,int>> keep;
 for(int w=1;w<=6;w++)if(F&bit(w)){int G=F^bit(w);auto &d=dp(b-1,G);for(int i:by[w]){auto &a=A[i];int ub=0,n=0;for(M cell:a.g)if(M y=cell&z)ub+=d[ix(cnt(y&~heavy),cnt(y&heavy))],n++;if(n>1&&ub>=u)keep.emplace_back(i,ub);}}
 for(auto [i,ub]:keep){auto&a=A[i];int G=F^bit(a.w);auto &d=dp(b-1,G);for(M cell:a.g)if(M y=cell&z){ub+=get(y,b-1,G)-d[ix(cnt(y&~heavy),cnt(y&heavy))];if(ub<u)break;}if(ub==u){bool ok=true;for(M cell:a.g)if(M y=cell&z){if(tree(y,b-1,G)==-2){ok=false;break;}}if(ok)return trace[ky]=i;}}
 return trace[ky]=-2;
}
int written=0;
void emit(ostream&o,M z,int b,int F,int i){if(i<0){assert(i==-1);o<<"null";return;}auto &a=A[i];o<<"["<<a.k<<",\""<<a.word<<"\",[";int nb=b-2+!!(F&bit(a.w)),G=F&~bit(a.w);bool first=true;for(M t:a.g)if(M y=z&t){if(cnt(y)==1)continue;int j=tree(y,nb,G);assert(j!=-2);if(j<0)continue;if(!first)o<<',';first=false;o<<"[\""<<T[lo(y)]<<"\",";emit(o,y,nb,G,j);o<<"]";}o<<"]]";}
void run(int cutoff){build();read6();if(grp==12)for(int w=1;w<=6;w++)for(int i:by[w])assert(A[i].g.size()<=17);init();prep(2);int F=55,peak=0;map<pair<int,int>,int>budget;
 for(int w:{1,2,3,5,6}){int G=F^bit(w);auto &d=dp(5,G);vector<pair<int,int>>sur;int p=0,last=0;
 for(int i:by[w]){int u=0;for(M z:A[i].g)u+=d[ix(cnt(z&~heavy),cnt(z&heavy))];p=max(p,u);if(u>=cutoff)sur.emplace_back(-u,i);else last=max(last,u);}sort(sur.begin(),sur.end()); int guard=0,deep=0,hits=0,best=last;
 for(auto[neg,i]:sur){auto&a=A[i];int up=0;for(M z:a.g)up+=jsharp(z,5,G);if(up<cutoff){best=max(best,up);guard++;continue;}
 deep++;
 int v=0;for(M z:a.g)v+=get(z,5,G);assert(v<=up);best=max(best,v);
 if(v>=cutoff){hits++;bool ok=true;for(M z:a.g)if(tree(z,5,G)==-2){ok=false;break;}
 cout<<"H "<<grp<<" "<<w<<" "<<a.k<<" "<<a.word<<" "<<v<<" "<<ok;if(ok){cout<<" ";emit(cout,all,6,F,i);}cout<<endl;}
 }cout<<"G "<<grp<<" "<<w<<" classes "<<by[w].size()<<" basicMax "<<p<<" survivors "<<sur.size()<<" guard "<<guard<<" deep "<<deep<<" hits "<<hits<<" upper "<<best<<endl;peak=max(peak,best);
 }cerr<<"FIN "<<grp<<" "<<peak<<endl;
}
};
