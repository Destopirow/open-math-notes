using System;
using System.IO;
using System.Diagnostics;
using System.Collections.Generic;
using System.Linq;
class Column{
 int[] value,pop=new int[100],choice=new int[9],dim;int[][][] block=new int[9][][];int[][] letters=new int[9][];
 int cur,cut,best=-1;string word="-";long leaves;
 int Remove(int x)=>x==1?-1:x==2?1:0;
 void Visit(int p){
    if(p==dim.Length){
       leaves++;
       if(cur>best){best=cur;word=string.Concat(choice)+"."+cut;}
       return;
    }
    int k=dim[p],dx=k<cut?10:1;
    foreach(int d in letters[k]){
       int old=cur;choice[k]=d;
       foreach(int t in block[k][d]){
         int a=value[t],b=a+dx;value[t]=b;
         cur+=Remove(pop[a]--)-Remove(++pop[b]);
       }
       Visit(p+1);
       foreach(int t in block[k][d]){
         int a=value[t];value[t]-=dx;pop[a]--;pop[a-dx]++;
       }
       cur=old;
    }
 }
 static int LCS(string a,string b){
    int[] v=new int[10],w=new int[10];
    foreach(char c in a){for(int t=1;t<=b.Length;t++)w[t]=c==b[t-1]?v[t-1]+1:Math.Max(v[t],w[t-1]);var tmp=w;w=v;v=tmp;}
    return v[b.Length];
 }
 static int cap(int n,int r)=>n<=r?n:r-1;
 void Run(string line){
    string[] f=line.Split(' '),T=f.Skip(3).ToArray();int n=T.Length;value=new int[n];pop[0]=n;
    int y=cap(n,Math.Min(10,T.Select(x=>string.Concat(x.OrderBy(v=>v))).Distinct().Count()));
    int l=0;
    for(int i=0;i<n;i++)for(int j=0;j<i;j++)l=Math.Max(l,Math.Max(T[i].Length,T[j].Length)-LCS(T[i],T[j]));
    l=cap(n,l+1);
    var active=new List<int>();
    for(int k=0;k<9;k++){
       var digit=T.Select(t=>t.Length<=k?-1:t[k]-48).ToArray();
       if(digit.Distinct().Count()==1)continue;
       active.Add(k);block[k]=new int[10][];
       for(int d=0;d<10;d++)block[k][d]=Enumerable.Range(0,n).Where(t=>digit[t]==d).ToArray();
       int spare=Array.FindIndex(block[k],x=>x.Length==0);
       if(spare==-1)throw new Exception("no common inactive letter");
       letters[k]=Enumerable.Range(0,10).Where(d=>d==spare||block[k][d].Length>0).ToArray();
    }
    dim=active.OrderBy(k=>letters[k].Length).ToArray();
    int m=dim.Length;
    var cuts=m<=1?new int[]{1}:active.Skip(1).OrderByDescending(i=>active.Count(k=>k<i)*active.Count(k=>k>=i)).ToArray();
    foreach(int c in cuts){
       cut=c;int a=active.Count(z=>z<c);
       if(cap(n,(1+a)*(1+m-a))<=best)continue;
       Visit(0);
    }
    Console.WriteLine($"{f[0]} {n} {y} {l} {best} {word} {leaves}");
 }
 static void Main(string[] args){
   var sw=Stopwatch.StartNew();int i=0;
   foreach(var s in File.ReadLines(args[0])){new Column().Run(s);if(++i%800==0)Console.Error.WriteLine($"{i} {sw.Elapsed.TotalSeconds:F1}");}
   Console.Error.WriteLine($"done {i} {sw.Elapsed.TotalSeconds:F1}");
 }
}
