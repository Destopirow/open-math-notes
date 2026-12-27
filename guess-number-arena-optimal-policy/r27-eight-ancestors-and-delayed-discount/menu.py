from pathlib import Path
P=Path(__file__).resolve().parent;src=(P/'../..'/'guess-audit-relay6/r26/seven.cpp').read_text().split('int main(int argc,char**argv)')[0]
src=src.replace('const auto &v=root?all[k]:pool[k];','vector<int> only;if(fixed&&held>=0&&int(A[held].q.s.size())==k)only.push_back(held);const auto &v=fixed?only:(root?all[k]:pool[k]);')
(P/'menu.cpp').write_text(src+'''
int main(int argc,char**argv){
 int n,M,c,b=stoi(argv[2]);char o;string s;cin>>n>>M>>o>>s>>c;rootN=n;Set C;
 for(int i=0;i<n;i++){Target t;cin>>t.s;t.w=weight(t.s);fill(t.pos,t.pos+10,-1);fill(t.bm,t.bm+10,0);for(int j=0;j<(int)t.s.size();j++){int d=t.s[j]-48;t.pos[d]=j;t.bm[d]=1<<j;}C.push_back(i);T.push_back(t);}
 build({'G',"0",0});map<int,int>tested;int best=0,ct=0;ifstream f(argv[1]);vector<int>menu;while(f>>o>>s>>c){int id=add({o,s,c});if(id>=0&&!tested.count(id)){menu.push_back(id);tested[id]=0;}}
 for(int idx:menu){held=idx;auto v=solve(C,b,M,true);ct++;if(v.val>best){best=v.val;cout<<"RECORD "<<ct<<" "<<best<<" ";tree(cout,v);cout<<"\\n"<<flush;}}
 cout<<"END "<<ct<<" "<<best<<" "<<states<<" "<<evals<<"\\n";}
''')
