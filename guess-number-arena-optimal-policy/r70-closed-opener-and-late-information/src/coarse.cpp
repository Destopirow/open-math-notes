#include "arena.hpp"
// Check the direction that allows an actual 4046 response to simulate a proposed action.
// Fail immediately on the first pair inside one of the eight cells with unequal answers.
struct Co:Board{using Board::Board;
 vector<array<int,10>>rows[8];int ab[8]{0,1,2,10,11,12,20,21};
 void go(){ifstream f("inputs/names.txt");string t;while(f>>t){array<int,10> p;p.fill(-2);for(int j=0;j<t.size();j++)p[t[j]-48]=j;int l=label(130,"4046",p);int k=lower_bound(ab,ab+8,l)-ab;assert(k<8&&ab[k]==l);rows[k].push_back(p);}
 for(int w: {4,5,6}){int N=1;for(int j=0;j<w;j++)N*=10;vector<int> ks;for(int c=1;c<w;c++)ks.push_back(128+c);for(int k:{137,138,139})ks.push_back(k);
 for(int k:ks){long long bins[9]{},bad=0;vector<string>example(9);vector<string>alias;for(int i=0;i<N;i++){string s=to_string(i);s=string(w-s.size(),'0')+s;int v[8];bool ok=true;for(int j=0;j<8&&ok;j++){v[j]=label(k,s,rows[j][0]);for(int h=1;h<rows[j].size();h++)if(label(k,s,rows[j][h])!=v[j]){ok=false;break;}}
 if(!ok){bad++;continue;}sort(v,v+8);int ar=unique(v,v+8)-v;bins[ar]++;if(example[ar].empty())example[ar]=s;if(ar==8&&alias.size()<10)alias.push_back(s);}
 cout<<"physical "<<w<<" "<<k<<" notCoarse "<<bad<<" bins";long long a=bad;for(int r=1;r<=8;r++){a+=bins[r];cout<<" "<<bins[r];}assert(a==N);cout<<" example";for(int r=1;r<=8;r++)cout<<" "<<(example[r].empty()?"-":example[r]);cout<<" aliases";for(auto&q:alias)cout<<" "<<q;cout<<endl;}
 }}};
int main(){Co c(12);c.go();}
