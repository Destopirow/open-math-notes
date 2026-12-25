#include <bits/stdc++.h>
using namespace std;
using S=string;using V=vector<int>;
const int W[]={362880,40320,5040,720,120,24,6,2,1,1};
int n;vector<S> C;V w;vector<array<int,100>> edges;
int terminal(const V &x,int b){int mass=0,hi=0;for(int i:x){mass+=w[i];hi=max(hi,w[i]);}return max(0,(b+1)*hi-mass);}
S partition(const S &raw){int lab[256];fill_n(lab,256,-1);int k=0;S a;for(unsigned char v:raw){if(lab[v]<0)lab[v]=k++;a.push_back(char(lab[v]));}return a;}
vector<V> cells(const S &p){vector<V> b;for(int i=0;i<n;i++){unsigned char j=p[i];if((int)b.size()<=j)b.resize(j+1);b[j].push_back(i);}return b;}
int runId[256];void setup(){map<V,int> ids;for(int z=0;z<256;z++){V p;int r=0;for(int j=0;j<=8;j++){if(j<8&&(z>>j&1))r++;else if(r){p.push_back(r);r=0;}}sort(p.begin(),p.end());auto [it,ok]=ids.emplace(p,ids.size());runId[z]=it->second;}}
S rawPart(const S& masks){S a;for(unsigned char z:masks)a.push_back(runId[z]);return partition(a);}
S rawWord(const S &q){S a(n,0);for(int k=0;k<(int)q.size()-1;k++){int e=(q[k]-'0')*10+(q[k+1]-'0');for(int i=0;i<n;i++)a[i]|=edges[i][e]<<k;}return a;}
vector<S> rawHalves(const S &stem,int len,bool left){
 unordered_set<S> unique;S end(len,'0');function<void(int)> rec=[&](int p){if(p==len){S q=left?end+stem.substr(0,1):stem.substr(stem.size()-1)+end;unique.insert(rawWord(q));return;}for(char d='0';d<='9';d++){end[p]=d;rec(p+1);}};rec(0);return vector<S>(unique.begin(),unique.end());
}
S obs(const S&q,int op){S a;for(auto&t:C){int v=0,aa=t.find(q[0]),bb=q.size()==2?int(t.find(q[1])):-1;bool x=aa>=0,y=bb>=0;if(q.size()==1)v=op==0?(t[0]==q[0]):x;else if(op==0)v=2*(t[0]==q[0])+(t.size()>1&&t[1]==q[1]);else if(op==1)v=x+y;else if(op==2)v=x&&y&&aa<bb?2:(x||y);else v=x&&y&&bb==aa+1;a.push_back(v);}return partition(a);}
int main(){ios::sync_with_stdio(false);cin.tie(nullptr);setup();int k,v0,p0,f0,j0,count0;S stem;long long alljoins=0,allparts=0;int good=0;while(cin>>k>>n>>stem>>v0>>p0>>f0>>j0>>count0){
 C.resize(n);w.resize(n);edges.assign(n,{});for(int i=0;i<n;i++){cin>>C[i];w[i]=W[C[i].size()];for(int j=1;j<(int)C[i].size();j++)edges[i][(C[i][j-1]-'0')*10+C[i][j]-'0']=1;}
 auto root=rawWord(stem),pStem=rawPart(root);auto stemCells=cells(pStem);
 unordered_set<S> shortParts;for(char a='0';a<='9';a++){for(int op=0;op<2;op++)shortParts.insert(obs(S(1,a),op));for(char b='0';b<='9';b++)for(int op=0;op<4;op++)shortParts.insert(obs(S{a,b},op));}
 unordered_map<S,int> adapt;long long eval=0,joins=0,equal=0,greater=0,less=0,sw=0;int swmax=0;
 auto follow=[&](const V& cell)->int{S key;for(int x:cell)key.push_back(char(x));auto hit=adapt.find(key);if(hit!=adapt.end())return hit->second;int best=terminal(cell,2),mass=0;for(int x:cell)mass+=w[x];if(best<mass)for(auto& sp:shortParts){int mx[128]={},ss[128]={};for(int x:cell){int q=(unsigned char)sp[x];mx[q]=max(mx[q],w[x]);ss[q]+=w[x];}int z=0;for(int i=0;i<128;i++)if(ss[i])z+=max(0,2*mx[i]-ss[i]);best=max(best,z);eval++;if(best==mass)break;}adapt.emplace(key,best);return best;};
 unordered_set<S> distinct;int bestv=-1,bestp=-1,bestf=-1,bestj=-1;int D=9-stem.size();for(int l=0;l<=D;l++){
 auto L=rawHalves(stem,l,true),R=rawHalves(stem,D-l,false);joins+=(long long)L.size()*R.size();for(auto &a:L)for(auto &b:R){
 S z(n,0);for(int i=0;i<n;i++)z[i]=(unsigned char)a[i]|((unsigned char)root[i]<<l)|((unsigned char)b[i]<<(l+stem.size()-1));
 S p=rawPart(z);if(!distinct.insert(p).second)continue;
 auto B=cells(p);int np=B.size(),ns=stemCells.size(),m[32][32]={},h[32][32]={},J=0,row[32]={},col[32]={};
 for(int i=0;i<n;i++){int a=(unsigned char)p[i],b=(unsigned char)pStem[i];m[a][b]+=w[i];h[a][b]=max(h[a][b],w[i]);}
 for(int i=0;i<np;i++)for(int j=0;j<ns;j++){int z=max(0,2*h[i][j]-m[i][j]);J+=z;row[i]+=z;col[j]+=z;}
 int v=0,pay=0,fw=0;for(int i=0;i<np;i++){int q=max(terminal(B[i],2),row[i]);pay+=q;v+=max(q,follow(B[i]));}for(int j=0;j<ns;j++)fw+=max(terminal(stemCells[j],3),col[j]);
 greater+=pay>fw;equal+=pay==fw;less+=pay<fw;sw+=v>pay;swmax=max(swmax,v-pay);
 bestv=max(bestv,v);bestp=max(bestp,pay);bestf=max(bestf,fw);bestj=max(bestj,J);
 }}
 if(bestv!=v0||bestp!=p0||bestf!=f0||bestj!=j0||(int)distinct.size()!=count0){cerr<<"MISMATCH "<<k<<" "<<bestv<<","<<bestp<<","<<bestf<<","<<bestj<<" "<<distinct.size()<<" vs "<<v0<<","<<p0<<","<<f0<<","<<j0<<" "<<count0<<endl;return 1;}
 cout<<k<<" "<<bestv<<" "<<bestp<<" "<<bestf<<" "<<bestj<<" "<<distinct.size()<<" "<<greater<<" "<<equal<<" "<<less<<" "<<sw<<" "<<swmax<<" "<<joins<<" "<<eval<<"\n";cout.flush();good++;alljoins+=joins;allparts+=distinct.size();
 }cerr<<"PASS "<<good<<" raw joins "<<alljoins<<" partitions "<<allparts<<endl;
}
