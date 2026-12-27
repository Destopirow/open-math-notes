from pathlib import Path
p=Path(__file__).resolve().parent;s=(p/'reserve.cpp').read_text()
s=s.replace("for(int kind=0;kind<3;kind++){", "for(int kind=-1;kind<3;kind++){")
s=s.replace("sort(I.begin(),I.end(),[&](int i,int j){auto&v=pool[i]","if(kind!=-1)sort(I.begin(),I.end(),[&](int i,int j){auto&v=pool[i]")
s=s.replace("min(1300,(int)I.size())","min(kind==-1?1:32,(int)I.size())")
s=s.replace("if(l>best){best=l;idx=i;}","if(l>best){best=l;idx=i;if(argc>2){ofstream out(string(argv[2])+to_string(l)+\".txt\");auto* prev=cout.rdbuf(out.rdbuf());auto&r=pool[idx];cout<<\"NODE 0 \"<<e.all<<\" 6 \"<<(a|(1<<7))<<\" \"<<best<<\" \"<<e.cap(e.all,6)<<\" \"<<r.q<<\"\\n\";for(M h:r.masks)e.plan(h,5,a,1);cout<<\"END\\n\";cout.flush();cout.rdbuf(prev);}}")
(p/'reserve-lite.cpp').write_text(s)
