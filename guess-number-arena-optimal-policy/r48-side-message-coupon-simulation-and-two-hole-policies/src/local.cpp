#define R46_GATE_LIB
#include "gate.cpp"
int main(int ac,char**av){init();load(av[1]);int b=atoi(av[2]),mask=atoi(av[3]),floor=atoi(av[4]);
 for(int w=1;w<=6;w++)for(auto&a:bank[w])rk[w]=max(rk[w],a.n);
 vector<T>v;int count=0;for(int w=1;w<=6;w++)if(mask>>w&1)for(auto&a:bank[w]){int l,h=proj(a,ALL,mask^(1<<w),b-1,l,true);if(h>=floor)v.push_back({h,l,&a});count++;}
 sort(v.begin(),v.end(),[](auto&a,auto&b){return tie(a.cap,a.l)>tie(b.cap,b.l);});
 int best=max(floor,stop(ALL,b)),ub=best,cnt=0;string out="null";
 for(auto&e:v){if(e.cap<best)break;auto&a=*e.a;int h=e.cap,l=0,F=mask^(1<<a.w);auto g=vector<M>(a.g.begin(),a.g.begin()+a.n);
 sort(g.begin(),g.end(),[](M x,M y){return pc(x)>pc(y);});
 for(auto z:g){auto c=solve(z,b-1,F);h+=c.h-cap2(z,b-1,F);l+=c.l;if(h<best)break;}
 if(h>=best){ub=max(ub,h);if(l>=best&&(out=="null"||l>best)){best=l;string p=show(a)+",[";bool fst=true;for(auto z:g){auto sub=plan(z,b-1,F);if(sub!="null"){if(!fst)p+=",";fst=false;p+="[\""+t[__builtin_ctzll(z)]+"\","+sub+"]";}}out=p+"]]";}}cnt++;}
 int sm5=0;for(auto&a:bank[(mask==94)?5:6]){int s=0;for(int j=0;j<a.n;j++)if(pc(a.g[j])==1)s+=W(a.g[j]);sm5=max(sm5,s);}cout<<best<<" "<<ub<<" "<<count<<" "<<cnt<<" "<<sm5<<" "<<out<<endl;}
