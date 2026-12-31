from pathlib import Path as P
s=P('p91/src/catalog.cpp').read_text()
lo=s.index('auto go=[&](auto&&self,int j,int m)')
hi=s.index(' auto val=',lo)
s=s[:lo]+'''cout<<k<<" "<<getq()<<" "<<count;for(int i=0;i<count;i++)cout<<" "<<p[i];cout<<"\\n";};
'''+s[hi:]
lo=s.index(' vector<int>cover(N,0)');hi=s.index(' cerr<<"catalog',lo)
s=s[:lo]+s[hi:]
P('work/projbank.cpp').write_text(s)
