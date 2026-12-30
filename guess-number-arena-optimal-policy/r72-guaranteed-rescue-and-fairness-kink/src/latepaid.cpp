#define main fixedentry
#include "fixed.cpp"
#undef main
struct L:DP{
using DP::DP;int ub=0,sc=0,topkind=-1,maxOne=0;string topword;vector<M>toprows;
void test(int w,int k,int nword,const unsigned char* lbl,int&maxsing,int&maxpay){
 M rows[100]{};int touched[16],h=0;for(int t=0;t<n;t++){int id=lbl[t];if(!rows[id])touched[h++]=id;rows[id]|=1u<<t;}int one=0;for(int j=0;j<h;j++)one+=pc(rows[touched[j]])==1;
 maxsing=max(maxsing,one);if(n+one<=maxpay)return;int v=0;for(int j=0;j<h;j++)v+=go(rows[touched[j]],2,F).first;maxpay=max(maxpay,v);
 if(v>sc){sc=v;topword=to_string(nword);topword=string(w-topword.size(),'0')+topword;topkind=k;toprows.clear();for(int j=0;j<h;j++)toprows.push_back(rows[touched[j]]);} }
struct Half{int word;array<unsigned char,16>edge;};
vector<Half>side(int w,bool pre){vector<Half>out;unordered_set<string>seen;int nwords=pow(10,w);for(int i=0;i<nwords;i++){string q=to_string(i);q=string(w-q.size(),'0')+q;Half h{};h.word=i;string key(1,pre?q.back():q.front());for(int t=0;t<n;t++){int m=0;for(int j=1;j<w;j++){auto&p=pos[t];if(p[q[j]-48]>=0&&p[q[j]-48]==p[q[j-1]-48]+1)m|=1<<(j-1);}key+=m;h.edge[t]=m;}if(seen.insert(key).second)out.push_back(h);}return out;}
string replay(){string s="["+to_string(topkind)+",\""+topword+"\",[";bool sep=false;for(M r:toprows){auto tr=tree(r,2,F);if(tr=="null")continue;if(sep)s+=",";sep=true;s+="[\""+T[lo(r)]+"\","+tr+"]";}return s+"]]";}
void run(){safe=false;build();assert(heavy==0&&F==7&&B==4&&n<=16);int rc[256];map<vector<int>,int>hash;for(int m=0;m<256;m++){vector<int>r;int l=0;for(int j=0;j<=8;j++)if(m>>j&1)l++;else if(l)r.push_back(l),l=0;sort(r.begin(),r.end());rc[m]=hash.try_emplace(r,hash.size()).first->second;}
for(int w=4;w<=9;w++){int mx=0,mp=0;string q(w,'0');auto green=[&](auto&&self,int j,int z)->void{if(j==w){for(int k=1;k<w;k++){unsigned char l[16];for(int t=0;t<n;t++)l[t]=val(128+k,q,pos[t]);test(w,128+k,z,l,mx,mp);}return;}
set<char>d;for(auto&t:T)d.insert(t[j]);for(char c='0';c<='9';c++)if(!d.count(c)){d.insert(c);break;}for(char c:d)q[j]=c,self(self,j+1,z*10+c-'0');};green(green,0,0);cout<<"G "<<id<<" "<<w<<" single "<<mx<<" exact "<<mp<<endl;
mx=mp=0;int x=w/2,y=w-x,scale=pow(10,y);auto a=side(x,true),b=side(y,false);unsigned char bd[10][10][16]{};for(int i=0;i<10;i++)for(int j=0;j<10;j++)for(int t=0;t<n;t++)if(pos[t][j]>=0&&pos[t][j]==pos[t][i]+1)bd[i][j][t]=1<<(x-1);
for(auto&l:a)for(auto&r:b){unsigned char v[16];auto z=bd[l.word%10][r.word/(scale/10)];for(int t=0;t<n;t++)v[t]=rc[l.edge[t]|z[t]|(r.edge[t]<<x)];test(w,139,l.word*scale+r.word,v,mx,mp);}
cout<<"R "<<id<<" "<<w<<" half "<<a.size()<<" "<<b.size()<<" single "<<mx<<" exact "<<mp<<endl;
}
cout<<"winner "<<id<<" "<<sc<<" "<<replay()<<endl;}
};int main(){for(int id:{202,205}){L s(id);s.run();}}
