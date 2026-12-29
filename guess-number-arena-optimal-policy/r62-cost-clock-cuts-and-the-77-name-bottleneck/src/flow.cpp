#include "catalog.cpp"
struct Flow{S& s;Z z;int n;V caps[10];using Key=pair<int,int>;map<Key,V>memo;
Flow(S&ss,Z a):s(ss),z(a),n(a.sz()){for(int w=1;w<=9;w++)for(auto&q:s.AQ[w]){V c;for(Z g:q.g){int l=(g&a).sz();if(l)c.push_back(l);}sort(c.rbegin(),c.rend());caps[w].resize(max(caps[w].size(),c.size()));for(int i=0;i<c.size();i++)caps[w][i]=max(caps[w][i],c[i]);}caps[0].assign(min(30,n),n);}
V& dp(int b,int mask){auto key=make_pair(b,mask);if(memo.count(key))return memo[key];V&best=memo[key];best.assign(n+1,0);for(int i=1;i<=n;i++)best[i]=max(0,b+1-i);if(b<=1)return best;
for(int w=0;w<=9;w++)if(w==0||mask>>w&1){auto&v=dp(b-(w==0?2:1),mask&~(1<<w));V d(n+1,-100000);d[0]=0;for(int cap:caps[w]){V e=d;for(int j=0;j<=n;j++)if(d[j]>=0)for(int h=1;h<=cap&&j+h<=n;h++)e[j+h]=max(e[j+h],d[j]+v[h]);d.swap(e);}for(int j=0;j<=n;j++)best[j]=max(best[j],d[j]);}return best;}
};
struct F:S{using S::S; void run(){fresh();Flow f(*this,full),h(*this,H);int mask=1022^m;for(int w=1;w<=9;w++)if(mask>>w&1){cout<<"S "<<w;for(int t:f.caps[w])cout<<" "<<t;cout<<" |";for(int t:h.caps[w])cout<<" "<<t;cout<<"\n";auto&U=f.dp(4,mask^(1<<w));auto&V=h.dp(4,mask^(1<<w));map<int,long long>hist;vector<tuple<int,int,string>>R;
for(auto&a:AQ[w]){int z=0;for(Z g:a.g)z+=U[g.sz()]+V[(g&H).sz()];hist[z]++;R.emplace_back(-z,a.k,a.s);}sort(R.begin(),R.end());for(int i=0;i<min<int>(R.size(),3);i++){auto[v,k,s]=R[i];cout<<"T "<<w<<" "<<-v<<" "<<k<<" "<<s<<"\n";}for(auto&[v,n]:hist)cout<<"D "<<w<<" "<<v<<" "<<n<<"\n";ofstream o(string("work/")+tag+".flow"+to_string(w));for(auto&[v,k,s]:R)o<<-v<<" "<<k<<" "<<s<<"\n";cerr<<w<<" max "<<-get<0>(R[0])<<" pass "<<count_if(R.begin(),R.end(),[](auto&t){return get<0>(t)<=-271;})<<"/"<<R.size()<<endl;}
};string tag;};
int flow_main(int ac,char**av){F x(av[1]);x.tag=av[2];x.run();return 0;}
