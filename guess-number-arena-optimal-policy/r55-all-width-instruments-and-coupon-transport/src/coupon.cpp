#include "pool.hpp"
void solve(int g,const vector<string>&X,ofstream&out){auto A=bank(X);int m=0;for(auto t:X)m+=t.size()==7?2:1;
 map<pair<int,V>,int>cache;int best=-1;V next;int tmax=A.front().ar;for(auto&p:A)tmax=max(tmax,p.ar);
 for(int i=0;i<(int)A.size()&&A[i].ones>0;i++){
  auto&p=A[i];vector<V>groups(p.ar);for(int j=0;j<(int)X.size();j++)groups[(unsigned char)p.lab[j]].push_back(j);
  V order(p.ar),W(p.ar,-1);iota(order.begin(),order.end(),0);stable_sort(order.begin(),order.end(),[&](int a,int b){return groups[a].size()>groups[b].size();});bool ok=true;
  for(int j:order){auto&v=groups[j];if(v.size()==1)continue;if((int)v.size()>tmax){ok=false;break;}auto h=make_pair(int(p.q.w.size()),v);auto it=cache.find(h);if(it==cache.end()){
    int a=-1;for(int z=0;z<int(A.size());z++)if(A[z].q.w.size()!=p.q.w.size()&&A[z].ar>=(int)v.size()){char f[128]{};bool y=true;for(int x:v)if(f[(unsigned char)A[z].lab[x]]++){y=false;break;}if(y){a=z;break;}}
    it=cache.emplace(h,a).first;}if((W[j]=it->second)<0){ok=false;break;}
  }if(ok){best=i;next=W;break;}
 }
 cout<<"reply "<<g<<" names "<<X.size()<<" mass "<<m<<" width-labelled partitions "<<A.size()<<" max-arity "<<tmax<<" ";
 if(best<0){cout<<"no strict two-step witness\n";return;}
 auto&p=A[best];cout<<"one-read singleton mass "<<p.ones<<" lower "<<6*m+p.ones<<" padded upper "<<6*m<<" gap "<<p.ones<<"\n";
 out<<g<<"\t-\t"<<p.q.k<<"\t"<<p.q.w<<"\n";for(int j=0;j<p.ar;j++)if(next[j]>=0){int x=p.lab.find(char(j));auto a=A[next[j]].q;out<<g<<"\t"<<X[x]<<"\t"<<a.k<<"\t"<<a.w<<"\n";}
}
int main(int ac,char**av){map<int,vector<string>>B;for(string t:vector<string>{"012345678","0345681","0345682","0345689"}){sort(t.begin(),t.end());do{B[obs({4,ac>2?av[2]:"80655437"},t)].push_back(t);}while(next_permutation(t.begin(),t.end()));}
 ofstream out(av[1]);out<<"reply\tfirst-child-representative\tmode\tquestion\n";for(auto [g,X]:B)if(X.size()<=73)solve(g,X,out);
}
