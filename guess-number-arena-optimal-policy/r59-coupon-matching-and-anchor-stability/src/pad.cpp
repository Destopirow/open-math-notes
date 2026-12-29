#define main previous_main
#include "caps/portfolio.cpp"
#undef main
int main(int ac,char**av){for(int v=1;v<ac;v++){ifstream f(av[v]);vector<Tgt>T;string t;while(f>>t)T.emplace_back(t);assert(T.size()==231||T.size()==375);long long checks=0;for(int i=0;i<10000;i++){string q=to_string(i);q=string(4-q.size(),'0')+q;for(int k:{129,130,131,137,138,139}){Q a(k,q),b(k,q+char(k==137?'0':k<137?'3':q.back()));for(auto&t:T){assert(obs(a,t)+(k==137)==obs(b,t));checks++;}}}cout<<T.size()<<" "<<checks<<endl;}}
