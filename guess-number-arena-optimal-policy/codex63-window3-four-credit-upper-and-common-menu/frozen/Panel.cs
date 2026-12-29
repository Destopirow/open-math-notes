using System;
using System.IO;
using System.Linq;
using System.Collections.Generic;
using System.Numerics;
class Panel {
 string[] T;int j,ct,n,mass,r;
 int[] live;int[,] to;int[] step;
 List<ulong[]> fresh=new();
 Dictionary<ulong,int> price=new();
 Dictionary<int,Row> tab=new();
 class Row {public int[] opt=new int[9],witness=new int[9];}
 int[] optimal=new int[9];
 static int[] obs=new int[16];
 static int Lcs(string t,string q){
    Array.Clear(obs);foreach(char x in q){
      int prev=0;for(int i=1;i<=t.Length;i++){
        int o=obs[i];obs[i]=x==t[i-1]?prev+1:Math.Max(obs[i],obs[i-1]);prev=o;
      }
    }
    return obs[t.Length];
 }
 static int Reply(string t,string q,int op){
    if(op==0)return q.Count(x=>t.Contains(x));
    if(op==1)return Lcs(t,q);
    if(op==2){
       int x=0;for(int i=0;i<q.Length-1;i++)if(t.Contains(q.Substring(i,2),StringComparison.Ordinal))x++;
       return x;
    }
    int s=0;for(int i=0;i<q.Length;i++)if(t[i]==q[i])s+=i<op-2?4:1;return s;
 }
 void Init(){
    HashSet<string> keys=new();
    for(int len=1,p=10;len<=3;len++,p*=10)for(int a=0;a<p;a++){
      var q=a.ToString("D"+len);
      for(int op=0;op<(len==3?5:4);op++){
        ulong[] set=new ulong[16];
        for(int i=0;i<n;i++)set[Reply(T[i],q,op)]|=1UL<<i;
        var g=set.Where(x=>x!=0).OrderBy(x=>x).ToArray();
        if(keys.Add(string.Join(",",g)))fresh.Add(g);
      }
    }
    fresh=fresh.OrderByDescending(x=>x.Length).ToList();r=fresh[0].Length;
 }
 static int Pc(ulong a)=>BitOperations.PopCount(a);
 int V(ulong s){
    if(price.TryGetValue(s,out int result))return result;
    int count=Pc(s);result=Math.Max(0,3-count);
    int limit=Math.Max(result,count<=r?count:r-1);
    foreach(var partition in fresh){
       if(result>=limit||partition.Length<=result)break;
       int hit=0;foreach(ulong v in partition)if(BitOperations.IsPow2(s&v))hit++;
       result=Math.Max(result,hit);
    }
    price[s]=result;return result;
 }
 int[] vals;ulong[,] sets;ulong[] group=new ulong[100];int[] nz=new int[100];
 int[] left=new int[64],right=new int[64];int[] picks;
 void Project(int at,int idx){
    if(at<live.Length){
       for(int k=0;k<step[at];k++){picks[at]=k;Project(at+1,idx*step[at]+k);}
       return;
    }
    Array.Clear(left);Array.Clear(right);
    for(int u=0;u<live.Length;u++){
       ulong bits=sets[u,picks[u]];
       while(bits!=0){int t=BitOperations.TrailingZeroCount(bits);bits&=bits-1;right[t]++;}
    }
    int l=0,score=0;
    for(int c=1;c<=8;c++){
       bool change=false;
       if(l<live.Length&&live[l]==c-1){
          ulong bits=sets[l,picks[l]];l++;change=bits!=0;
          while(bits!=0){int t=BitOperations.TrailingZeroCount(bits);bits&=bits-1;right[t]--;left[t]++;}
       }
       if(c==1||change){
          int len=0;score=0;for(int t=0;t<n;t++){
             int x=left[t]*10+right[t];if(group[x]==0)nz[len++]=x;group[x]|=1UL<<t;
          }
          for(int z=0;z<len;z++){int x=nz[z];score+=V(group[x]);group[x]=0;}
       }
       vals[9*idx+c]=score*mass;optimal[c]=Math.Max(optimal[c],score*mass);
    }
 }
 int[] map=new int[10];int[] stride;
 void Shapes(int at,int idx,int key,int word,int count){
    if(!tab.TryGetValue(key,out var row))tab[key]=row=new Row();
    for(int c=1;c<=8;c++){
       int val=vals[9*idx+c];if(val>row.opt[c]){row.opt[c]=val;row.witness[c]=word;}
    }
    if(at==live.Length)return;
    for(int d=0;d<10;d++){
       int x=map[d];if(x==0)map[d]=count+1;
       Shapes(at+1,idx+stride[at]*to[at,d],8*key+map[d]-1,10*word+d,x==0?count+1:count);
       map[d]=x;
    }
 }
 void Load(string s){
    var z=s.Split(' ');j=int.Parse(z[0]);ct=int.Parse(z[1]);T=z.Skip(2).ToArray();n=T.Length;
    mass=T[0].Length==7?2:T[0].Length==6?6:1;
    if(n>64||T.Any(t=>t.Length!=T[0].Length||t.Contains('9')))throw new Exception();
    Init();live=Enumerable.Range(0,T[0].Length).Where(i=>T.Any(t=>t[i]!=T[0][i])).ToArray();
    int L=live.Length,space=1;if(L>6)throw new Exception();
    step=new int[L];stride=new int[L];picks=new int[L];to=new int[L,10];sets=new ulong[L,11];
    for(int i=L-1;i>=0;i--){
       stride[i]=space;step[i]=1;
       for(int t=0;t<n;t++){
          int d=T[t][live[i]]-48;
          if(to[i,d]==0)to[i,d]=step[i]++;
          sets[i,to[i,d]]|=1UL<<t;
       }
       space*=step[i];
    }
    vals=new int[space*9];Project(0,0);Shapes(0,0,1,0,0);vals=null;
    Console.WriteLine($"{j} {ct} {n} {mass} {string.Concat(live)} {space} {fresh.Count} {price.Count} {optimal.Max()} {string.Join(' ',optimal.Skip(1))}");
 }
 int Key(int[] q,int len){
    int key=1;Array.Clear(map);int a=0;
    foreach(int i in live){if(i>=len)break;int x=q[i];if(map[x]==0)map[x]=++a;key=8*key+map[x]-1;}
    return key;
 }
 string Play(int[] q,int len,int c){
    var row=tab[Key(q,len)];int w=row.witness[c];int[] pi=Enumerable.Repeat(-1,10).ToArray();int used=0;
    foreach(int i in live.Reverse())if(i<len){
       int d=w%10;w/=10;if(pi[q[i]]>=0&&pi[q[i]]!=d)throw new Exception();
       pi[q[i]]=d;used|=1<<d;
    }
    for(int i=0;i<10;i++)if(pi[i]<0){int d=BitOperations.TrailingZeroCount((uint)~used);pi[i]=d;used|=1<<d;}
    if(pi.Distinct().Count()!=10)throw new Exception();
    return $"{j} {ct} {row.opt[c]} {string.Concat(pi)} {string.Concat(q.Take(len).Select(i=>pi[i]))}";
 }
 static List<Panel> A=new();static int[] seq=new int[9],win;static int best=-1,cut,width;
 static Dictionary<ulong,string> covers=new();static int[] bycut=new int[9],simple=new int[9];static long count;
 static void Walk(int n,int a){
    if(n>=4){
       var R=A.Select(x=>x.tab[x.Key(seq,n)]).ToArray();
       string s=string.Concat(seq.Take(n));
       for(int c=1;c<n;c++){
          count++;int value=0;ulong hit=0;
          for(int i=0;i<A.Count;i++){
             var x=A[i];value+=x.ct*R[i].opt[c];
             if(R[i].opt[c]==x.optimal.Max())hit|=1UL<<i;
          }
          bycut[c]=Math.Max(value,bycut[c]);
          if(value>best){best=value;win=(int[])seq.Clone();cut=c;width=n;}
          if(hit!=0&&!covers.ContainsKey(hit))covers[hit]=s+" "+c;
       }
    }
    if(n<9)for(int k=0;k<=a;k++){seq[n]=k;Walk(n+1,Math.Max(a,k+1));}
 }
 static void Main(string[] args){
    foreach(var s in File.ReadLines(args[0])){var x=new Panel();x.Load(s);A.Add(x);}
    Walk(0,0);
    for(int c=1;c<=8;c++)simple[c]=A.Sum(x=>x.ct*x.optimal[c]);
    Console.WriteLine($"total {A.Sum(x=>x.ct)} {A.Sum(x=>x.ct*x.optimal.Max())} {simple.Max()} {best} {string.Concat(win.Take(width))} {cut} {count} {covers.Count}");
    Console.WriteLine("cuts "+string.Join(" ",simple.Skip(1)));Console.WriteLine("shape "+string.Join(" ",bycut.Skip(1)));
    File.WriteAllLines(args[1],A.Select(x=>x.Play(win,width,cut)));
    File.WriteAllLines(args[2],covers.Select(x=>x.Key+" "+x.Value));
    using var log=new StreamWriter(args[3]);
    foreach(var x in A)foreach(var p in x.tab.OrderBy(k=>k.Key))
       log.WriteLine($"{x.j} {p.Key} {string.Join(' ',p.Value.opt.Skip(1))} {string.Join(' ',p.Value.witness.Skip(1))}");
 }
}
