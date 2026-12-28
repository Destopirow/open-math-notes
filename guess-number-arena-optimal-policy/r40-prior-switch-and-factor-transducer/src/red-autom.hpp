#pragma once
#include "bank.hpp"
// Weighted suffix transducer: continuations add one factor-count vector per edge.
// Merge by vector translated by the first target's value AND automaton suffix.
struct PQ{long long code;int at;unsigned char n;};
struct PartBank{vector<PQ> q; vector<U> bin; vector<int> previous; unordered_map<U,int> idx; vector<long long> mult;
void insert(long long code,U*ar,int n,long long nphys){U hash=1469598103934665603ULL;for(int j=0;j<n;j++)hash=(hash^ar[j])*1099511628211ULL;auto it=idx.emplace(hash,-1).first;for(int a=it->second;a>=0;a=previous[a])if(q[a].n==n&&equal(ar,ar+n,bin.begin()+q[a].at)){mult[a]+=nphys;q[a].code=min(q[a].code,code);return;}int id=q.size();q.push_back({code,(int)bin.size(),(unsigned char)n});bin.insert(bin.end(),ar,ar+n);previous.push_back(it->second);it->second=id;mult.push_back(nphys);}
};
struct Vecs {vector<int> v,prev;unordered_map<U,int>idx;vector<U>hashv;int intern(int const*base,int const*add,U h){auto it=idx.emplace(h,-1).first;for(int j=it->second;j>=0;j=prev[j]){auto *p=v.data()+j*N;int i=0;while(i<N&&p[i]==base[i]+add[i])i++;if(i==N)return j;}int z=prev.size();prev.push_back(it->second);it->second=z;for(int i=0;i<N;i++)v.push_back(base[i]+add[i]);hashv.push_back(h);return z;}};
struct State{int a,v,word;long long n;};
struct Trans{int a,add;U dh;};struct Out {vector<vector<Trans>>next;vector<vector<int>>adds;};
Out getAut(){set<string>dict={""};for(auto t:T)for(int i=0;i<(int)t.size();i++)for(int k=1;i+k<=(int)t.size();k++)dict.insert(t.substr(i,k));vector<string>d(dict.begin(),dict.end());map<string,int>id;for(int i=0;i<(int)d.size();i++)id[d[i]]=i;map<vector<int>,int>ai;Out o;o.next.resize(d.size());vector<U>rnd;mt19937_64 rng(6848);for(int i=0;i<N;i++)rnd.push_back(rng()|1);
for(int a=0;a<(int)d.size();a++)for(int j=0;j<10;j++){string s=d[a]+char('0'+j);while(!id.count(s))s.erase(0,1);vector<int>v(N);for(int i=0;i<N;i++){int pow=1;for(int k=2;k<=(int)s.size();k++){v[i]+=pow*(T[i].find(s.substr(s.size()-k))!=string::npos);pow*=10;}}int base=v[0];U h=0;for(int i=0;i<N;i++){v[i]-=base;h+=U(v[i])*rnd[i];}auto z=ai.emplace(v,ai.size());if(z.second)o.adds.push_back(v);o.next[a].push_back({id[s],z.first->second,h});}
return o;}
void redbanks(PartBank P[],int maxw){auto A=getAut();int zeros[64]={};Vecs V;V.intern(zeros,zeros,0);vector<State> cur={{0,0,0,1}};
for(int w=1;w<=maxw;w++){Vecs W;vector<State>nxt;vector<long long>counts;vector<int>words;unordered_map<U,int>sid,cache;for(auto s:cur)for(int d=0;d<10;d++){auto e=A.next[s.a][d];U key=(U(s.v)<<32)|e.add;auto it=cache.emplace(key,-1).first;int v=it->second;if(v<0)v=it->second=W.intern(&V.v[s.v*N],A.adds[e.add].data(),V.hashv[s.v]+e.dh);int q=s.word*10+d; // nine-digit words fit signed int, mode code for width nine does not
if(w==maxw){if((int)counts.size()<=v){counts.resize(v+1);words.resize(v+1,INT_MAX);}counts[v]+=s.n;words[v]=min(words[v],q);continue;}U k=(U(v)<<32)|e.a;auto f=sid.emplace(k,nxt.size());if(f.second)nxt.push_back({e.a,v,q,s.n});else{auto &z=nxt[f.first->second];z.n+=s.n;z.word=min(z.word,q);}}
counts.resize(W.prev.size());words.resize(W.prev.size(),INT_MAX);for(auto s:nxt)counts[s.v]+=s.n,words[s.v]=min(words[s.v],s.word);
for(int i=0;i<int(counts.size());i++){U ar[64]={};int n=0,vals[64];for(int j=0;j<N;j++){int v=W.v[i*N+j],k=0;for(;k<n&&vals[k]!=v;k++);if(k==n)vals[n++]=v;ar[k]|=U(1)<<j;}P[w].insert(10LL*words[i]+2,ar,n,counts[i]);}
cerr<<"red-dfa w "<<w<<" states "<<nxt.size()<<" differences "<<W.prev.size()<<" partitions "<<P[w].q.size()<<" spellings "<<accumulate(counts.begin(),counts.end(),0LL)<<endl;assert(accumulate(counts.begin(),counts.end(),0LL)==(long long)llround(pow(10,w)));V=move(W);cur=move(nxt);}}
