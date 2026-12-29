using System;
using System.IO;
using System.Linq;
using System.Collections.Generic;
using System.Numerics;
using System.Diagnostics;
// Primal-domain fresh enumeration with a paid rank bound inherited by every subset.
class Fresh {
 int n,h,b,d,P,Q;
 string[] T;int[,] slots;int[] weights;
 int[] aa={0,0,0,0},bb={0,0,0,0};
 int[][] child;
 int[] a=new int[32],c=new int[32],taken=new int[32],labels;
 int[] best=new int[4],which=new int[4];
 int Price(int rank,int s){
   if(s==0)return 0;
   int hold=Math.Max(0,3-s),split=s>rank?rank-1:s;
   return Math.Max(hold,split);
 }
 int[] Bank(int bins,int rank,int count){
    int[] z=new int[count+1];
    for(int i=1;i<=count;i++)z[i]=Price(rank,i);
    for(int k=1;k<bins;k++){
       int[] next=new int[count+1];
       for(int i=0;i<=count;i++)for(int t=0;t<=i;t++)
          next[i]=Math.Max(next[i],z[i-t]+Price(rank,t));
       z=next;
    }
    return z;
 }
 int Singles(int K,int s)=>s>K?K-1:s;
 void Build(){
    child=new int[4][];
    for(int i=1;i<=3;i++){
      int j=i%3+1,k=j%3+1;
      var u=Bank(aa[j],aa[k],n);var v=Bank(aa[k],aa[j],n);
      var x=Bank(bb[j],bb[k],h);var y=Bank(bb[k],bb[j],h);
      child[i]=new int[(n+1)*(h+1)];
      for(int s=1;s<=n;s++)for(int t=0;t<=Math.Min(s,h);t++){
         int stop=Math.Max(0,4*(b+(t>0?d:0))-b*s-d*t);
         int g=b*Singles(P,s)+d*Singles(Q,t);
         int f=Math.Max(b*u[s]+d*x[t],b*v[s]+d*y[t]);
         child[i][s*(h+1)+t]=Math.Max(stop,Math.Max(g,f));
      }
    }
 }
 void Consume(int start,int len,int mode,int q){
   int cnt=0,tall=0,value=0;
   for(int i=0;i<n;i++){
     int k=labels[start+i];
     if(a[k]++==0)taken[cnt++]=k;
     if(i<h&&c[k]++==0)tall++;
   }
   if(child==null){
     aa[len]=Math.Max(aa[len],cnt);bb[len]=Math.Max(bb[len],tall);
   }else{
     for(int t=0;t<cnt;t++){
       int x=taken[t];value+=child[len][a[x]*(h+1)+c[x]];
     }
     if(value>best[len]){best[len]=value;which[len]=1000*mode+q;}
   }
   for(int t=0;t<cnt;t++){int x=taken[t];a[x]=c[x]=0;}
 }
 void Enumerate(){
   int[] dig=new int[3];
   for(int len=1,stop=10;len<=3;len++,stop*=10)for(int q=0;q<stop;q++){
      int u=q;for(int i=len-1;i>=0;i--){dig[i]=u%10;u/=10;}
      for(int i=0;i<n;i++){
        int support=0,seq=0,red=0,previous=0,match=0;
        for(int z=0;z<len;z++){
          int x=slots[i,dig[z]];
          if(x!=0)support++;
          if(x==(1<<z))match|=1<<z;
          if(x!=0 && (previous<<1)==x)red++;
          previous=x;
          int col=seq|x;seq=col&~(col-(2*seq+1));
        }
        labels[i]=support;
        labels[n+i]=BitOperations.PopCount((uint)seq);
        labels[2*n+i]=red;
        labels[3*n+i]=4*(match&1)+BitOperations.PopCount((uint)(match>>1));
        labels[4*n+i]=4*(match>>2)+BitOperations.PopCount((uint)(match&3));
      }
      for(int mode=0;mode<(len==3?5:4);mode++)Consume(n*mode,len,mode,q);
   }
 }
 static int Mass(string t)=>t.Length==6?6:t.Length==7?2:1;
 void Run(string input,string first,string red,string green){
    var row=input.Split(' ');var z=first.Split(' ');var y=red.Split(' ');var g=green.Split(' ');
    if(row[0]!=z[0]||row[0]!=y[0]||row[0]!=g[0])throw new Exception();
    T=row.Skip(8).OrderByDescending(Mass).ToArray();n=T.Length;
    weights=T.Select(Mass).ToArray();b=weights.Min();d=weights.Max()-b;h=weights.Count(x=>x>b);
    slots=new int[n,10];labels=new int[5*n];
    for(int i=0;i<n;i++)for(int j=0;j<T[i].Length;j++)slots[i,T[i][j]-48]=1<<j;
    P=Math.Min(n,Math.Max(10,Math.Max(int.Parse(y[4]),int.Parse(g[4]))));
    Q=Math.Min(h,Math.Max(10,Math.Max(int.Parse(y[5]),int.Parse(g[5]))));
    Enumerate();
    if(aa.Max()!=int.Parse(z[5])||bb.Max()!=int.Parse(z[6]))throw new Exception("fresh rank J"+z[0]);
    Build();Enumerate();
    Console.WriteLine($"{row[0]} {aa[1]} {aa[2]} {aa[3]} {bb[1]} {bb[2]} {bb[3]} {P} {Q} {best[1]} {best[2]} {best[3]} {which[1]} {which[2]} {which[3]} {best.Max()}");
 }
 static void Main(string[] args){
    string[] x=File.ReadAllLines(args[1]),y=File.ReadAllLines(args[2]),z=File.ReadAllLines(args[3]);int i=0;
    foreach(string line in File.ReadLines(args[0])){
       new Fresh().Run(line,x[i],y[i],z[i]);i++;
    }
    Console.Error.WriteLine($"fresh checks {i}");
 }
}
