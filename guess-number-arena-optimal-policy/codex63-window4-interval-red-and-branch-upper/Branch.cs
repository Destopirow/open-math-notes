using System;
using System.IO;
using System.Numerics;
using System.Linq;
using System.Collections.Generic;
using System.Diagnostics;
class Branch {
 string[] T;
 int n,h,b,d,m,J,K,H;
 int[] R=new int[3],S=new int[3],best=new int[3],qopt=new int[3];
 int[][] bills=new int[3][];int[] pos,labels,group=new int[1024],sub=new int[1024],used=new int[128];
 int[] dig=new int[8];static int[] codes=new int[256];
 static void Canon(){
   var idx=new Dictionary<int,int>();
   for(int i=0;i<256;i++){
     int s=0,z=0;
     for(int p=0;p<=8;p++)if((i>>p&1)>0)s++;else if(s!=0){z+=1<<(3*(s-1));s=0;}
     if(!idx.TryGetValue(z,out int v)){v=idx.Count;idx[z]=v;}codes[i]=v;
   }
   if(idx.Count!=30)throw new Exception();
 }
 static int W(string t)=>t.Length==6?6:t.Length==7?2:1;
 static int B(int r,int k,int s)=>s==0?0:s<=k?2*s:r==1?2*(k-1)+(s==k+1?1:0):s>k*r?k*r-1:s+k-(s-k+r-2)/(r-1);
 static int Single(int k,int s)=>s>k?k-1:s;
 int Bill(int i,int s,int t){
   if(s==0)return 0;
   int e=(i+1)%3,f=(e+1)%3;
   int hold=4*(b+(t!=0?d:0))-b*s-d*t;
   int cash=b*Single(K,s)+d*Single(H,t);
   int first=b*B(R[f],R[e],s)+d*B(S[f],S[e],t);
   int second=b*B(R[e],R[f],s)+d*B(S[e],S[f],t);
   return Math.Max(Math.Max(hold,cash),Math.Max(first,second));
 }
 int Unit(int s,int k,int i,int j)=>s==0?0:Math.Max(Math.Max(4-s,Single(k,s)),Math.Max(B(i,j,s),B(j,i,s)));
 int Any(int num,int count,int cap,int i,int j){
   if(count==0)return 0;
   int[] dp=new int[count+1],local=new int[count+1];
   for(int s=0;s<=count;s++)dp[s]=local[s]=Unit(s,cap,i,j);
   for(int k=1;k<num;k++)for(int s=count;s>0;s--)for(int a=1;a<=s;a++)dp[s]=Math.Max(dp[s],dp[s-a]+local[a]);
   return dp[count];
 }
 void Build(int i){
    bills[i]=new int[(n+1)*(h+1)];
    for(int s=1;s<=n;s++)for(int t=0;t<=Math.Min(h,s);t++)bills[i][s*(h+1)+t]=Bill(i,s,t);
 }
 int phase;
 void Consume(int idx,int op,int q){
    int cnt=0,small=0,offset=op*n,total=0;
    for(int i=0;i<n;i++){int l=labels[offset+i];
       if(++group[l]==1)used[cnt++]=l;
       if(i<h&&++sub[l]==1)small++;
    }
    R[idx]=Math.Max(R[idx],cnt);S[idx]=Math.Max(S[idx],small);
    for(int i=0;i<cnt;i++){
       int k=used[i];
       if(phase!=0)total+=bills[idx][group[k]*(h+1)+sub[k]];
       group[k]=sub[k]=0;
    }
    if(phase>0&&total>best[idx]){best[idx]=total;qopt[idx]=op*10000000+q;}
 }
 void Ask(int idx,int len,int q,bool onlyGreen){
    int tmp=q;for(int i=len-1;i>=0;i--){dig[i]=tmp%10;tmp/=10;}
    for(int j=0;j<n;j++){
       int state=0,y=0,prev=0,g=0,red=0;
       for(int p=0;p<len;p++){
         int x=pos[10*j+dig[p]];
         if(x==(1<<p))g|=1<<p;
         if(onlyGreen)continue;
         if(x>0){y++;if((prev<<1)==x)red|=1<<p;}
         prev=x;int u=state|x;state=u&~(u-((state<<1)+1));
       }
       if(!onlyGreen){labels[j]=y;labels[n+j]=BitOperations.PopCount((uint)state);labels[2*n+j]=codes[red>>1];}
       int sum=BitOperations.PopCount((uint)g),a=0;
       for(int c=1;c<Math.Max(len,2);c++){a+=g>>(c-1)&1;labels[(c+2)*n+j]=8*a+sum-a;}
    }
    for(int a=onlyGreen?3:0;a<2+Math.Max(len,2);a++)Consume(idx,a,q);
 }
 void Sweep(int idx,int len){
    int limit=1;for(int i=0;i<len;i++)limit*=10;
    for(int q=0;q<limit;q++)Ask(idx,len,q,false);
 }
 int[][] choices;
 void Gonly(int at,int number){
    if(at==m){Ask(2,m,number,true);return;}
    foreach(int x in choices[at])Gonly(at+1,10*number+x);
 }
 int marginal;
 void Large(){
    choices=new int[m][];
    for(int i=0;i<m;i++){
       var vals=T.Select(t=>i<t.Length?t[i]-48:-1).Distinct().ToList();
       if(vals.Count<=1){choices[i]=new[]{0};continue;}
       vals.Remove(-1);if(vals.Count<10)vals.Add(Enumerable.Range(0,10).First(t=>!vals.Contains(t)));
       choices[i]=vals.ToArray();
    }
    // Y,L give at most m+1 replies; R at most p(m).
    int max=Math.Max(m+1,m==6?11:15);
    R[2]=Math.Min(n,max);S[2]=Math.Min(h,max);
    marginal=b*Any(max,n,K,R[0],R[1])+d*Any(max,h,H,S[0],S[1]);
    best[2]=marginal;qopt[2]=-1;
    Gonly(0,0);
 }
 void Run(string line,string rim,string grid){
    var z=line.Split(' ');var a=rim.Split(' ');var g=grid.Split(' ');
    if(a[0]!=z[0]||a[0]!=g[0])throw new Exception();
    J=int.Parse(z[0]);m=int.Parse(z[8]) switch{9=>4,12=>5,16=>6,20=>7,_=>3};
    T=z.Skip(14).OrderByDescending(W).ToArray();n=T.Length;
    b=W(T[n-1]);d=W(T[0])-b;h=T.Count(t=>W(t)>b);
    int ig=g.Length==2?int.Parse(z[10]):int.Parse(g[2]);
    int ih=g.Length==2?int.Parse(z[11]):int.Parse(g[3]);
    K=Math.Min(n,Math.Max(10,Math.Max(Math.Min(int.Parse(z[12]),int.Parse(a[4])),ig)));
    H=Math.Min(h,Math.Max(10,Math.Max(Math.Min(int.Parse(z[13]),int.Parse(a[5])),ih)));
    pos=new int[10*n];labels=new int[10*n];
    for(int i=0;i<n;i++)for(int p=0;p<T[i].Length;p++)pos[10*i+T[i][p]-48]=1<<p;
    Sweep(0,1);Sweep(1,2);Build(2);phase=1;
    if(m<=5)Sweep(2,m);else Large();
    Build(0);Build(1);Sweep(0,1);Sweep(1,2);
    if(m==3&&(R.Max()!=int.Parse(z[8])||S.Max()!=int.Parse(z[9])))throw new Exception("r");
    Console.WriteLine($"{J} {m} {K} {H} {string.Join(' ',R)} {string.Join(' ',S)} {string.Join(' ',best)} {string.Join(' ',qopt)} {best.Max()} {marginal}");
 }
 static void Main(string[] args){
    Canon();int i=0;var rim=File.ReadAllLines(args[1]);var grid=File.ReadAllLines(args[2]);
    foreach(string l in File.ReadLines(args[0])){new Branch().Run(l,rim[i],grid[i]);i++;}
    Console.Error.WriteLine($"checked {i}");
 }
}
