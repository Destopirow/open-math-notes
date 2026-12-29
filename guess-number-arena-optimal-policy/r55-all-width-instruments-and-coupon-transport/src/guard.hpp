// RED linear superposition across impossible adjacencies. A separator may itself be present;
// it is its crossing PAIR(s) that must not occur. Duplicating it is harmless on injective names.
void multip(vector<P>&P,const vector<string>&X){
 bool adj[10][10]{};set<string>words;for(auto&t:X){for(int i=1;i<(int)t.size();i++)adj[t[i-1]-48][t[i]-48]=1;
 for(int n=2;n<=5;n++)for(int i=0;i+n<=(int)t.size();i++)words.insert(t.substr(i,n));}
 int guard[10][10];for(int a=0;a<10;a++)for(int b=0;b<10;b++){guard[a][b]=-1;for(int d=0;d<10;d++)if(!adj[a][d]&&!adj[d][b]){guard[a][b]=d;break;}}
 struct T{string w;vector<int>v;};vector<T>chunks;for(auto&w:words){vector<int>v;for(auto&t:X)v.push_back(obs({12,w},t));chunks.push_back({w,v});}
 unordered_set<string>seen[10];for(auto&p:P)seen[p.q.w.size()].insert(p.lab);int n=X.size();
 for(auto&x:chunks)for(auto&y:chunks){int nx=x.w.size(),ny=y.w.size(),u=nx+ny;if(u>9)continue;int a=x.w.back()-48,b=y.w.front()-48,d=guard[a][b];if(adj[a][b]&&(u==9||d<0))continue;
  int zs[12],freq[12]{},wg[12]{},ar=0;string lab(n,' ');for(int j=0;j<n;j++){int v=x.v[j]+y.v[j],g=0;while(g<ar&&zs[g]!=v)g++;if(g==ar)zs[ar++]=v;lab[j]=g;freq[g]++;wg[g]+=X[j].size()==7?2:1;}if(ar<2)continue;
  int ones=0;for(int j=0;j<ar;j++)if(freq[j]==1)ones+=wg[j];
  for(int w=u;w<=9;w++){if(w==u?adj[a][b]:d<0)continue;if(!seen[w].insert(lab).second)continue;
   P.push_back({{12,x.w+string(w-u,char(48+max(d,0)))+y.w},lab,ar,ones});}
 }
 stable_sort(P.begin(),P.end(),[](const auto&a,const auto&b){return make_pair(a.ones,a.ar)>make_pair(b.ones,b.ar);});
}
