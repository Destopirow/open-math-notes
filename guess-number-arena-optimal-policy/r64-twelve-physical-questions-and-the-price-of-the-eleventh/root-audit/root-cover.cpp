#include <bits/stdc++.h>
using namespace std;
int main(int argc,char**argv){
 for(int h=1;h<=4;h++){
 int k=atoi(argv[h]);int a= (k==9110||k==9122)?3:4, n=a+15;
 vector<uint16_t>A(8765440),B(A.size()),C(A.size());
 for(auto [ptr,f]:initializer_list<pair<vector<uint16_t>*,string>>{{&A,"work/covA11."+to_string(k)+".bin"},{&B,"work/covA12.85214.bin"},{&C,"work/covA13.51447.bin"}}){
 ifstream x(f,ios::binary);x.read((char*)ptr->data(),ptr->size()*2); assert(x&&x.peek()==EOF);}
 set<int> masks; for(size_t i=0;i<A.size();i++){assert(A[i]<(1<<a)&&B[i]<512&&C[i]<64);int m=A[i]|(B[i]<<a)|(C[i]<<(a+9));if(m)masks.insert(m);}
 vector<int> m;for(auto x:masks){bool dominated=false; for(auto y:masks)if(x!=y&&(x|y)==y){dominated=true;break;}if(!dominated)m.push_back(x);}
 int full=(1<<n)-1; vector<int>dist(1<<n,-1);dist[0]=0;queue<int>q;q.push(0);
 while(!q.empty()){auto x=q.front();q.pop();if(x==full)break;for(auto y:m){int z=x|y;if(dist[z]<0){dist[z]=dist[x]+1;q.push(z);}}}
 assert(dist[full]==12);cout<<k<<": "<<masks.size()<<" "<<m.size()<<" min "<<dist[full]<<"\n";
 }
}
