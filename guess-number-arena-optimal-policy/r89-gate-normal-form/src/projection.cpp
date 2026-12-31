#define main inherited_unused
#include "screen.cpp"
#undef main
int main(){read0();vector<int>H;for(int i=0;i<D.size();i++)if(D[i].site==1)H.push_back(i);assert(H.size()==129);int miss=-1,shared=-1;for(int d=0;d<10;d++){if(miss<0&&all_of(H.begin(),H.end(),[&](int i){return D[i].p[d]!=4;}))miss=d;if(shared<0&&all_of(H.begin(),H.end(),[&](int i){return D[i].p[d]>=0;}))shared=d;}assert(miss>=0&&shared>=0);int n=0;
for(int x=0;x<10000;x++){string v=to_string(x);v=string(4-v.size(),'0')+v;for(int k:{129,130,131,137,138,139}){string z=v+char(k<137?'0'+miss:k==137?'0'+shared:v.back());for(int i:H)assert(lab(k,z,D[i])==lab(k,v,D[i])+(k==137));n++;}}
cout<<H.size()<<" H names; "<<n<<" width-four literals match padded width-five; GREEN miss "<<miss<<" Y present "<<shared<<" L/RED last repeated"<<endl;}
