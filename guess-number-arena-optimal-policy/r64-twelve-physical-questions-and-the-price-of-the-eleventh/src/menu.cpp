#include "eval.hpp"
map<M,int> sd;int separated(M t){auto it=sd.find(t);if(it!=sd.end())return it->second;int b=0;for(auto&z:a)if(!(b>>z.w&1)&&mass(t)==singles(z,t))b|=1<<z.w;return sd[t]=b;}
struct Vc{int i,cell;vector<int> req;};
int main(int ac,char**av){load(av[1]);ifstream f(av[2]);string ln;vector<int> cand;while(getline(f,ln)){istringstream is(ln);string c;int id;if(is>>c>>id&&c=="ROOT")cand.push_back(id);}
 for(int i:cand){auto&q=a[i];int F=126^(1<<q.w);vector<M>g;for(M s:q.g)if(pop(s)>1)g.push_back(s);int m=g.size(),all=(1<<m)-1;
 vector<int>maxs(m);for(int j=0;j<m;j++)for(auto&z:a)if(z.w!=q.w)maxs[j]=max(maxs[j],singles(z,g[j]));assert(*min_element(maxs.begin(),maxs.end())>0);
 vector<Vc> bank;for(int h=0;h<a.size();h++){auto&z=a[h];if(z.w==q.w)continue;for(int j=0;j<m;j++){if(singles(z,g[j])!=maxs[j])continue;Vc c{h,j,{}};bool ok=true;for(auto v:z.g){M t=v&g[j];if(pop(t)<=1)continue;int d=separated(t)&F&~(1<<z.w);if(!d){ok=false;break;}c.req.push_back(d);}if(ok)bank.push_back(move(c));}}
 for(int p=0;p<64;p++){int mask=p<<1;if(!(mask&(1<<q.w)))continue;unordered_map<int,int> cover;for(auto&c:bank){if(!(mask>>a[c.i].w&1))continue;bool ok=true;for(int d:c.req)if(!(d&mask)){ok=false;break;}if(ok)cover[c.i]|=1<<c.cell;}
 if(mask==126&&ac>3){ofstream x(string(av[3])+"."+to_string(i));for(auto [k,v]:map<int,int>(cover.begin(),cover.end()))x<<k<<" "<<v<<"\n";}
 vector<int>wit(1<<m,-1);for(auto[id,d]:cover)if(wit[d]<0||id<wit[d])wit[d]=id;
 vector<int>num(1<<m,100),via(1<<m,-1),pr(1<<m,-1);num[0]=0;for(int v=0;v<=all;v++)if(num[v]<100)for(int d=1;d<=all;d++)if(wit[d]>=0&&num[v]+1<num[v|d]){num[v|d]=num[v]+1;via[v|d]=wit[d];pr[v|d]=v;}
 if(num[all]==100)continue;cout<<"M "<<i<<" "<<q.k<<" "<<word(q)<<" "<<mask<<" "<<num[all]<<" "<<m<<" "<<cover.size();for(int v=all;v;v=pr[v]){auto&z=a[via[v]];cout<<" "<<z.k<<":"<<word(z)<<":"<<cover[via[v]];}cout<<endl;}}
}
