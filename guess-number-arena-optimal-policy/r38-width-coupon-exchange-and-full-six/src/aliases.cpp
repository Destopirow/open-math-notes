#include "exact.hpp"
// Group complete fresh physical widths <=5 by equal unlabeled reply fibres.
// For a common partition compute both legal timing commitments and the
// counterfactual right to charge one of the two widths after seeing the answer.
int main(int argc,char**argv){string t;int w,c;while(cin>>t>>w>>c){T.push_back(t);W.push_back(w);col.push_back(c);H+=w==2;}N=T.size();assert(N<=47);int F=stoi(argv[1]),b=stoi(argv[2]),i=stoi(argv[3]),j=stoi(argv[4]);assert(i>=1&&i<j&&j<=5&&(F>>i&1)&&(F>>j&1)&&F<64);init();initcolor();
map<vector<U>,array<int,2>> banks;for(int ki=0;ki<2;ki++)for(int id:bank[ki?j:i]){auto gs=R[id].bins;sort(gs.begin(),gs.end());auto x=banks.emplace(gs,array<int,2>{-1,-1}).first;x->second[ki]=id;}int gaps=0,diff=0,tot=0,dom0=0,dom1=0,eq=0;map<pair<int,U>,pair<int,string>>cache;
auto price=[&](U g,int f)->pair<int,string>{auto key=make_pair(f,g);if(cache.count(key))return cache[key];auto&z=ex[b-1][f][g];int goal=val(rt(b-1,f),g);for(int it=0;z.ub!=z.lb;it++){assert(it<30);solve(g,b-1,f,goal);goal=(z.ub+z.lb+1)/2;}return cache[key]={z.lb,z.p};};
for(auto&[gs,ids]:banks){if(gs.size()==1||ids[0]<0||ids[1]<0)continue;int v[3]={},x=0,y=0;vector<array<int,2>>vals;for(U g:gs){int a=price(g,F^(1<<i)).first,z=price(g,F^(1<<j)).first;v[0]+=a;v[1]+=z;v[2]+=max(a,z);x+=(a>z);y+=(z>a);vals.push_back({a,z});}
++tot;int gap=v[2]-max(v[0],v[1]);gaps+=gap>0;diff+=v[0]!=v[1];if(x&&y){}else if(x)dom0++;else if(y)dom1++;else eq++;
cout<<"A "<<R[ids[0]].k<<" "<<R[ids[0]].q<<" "<<R[ids[1]].k<<" "<<R[ids[1]].q<<" "<<v[0]<<" "<<v[1]<<" "<<v[2]<<" "<<gs.size();for(int h=0;h<(int)gs.size();h++)cout<<" "<<gs[h]<<":"<<vals[h][0]<<":"<<vals[h][1];cout<<"\n";}
cerr<<"SUMMARY "<<tot<<" "<<gaps<<" "<<diff<<" "<<dom0<<" "<<dom1<<" "<<eq<<" "<<cache.size()<<"\n";
for(auto&[key,z]:cache)cout<<"W "<<key.first<<" "<<key.second<<" "<<z.first<<" "<<z.second<<"\n";
}
