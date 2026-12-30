string node(int k,const string&q,const string&s){return "["+to_string(k)+",\""+q+"\",["+s+"]]";}
string bet(int i){return "[\"guess\",\""+T[i]+"\"]";}void sub(string&s,int i,string p){if(p=="null")return;if(s.size())s+=",";s+="[\""+T[i]+"\","+p+"]";}
int wt(int i){return 1+(T[i].size()==7);}
struct End{V p;string tr;};struct Options{bool strict=false;End pure;vector<End>soft[2];};map<pair<V,int>,Options> memo;
Options const& variants(const V&g,int F){auto key=make_pair(g,F);if(memo.count(key))return memo[key];auto&z=memo[key];int n=g.size();if(n==1){z.strict=true;z.pure={{2},"null"};return z;}
 set<V>seen[2];auto keep=[&](int m,V v,string p){if(seen[m].insert(v).second)z.soft[m].push_back({v,p});};
 if(n==2){keep(0,V(2,0),"[\"pass\"]");for(int j=0;j<2;j++){V v(2,-1);v[j]=2;keep(1,v,bet(g[j]));}}
 for(int w:{1,2,3,5})if(F&bit(w))for(int a:cheap[w]){auto&o=D[a];if(o.h<n-1)break;int old[8]{},x=-1,y=-1;bool no=false;for(int i=0;i<n;i++){int&t=old[o.l[g[i]]];if(t){if(x>=0){no=true;break;}x=t-1;y=i;}else t=i+1;}if(no)continue;if(x<0){if(!z.strict){z.strict=true;z.pure={V(n,1),node(o.k,o.q,"")};}continue;}
 V v(n,1);v[x]=v[y]=0;string s;sub(s,g[x],"[\"pass\"]");keep(0,v,node(o.k,o.q,s));for(int j:{x,y}){v.assign(n,1);v[j]=-1;string ss;sub(ss,g[x],bet(g[j==x?y:x]));keep(1,v,node(o.k,o.q,ss));}}
 return z;}
int main(){init();bank();for(int w:{4,6,7,8,9}){green(w);redhigh(w);}V g;for(int i:all)if(reply(132,"246858301",i)==23)g.push_back(i);assert(g.size()==18);map<V,string>dis[2];auto put=[&](int m,V v,string tr){int s=0;for(int j=0;j<g.size();j++)s+=v[j]*wt(g[j]);assert(s<=18);if(s==18)dis[m].try_emplace(v,tr);};
 for(int a:high){auto&o=D[a];if(o.h<17)continue;int old[32]{},x=-1,y=-1;bool no=false;for(int j=0;j<g.size();j++){auto&u=old[o.l[g[j]]];if(u){if(x>=0){no=true;break;}x=u-1;y=j;}else u=j+1;}if(no)continue;assert(x>=0);V v(g.size(),1);v[x]=v[y]=0;string s;sub(s,g[x],"[\"pass\"]");put(0,v,node(o.k,o.q,s));for(int j:{x,y}){v.assign(g.size(),1);v[j]=-1;string b;sub(b,g[x],bet(g[j==x?y:x]));put(1,v,node(o.k,o.q,b));}}
 for(int w:{1,2,3,5}){set<vector<V>> seenfirst;int ff=23^bit(w),cap=0;for(int t:{1,2,3,5})if(ff&bit(t))cap=max(cap,H[t]);for(int a:cheap[w]){auto&o=D[a];if(o.h*cap<17)break;auto gg=groups(g,o.l);int d=0;for(auto&h:gg)d+=max(0,(int)h.size()-cap);if(d>1||!seenfirst.insert(gg).second)continue;vector<const Options*>opts;int bad=0,ix=-1;
 for(auto&h:gg){auto&v=variants(h,ff);opts.push_back(&v);if(!v.strict){bad++;ix=opts.size()-1;if(bad>1)break;}}if(bad>1)continue;assert(bad==1);
 for(int m=0;m<2;m++)for(auto&h:opts[ix]->soft[m]){V v(g.size());string e;for(int j=0;j<gg.size();j++){auto&s=j==ix?h:opts[j]->pure;for(int k=0;k<gg[j].size();k++)v[lower_bound(g.begin(),g.end(),gg[j][k])-g.begin()]=s.p[k];sub(e,gg[j][0],s.tr);}put(m,v,node(o.k,o.q,e));}}}
 for(int m=0;m<2;m++){ofstream f("cert/fair18-"+to_string(m)+".tsv");for(auto&[v,tr]:dis[m]){for(int z:v)f<<z<<' ';f<<tr<<'\n';}cout<<"optimal payoff-vectors "<<(m?"one wrong":"two zero")<<" "<<dis[m].size()<<endl;}ofstream f("cert/fair18-names");for(int i:g)f<<T[i]<<" "<<wt(i)<<'\n';}
