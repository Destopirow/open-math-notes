#define main originalmain
#include "cover.cpp"
#undef main
int main(int ac,char**av){int h,y;string t;while(cin>>t>>h>>y){S.push_back(t);wt.push_back(h);Y.push_back(y);}n=S.size();auto V=Y;sort(V.begin(),V.end());V.erase(unique(V.begin(),V.end()),V.end()); for(int z:Y)lab.push_back(lower_bound(V.begin(),V.end(),z)-V.begin());
 vector<int>cuts; ifstream f(av[1]);int gg;while(f>>gg)cuts.push_back(gg); const int K=cuts.size();vector<array<int,2>> minima(K),which(K);bool exact=ac>2;
 for(int q=0;q<1000;q++)for(int k:{129,130,137,138,139}){W w{k,q,{}};for(auto&t:S)w.obs.push_back(obs3(k,q,t));bank.push_back(move(w));}
 for(int s=0;s<100;s++){for(auto&z:minima)z={99999,99999}; vector<int> so(n);for(int i=0;i<n;i++)so[i]=2*(S[i][0]-48==s/10)+(S[i][1]-48==s%10);
 for(auto&w:bank){if(!exact&&(w.k>=137||(w.q/10!=s&&w.q%100!=s&&(w.q/100*10+w.q%10!=s))))continue;
 int a[14][32][4]{};int maxr=0;for(int i=0;i<n;i++){a[lab[i]][w.obs[i]][so[i]]+=wt[i];maxr=max(maxr,int(w.obs[i]));}
 for(int j=0;j<K;j++){if(!minima[j][0]&&!minima[j][1])continue;int b[2][32][4]{}; for(int l=0;l<14;l++){int k=!(cuts[j]>>l&1);if(!minima[j][k])continue;for(int r=0;r<=maxr;r++)for(int o=0;o<4;o++)b[k][r][o]+=a[l][r][o];}for(int k=0;k<2;k++){if(!minima[j][k])continue;int e=0;for(int r=0;r<=maxr;r++){auto z=b[k][r];e+=z[0]+z[1]+z[2]+z[3]-max(max(z[0],z[1]),max(z[2],z[3]));}if(e<minima[j][k])minima[j][k]=e,which[j][k]=w.k*1000+w.q;}}}
 for(int j=0;j<K;j++)cout<<cuts[j]<<" "<<s<<" "<<minima[j][0]+minima[j][1]<<" "<<minima[j][0]<<" "<<which[j][0]<<" "<<minima[j][1]<<" "<<which[j][1]<<"\n";}}
