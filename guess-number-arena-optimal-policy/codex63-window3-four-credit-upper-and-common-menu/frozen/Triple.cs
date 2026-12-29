using System;
using System.IO;
using System.Linq;
using System.Collections.Generic;
using System.Numerics;
using System.Diagnostics;
using System.Runtime.CompilerServices;

// Independent public-rule verification. The input is static, one row per J.
class Triple {
 static int[] kind=new int[128],length=new int[128];
 static List<string> names=new();
 static void Init(){
   for(int m=0;m<128;m++){
     List<int> runs=new();
     for(int i=0;i<7;){
       if((m>>i&1)==0){i++;continue;}
       int j=i;while(i<7 && (m>>i&1)!=0)i++;
       runs.Add(i-j+2);
     }
     runs.Sort();string key=string.Join(",",runs);
     int k=names.IndexOf(key);if(k<0){k=names.Count;names.Add(key);}
     kind[m]=k;length[k]=runs.Sum();
   }
 }
 int n,nhi,lo,hi;string[] T;
 int[] rank=new int[2];int[][] pos;
 int[] wt;byte[] seen;
 int[] pop=new int[256];int[] gain=new int[256*256];int total;
 int[][] incidence=new int[1000][],adj=new int[1000][];int[] active;
 int best,peak,safe,need,samples,probes;string witness;long visits;
 int[] forced=new int[256], bins=new int[128];int[] poplit=new int[256];
 int[] lookup=new int[100];int[] head,tail;
 int[] cPrice=new int[2*256];int[] touched=new int[256];
 void BuildLiteral(){
    head=new int[n];tail=new int[n];
    for(int i=0;i<n;i++){
       int a=0,b=0;
       for(int k=1;k<T[i].Length;k++){
         int j=(T[i][k-1]-48)*10+T[i][k]-48;
         lookup[j]=k;
       }
       for(int j=0;j<10;j++)if(pos[i][j]>=0&&pos[i][j]+1<T[i].Length){
          if(j<5)a|=(T[i][pos[i][j]+1]-47)<<(4*j);
          else b|=(T[i][pos[i][j]+1]-47)<<(4*(j-5));
       }
       head[i]=a;tail[i]=b;
    }
    for(int mask=0;mask<256;mask++){
       int tr=(mask&(mask>>1))&127;
       forced[mask]=kind[tr]*5+BitOperations.PopCount((uint)mask)-(tr==0?0:length[kind[tr]]-names[kind[tr]].Split(',').Length);
    }
    for(int a=0;a<(nhi>0?2:1);a++){
      int[] cc=Table(n,rank[a],1);
      for(int k=1;k<=n;k++)cPrice[a*256+k]=(a==0?lo:hi-lo)*(cc[k]-cc[k-1]);
    }
 }
 int[] da=new int[8],db=new int[8];int calls;
 void Quote(int w,int len){
   int c=w%10,z=0;w/=10;
   for(int i=0;i<len-1;i++){
     int a=w%10;w/=10;da[i]=a*4;db[i]=c+1;c=a;
   }
   int nt=0;calls++;
   for(int t=0;t<n;t++){
     int mask=0;long nb=(uint)head[t]|((long)tail[t]<<20);
     for(int i=0;i<len-1;i++)if(((nb>>da[i])&15)==db[i])mask|=1<<i;
     int k=forced[mask];
     if(poplit[k]==0)touched[nt++]=k;
     z+=cPrice[++poplit[k]];
     if(wt[t]>lo)z+=cPrice[256+(++poplit[128+k])];
   }
   for(int i=0;i<nt;i++){int k=touched[i];poplit[k]=poplit[128+k]=0;}
   samples=Math.Max(samples,z);
 }
 static int[] ten={1,10,100,1000,10000,100000,1000000,10000000,100000000,1000000000};
 void Join(int taken,int w,int len,int blocks,int width){
   if(taken==(1<<blocks)-1){
     Quote(w,len);
     if(len==8)for(int d=0;d<10;d++)Quote(w*10+d,9);
     return;
   }
   for(int b=0;b<blocks;b++)if((taken>>b&1)==0){
     int next=taken|(1<<b),nl=len+lens[b],mul=ten[lens[b]];
     Join(next,w*mul+words[b],nl,blocks,width);
     if(width==8)for(int d=0;d<10;d++)Join(next,(w*10+d)*mul+words[b],nl+1,blocks,9);
   }
 }
 int[] words=new int[4],lens=new int[4];
 static int Val(string s)=>s.Length switch{6=>6,7=>2,8 or 9=>1,_=>throw new Exception(s)};
 void Ranks(){
   pos=T.Select(t=>Enumerable.Range(0,10).Select(d=>t.IndexOf((char)(d+48))).ToArray()).ToArray();
   for(int len=1;len<=3;len++) for(int num=0;num<(len==1?10:len==2?100:1000);num++){
     int a=len==3?num/100:len==2?num/10:num,b=len==3?num/10%10:len==2?num%10:0,c=num%10;
     ulong r0=0,r1=0;
     for(int i=0;i<n;i++){
       int x=pos[i][a],y=len<2?-1:pos[i][b],z=len<3?-1:pos[i][c];
       int yel=(x>=0?1:0)+(y>=0?1:0)+(z>=0?1:0);
       int l=x>=0&&y>x&&z>y?3:(x>=0&&(y>x||z>x)||y>=0&&z>y)?2:yel==0?0:1;
       int red=(x>=0&&y==x+1?1:0)+(y>=0&&z==y+1?1:0);
       int g1=(x==0?3:0)+(y==1?1:0)+(z==2?1:0);
       int g2=(x==0?2:0)+(y==1?2:0)+(z==2?1:0);
       ulong mask=(1UL<<yel)|(1UL<<(4+l))|(1UL<<(8+red))|(1UL<<(11+g1))|(1UL<<(17+g2));
       r0|=mask;if(wt[i]>lo)r1|=mask;
     }
     for(int j=0;j<2;j++){
       ulong a0=j==0?r0:r1;
       int r=Math.Max(BitOperations.PopCount(a0&15),BitOperations.PopCount((a0>>4)&15));
       r=Math.Max(r,BitOperations.PopCount((a0>>8)&7));
       r=Math.Max(r,BitOperations.PopCount((a0>>11)&63));
       if(len==3)r=Math.Max(r,BitOperations.PopCount((a0>>17)&63));
       rank[j]=Math.Max(rank[j],r);
     }
   }
 }
 static int[] Table(int count,int r,int bins){
   int[] f=new int[count+1];
   for(int s=1;s<=count;s++)f[s]=Math.Max(3-s,s<=r?s:r-1);
   int[] v=(int[])f.Clone();
   for(int b=2;b<=bins;b++)for(int s=count;s>0;s--)
     for(int a=1;a<=s;a++)v[s]=Math.Max(v[s],v[s-a]+f[a]);
   return v;
 }
 void InitPrices(){
   for(int j=0;j<(nhi>0?2:1);j++){
     int size=j==0?n:nhi,mul=j==0?lo:hi-lo;
     pop[j*128]=size;
     for(int k=0;k<names.Count;k++)if(length[k]<=9){
       int[] cost=Table(size,rank[j],(9-length[k])/2+1);
       for(int s=1;s<=size;s++)gain[(k+j*128)*256+s]=mul*(cost[s]-cost[s-1]);
       if(k==0)total+=mul*cost[size];
     }
   }
   best=total;witness="-";
 }
 void Graph(){
   for(int a=0;a<1000;a++){
     string k=a.ToString("D3");
     int[] arr=Enumerable.Range(0,n).Where(i=>T[i].Contains(k,StringComparison.Ordinal)).ToArray();
     if(arr.Length!=0)incidence[a]=arr;
   }
   active=Enumerable.Range(0,1000).Where(a=>incidence[a]!=null).ToArray();
   foreach(int a in active){
     List<int> after=new();
     foreach(int b in active){
       if(a%100==b/10)after.Add(b);
       if(a%10==b/100 && incidence[a%100*10+b/10%10]==null)after.Add(1000+b);
     }
     adj[a]=after.ToArray();
   }
 }
 [MethodImpl(MethodImplOptions.AggressiveInlining)]
 void Change(int from,int to){
    total-=gain[from*256+pop[from]--];
    total+=gain[to*256+(++pop[to])];
 }
 // Start at p. adj moves are by one or two digits. Components of disjoint
 // support are packed without unused positions and sorted by (length,word).
 void Walk(int p,int a,int dep,int w,int l){
   int before=total,bit=1<<p;
   int[] hit=incidence[a];
   foreach(int t in hit){
     int old=seen[t],next=old|bit,from=kind[old],to=kind[next];
     seen[t]=(byte)next;Change(from,to);if(wt[t]>lo)Change(from+128,to+128);
   }
   bool ok=dep==0||l>lens[dep-1]||l==lens[dep-1]&&w>=words[dep-1];
   if(ok){
     words[dep]=w;lens[dep]=l;
     visits++;
     if(total>peak)peak=total;
     if(total>best){
       best=total;witness=string.Join("+",Enumerable.Range(0,dep+1).Select(i=>words[i].ToString("D"+lens[i])));
     }
     if(total>safe){
       if(p>=5 && calls<5000){
          probes++;Join(0,0,0,dep+1,p+3);safe=Math.Max(safe,samples);
       }else safe=total;
     }
     if(p+l<=6)foreach(int b in active)Walk(p+3,b,dep+1,b,3);
   }
   if(p<6)foreach(int code in adj[a]){
     if(code<1000)Walk(p+1,code,dep,w*10+code%10,l+1);
     else if(p<5)Walk(p+2,code-1000,dep,w*100+code%100,l+2);
   }
   foreach(int t in hit){
     int next=seen[t],old=next^bit,from=kind[old],to=kind[next];
     pop[from]++;pop[to]--;if(wt[t]>lo){pop[from+128]++;pop[to+128]--;}
     seen[t]=(byte)old;
   }
   total=before;
 }
 void Run(string line){
   string[] col=line.Split(' ',StringSplitOptions.RemoveEmptyEntries);
   T=col.Skip(8).ToArray();n=T.Length;wt=T.Select(Val).ToArray();lo=wt.Min();hi=wt.Max();nhi=wt.Count(x=>x>lo);
   if(wt.Distinct().Count()>2||n>=256)throw new Exception();
   seen=new byte[n];Ranks();InitPrices();Graph();BuildLiteral();
   need=new[]{1,3,4,5,7}.Select(i=>int.Parse(col[i])).Max();
   safe=Math.Max(need,best);
   int baseval=total;
   foreach(int a in active)Walk(0,a,0,a,3);
   if(pop[0]!=n||pop[128]!=nhi||seen.Any(t=>t!=0))throw new Exception();
   Console.WriteLine($"{col[0]} {n} {lo} {hi} {nhi} {rank[0]} {rank[1]} {active.Length} {visits+1} {baseval} {best} {witness} {need} {probes} {calls} {samples} {Math.Min(safe,best)}");
 }
 static void Main(string[] args){
   Init();int count=0;var sw=Stopwatch.StartNew();
   foreach(string line in File.ReadLines(args[0])){
     if(args.Length>1&&count>=int.Parse(args[1]))break;
     new Triple().Run(line);count++;
     if(count%50==0)Console.Error.WriteLine($"{count} {sw.Elapsed.TotalSeconds:F2}s");
   }
   Console.Error.WriteLine($"done {count} {sw.Elapsed.TotalSeconds:F2}s");
 }
}
