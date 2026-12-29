using System;
using System.Collections.Generic;
using System.Linq;
using System.Numerics;
using System.IO;
// If a nonconstant L word has a reply gap >=6 on this common support,
// some seven-letter subsequence necessarily survives. Pad to length nine.
class Long {
 static void Main(){
  var T=File.ReadLines("roots.txt").Single(a=>a.StartsWith("9414 ")).Split(' ').Skip(16).ToArray();
  if(T.Length!=38||T.Any(t=>string.Concat(t.OrderBy(x=>x))!="01234567"))throw new Exception();
  HashSet<string> pattern=new();HashSet<int> words=new();
  foreach(var t in T)for(int i=0;i<8;i++)pattern.Add(t.Remove(i,1));
  foreach(string z in pattern)for(int a=0;a<9;a++)for(int b=a+1;b<9;b++){
   int v=0;
   for(int k=0,d=0;k<9;k++)v=v*10+(k==a||k==b?0:z[d++]-48);
   int m=(int)Math.Pow(10,8-a),p=(int)Math.Pow(10,8-b);
   for(int i=0;i<10;i++)for(int j=0;j<10;j++)words.Add(v+i*m+j*p);
  }
  int[][] pos=T.Select(t=>Enumerable.Range(0,10).Select(i=>t.Contains((char)(48+i))?1<<t.IndexOf((char)(48+i)):0).ToArray()).ToArray();
  int best=-1,here=0,full=0;int[] q=new int[9],bin=new int[9],dist=new int[80];
  foreach(int v in words){
   int tmp=v;for(int k=8;k>=0;k--){q[k]=tmp%10;tmp/=10;}
   Array.Clear(bin);
   foreach(int[] t in pos){
    int x=0;
    for(int i=0;i<9;i++){int y=x|t[q[i]];x=y&~(y-2*x-1);}
    bin[BitOperations.PopCount((uint)x)]++;
   }
   if(Array.FindLastIndex(bin,x=>x>0)-Array.FindIndex(bin,x=>x>0)<6)continue;
   int value=0;foreach(int s in bin)if(s>0)value+=s==1?2:s<=6?s:5;
   full++;dist[value]++;
   if(value>best||value==best&&v<here){best=value;here=v;}
  }
  Console.WriteLine($"{pattern.Count} {words.Count} {full} {best} {here:D9} "+string.Join(" ",Enumerable.Range(0,80).Where(k=>dist[k]>0).Select(k=>$"{k}/{dist[k]}")));
 }
}
