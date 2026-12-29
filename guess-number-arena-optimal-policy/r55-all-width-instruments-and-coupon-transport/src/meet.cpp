#include "pool.hpp"
#include "guard.hpp"
struct Action{int p;vector<int> masks;};
struct Sol{int val,p;};
int main(int ac,char**av){ifstream in(av[1]);ofstream out(av[2]);string line;int nodes=0,wins=0;while(getline(in,line)){
 istringstream is(line);int id,b,M,inc;is>>id>>b>>M>>inc;vector<string>X;string t;while(is>>t)X.push_back(t);int n=X.size(),N=1<<n;array<int,4096>W{},H{};for(int z=1;z<N;z++){int bit=__builtin_ctz((unsigned)z),u=z&(z-1),w=X[bit].size()==7?2:1;W[z]=W[u]+w;H[z]=max(H[u],w);}
 auto hold=[&](int z,int b){return max(0,(b+1)*H[z]-W[z]);};vector<P>P=bank(X);if(ac>3)multip(P,X);vector<Action>A;
 for(int i=0;i<(int)P.size();i++){auto&p=P[i];vector<int>m(p.ar);for(int j=0;j<n;j++)m[(unsigned char)p.lab[j]]|=1<<j;A.push_back({i,m});}
 int best=inc,first=-1;vector<int>next;
 for(int w=1;w<=(ac>3?9:7);w++){int bb=b-1-((M>>w)&1),mm=M|1<<w;if(bb<=0||bb*W[N-1]<=best)continue;vector<Sol>mem(N,{-1,-1});
 auto one=[&](int z){auto&v=mem[z];if(v.val>=0)return v;v={hold(z,bb),-1};int ub=max(v.val,(bb-1)*W[z]);if(v.val==ub)return v;
 for(auto&a:A){auto &q=P[a.p].q;int cc=bb-1-((mm>>q.w.size())&1);if(cc<=0||cc*W[z]<=v.val)continue;int val=0;for(int g:a.masks)val+=hold(z&g,cc);if(val>v.val){v={val,a.p};if(val==ub)break;}}return v;};
 for(auto&a:A){if(int(P[a.p].q.w.size())!=w)continue;int bound=0;for(int g:a.masks)bound+=max(hold(g,bb),(bb-1)*W[g]);if(bound<=best)continue;
 int v=0;vector<int>nxt;for(int g:a.masks){auto s=one(g);v+=s.val;nxt.push_back(s.p);}if(v>best){best=v;first=a.p;next=nxt;}
 }}
 nodes++;if(first<0)continue;wins++;auto emit=[&](int p){auto q=P[p].q;out<<"["<<(q.k<10?128+q.k:q.k+127)<<",\""<<q.w<<"\",[";};out<<id<<"\t"<<best<<"\t";emit(first);bool comma=false;
 for(int j=0;j<(int)next.size();j++)if(next[j]>=0){int bit=__builtin_ctz((unsigned)A[first].masks[j]);if(comma)out<<",";comma=true;out<<"[\""<<X[bit]<<"\",";emit(next[j]);out<<"]]]";}out<<"]]\n";
 }cout<<nodes<<" nodes searched; "<<wins<<" local two-read improvements.\n";}
