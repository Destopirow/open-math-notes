using System;
using System.IO;
using System.Linq;
using System.Collections.Generic;
using System.Diagnostics;
using System.Runtime.CompilerServices;

// Second traversal reads each component backwards through a digit automaton.
// It prices the no-isolated-pair projection and records a reusable rank bound.
class Cover {
 int n,m,r,u,w,v,old,plain;
 string[] names;
 int[] owner,tag,sz,lim,pr,occ,mask;
 static bool deep;
 int[][] mark=new int[1000][];int[] start;
 bool[] eligible=new bool[100];int[] response=new int[256];
 int val,r0,r1,max0,max1,ceiling,high;
 long visited;
 static int Weight(string t)=>t.Length==6?6:t.Length==7?2:1;
 static int Charge(int r,int k,int a){
   if(a<=k)return 2*a;
   if(r==1)return 2*(k-1)+(a==k+1?1:0);
   if(a>r*k)return r*k-1;
   return a+k-(a-k+r-2)/(r-1);
 }
 void Init(){
   var groups=new Dictionary<int,int>();tag=new int[128];sz=new int[128];lim=new int[256];
   for(int x=0;x<128;x++){
     int z=0,q=0,p=0,s=0;
     for(int i=0;i<8;i++){
       if((x>>i&1)!=0)z++;
       else if(z!=0){q+=1<<(3*(z-1));s+=z+2;p+=z+1;z=0;}
     }
     if(!groups.TryGetValue(q,out int id)){id=groups.Count;groups.Add(q,id);}
     tag[x]=id;sz[x]=p;lim[id]=lim[id+128]=1+(9-s)/2;
   }
   for(int x=0;x<256;x++){
     int y=x&(x>>1),p=0;for(int j=0;j<8;j++)p+=x>>j&1;
     response[x]=5*tag[y]+p-sz[y];
   }
   occ=new int[256];pr=new int[65536];mask=new int[n+m];
   for(int i=0;i<256;i++)if(lim[i]>0){
     int rank=i<128?r:u,wt=i<128?w:v,cap=i<128?n:m;
     for(int j=1;j<=cap;j++)
       pr[(i<<8)+j]=(Charge(rank,lim[i],j)-Charge(rank,lim[i],j-1))*wt;
   }
   occ[0]=n;occ[128]=m;val=w*Charge(r,5,n)+v*Charge(u,5,m);
   r0=Math.Min(5,n);r1=Math.Min(5,m);max0=r0;max1=r1;ceiling=high=val;
   var tmp=Enumerable.Range(0,1000).Select(i=>new List<int>()).ToArray();
   for(int i=0;i<n+m;i++){
     string t=names[owner[i]];
     for(int z=0;z<t.Length-2;z++){
        int x=t[z]-48+(t[z+1]-48)*10+(t[z+2]-48)*100;
        tmp[x].Add(i);eligible[x/10]=true;
     }
   }
   start=Enumerable.Range(0,1000).Where(a=>tmp[a].Count>0).ToArray();
   foreach(int a in start)mark[a]=tmp[a].ToArray();
   for(int a=0;a<100;a++)arcs[a]=Enumerable.Range(0,10).Where(d=>mark[10*a+d]!=null || eligible[10*(a%10)+d]).ToArray();
 }
 int[][] arcs=new int[100][];
 int[] words=new int[3],width=new int[3];
 struct Entry{public int a,b,c,la,lb,lc;}
 List<Entry>[] bins;int[] effort;int spent,front,largest;
 void Capture(int packed,int k){
    visited++;max0=Math.Max(max0,r0);max1=Math.Max(max1,r1);
    if(val<=ceiling)return;
    high=Math.Max(val,high);
    if(packed<(deep?6:8)){ceiling=val;return;}
    int cost=packed==6?(k==0?4321:21262):packed==7?(k==0?321:1262):packed==8?(k==0?21:62):k==0?1:k==1?2:6;
    if(bins[val]==null)bins[val]=new List<Entry>();
    bins[val].Add(new Entry{a=words[0],b=words[1],c=words[2],la=width[0],lb=k>0?width[1]:0,lc=k>1?width[2]:0});
    spent+=cost;effort[val]+=cost;
    while(spent>(deep?160000:16000)){
       while(effort[front]==0)front++;
       ceiling=Math.Max(ceiling,front);spent-=effort[front];effort[front]=0;
       bins[front]=null;front++;
    }
 }
 // An inactive triple may be internal only if the very next one is active.
 void Extend(int offset,int dep,int a,int l,int q,bool gap){
    int[] hit=mark[a];int b=1<<(offset+l-3);int before=val,j0=r0,j1=r1;
    if(!gap){
      foreach(int t in hit){
        int prev=mask[t],next=prev+b;mask[t]=next;
        int h=t<n?0:128,x=h+tag[prev],y=h+tag[next];
        int i=occ[x]--,j=++occ[y];val+=pr[(y<<8)+j]-pr[(x<<8)+i];
        int inc=(j<=lim[y]?1:0)-(i<=lim[x]?1:0);
        if(h==0)r0+=inc;else r1+=inc;
      }
      bool valid=dep==0||l>width[dep-1]||l==width[dep-1]&&q>=words[dep-1];
      if(valid){
        words[dep]=q;width[dep]=l;Capture(offset+l,dep);
        if(offset+2*l<=9)foreach(int x in start)Extend(offset+l,dep+1,x,3,x,false);
      }
    }
    if(offset+l<9)foreach(int digit in arcs[a%100]){
       int x=a%100*10+digit;
       if(mark[x]!=null)Extend(offset,dep,x,l+1,q*10+digit,false);
       else if(!gap&&offset+l<8)Extend(offset,dep,x,l+1,q*10+digit,true);
    }
    if(!gap)foreach(int t in hit){
       int next=mask[t],prev=next-b,h=t<n?0:128;mask[t]=prev;
       occ[h+tag[next]]--;occ[h+tag[prev]]++;
    }
    val=before;r0=j0;r1=j1;
 }
 int[][] edges;int[] cnt=new int[256],dig=new int[9],matches,used=new int[256];int calls;
 void Literal(int len){
    calls++;Array.Clear(matches);
    for(int i=1;i<len;i++)foreach(int t in edges[10*dig[i]+dig[i-1]])matches[t]|=1<<(i-1);
    int sum=0,how=0;
    for(int i=0;i<n+m;i++){
       int p=(i<n?0:128)+response[matches[owner[i]]];
       if(cnt[p]++==0)used[how++]=p;
    }
    for(int j=0;j<how;j++){
       int i=used[j];sum+=i<128?w*Charge(r,1,cnt[i]):v*Charge(u,1,cnt[i]);cnt[i]=0;
    }
    if(sum>old)throw new Exception("literal violates prior certificate");
    if(sum>largest)largest=sum;
 }
 void Fill(int used,int bits,int spare){
    if(bits==0)Literal(used);
    if(spare>0)for(int d=0;d<10;d++){dig[used]=d;Fill(used+1,bits,spare-1);}
    for(int i=0;i<3;i++)if((bits&(1<<i))!=0){
       int q=words[i],l=width[i];for(int k=l-1;k>=0;k--){dig[used+k]=q%10;q/=10;}
       Fill(used+l,bits^(1<<i),spare);
    }
 }
 void Check(){
   if(ceiling>old)throw new Exception($"proof gap {ceiling} > {old}");
   edges=new int[100][];matches=new int[n];
   for(int i=0;i<100;i++)edges[i]=Enumerable.Range(0,n).Where(t=>names[t].Contains(i.ToString("D2"),StringComparison.Ordinal)).ToArray();
   for(int p=high;p>ceiling;p--){
     if(bins[p]==null)continue;
     foreach(var e in bins[p]){
       words[0]=e.a;words[1]=e.b;words[2]=e.c;width[0]=e.la;width[1]=e.lb;width[2]=e.lc;
       Fill(0,e.lc>0?7:e.lb>0?3:1,9-e.la-e.lb-e.lc);
     }
     ceiling=Math.Max(ceiling,largest);
   }
 }
 void Run(string row,string proof){
   string[] a=row.Split(' '),b=proof.Split(' ');names=a.Skip(8).ToArray();n=names.Length;
   int[] weights=names.Select(Weight).ToArray();w=weights.Min();v=weights.Max()-w;
   var small=Enumerable.Range(0,n).ToList();int first=w;small.AddRange(Enumerable.Range(0,n).Where(i=>weights[i]>first));
   owner=small.ToArray();m=owner.Length-n;
   r=int.Parse(b[5]);u=int.Parse(b[6]);old=int.Parse(b[16]);plain=int.Parse(b[10]);
   bins=new List<Entry>[2048];effort=new int[2048];Init();visited=1;
   foreach(int x in start)Extend(0,0,x,3,x,false);
   if(a[0]!=b[0]||visited!=long.Parse(b[8])||high!=plain||occ[0]!=n||occ[128]!=m)
     throw new Exception($"disagreement J{a[0]} count {visited}/{b[8]} price {high}/{plain}");
   Check();
   Console.WriteLine($"{a[0]} {visited} {high} {old} {max0} {max1} {calls} {largest} {ceiling}");
 }
 static void Main(string[] args){
   deep=args.Length>2&&args[2]=="deep";
   int j=0;var time=Stopwatch.StartNew();var refRows=File.ReadAllLines(args[1]);
   foreach(var row in File.ReadLines(args[0])){
     new Cover().Run(row,refRows[j++]);
     if(j%50==0)Console.Error.WriteLine($"{j} {time.Elapsed.TotalSeconds:F2}s");
   }
   Console.Error.WriteLine($"done {j} {time.Elapsed.TotalSeconds:F2}s");
 }
}
