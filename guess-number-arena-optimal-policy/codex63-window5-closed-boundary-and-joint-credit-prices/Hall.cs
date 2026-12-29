using System;
using System.IO;
using System.Diagnostics;
using System.Numerics;
using System.Linq;
using System.Collections.Generic;
using System.Runtime.CompilerServices;
// Singletons on prescribed bins under nonuniform interval constraints.
// A and its complement count available and forced rows. Compare both Hall tests.
class Hall {
 static int[] cap=new int[20],shape=new int[128],label=new int[256],pairCount=new int[256];
 static int[] code=new int[32],inverse=new int[15],pop=Enumerable.Range(0,32).Select(i=>BitOperations.PopCount((uint)i)).ToArray();
 static void Init(){
    var token=new Dictionary<int,int>();
    for(int x=0;x<256;x++){
      int pattern=0,volume=0,iso=0,r=0;
      for(int i=0;i<=8;i++){
        if((x>>i&1)>0)r++;
        else if(r!=0){
          if(r==1)iso++;else{pattern+=1<<(2*(r-2));volume+=r+1;}
          r=0;
        }
      }
      if(!token.TryGetValue(pattern,out int s)){s=token.Count;token.Add(pattern,s);}
      shape[x&(x>>1)]=s;cap[s]=1+(9-volume)/2;label[x]=5*s+iso;pairCount[x]=iso;
    }
    if(token.Count!=15)throw new Exception("encoding");
    int k=0;for(int i=0;i<5;i++)for(int j=i;j<5;j++){int set=(2<<j)-(1<<i);inverse[k]=set;code[set]=3*k++;}
 }
 static ulong[] tags=new ulong[1<<17];static byte[] vals=new byte[1<<17];
 static int[] sum=new int[32];static bool[] good=new bool[32];
 static int Solve(ulong board,int k){
    if(board==0)return 0;
    if(k==1)return board==1?1:0;
    ulong key=board|((ulong)k<<45);int loc=(int)((11400714819323198485UL*key)>>47);
    if(tags[loc]==key)return vals[loc];
    int last=(1<<k)-1;Array.Clear(sum);
    for(int i=0;board!=0;i++,board>>=3)sum[inverse[i]]=(int)(board&7);
    for(int z=1;z<=last;z*=2)for(int i=0;i<=last;i++)if((i&z)!=0)sum[i]+=sum[i^z];
    int answer=0;good[0]=true;
    for(int a=1;a<=last;a++){
       bool ok=sum[a]<=pop[a] && pop[a]<=sum[last]-sum[last^a];
       for(int w=a;ok&&w!=0;w&=w-1)ok=good[a^(w&-w)];
       good[a]=ok;
       if(ok)answer=Math.Max(answer,pop[a]);
    }
    tags[loc]=key;vals[loc]=(byte)answer;
    return answer;
 }
 static void CheckBoards(){
    string line;
    while((line=Console.ReadLine())!=null){
      var f=line.Split(' ');int k=int.Parse(f[0]);ulong board=0;
      foreach(string t in f.Skip(1)){
        int z=code[int.Parse(t)];if(((board>>z)&7)<6)board+=1UL<<z;
      }
      Console.WriteLine(Solve(board,k));
    }
 }
 int n,baseLine,best,MAX,spent,first=0,nodes,passed,joins,literals,bad,quick,better;string arg="-";
 string[] T;int[][] edges=new int[100][],tr=new int[1000][],step=new int[1000][];int[] start;
 int[] seen,how=new int[20],placed,blocked,observed=new int[80],end=new int[80];
 int[][] prev=new int[10][],next=new int[10][];
 int[] word=new int[3],len=new int[3],digits=new int[9],part=new int[9],outq=new int[9],source=new int[9];ulong[] boards=new ulong[20];
 int[] effort=new int[40];List<ulong>[] pending=new List<ulong>[40];
 static int One(int s,int k)=>s<=k?s:k-1;
 void Bank(){
    var adj=Enumerable.Range(0,100).Select(_=>new List<int>()).ToArray();
    var act=Enumerable.Range(0,1000).Select(_=>new List<int>()).ToArray();
    seen=new int[n];placed=new int[n];blocked=new int[n];
    for(int i=0;i<n;i++){
       string t=T[i];
       for(int p=1;p<t.Length;p++){
          int a=(t[p-1]-48)*10+t[p]-48;adj[a].Add(i);
          if(p+1<t.Length)act[a*10+t[p+1]-48].Add(i);
       }
    }
    for(int a=0;a<10;a++){
       char c=(char)(a+48);
       prev[a]=Enumerable.Range(0,n).Where(i=>T[i].IndexOf(c)<=0).ToArray();
       next[a]=Enumerable.Range(0,n).Where(i=>T[i].IndexOf(c)<0||T[i][^1]==c).ToArray();
    }
    for(int a=0;a<100;a++)edges[a]=adj[a].ToArray();
    start=Enumerable.Range(0,1000).Where(a=>act[a].Count>0).ToArray();
    foreach(int a in start){
       tr[a]=act[a].ToArray();var after=new List<int>();
       foreach(int b in start){
          if(a%100==b/10)after.Add(b);
          if(a%10==b/100&&act[a%100*10+b/10%10].Count==0)after.Add(b+1000);
       }
       step[a]=after.ToArray();
    }
 }
 // A block's first and last edge can each seal the adjacent free edge.
 // Also seal when that endpoint cannot have an incoming/outgoing match.
 int Board(int D,int g){
    Array.Clear(placed);Array.Clear(blocked);
    for(int p=1;p<D;p++)if(part[p]==part[p-1]){
       int e=10*digits[p-1]+digits[p];
       foreach(int t in edges[e])placed[t]|=1<<(p-1);
    }
    int mask=0;
    for(int k=0,i=0;k<g;k++){
       int j=i+len[k]-1;
       mask|=(1<<i)|(1<<(j-1));
       foreach(int t in prev[digits[i]])blocked[t]|=1<<i;
       foreach(int t in next[digits[j]])blocked[t]|=1<<(j-1);
       i=j+1;
    }
    int free=9-D+g-1,used=0;
    for(int i=0;i<n;i++){
       int bits=placed[i],cl=shape[bits&(bits>>1)],a=pairCount[bits],k=cap[cl];
       int seals=BitOperations.PopCount((uint)(mask&(bits|blocked[i])));
       int more=Math.Min(free,(free+g+1-seals)/2);
       int b=Math.Min(k-1,a+more),u=(2<<b)-(1<<a);
       int z=code[u];if(((boards[cl]>>z)&7)<6)boards[cl]+=1UL<<z;
       used|=1<<cl;
    }
    int value=0;
    for(int m=used;m!=0;m&=m-1){
       int i=BitOperations.TrailingZeroCount((uint)m);
       value+=Solve(boards[i],cap[i]);boards[i]=0;
    }
    return value;
 }
 void Admit(int value,int D,int g){
    // A literal expansion consists of all permutations and all placements
    // of the remaining (9-D) letters. Prices for discarded work remain live.
    int cost=D switch{8=>g==1?20:60,7=>g==1?300:1200,6=>g==1?4000:20000,5=>50000,4=>600000,_=>7000000};
    if(cost>MAX){baseLine=Math.Max(baseLine,value);return;}
    ulong rec=(uint)len[0]|((ulong)(uint)(g==2?len[1]:0)<<4);
    for(int t=0;t<D;t++)rec|=(ulong)(uint)digits[t]<<(8+4*t);
    if(pending[value]==null)pending[value]=new List<ulong>();
    pending[value].Add(rec);effort[value]+=cost;spent+=cost;
    while(spent>MAX){
       while(effort[first]==0)first++;
       baseLine=Math.Max(first,baseLine);spent-=effort[first];effort[first]=0;pending[first++]=null;
    }
 }
 [MethodImpl(MethodImplOptions.NoInlining)]
 void Literal(){
    joins++;
    for(int i=2;i<9;i++)if((source[i]==0||source[i-2]!=source[i])&&tr[100*outq[i-2]+10*outq[i-1]+outq[i]]!=null){bad++;return;}
    literals++;
    Array.Clear(placed);
    for(int i=1;i<9;i++)foreach(int t in edges[10*outq[i-1]+outq[i]])placed[t]|=1<<(i-1);
    int count=0,ns=0;
    for(int i=0;i<n;i++){
       int k=label[placed[i]];
       if(observed[k]++==0){end[ns++]=k;count++;}
       else if(observed[k]==2)count--;
    }
    for(int i=0;i<ns;i++)observed[end[i]]=0;
    if(count>best){best=count;arg=string.Concat(outq);}
 }
 [MethodImpl(MethodImplOptions.NoInlining)]
 void Fill(int p,int todo,int blanks){
    if(p==9){Literal();return;}
    if(blanks>0){
       source[p]=0;
       for(int d=0;d<10;d++){outq[p]=d;Fill(p+1,todo,blanks-1);}
    }
    for(int k=0;k<3;k++)if((todo&(1<<k))!=0){
       int offset=k==0?0:k==1?len[0]:len[0]+len[1],cnt=len[k];
       if(cnt<3||p+cnt>9||offset+cnt>9)throw new Exception("invalid join");
       for(int a=0;a<cnt;a++){source[p+a]=k+1;outq[p+a]=digits[offset+a];}
       Fill(p+cnt,todo^(1<<k),blanks);
    }
 }
 void Check(int D,int g,int upper){
    nodes++;
    if(upper<=Math.Max(best,baseLine))return;
    passed++;
    for(int k=0,i=0;k<g;k++){
       i+=len[k];int x=word[k];
       for(int j=i-1;j>=i-len[k];j--){part[j]=k;digits[j]=x%10;x/=10;}
    }
    if(D==9){Fill(0,(1<<g)-1,0);return;}
    quick++;int value=Board(D,g);
    if(value>upper)throw new Exception("bad Hall cap");
    if(value<upper)better++;
    if(value>Math.Max(best,baseLine))Admit(value,D,g);
 }
 void Walk(int p,int a,int dep,int w,int l,int bound){
    int bit=1<<p;int[] which=tr[a];
    foreach(int t in which){
       int old=seen[t];seen[t]=old|bit;
       int x=shape[old],y=shape[seen[t]],s=how[x]--,v=++how[y];
       bound+=One(s-1,cap[x])-One(s,cap[x])+One(v,cap[y])-One(v-1,cap[y]);
    }
    if(dep==0||l>len[dep-1]||l==len[dep-1]&&w>=word[dep-1]){
       len[dep]=l;word[dep]=w;Check(p+3,dep+1,bound);
       if(p+l<=6)foreach(int b in start)Walk(p+3,b,dep+1,b,3,bound);
    }
    if(p<6)foreach(int c in step[a]){
       if(c<1000)Walk(p+1,c,dep,w*10+c%10,l+1,bound);
       else if(p<5)Walk(p+2,c-1000,dep,w*100+c%100,l+2,bound);
    }
    foreach(int t in which){
       int x=seen[t];how[shape[x]]--;seen[t]=x^bit;how[shape[seen[t]]]++;
    }
 }
 void Close(){
    for(int p=pending.Length-1;p>0;p--){
       if(p<=Math.Max(best,baseLine))break;
       if(pending[p]==null)continue;
       foreach(ulong rec in pending[p]){
          if(p<=Math.Max(best,baseLine))break;
          len[0]=(int)(rec&15);len[1]=(int)((rec>>4)&15);
          int D=len[0]+len[1];if(D<3||D>=9)throw new Exception();
          for(int i=0;i<D;i++)digits[i]=(int)((rec>>(8+4*i))&15UL);
          Fill(0,len[1]!=0?3:1,9-D);
       }
    }
 }
 void Run(string row,string other,int limit,int floor){
    string[] v=row.Split(' '),z=other.Split(' ');if(v[0]!=z[0])throw new Exception();
    T=v.Skip(3).ToArray();n=T.Length;MAX=limit;
    baseLine=Math.Min(n,Math.Max(floor,Math.Max(int.Parse(z[4]),One(n,5))));
    if(n>baseLine){
       Bank();how[0]=n;
       foreach(int a in start)Walk(0,a,0,a,3,One(n,5));
       Close();
       if(how[0]!=n||seen.Any(k=>k!=0))throw new Exception("rollback");
    }
    int upper=Math.Max(baseLine,best);
    if(upper==n-1)upper=n-2;
    Console.WriteLine($"{v[0]} {upper} {baseLine} {best} {arg} {nodes} {passed} {quick} {better} {joins} {literals}");
 }
 static void Main(string[] args){
    Init();
    if(args[0]=="check"){CheckBoards();return;}
    var timer=Stopwatch.StartNew();
    var cols=File.ReadAllLines(args[1]);int i=0;
    foreach(string row in File.ReadLines(args[0])){
       if(args.Length>=5&&i>=int.Parse(args[4]))break;
       new Hall().Run(row,cols[i],int.Parse(args[2]),int.Parse(args[3]));
       if(++i%250==0)Console.Error.WriteLine($"{i} {timer.Elapsed.TotalSeconds:F1}s");
    }
    Console.Error.WriteLine($"done {i} {timer.Elapsed.TotalSeconds:F1}s");
 }
}
