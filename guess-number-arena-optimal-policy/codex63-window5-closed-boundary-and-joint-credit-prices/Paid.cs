using System;
using System.IO;
using System.Linq;
using System.Numerics;
using System.Runtime.CompilerServices;
using System.Collections.Generic;
using System.Diagnostics;
// Independent whole-parent search for R paid first, followed by the exact 2-coin bank.
// Sorted multisets of blocks. The gaps must be walks in the inactive edge graph.
class Paid {
 bool single;
 int J,n,u,d,h,r,best,lo;
 string[] T;
 UInt128 Heavy;
 int[][] which=new int[100][],follow=new int[10][];int[] available;
 int[] mask,card=new int[64],charge,code=new int[256];
 int[] q=new int[4],len=new int[4];
 int[][][] bridge=new int[10][][];
 int countNow;
 List<UInt128[]> bank=new();Dictionary<UInt128,int> memo=new();
 UInt128[] cells=new UInt128[64];int[] taken=new int[64];
 int[] cut=new int[4];string witness="-";
 long visits,challengers,attacks,reachable,checks;
 static int W(string t)=>t.Length==6?6:t.Length==7?2:1;
 static int C(UInt128 s)=>BitOperations.PopCount((ulong)s)+BitOperations.PopCount((ulong)(s>>64));
 int H(UInt128 s,int b){
    if(s==0)return 0;int k=C(s&Heavy);
    return Math.Max(0,(b+1)*(u+(k==0?0:d))-C(s)*u-k*d);
 }
 static int Feedback(int m,string t,string a){
    if(m==0)return a.Count(x=>t.Contains(x));
    if(m==1){
       int x=0;foreach(char b in a){int p=t.IndexOf(b),y=x|(p<0?0:1<<p);x=y&~(y-2*x-1);}
       return BitOperations.PopCount((uint)x);
    }
    if(m==2){
       int total=0;for(int i=1;i<a.Length;i++)if(t.Contains(a.Substring(i-1,2),StringComparison.Ordinal))total++;
       return total;
    }
    int v=0;for(int i=0;i<a.Length;i++)if(t[i]==a[i])v+=i+2<m?4:1;return v;
 }
 void Bank(){
    var set=new HashSet<string>();
    for(int l=1,z=10;l<=3;l++,z*=10)for(int v=0;v<z;v++){
      var word=v.ToString("D"+l);
      for(int act=0;act<(l==3?5:4);act++){
         UInt128[] a=new UInt128[16];
         for(int i=0;i<n;i++)a[Feedback(act,T[i],word)]|=UInt128.One<<i;
         var p=a.Where(x=>x!=0).OrderBy(x=>x).ToArray();
         if(set.Add(string.Join(',',p)))bank.Add(p);
      }
    }
    bank=bank.OrderByDescending(a=>a.Length).ToList();r=bank[0].Length;
    charge=new int[n+1];for(int i=1;i<=n;i++)charge[i]=Math.Max(3-i,i<=r?i:r-1);
 }
 int Bell(UInt128 s,int limit){
   if(single)return H(s,1);
   if(memo.TryGetValue(s,out int a))return a;
   a=H(s,2);
   foreach(var parts in bank){
      if(a==limit)break;
      int y=0;
      if(d==0){
         if(parts.Length*u<=a)break;
         foreach(var cell in parts){UInt128 t=s&cell;if(t!=0&&(t&(t-1))==0)y+=u;}
      }else foreach(var cell in parts)y+=H(s&cell,1);
      if(y>a)a=y;
   }
   if(a>limit)throw new Exception("bad cell charge");
   if(memo.Count<110000)memo[s]=a;return a;
 }
 void Graph(){
   for(int x=0;x<100;x++){
     string k=x.ToString("D2");which[x]=Enumerable.Range(0,n).Where(t=>T[t].Contains(k,StringComparison.Ordinal)).ToArray();
   }
   available=Enumerable.Range(0,100).Where(x=>which[x].Length!=0).ToArray();
   for(int x=0;x<10;x++)follow[x]=available.Where(y=>y/10==x).ToArray();
   for(int x=0;x<10;x++){
      bridge[x]=new int[10][];
      var fifo=new Queue<int>();
      for(int y=0;y<10;y++)if(which[10*x+y].Length==0){bridge[x][y]=Array.Empty<int>();fifo.Enqueue(y);}
      while(fifo.Count>0){
         int e=fifo.Dequeue();for(int y=0;y<10;y++)if(bridge[x][y]==null&&which[10*e+y].Length==0){
            bridge[x][y]=bridge[x][e].Append(e).ToArray();fifo.Enqueue(y);
         }
      }
   }
   // Injective on all 30 partitions on at most 9 letters, with ones suppressed.
   var test=new Dictionary<int,string>();int[] coef={0,0,1,5,16,33,50,56,58,59};
   for(int m=0;m<256;m++){
      int x=0;var lens=new List<int>();
      for(int i=0;i<9;i++)if((m>>i&1)!=0)x++;else if(x!=0){code[m]+=coef[x+1];lens.Add(x+1);x=0;}
      lens.Sort();string key=string.Join(',',lens);
      if(test.TryGetValue(code[m],out var prev)&&prev!=key)throw new Exception("alias");
      test[code[m]]=key;
   }
   if(test.Count!=30)throw new Exception();
 }
 bool Link(int left,int last,int spare,int dep){
    if(left==0)return true;
    for(int i=0;i<4;i++)if((left>>i&1)!=0){
       int s=last<0?0:bridge[last][start[i]]?.Length??100;
       if(spare<s)continue;
       cut[dep]=i;if(Link(left^(1<<i),q[i]%10,spare-s,dep+1))return true;
    }
    return false;
 }
 int[] start=new int[4];
 void Exact(int depth,int size){
   challengers++;int m=0;
   for(int i=0;i<n;i++){
      int x=code[mask[i]];if(cells[x]==0)taken[m++]=x;
      cells[x]|=UInt128.One<<i;
   }
   int val=u*countNow+2*d*h;checks+=m;
   for(int t=0;t<m;t++){
       int k=taken[t];var B=cells[k];cells[k]=0;
       if(val<=best)continue;
       int budget=charge[card[k]]*u+2*d*C(B&Heavy);
       val+=Bell(B,budget)-budget;
   }
   if(val<=best)return;
   attacks++;
   if(!Link((1<<(depth+1))-1,-1,9-size,0))return;
   reachable++;best=val;string name="";
   for(int i=0;i<=depth;i++){
      int j=cut[i];if(i>0)name+=string.Concat(bridge[q[cut[i-1]]%10][start[j]]);
      name+=q[j].ToString("D"+len[j]);
   }
   if(name.Length>9)throw new Exception();
   witness=name.PadRight(9,name[^1]);
 }
 [MethodImpl(MethodImplOptions.AggressiveInlining)]
 void Modify(int edge,int bit){
    foreach(int i in which[edge]){
       int x=mask[i],y=x^bit;mask[i]=y;
       int g=code[x],k=code[y],s=card[g]--,t=++card[k];
       countNow+=charge[t]-charge[t-1]+charge[s-1]-charge[s];
    }
 }
 void Extend(int dep,int before,int word,int length,int edge){
    if(dep>0&&length==len[dep-1]&&word<q[dep-1])return;
    int size=before+length,flag=1<<(size-2),save=countNow;
    Modify(edge,flag);q[dep]=word;len[dep]=length;visits++;
    if(u*countNow+2*d*h>best)Exact(dep,size);
    if(size<=7)foreach(int x in available){
        start[dep+1]=x/10;Extend(dep+1,size,x,2,x);
    }
    if(size<9&&(dep==0||length<len[dep-1]))foreach(int x in follow[edge%10])Extend(dep,before,word*10+x%10,length+1,x);
    foreach(int t in which[edge]){
       int y=mask[t],x=y^flag;card[code[y]]--;card[code[x]]++;mask[t]=x;
    }
    countNow=save;
 }
 int[][][] panel=new int[9][][];
 int[] slot=new int[9],dim,labels;int split;
 UInt128[] groups=new UInt128[100];int[] pop=new int[100];
 void Green(int p){
   if(p==dim.Length){
      visits++;
      int score=u*countNow+2*d*h;if(score<=best)return;
      challengers++;
      for(int j=0;j<100&&score>best;j++)if(pop[j]!=0){
         int limit=charge[pop[j]]*u+2*d*C(groups[j]&Heavy);checks++;
         score+=Bell(groups[j],limit)-limit;
      }
      if(score>best){best=score;attacks++;reachable++;witness="G"+split+"."+string.Concat(slot);}
      return;
   }
   int k=dim[p],delta=k<split?10:1;
   for(int digit=0;digit<10;digit++){
      var block=panel[k][digit];if(block==null)continue;
      int saved=countNow;slot[k]=digit;
      foreach(int t in block){
         int a=labels[t],b=a+delta;labels[t]=b;
         int x=pop[a]--,y=++pop[b];
         countNow+=charge[x-1]-charge[x]+charge[y]-charge[y-1];
         groups[a]^=UInt128.One<<t;groups[b]^=UInt128.One<<t;
      }
      Green(p+1);
      foreach(int t in block){
         int b=labels[t],a=b-delta;labels[t]=a;
         pop[a]++;pop[b]--;groups[b]^=UInt128.One<<t;groups[a]^=UInt128.One<<t;
      }
      countNow=saved;
   }
 }
 void GRun(){
   var active=new List<int>();
   for(int i=0;i<9;i++){
      int[] a=T.Select(t=>t.Length<=i?-1:t[i]-48).ToArray();
      if(a.Distinct().Count()<2)continue;
      active.Add(i);panel[i]=new int[10][];bool none=false;
      for(int digit=0;digit<10;digit++){
         var cell=Enumerable.Range(0,n).Where(j=>a[j]==digit).ToArray();
         if(cell.Length==0&&none)continue;
         if(cell.Length==0)none=true;
         panel[i][digit]=cell;
      }
      if(!none)throw new Exception("cannot pad G");
   }
   labels=new int[n];pop[0]=n;groups[0]=(UInt128.One<<n)-1;countNow=charge[n];
   dim=active.OrderBy(k=>panel[k].Count(x=>x!=null)).ToArray();
   foreach(int c in active.Count<=1?new int[]{1}:active.Skip(1).ToArray()){
      split=c;Green(0);
      if(pop[0]!=n||labels.Any(z=>z!=0)||groups[0]!=(UInt128.One<<n)-1)throw new Exception("restoration");
   }
 }
 void Run(string row,bool green,bool singleton){
    single=singleton;
    var a=row.Split(' ');J=int.Parse(a[0]);lo=int.Parse(a[1]);best=lo;
    T=a.Skip(16).ToArray();n=T.Length;if(n>=128)throw new Exception();
    u=T.Min(W);d=T.Max(W)-u;
    for(int i=0;i<n;i++)if(W(T[i])>u){h++;Heavy|=UInt128.One<<i;}
    if(single){
       charge=new int[n+1];charge[1]=1;
       if(!green){best=H((UInt128.One<<n)-1,1);witness="000000000";}
       else best=-1;
    }else Bank();
    if(green)GRun();
    else{
    Graph();mask=new int[n];card[0]=n;countNow=charge[n];visits=1;
    if(charge[n]*u+2*d*h>best&&Bell((UInt128.One<<n)-1,charge[n]*u+2*d*h)>best)throw new Exception("constant");
    foreach(int x in available){start[0]=x/10;Extend(0,0,x,2,x);}
    if(card[0]!=n||mask.Any(m=>m!=0))throw new Exception("restoration");
    }
    Console.WriteLine($"{J} {lo} {best} {witness} {visits} {challengers} {attacks} {reachable} {checks} {memo.Count} {bank.Count}");
 }
 static void Main(string[] args){
    var sw=Stopwatch.StartNew();int num=0;
    foreach(string row in File.ReadLines(args[0])){
       new Paid().Run(row,args.Length>1&&args[1]=="green",args.Length>2&&args[2]=="single");
       Console.Error.WriteLine($"{++num} {sw.Elapsed.TotalSeconds:F2}");
    }
 }
}
