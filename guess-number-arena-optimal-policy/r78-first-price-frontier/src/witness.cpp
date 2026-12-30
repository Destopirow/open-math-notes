#define main UNUSED_R76_DELETION_MAIN
#include "deletion.cpp"
#undef main
int main(){loadHi();for(int i:all)if(T[i].size()==7)heavy[i/64]|=1ull<<(i%64);ifstream in("work/rough.tsv");int j,F,n,W;B c;while(in>>j>>F>>n>>W>>hex>>c[0]>>c[1]>>c[2]>>dec){string line;getline(in,line);if(j<66||j>70)continue;assert(F==7);int goal=map<int,int>{{66,39},{67,34},{68,30},{69,18},{70,14}}.at(j);Sol ans;
 for(auto&o:hi){int ct[32]{},sharp=mass(c);for(int i:list_ids(c))ct[o.l[i]]++;for(int i:list_ids(c))if(ct[o.l[i]]==1)sharp+=1+(T[i].size()==7);if(sharp<goal)continue;string p=paidFour(c,F,{o.k,o.q});if(!p.empty()){assert(sharp==goal);ans={sharp,p};break;}}
 if(ans.sc<goal){while(true){ans=cheapBest(c,F,{goal-1,""});if(necessary.empty())break;for(auto [b,f]:necessary){auto o=local(b);assert(o.first!=-2);memo3[{b,f}]=o.first<0?Sol{}:Sol{mass(b),node(o)};}}}
 assert(ans.sc==goal&&!ans.tr.empty()&&ans.tr.find('?')==string::npos);ofstream("work/witness-"+to_string(j)+".json")<<ans.tr<<"\n";cout<<j<<" "<<n<<" "<<W<<" score "<<ans.sc<<" "<<ans.tr.substr(0,15)<<endl;}}

