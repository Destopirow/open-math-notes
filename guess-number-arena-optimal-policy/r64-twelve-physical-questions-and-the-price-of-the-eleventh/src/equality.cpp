#include "eval.hpp"
int main(int ac,char**av){load(av[1]);ifstream ff(av[2]);int goal=atoi(av[3]);string typ,line;while(getline(ff,line)){istringstream is(line);int i,k,u,f;string q;if(!(is>>typ>>i>>k>>q>>u>>f)||typ!="F"||u!=goal)continue;
 auto&R=a[i];cout<<"ROOT "<<i<<" "<<k<<" "<<q<<" "<<f<<"\n";int F=126^(1<<R.w);for(auto s:R.g){if(pop(s)==1){cout<<"ONE "<<s<<"\n";continue;}
 int best=-1,eq=0,first=-1;vector<int> wit;int total=0;
 for(auto&z:a)if(F>>z.w&1)best=max(best,singles(z,s));
 for(int j=0;j<(int)a.size();j++){auto&z=a[j];if(!(F>>z.w&1)||singles(z,s)!=best)continue;total++;bool ok=true;vector<int> w;for(M g:z.g){M t=g&s;if(pop(t)<=1)continue;int id=-1;for(int h=0;h<(int)a.size();h++){auto&h0=a[h];if(!(F>>h0.w&1)||z.w==h0.w)continue;if(singles(h0,t)==mass(t)){id=h;break;}}if(id<0){ok=false;break;}w.push_back(id);}if(ok){eq++;if(first==-1){first=j;wit=move(w);}}}
 cout<<"CELL "<<s<<" "<<pop(s)<<" "<<mass(s)<<" "<<best<<" "<<total<<" "<<eq<<" ";if(first<0)cout<<"-";else{auto&z=a[first];cout<<z.k<<":"<<word(z);int j=0;for(M g:z.g){M t=s&g;if(pop(t)<=1)continue;auto&z3=a[wit[j++]];cout<<" "<<t<<":"<<z3.k<<":"<<word(z3);} }cout<<"\n";}
 }}
