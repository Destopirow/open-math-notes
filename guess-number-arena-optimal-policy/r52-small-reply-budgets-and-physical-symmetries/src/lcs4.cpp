#include<bits/stdc++.h>
using namespace std;
struct Form{int n8=0,n9=0;string code;}; 
vector<string>P;
int subseq(string p,string q){int j=0;for(char c:q)if(j<(int)p.size()&&p[j]==c)++j;return j==(int)p.size();}
int main(){
 vector<string> per={"","0","1","2","3"};for(int i=1;i<(int)per.size();i++)for(char c='0';c<='3';c++)if(per[i].find(c)==string::npos)per.push_back(per[i]+c);
 P=per;assert(P.size()==65);vector<vector<int>> subs(65);for(int i=1;i<65;i++)for(int j=1;j<65;j++)if(subseq(P[j],P[i]))subs[i].push_back(j);
 map<string,Form> forms;for(int w:{8,9})for(int i=0;i<(1<<(2*w));i++){string q;int m=0;for(int j=w-1;j>=0;j--){int v=i>>(2*j)&3;q.push_back('0'+v);m|=1<<v;}if(m!=15)continue;
 vector<int>ok(65);for(int j=0;j<65;j++)ok[j]=subseq(P[j],q);string key(65,'0');for(int j=1;j<65;j++)for(int u:subs[j])if(ok[u])key[j]=max(key[j],(char)('0'+P[u].size()));auto& z=forms[key];if(z.code.empty())z.code=q;if(w==8)z.n8++;else z.n9++;}
 cerr<<"shapes "<<forms.size()<<endl;ofstream of("work/forms4.txt");for(auto &[s,z]:forms)of<<s<<' '<<z.n8<<' '<<z.n9<<' '<<z.code<<'\n';
 ofstream op("work/per4.txt");for(auto v:P)op<<v<<"\n";
}
