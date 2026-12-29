using System;
using System.IO;
using System.Numerics;
using System.Collections.Generic;
using System.Linq;
// Regenerate every first cheap partition, using literal positions. No B4 Gates input.
readonly record struct Names(ulong a,ulong b,ulong c){
 public static Names operator &(Names x,Names y)=>new(x.a&y.a,x.b&y.b,x.c&y.c);
 public static Names operator |(Names x,Names y)=>new(x.a|y.a,x.b|y.b,x.c|y.c);
 public int size=>BitOperations.PopCount(a)+BitOperations.PopCount(b)+BitOperations.PopCount(c);
 public bool empty=>(a|b|c)==0;
 public static Names Unit(int i)=>i<64?new(1UL<<i,0,0):i<128?new(0,1UL<<i,0):new(0,0,1UL<<(i-128));
 public string List(int n){var z=this;return string.Join(",",Enumerable.Range(0,n).Where(i=>!(z&Unit(i)).empty));}
}
record Act(string label,Names[] cells);
class Deck {
 int J,n,h,unit,extra,K,H,low,high,other,floor;string[] T;
 Names heavy;
 int[] ar,hr;List<Act>[] bank={new(),new(),new()};
 static int W(string t)=>t.Length==6?6:t.Length==7?2:1;
 static int One(int k,int n)=>Math.Min(n,k-(n>k?1:0));
 static int Point(int k,int s)=>s==0?0:Math.Max(3-s,One(k,s));
 static int Capacity(int k,int r,int s)=>s==0?0:s<=k?2*s:r==1?2*(k-1)+(s==k+1?1:0):s>k*r?k*r-1:s+k-(s-k+r-2)/(r-1);
 int Submit(Names m,int b){if(m.empty)return 0;int x=(m&heavy).size;return Math.Max(0,(b+1)*(unit+(x>0?extra:0))-m.size*unit-x*extra);}
 static int Reply(string q,string t,int op){
    int a=t.IndexOf(q[0]),b=q.Length>1?t.IndexOf(q[1]):-1,c=q.Length>2?t.IndexOf(q[2]):-1;
    if(op==0)return (a>=0?1:0)+(b>=0?1:0)+(c>=0?1:0);
    if(op==1)return 0<=a&&a<b&&b<c?3:a>=0&&(b>a||c>a)||b>=0&&c>b?2:Math.Max(a,Math.Max(b,c))>=0?1:0;
    if(op==2)return (a>=0&&a+1==b?1:0)+(b>=0&&b+1==c?1:0);
    return op==3?(a==0?3:0)+(b==1?1:0)+(c==2?1:0):(a==0?1:0)+(b==1?1:0)+(c==2?3:0);
 }
 void Build(int i){
    int len=i+1,limit=len==1?10:len==2?100:1000;var flags=new char[n];int[] ids=new int[8];Names[] parts=new Names[6];
    var seen=new HashSet<string>();int rr=0,hh=0;
    for(int a=0;a<limit;a++){
       string q=a.ToString("D"+len);
       for(int k=0;k<(i==2?5:4);k++){
         int count=0,hi=0;Array.Clear(ids);Array.Clear(parts);
         for(int j=0;j<n;j++){
            int v=Reply(q,T[j],k);
            if(ids[v]==0){ids[v]=++count;if(j<h)hi++;}
            flags[j]=(char)(ids[v]+48);parts[ids[v]-1]|=Names.Unit(j);
         }
         if(!seen.Add(new string(flags)))continue;
         string mode=k==0?"Y":k==1?"L":k==2?"R":k==3?(i==0?"G0":"G1"):"G2";
         bank[i].Add(new Act(mode+"."+q,parts.Take(count).ToArray()));
         rr=Math.Max(rr,count);hh=Math.Max(hh,hi);
       }
    }
    if(rr!=ar[i]||hh!=hr[i])throw new Exception($"bank J{J} {i} {rr} {hh}");
 }
 int P2(Names m,int w)=>unit*Point(ar[w],m.size)+extra*Point(hr[w],(m&heavy).size);
 Dictionary<Names,int>[] memo={new(),new(),new()};
 int Bell2(Names m,int w){
    if(m.empty)return 0;
    if(memo[w].TryGetValue(m,out int value))return value;
    value=Submit(m,2);int aim=P2(m,w);
    foreach(var q in bank[w]){
       if(value==aim)break;
       int y=0;foreach(var s in q.cells)y+=Submit(m&s,1);
       if(y>value)value=y;
    }
    if(value>aim)throw new Exception("two-coin relaxation");
    if(memo[w].Count<90000)memo[w].Add(m,value);
    return value;
 }
 int CheapCap(Names m,int w,int v)=>unit*Capacity(ar[w],ar[v],m.size)+extra*Capacity(hr[w],hr[v],(m&heavy).size);
 int Order(Names m,int w,int v){
    int value=0,aim=CheapCap(m,w,v);
    foreach(var q in bank[w]){
       if(value==aim)break;
       int potential=0;foreach(var s in q.cells)potential+=P2(m&s,v);
       if(potential<=value)continue;
       int y=0;foreach(var s in q.cells)y+=Bell2(m&s,v);
       if(y>value)value=y;
    }
    if(value>aim)throw new Exception("three-coin relaxation");
    return value;
 }
 int Pay(Names m)=>unit*One(K,m.size)+extra*One(H,(m&heavy).size);
 Dictionary<Names,int> reg=new();int id(Names m){if(!reg.TryGetValue(m,out int z)){z=reg.Count;reg.Add(m,z);}return z;}
 Dictionary<(int,int),string> values=new();
 List<string> compete=new();
 void Run(string row,bool deep){
    var z=row.Split(' ');J=int.Parse(z[0]);low=int.Parse(z[1]);high=int.Parse(z[2]);other=Math.Max(low,z.Skip(4).Take(4).Select(int.Parse).Max());
    floor=deep?low:other;
    K=int.Parse(z[8]);H=int.Parse(z[9]);ar=z.Skip(10).Take(3).Select(int.Parse).ToArray();hr=z.Skip(13).Take(3).Select(int.Parse).ToArray();
    T=z.Skip(16).ToArray();n=T.Length;unit=W(T[^1]);extra=W(T[0])-unit;h=T.Count(t=>W(t)>unit);
    for(int t=0;t<h;t++)heavy|=Names.Unit(t);
    for(int i=0;i<3;i++)Build(i);
    int max=0,max2=0,dropped=0;
    for(int i=0;i<3;i++){
      int w=(i+1)%3,v=(i+2)%3;
      foreach(var a in bank[i]){
         int bill=0;foreach(var m in a.cells)bill+=Math.Max(Pay(m),Math.Max(Submit(m,3),Math.Max(CheapCap(m,w,v),CheapCap(m,v,w))));
         max=Math.Max(max,bill);
         if(bill<=floor){dropped=Math.Max(dropped,bill);continue;}
         int[] mem=new int[a.cells.Length];int exact=0;
         for(int j=0;j<mem.Length;j++){
            Names m=a.cells[j];int k=id(m);mem[j]=k;
            if(!values.TryGetValue((k,i),out string block)){
               int a1=Order(m,w,v),a2=Order(m,v,w),stop=Submit(m,3);
               int c=Math.Max(stop,Math.Max(a1,a2));
               block=$"{Math.Max(c,Pay(m))} {c} {Pay(m)} {a1} {a2} {stop}";
               values.Add((k,i),block);
            }
            exact+=int.Parse(block.Split(' ')[0]);
         }
         if(exact>bill)throw new Exception();
         if(exact<=floor){dropped=Math.Max(dropped,exact);continue;}
         max2=Math.Max(max2,exact);compete.Add($"P {i} {a.label} {bill} {exact} {string.Join(' ',mem)}");
      }
    }
    Console.WriteLine($"J {J} {floor} {max} {max2} {dropped} {bank[0].Count} {bank[1].Count} {bank[2].Count} {reg.Count} {compete.Count}");
    foreach(var p in reg.OrderBy(x=>x.Value))Console.WriteLine($"S {p.Value} {p.Key.List(n)}");
    foreach(var p in values.OrderBy(x=>x.Key))Console.WriteLine($"V {p.Key.Item1} {p.Key.Item2} {p.Value}");
    foreach(var p in compete)Console.WriteLine(p);
 }
 static void Main(string[] args){
    var pr=File.ReadAllLines(args[1]).Select(int.Parse).ToHashSet();
    int n=0;foreach(string line in File.ReadLines(args[0])){
       new Deck().Run(line,pr.Contains(int.Parse(line.Split(' ')[0])));n++;
       if(n%50==0)Console.Error.WriteLine(n);
    }
 }
}
