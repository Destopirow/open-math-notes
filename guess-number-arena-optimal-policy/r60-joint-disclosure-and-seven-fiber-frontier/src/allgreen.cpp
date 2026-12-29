// Second enumeration: distinguish by prefix scores plus the target's exact unread suffix.
// Natural digit order; no cross-pair constraints, greedy position ordering, or shared implementation.
#include<bits/stdc++.h>
using namespace std;
int main(int ac,char**av){ifstream f(av[1]);ofstream o(av[2]);string ad,q,t;int b,M,V,k,n;while(f>>ad>>b>>M>>V>>k>>q>>n){vector<string>T(n);vector<int>old(n);set<int>ar;for(int i=0;i<n;i++){f>>T[i];int y=0;for(int j=0;j<(int)q.size();j++)if(j<(int)T[i].size()&&T[i][j]==q[j])y+=j<k-128?10:1;old[i]=y==10?0:y;ar.insert(y);}
 for(int w=1;w<=9;w++){vector<vector<int>>suffix(w+1,vector<int>(n));unsigned char digit[512][9];vector<vector<pair<int,int>>>cols(w);for(int i=0;i<n;i++)for(int j=0;j<w;j++)digit[i][j]=j<(int)T[i].size()?T[i][j]-48:10;
 for(int j=w-1;j>=0;j--){map<pair<int,int>,int>tab;int num[10]{};for(int i=0;i<n;i++){auto p=make_pair((int)digit[i][j],suffix[j+1][i]);suffix[j][i]=tab.emplace(p,tab.size()).first->second;if(digit[i][j]<10)num[digit[i][j]]++;}int zeros=0,last=0;for(int d=0;d<10;d++)if(num[d])cols[j].push_back({d,1});else{zeros++;last=d;}if(zeros)cols[j].push_back({last,zeros});}
 for(int cut=w==1?0:1;cut<w;cut++){long long eq=0,fi=0,vis=0;unsigned char score[10][512]{};vector<int>seen((n+1)*100,-1),owner((n+1)*100);int tick=0;int raw[10]{};
 function<void(int,int)>go=[&](int j,int mult){for(auto[d,m]:cols[j]){raw[j]=d;++tick;++vis;int arity=0;bool ok=true;for(int i=0;i<n;i++){int z=score[j][i]+((digit[i][j]==d)?(j<cut?10:1):0);score[j+1][i]=z;int key=suffix[j+1][i]*100+z;if(seen[key]!=tick){seen[key]=tick;owner[key]=old[i];arity++;}else if(owner[key]!=old[i]){ok=false;break;}}
 if(!ok)continue;if(j+1==w){bool oka=true;int lab[100];fill(lab,lab+100,-1);for(int t=0;t<n;t++)if(old[t]!=0){int y=score[j+1][t];if(lab[old[t]]>=0&&lab[old[t]]!=y){oka=false;break;}lab[old[t]]=y;}if(oka){if(arity==(int)ar.size())eq+=mult*m;else fi+=mult*m;string word;for(int q=0;q<w;q++)word+=48+raw[q];cout<<w<<" "<<128+cut<<" "<<word<<" "<<mult*m<<" "<<arity<<endl;}}else go(j+1,mult*m);}};go(0,1);o<<ad<<" "<<w<<" "<<cut<<" "<<eq<<" "<<fi<<" "<<vis<<endl;}
 }}}
