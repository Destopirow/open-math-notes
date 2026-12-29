using System;
using System.IO;
using System.Numerics;
using System.Linq;
using System.Diagnostics;
using System.Collections.Generic;
using System.Runtime.CompilerServices;
// B4. The 2-edge hits inside each retained component cannot be erased.
class Rim {
 const int TH=40;
 const ulong BOTH=1UL<<TH;
 static int[] type=new int[256],room=new int[32];static ulong[] delta=new ulong[256];static int kinds;
 static void Codes(){
   var id=new Dictionary<int,int>();
   for(int m=0;m<256;m++){
     int k=0,iso=0,shape=0,size=0;
     for(int i=0;i<=8;i++){
        if((m>>i&1)!=0)k++;
        else if(k>0){if(k==1)iso++;else{shape+=1<<(2*(k-2));size+=k+1;}k=0;}
     }
     if(!id.TryGetValue(shape,out int v)){v=id.Count;id.Add(shape,v);}
     room[v]=room[v+16]=(9-size)/2+1;
     if(v>=16||iso>=room[v])throw new Exception("run encoding");
     type[m]=v;delta[m]=BOTH+(1UL<<(8*iso));
   }
   kinds=id.Count;
 }
 static int F(int r,int n)=>n==0?0:Math.Max(3-n,n<=r?n:r-1);
 static int B(int r,int k,int n){
    if(n<=k)return 2*n;
    if(r==1)return 2*(k-1)+(n==k+1?1:0);
    return n>k*r?k*r-1:n+k-(n-k+r-2)/(r-1);
 }
 int[] dp0=new int[256],dp1=new int[256],A=new int[5];
 int tariffCount;
 // Returns (best cell bill)*8 + maximum rank. The two maxima may differ.
 int Price(ulong x,int k,int m,int r){
    int n=(int)(x>>TH);
    if(k==1)return F(r,n)*8+1;
    if(n==1)return 17;
    if((x&255UL)==(ulong)n && m>=k-1)return B(r,k,n)*8+Math.Min(n,k);
    int rank=0,last=-1,ans=0,prev=0;
    for(int i=0;i<k;i++){
       int a=(int)(x&255);x>>=8;A[i]=prev+=a;
       if(a>0){
         int start=Math.Max(i,last+1),stop=Math.Min(k-1,i+m);
         int take=Math.Max(0,Math.Min(a,stop-start+1));
         rank+=take;last=start+take-1;
         if(m==0)ans+=F(r,a);
       }
    }
    if(m==0)return ans*8+rank;
    if(rank==n)return n*16+rank;
    if(rank==1)return F(r,n)*8+1;
    int[] u=dp0,v=dp1;u[0]=0;int lo=0,hi=0;
    for(int b=0;b<k;b++){
       int lb=b==k-1?n:b>=m?A[b-m]:0,ub=A[b];
       int ptr=lo,part=-10000;
       for(int y=lb;y<=ub;y++){
          while(ptr<=hi&&ptr<y-r)part=Math.Max(part,u[ptr++]);
          int z=part+Math.Max(0,r-1);
          // r=1 also has an exceptional charge of 1 for two names.
          if(r==1&&y-2>=lo&&y-2<=hi)z=Math.Max(z,u[y-2]+1);
          for(int t=Math.Min(hi,y);t>=Math.Max(lo,y-r);t--)z=Math.Max(z,u[t]+F(r,y-t));
          v[y]=z;
       }
       var tmp=u;u=v;v=tmp;lo=lb;hi=ub;
    }
    return u[n]*8+rank;
 }
 static ulong[] keys=new ulong[1<<18];static int[] values=new int[1<<18];
 [MethodImpl(MethodImplOptions.AggressiveInlining)]
 int Fee(ulong x,int k,int m,int r){
    ulong key=x|((ulong)k<<48)|((ulong)Math.Min(m,k-1)<<51)|((ulong)r<<54);
    int pos=(int)((key*11400714819323198485UL)>>46);
    if(keys[pos]==key)return values[pos];
    int y=Price(x,k,Math.Min(m,k-1),r);keys[pos]=key;values[pos]=y;tariffCount++;return y;
 }
 int n,jid,b,d,r,u,h;
 string[] T;int[][] edges=new int[100][],tri=new int[1000][],join=new int[1000][];int[] active;
 static int[] type3=new int[128],answer=new int[256];
 static void Three(){
   var ids=new Dictionary<int,int>();for(int x=0;x<256;x++){
     int iso=BitOperations.TrailingZeroCount(delta[x])/8; // low bit is iso*8
     int tr=x&(x>>1);
     if(ids.TryGetValue(tr,out int g)&&g!=type[x])throw new Exception("tri shape");
     ids[tr]=type[x];type3[tr]=type[x];
     answer[x]=5*type[x]+iso;
   }
 }
 int[] cur,cnt=new int[32],credit=new int[32*256];
 int walkPrice,pop,sub,projected,projections,gate,full,admit;
 int[] words=new int[3],lens=new int[3];
 class Pool{
    public int floor,initial,cost,first,limit;
    public List<ulong>[] bags=new List<ulong>[2100];int[] charge=new int[2100];
    public Pool(int initial,int limit){this.floor=this.initial=initial;this.limit=limit;}
    public void Add(int x,int D,int k,ulong entry){
       if(x<=floor)return;
       if(D<6){floor=x;return;}
       int c=D==8?(k==1?20:60):D==7?(k==1?300:1200):(k==1?4000:20000);
       if(bags[x]==null)bags[x]=new List<ulong>();
       bags[x].Add(entry);charge[x]+=c;cost+=c;
       while(cost>limit){
         while(charge[first]==0)first++;
         floor=Math.Max(floor,first);cost-=charge[first];charge[first]=0;
         bags[first]=null;first++;
       }
    }
 }
 Pool tail,ar,br;
 int[] freshCounts=new int[256];
 int[] bits,indices,keyed=new int[256];ulong[] zhist=new ulong[32];
 int taken,exacts,accepted;
 int[] dig=new int[9],part=new int[9];
 void Init(){
   var E=Enumerable.Range(0,100).Select(_=>new List<int>()).ToArray();
   var H=Enumerable.Range(0,1000).Select(_=>new List<int>()).ToArray();
   cur=new int[n];bits=new int[n];indices=new int[n];
   for(int i=0;i<n;i++){
      string t=T[i];for(int j=1;j<t.Length;j++){
         int p=(t[j-1]-48)*10+(t[j]-48);E[p].Add(i);
         if(j+1<t.Length)H[10*p+t[j+1]-48].Add(i);
      }
   }
   for(int j=0;j<100;j++)edges[j]=E[j].ToArray();
   active=Enumerable.Range(0,1000).Where(j=>H[j].Count!=0).ToArray();
   foreach(int t in active){
     tri[t]=H[t].ToArray();var L=new List<int>();
     foreach(int w in active){
       if(t%100==w/10)L.Add(w);
       if(t%10==w/100&&H[10*(t%100)+w/10%10].Count==0)L.Add(w+1000);
     }
     join[t]=L.ToArray();
   }
   cnt[0]=n;cnt[16]=h;pop=Math.Min(n,5);sub=Math.Min(h,5);
   for(int a=0;a<32;a++)if(room[a]>0)for(int i=1;i<=(a<16?n:h);i++){
      int rr=a<16?r:u;credit[(a<<8)+i]=(a<16?b:d)*(B(rr,room[a],i)-B(rr,room[a],i-1));
   }
   walkPrice=b*B(r,5,n)+(h>0?d*B(u,5,h):0);
 }
 [MethodImpl(MethodImplOptions.AggressiveInlining)]
 void Change(int x,int y,ref int pos){
   int s=cnt[x]--,t=++cnt[y];
   walkPrice+=credit[(y<<8)+t]-credit[(x<<8)+s];
   pos+=(t<=room[y]?1:0)-(s<=room[x]?1:0);
 }
 [MethodImpl(MethodImplOptions.AggressiveInlining)]
 void AddEdge(int edge,int pos){
   foreach(int t in edges[edge]){
      if(bits[t]==0)indices[taken++]=t;
      bits[t]|=1<<pos;
   }
 }
 // Full-group sparse histogram. Internal boundaries have no added matches.
 void Intervals(int D,int g){
   taken=0;
   for(int p=1;p<D;p++)if(part[p]==part[p-1])AddEdge(dig[p-1]*10+dig[p],p-1);
   uint used=1;zhist[0]=delta[0]*(ulong)n;
   if(h>0){used|=65536u;zhist[16]=delta[0]*(ulong)h;}
   for(int i=0;i<taken;i++){
      int t=indices[i],x=bits[t],s=type[x];bits[t]=0;
      used|=1u<<s;zhist[0]-=delta[0];zhist[s]+=delta[x];
      if(t<h){used|=1u<<(s+16);zhist[16]-=delta[0];zhist[s+16]+=delta[x];}
   }
   int m=Math.Min(9-D+g-1,(9-D+2*g)/2),x0=0,x1=0,x2=0;
   for(uint v=used;v!=0;v&=v-1){
      int a=BitOperations.TrailingZeroCount(v);ulong y=zhist[a];if(y==0)continue;
      zhist[a]=0;int f=Fee(y,room[a],m,a<16?r:u);
      x0+=(f>>3)*(a<16?b:d);if(a<16)x1+=f&7;else x2+=f&7;
   }
   if(x0<=tail.floor && x1<=ar.floor && x2<=br.floor)return;
   admit++;
   ulong id=(ulong)(uint)lens[0]|((ulong)(uint)(g==2?lens[1]:0)<<4);
   for(int p=0;p<D;p++)id|=(ulong)(uint)dig[p]<<(8+4*p);
   tail.Add(x0,D,g,id);ar.Add(x1,D,g,id);br.Add(x2,D,g,id);
 }
 int[] DQ=new int[9],which=new int[9];
 string Qstr()=>string.Concat(DQ);
 int seenRank,seenSub,seenPaid;string wr="-",wh="-",wp="-";
 [MethodImpl(MethodImplOptions.NoInlining)]
 void Actual(){
   exacts++;
   for(int i=2;i<9;i++){
     if(which[i-2]!=0&&which[i-2]==which[i])continue;
     if(tri[100*DQ[i-2]+10*DQ[i-1]+DQ[i]]!=null)return;
   }
   accepted++;taken=0;
   for(int i=1;i<9;i++)AddEdge(10*DQ[i-1]+DQ[i],i-1);
   int nc=0,z=n,p=h;
   for(int i=0;i<taken;i++){
      int t=indices[i],k=answer[bits[t]];bits[t]=0;
      if(freshCounts[k]++==0)keyed[nc++]=k;z--;
      if(t<h){k+=128;if(freshCounts[k]++==0)keyed[nc++]=k;p--;}
   }
   int score=b*F(r,z)+d*F(u,p),rank=z>0?1:0,hr=p>0?1:0;
   for(int i=0;i<nc;i++){
     int k=keyed[i],q=freshCounts[k];freshCounts[k]=0;
     if(k<128){score+=b*F(r,q);rank++;}else{score+=d*F(u,q);hr++;}
   }
   if(rank>seenRank){seenRank=rank;wr=Qstr();}
   if(hr>seenSub){seenSub=hr;wh=Qstr();}
   if(score>seenPaid){seenPaid=score;wp=Qstr();}
   if(rank>ar.floor)ar.floor=rank;
   if(hr>br.floor)br.floor=hr;
   if(score>tail.floor)tail.floor=score;
 }
 [MethodImpl(MethodImplOptions.NoInlining)]
 void Join(int p,int left,int blank){
   if((uint)p>9 || (uint)left>7 || blank<0)throw new Exception($"bad join {p} {left} {blank}");
   if(p==9){Actual();return;}
   if(blank>0){
     which[p]=0;
     for(int t=0;t<10;t++){DQ[p]=t;Join(p+1,left,blank-1);}
   }
   for(int k=0;k<3;k++)if((left&(1<<k))!=0){
      int off=k==0?0:k==1?lens[0]:lens[0]+lens[1],len=lens[k];
      if(len<3||p+len>9||off+len>9)throw new Exception($"length {p} {left} {blank} {k} {off} {len}");
      for(int i=0;i<len;i++){DQ[p+i]=dig[off+i];which[p+i]=k+1;}
      Join(p+len,left^(1<<k),blank);
   }
 }
 HashSet<ulong> expanded=new HashSet<ulong>();
 void Finish(Pool p){
    for(int i=p.bags.Length-1;i>=0;i--){
       if(i<=p.floor)break;
       var ready=p.bags[i];if(ready==null)continue;
       foreach(ulong id in ready){
          if(i<=p.floor)break;
          if(!expanded.Add(id))continue;
          lens[0]=(int)(id&15);lens[1]=(int)((id>>4)&15);
          int D=lens[0]+lens[1];
          if(D<6||D>8||lens[0]<3||lens[1]>0&&lens[1]<lens[0])throw new Exception($"invalid {jid} {i} {id} {D}");
          for(int k=0;k<D;k++)dig[k]=(int)((id>>(8+4*k))&15UL);
          Join(0,lens[1]==0?1:3,9-D);
       }
    }
 }
 void Test(int D,int g){
    projections++;
    if(walkPrice>projected)projected=walkPrice;
    if(walkPrice<=tail.floor && pop<=ar.floor && sub<=br.floor)return;
    gate++;
    if(D==0){tail.floor=Math.Max(tail.floor,walkPrice);ar.floor=Math.Max(ar.floor,pop);br.floor=Math.Max(br.floor,sub);return;}
    for(int k=0,j=0;k<g;k++){
      int w=words[k];j+=lens[k];
      for(int i=j-1;i>=j-lens[k];i--){dig[i]=w%10;w/=10;part[i]=k;}
    }
    if(D==9){full++;Join(0,(1<<g)-1,0);}
    else Intervals(D,g);
 }
 void Walk(int p,int t,int dep,int w,int l){
    int flag=1<<p,x=walkPrice,y=pop,z=sub;int[] match=tri[t];
    foreach(int i in match){
       int a=cur[i],e=a|flag;cur[i]=e;
       int left=type3[a],right=type3[e];Change(left,right,ref pop);
       if(i<h)Change(left+16,right+16,ref sub);
    }
    if(dep==0||l>lens[dep-1]||l==lens[dep-1]&&w>=words[dep-1]){
       words[dep]=w;lens[dep]=l;Test(p+3,dep+1);
       if(p+l<=6)foreach(int a in active)Walk(p+3,a,dep+1,a,3);
    }
    if(p<6)foreach(int code in join[t]){
       if(code<1000)Walk(p+1,code,dep,w*10+code%10,l+1);
       else if(p<5)Walk(p+2,code-1000,dep,w*100+code%100,l+2);
    }
    foreach(int i in match){
       int e=cur[i],a=e^flag;cur[i]=a;
       int left=type3[a],right=type3[e];cnt[left]++;cnt[right]--;
       if(i<h){cnt[left+16]++;cnt[right+16]--;}
    }
    walkPrice=x;pop=y;sub=z;
 }
 static int W(string t)=>t.Length==6?6:t.Length==7?2:1;
 void Run(string s,int budget){
    var v=s.Split(' ');jid=int.Parse(v[0]);r=int.Parse(v[8]);u=int.Parse(v[9]);
    T=v.Skip(14).OrderByDescending(W).ToArray();n=T.Length;b=W(T[n-1]);d=W(T[0])-b;h=T.Count(t=>W(t)>b);
    tail=new Pool(Math.Max(int.Parse(v[1]),Math.Max(int.Parse(v[4]),int.Parse(v[5]))),budget);
    ar=new Pool(12,budget);br=new Pool(Math.Min(h,10),budget/2);
    Init();Test(0,0);
    foreach(int a in active)Walk(0,a,0,a,3);
    int pp=tail.floor,pa=ar.floor,pb=br.floor;
    Finish(ar);Finish(br);Finish(tail);
    if(cur.Any(x=>x!=0)||cnt[0]!=n||cnt[16]!=h)throw new Exception("undo");
    Console.WriteLine($"{jid} {projections} {projected} {tail.floor} {ar.floor} {br.floor} {gate} {full} {admit} {exacts} {accepted} {pp} {pa} {pb} {seenPaid} {wp} {seenRank} {wr} {seenSub} {wh}");
 }
 static void Main(string[] args){
    Codes();Three();var sw=Stopwatch.StartNew();int i=0;
    foreach(string l in File.ReadLines(args[0])){
       new Rim().Run(l,int.Parse(args[1]));i++;
       if(i%20==0)Console.Error.WriteLine($"{i} {sw.Elapsed.TotalSeconds:F2}s");
       if(args.Length>2&&i>=int.Parse(args[2]))break;
    }
    Console.Error.WriteLine($"done {i} {sw.Elapsed.TotalSeconds:F2}s");
 }
}
