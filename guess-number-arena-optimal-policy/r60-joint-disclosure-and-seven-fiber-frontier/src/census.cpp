#define main inherited_main
#include "base.cpp"
#undef main
int main(int ac,char**av){ifstream f(av[1]);vector<Tgt>T;string s;while(f>>s)T.emplace_back(s);assert(T.size()==375);
 map<int,vector<int>>ref;for(int i=0;i<375;i++)ref[obs(Q(130,"4860"),T[i])].push_back(i);vector<vector<int>>anc;vector<int>tail=ref[0];tail.insert(tail.end(),ref[10].begin(),ref[10].end());for(auto&[y,C]:ref)if(y!=0&&y!=10)anc.push_back(C);assert(tail.size()==101&&anc.size()==7);
 for(int w=1;w<=5;w++){map<int,int> tried,passed;string q(w,'0');function<void(int)>go=[&](int p){if(p<w){for(char d='0';d<='9';d++){q[p]=d;go(p+1);}return;}for(int k=128+(w!=1);k<=139;k++){if(k<137&&k>=128+w)continue;tried[k]++;Q a(k,q);set<int>labels;bool ok=true;for(const auto&C:anc){int y=obs(a,T[C[0]]);if(!labels.insert(y).second){ok=false;break;}for(auto i:C)if(obs(a,T[i])!=y){ok=false;break;}if(!ok)break;}if(!ok)continue;map<int,vector<int>>g;for(auto i:tail){int y=obs(a,T[i]);if(labels.count(y)){ok=false;break;}g[y].push_back(i);}if(ok){passed[k]++;cout<<w<<" "<<k<<" "<<q<<" "<<g.size();for(auto&[y,z]:g)cout<<" "<<y<<":"<<z.size();cout<<endl;}}};go(0);for(auto&[k,n]:tried)cerr<<w<<" "<<k<<" "<<n<<" "<<passed[k]<<endl;}}
