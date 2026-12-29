using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Diagnostics;
using System.Runtime.CompilerServices;
class Grid {
 int n,h,b,d,r,u,id;
 int[][] digits=new int[9][];int[] first,second;
 static bool wide;
 int[][][] columns=new int[9][][];
 int[] score,row,pop,diff,count;
 int value,all,heavy,price,rank,high;
 int[] w=new int[9],spare=new int[9];
 int split,upperL,upperH,upperCost;
 long oldleaves,leaves,rows,skip;
 string wp="-",wa="-",wh="-";
 string Code()=>string.Concat(w)+"."+split;
 static int W(string t)=>t.Length==6?6:t.Length==7?2:1;
 static int F(int r,int s)=>s==0?0:Math.Max(3-s,s<=r?s:r-1);
 static int B(int r,int k,int s)=>s==0?0:s<=k?2*s:r==1?2*(k-1)+(s==k+1?1:0):s>k*r?k*r-1:s+k-(s-k+r-2)/(r-1);
 [MethodImpl(MethodImplOptions.AggressiveInlining)]
 void Push(int i,int amount){
    int a=score[i],q=a+amount;score[i]=q;
    int x=pop[a]--,y=++pop[q];
    value+=diff[y]-diff[x];all+=(y==1?1:0)-(x==1?1:0);
    if(i<h){
       x=pop[a+100]--;y=++pop[q+100];value+=diff[y+256]-diff[x+256];
       heavy+=(y==1?1:0)-(x==1?1:0);
    }
 }
 int[][][] compressed=new int[9][][];int[][] colD=new int[9][];
 void Tail(int at){
   if(at==second.Length){
      leaves++;
      if(value>price){price=value;wp=Code();}
      if(all>rank){rank=all;wa=Code();}
      if(heavy>high){high=heavy;wh=Code();}
      return;
   }
   int p=second[at];
   for(int i=0;i<compressed[p].Length;i++){
      w[p]=colD[p][i];var z=compressed[p][i];
      foreach(int t in z)Push(t,1);
      Tail(at+1);
      foreach(int t in z)Push(t,-1);
   }
 }
 int[] tags=new int[10],vAll=new int[10],vH=new int[10],tmp=new int[10],sup=new int[10];
 bool[] isvar=new bool[9*10];int[] cc=new int[10];
 void Variable(int p,int size,int[] extent,bool record){
    for(int i=0;i<10;i++)tmp[i]=-2;
    for(int i=0;i<size;i++){
       int j=row[i],x=digits[p][i];
       if(tmp[j]==-2)tmp[j]=x;
       else if(tmp[j]!=x)tmp[j]=-3;
    }
    for(int i=0;i<10;i++){
       bool z=tmp[i]==-3;
       if(z)extent[i]++;
       if(record)isvar[p*10+i]=z;
    }
 }
 void Branch(){
    rows++;
    Array.Clear(count);Array.Clear(vAll);Array.Clear(vH);
    for(int i=0;i<n;i++){count[row[i]]++;if(i<h)count[10+row[i]]++;}
    foreach(int p in second){Variable(p,n,vAll,true);if(h>0)Variable(p,h,vH,false);}
    upperL=upperH=upperCost=0;
    for(int k=0;k<10;k++){
       int x=count[k],y=count[k+10];
       upperL+=Math.Min(x,vAll[k]+1);upperH+=Math.Min(y,vH[k]+1);
       upperCost+=b*B(r,vAll[k]+1,x)+d*B(u,vH[k]+1,y);
    }
    if(upperL<=rank&&upperH<=high&&upperCost<=price){skip++;return;}
    // A selected digit which translates an entire fixed row entails no
    // difference of replies in that row. Suppress all such translations.
    foreach(int p in second){
       int seen=0;foreach(int t in Enumerable.Range(0,n))if(isvar[10*p+row[t]]&&digits[p][t]>=0)seen|=1<<digits[p][t];
       int[] ids=Enumerable.Range(0,10).Where(x=>((seen>>x)&1)!=0).Append(spare[p]).ToArray();
       colD[p]=ids;var arr=new int[ids.Length][];
       for(int k=0;k<ids.Length;k++)arr[k]=columns[p][ids[k]].Where(t=>isvar[10*p+row[t]]).ToArray();
       compressed[p]=arr;
    }
    Array.Clear(pop);all=heavy=value=0;
    for(int t=0;t<n;t++){
       int k=10*row[t];score[t]=k;
       if(++pop[k]==1)all++;
       value+=diff[pop[k]];
       if(t<h){if(++pop[100+k]==1)heavy++;value+=diff[256+pop[100+k]];}
    }
    int original=value;Tail(0);if(original!=value)throw new Exception("restore");
 }
 void Head(int k){
    if(k==first.Length){Branch();return;}
    int p=first[k];
    for(int i=0;i<10;i++)if(columns[p][i].Length!=0||i==spare[p]){
       w[p]=i;
       foreach(int t in columns[p][i])row[t]++;
       Head(k+1);foreach(int t in columns[p][i])row[t]--;
    }
 }
 int Product(int[] side){int cost=1;foreach(int p in side)cost*=cc[p];return cost;}
 void Run(string line,string rim){
    var a=line.Split(' ');var m=rim.Split(' ');if(a[0]!=m[0])throw new Exception();
    id=int.Parse(a[0]);r=int.Parse(a[8]);u=int.Parse(a[9]);
    var T=a.Skip(14).OrderByDescending(W).ToArray();n=T.Length;b=W(T[n-1]);d=W(T[0])-b;h=T.Count(t=>W(t)>b);
    var live=new List<int>();long size=1;
    for(int p=0;p<9;p++){
       digits[p]=T.Select(t=>p<t.Length?t[p]-48:-1).ToArray();
       if(digits[p].Distinct().Count()==1)continue;
       cc[p]=digits[p].Where(x=>x>=0).Distinct().Count()+1;
       size*=cc[p];live.Add(p);
    }
    if(!wide&&size<=1200000){Console.WriteLine($"{id} keep");return;}
    if(live.Count<2)throw new Exception("requires at least two coordinates");
    foreach(int p in live){
       columns[p]=Enumerable.Range(0,10).Select(i=>Enumerable.Range(0,n).Where(t=>digits[p][t]==i).ToArray()).ToArray();
       spare[p]=Array.FindIndex(columns[p],v=>v.Length==0);if(spare[p]<0)throw new Exception("no null");
    }
    score=new int[n];row=new int[n];count=new int[20];pop=new int[200];diff=new int[512];
    for(int i=1;i<=n;i++){diff[i]=b*(F(r,i)-F(r,i-1));diff[i+256]=d*(F(u,i)-F(u,i-1));}
    price=int.Parse(a[1]);rank=10;high=Math.Min(h,10);
    foreach(int c in Enumerable.Range(1,live.Count-1).OrderByDescending(i=>i*(live.Count-i))){
       first=live.Take(c).ToArray();second=live.Skip(c).ToArray();split=live[c];
       if(Product(first)>Product(second)){var z=first;first=second;second=z;}
       second=second.OrderBy(p=>cc[p]).ToArray();oldleaves+=size;
       Head(0);
    }
    Console.WriteLine($"{id} {price} {rank} {high} {rows} {skip} {oldleaves} {leaves} {wp} {wa} {wh}");
 }
 static void Main(string[] args){
   wide=args.Length>2&&args[2]=="wide";
   var all=File.ReadAllLines(args[1]);int i=0,j=0;var timer=Stopwatch.StartNew();
   foreach(string row in File.ReadLines(args[0])){
      var g=new Grid();g.Run(row,all[i++]);if(g.rows>0)Console.Error.WriteLine($"{++j} J{g.id} {timer.Elapsed.TotalSeconds:F1}s");
   }
 }
}
