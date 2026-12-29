using System;
using System.IO;
using System.Linq;
using System.Collections.Generic;
using System.Diagnostics;
using System.Runtime.CompilerServices;
// Complementary G relaxation. The 9 coordinates carry one common question.
// Inactive letters are allowed even at a saturated position.
class Green {
 int n,heavy,unit,unit2;int[] h,rank;string[] T;
 int[] cur,pop,shift,seq;int[][][] picks;
 int[] diff;
 int cost,full,sub,max,maxn,maxh,cut;
 long count,size;
 static int F(int r,int n)=>n==0?0:Math.Max(3-n,n<=r?n:r-1);
 static int Weight(string t)=>t.Length==6?6:t.Length==7?2:1;
 [MethodImpl(MethodImplOptions.AggressiveInlining)]
 void Update(int i,int s){
    int a=cur[i],b=a+s;cur[i]=b;
    int x=pop[a]--,y=++pop[b];
    cost+=diff[y]-diff[x];
    full+=(y==1?1:0)-(x==1?1:0);
    if(h[i]>unit){
       x=pop[a+100]--;y=++pop[b+100];
       cost+=diff[y+256]-diff[x+256];sub+=(y==1?1:0)-(x==1?1:0);
    }
 }
 void Dfs(int at){
   if(at==seq.Length){
     count++;max=Math.Max(max,cost);maxn=Math.Max(maxn,full);maxh=Math.Max(maxh,sub);return;
   }
   int p=seq[at],s=p<cut?10:1;
   foreach(int[] block in picks[p]){
      foreach(int i in block)Update(i,s);
      Dfs(at+1);
      foreach(int i in block)Update(i,-s);
   }
 }
 void Run(string input,string triple){
   var v=input.Split(' ');var z=triple.Split(' ');if(v[0]!=z[0])throw new Exception();
   T=v.Skip(8).ToArray();n=T.Length;h=T.Select(Weight).ToArray();unit=h.Min();unit2=h.Max()-unit;heavy=h.Count(w=>w>unit);
   rank=new int[]{int.Parse(z[5]),int.Parse(z[6])};
   cur=new int[n];pop=new int[200];diff=new int[512];
   for(int j=1;j<=n;j++)for(int d=0;d<2;d++)
      diff[j+256*d]=(d==0?unit:unit2)*(F(rank[d],j)-F(rank[d],j-1));
   picks=new int[9][][];List<int> live=new();size=1;
   for(int k=0;k<9;k++){
      var blocks=Enumerable.Range(0,n).Where(i=>k<T[i].Length).GroupBy(i=>T[i][k]).Select(x=>x.ToArray()).ToList();
      if(blocks.Count==0||blocks.Count==1&&blocks[0].Length==n)continue;
      live.Add(k);blocks.Add(Array.Empty<int>());picks[k]=blocks.ToArray();size*=blocks.Count;
   }
   seq=live.OrderBy(p=>picks[p].Length).ToArray();
   pop[0]=n;pop[100]=heavy;
   cost=unit*F(rank[0],n)+unit2*F(rank[1],heavy);full=1;sub=heavy==0?0:1;
   int start=cost,dim=seq.Length;
   // Constant positions provide translations only. A single-coordinate
   // sum is coarser than every split of that same vector.
   var cuts=dim<2?new int[]{0}:live.Skip(1).OrderByDescending(p=>live.Count(q=>q<p)*live.Count(q=>q>=p)).ToArray();
   foreach(int c in cuts){
     cut=c;int a=live.Count(p=>p<c),b=dim-a;
     int r=(a+1)*(b+1),pr=unit*Math.Max(2,rank[0])*r+unit2*Math.Max(2,rank[1])*r;
     if(r<=maxn&&Math.Min(heavy,r)<=maxh&&pr<=max)continue;
     if(size>1200000){
       max=Math.Max(max,pr);maxn=Math.Max(maxn,Math.Min(n,r));maxh=Math.Max(maxh,Math.Min(heavy,r));
     }else Dfs(0);
     if(cost!=start||full!=1||pop[0]!=n||pop[100]!=heavy)throw new Exception();
   }
   Console.WriteLine($"{v[0]} {size} {dim} {count} {maxn} {maxh} {max}");
 }
 static void Main(string[] args){
   int j=0;var w=Stopwatch.StartNew();var r=File.ReadAllLines(args[1]);
   foreach(var line in File.ReadLines(args[0])){
     new Green().Run(line,r[j++]);
     if(j%50==0)Console.Error.WriteLine($"{j} {w.Elapsed.TotalSeconds:F1}s");
   }
   Console.Error.WriteLine($"done {j} {w.Elapsed.TotalSeconds:F1}s");
 }
}
