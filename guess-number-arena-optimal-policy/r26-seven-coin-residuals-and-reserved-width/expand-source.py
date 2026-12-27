from pathlib import Path
P=Path(__file__).resolve().parent
s=(P/'seven.cpp').read_text().replace('static uint32_t v=731*v+811','static uint32_t v=811').replace('if(ix.size()<=1)','assert(ix.size()<=255);if(ix.size()<=1)')
s=s.replace('void build(Q old){','vector<Q> bonuses; void build(Q old){')
s=s.replace('  auto v=all[k];', '''
  if(k>=3){for(auto q:bonuses)if(q.s.size()==k)add(q);
   vector<string> neigh[10];for(auto&t:T)for(int j=1;j<(int)t.s.size();j++)neigh[t.s[j-1]-'0'].push_back(t.s.substr(j-1,2));
   for(int z=0;z<13000;z++){string u;int d=rnd()%10;u+=char('0'+d);
    while((int)u.size()<k){auto&adj=neigh[d];if(!adj.empty()&&rnd()%8){auto e=adj[rnd()%adj.size()];d=e[1]-'0';}else d=rnd()%10;u+=char('0'+d);}
    add({'R',u,0});if(z%4==0)add({'L',u,0});
   }
   vector<int>pick;for(int i:all[k])if(A[i].q.o=='R')pick.push_back(i);sort(pick.begin(),pick.end(),[](int a,int b){return A[a].ql!=A[b].ql?A[a].ql>A[b].ql:a<b;});
   for(int i=0;i<min(45,(int)pick.size());i++){auto o=A[pick[i]].q;for(int j=0;j<k;j++)for(char c='0';c<='9';c++){auto u=o;u.s[j]=c;add(u);}}
  }
  auto v=all[k];''')
s=s.replace('int keep=min(480','int keep=min(650').replace('keep+400','keep+450').replace('root?12','root?18').replace('root?24','root?42')
s=s.replace(' build({op,old,cut});',' string mark,mode,word;int c;while(cin>>mark){if(mark=="BONUS"){cin>>mode>>word>>c;bonuses.push_back({mode[0],word,c});}string line;getline(cin,line);} build({op,old,cut});')
(P/'expanded7.cpp').write_text(s)
