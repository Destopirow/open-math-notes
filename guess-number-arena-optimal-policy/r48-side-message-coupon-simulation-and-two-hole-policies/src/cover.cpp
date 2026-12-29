#include <bits/stdc++.h>
using namespace std;
// All width-three physical questions (leading zeroes included). Output any maximal jointly decodable union.
struct W{int k,q;vector<unsigned char>obs;};int labelsN,n,full;vector<int>lab,wt,Y;vector<string>S;vector<W> bank;
int obs3(int k,int q,const string&t){int ds[3]{q/100,q/10%10,q%10};if(k==137){int v=0;for(int d:ds)v+=t.find('0'+d)!=string::npos;return v;}
 if(k==138){int tail[3],l=0;for(int d:ds){size_t p=t.find('0'+d);if(p==string::npos)continue;int i=lower_bound(tail,tail+l,int(p))-tail;tail[i]=p;l=max(l,i+1);}return l;}
 if(k==139){char a='0'+ds[0],b='0'+ds[1],c='0'+ds[2];return (t.find(string({a,b,c}))!=string::npos)*10+(t.find(string({a,b}))!=string::npos)+(t.find(string({b,c}))!=string::npos);}
 int a=0,b=0;for(int i=0;i<3;i++)if(i<(int)t.size()&&ds[i]==t[i]-48){if(i<k-128)a++;else b++;}return 10*a+b;}
int main(){int h,y;string t;while(cin>>t>>h>>y){S.push_back(t);wt.push_back(h);Y.push_back(y);}n=S.size();auto vals=Y;sort(vals.begin(),vals.end());vals.erase(unique(vals.begin(),vals.end()),vals.end());labelsN=vals.size();assert(labelsN==14);full=(1<<labelsN)-1;cout<<"labels";for(auto v:vals)cout<<" "<<v;cout<<"\n";
 for(int z:Y)lab.push_back(lower_bound(vals.begin(),vals.end(),z)-vals.begin());
 for(int q=0;q<1000;q++)for(int k:{129,130,137,138,139}){W w{k,q,{}};for(auto&t:S)w.obs.push_back(obs3(k,q,t));bank.push_back(move(w));}
 // source code = first equality times two plus second equality. Arrays by source word, side-message mask.
 vector<vector<short>> good(100,vector<short>(full+1,-1)); vector<int> common(full+1,1);
 for(int s=0;s<100;s++){auto &found=good[s];vector<unsigned char> src;for(auto&t:S)src.push_back(2*(t[0]-48==s/10)+(t[1]-48==s%10));int minerr=INT_MAX,winner=-1,eq=0;
 for(int j=0;j<(int)bank.size();j++){auto &w=bank[j];int at[32][4]{},weights[32][4]{},haz[14]{};for(int i=0;i<n;i++){int r=w.obs[i],o=src[i];at[r][o]|=1<<lab[i];weights[r][o]+=wt[i];}
 int err=0;for(int r=0;r<32;r++){auto a=at[r];err+=accumulate(weights[r],weights[r]+4,0)-*max_element(weights[r],weights[r]+4);for(int k=0;k<4;k++){int bad=a[(k+1)%4]|a[(k+2)%4]|a[(k+3)%4];for(int m=a[k];m;m&=m-1)haz[__builtin_ctz(m)]|=bad;}}
 if(err<minerr)minerr=err,winner=j,eq=1;else eq+=err==minerr;
 int can=full;for(int i=0;i<14;i++)if(haz[i]>>i&1)can^=1<<i;
 // Enumerate maximal compatible label cliques; all submasks filled in one SOS pass later.
 int adj[14];for(int i=0;i<14;i++)adj[i]=can&~haz[i]&~(1<<i);
 auto bk=[&](auto&&self,int R,int P,int X)->void{if(!(P|X)){if(found[R]<0)found[R]=j;return;}
 int pivot=__builtin_ctz(P|X), test=P&~adj[pivot];while(test){int z=test&-test;test^=z;int i=__builtin_ctz(z);self(self,R|z,P&adj[i],X&adj[i]);P^=z;X|=z;}};
 bk(bk,0,can,0);}
 for(int i=0;i<labelsN;i++)for(int m=full;m>=0;m--)if(found[m]<0&&(m>>i&1)==0)found[m]=found[m|1<<i];
 int ng=0;for(int m=0;m<=full;m++){ng+=found[m]>=0;common[m]&=(found[m]>=0);}cout<<"source "<<s<<" error "<<minerr<<" best "<<bank[winner].k<<" "<<bank[winner].q<<" ties "<<eq<<" good "<<ng<<"\n";
 }
 // Feasible unions ordered by mask; unlabelled partitions counted once by always covering first bit.
 vector<int>d(full+1,20),best(full+1);vector<unsigned long long>cnt(full+1);d[0]=0;cnt[0]=1;
 for(int m=1;m<=full;m++){int bit=m&-m;for(int g=m;g;g=(g-1)&m)if((g&bit)&&common[g]){int c=1+d[m^g];if(c<d[m])d[m]=c,cnt[m]=0,best[m]=g;if(c==d[m])cnt[m]+=cnt[m^g];}}
 cout<<"cover "<<d[full]<<" partitions "<<cnt[full]<<" feasible "<<count(common.begin(),common.end(),1)<<"\n";
 // For every impossible mask store one source, a verifier can recompute impossibility by all 5000 spellings.
 for(int g=1;g<=full;g++)if(common[g]){bool max=true;for(int k=0;k<14;k++)if(!(g>>k&1)&&common[g|(1<<k)])max=false;if(max){cout<<"maximal "<<g<<"\n";cout<<"map "<<g;for(int s=0;s<100;s++){int j=good[s][g];cout<<" "<<bank[j].k<<":"<<bank[j].q;}cout<<"\n";}}
 for(int m=full;m;){int g=best[m];cout<<"block "<<g;for(int s=0;s<100;s++){int j=good[s][g];cout<<" "<<bank[j].k<<":"<<bank[j].q;}cout<<"\n";m^=g;}return 0;
}
