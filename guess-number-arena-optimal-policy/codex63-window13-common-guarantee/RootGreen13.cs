using System;
using System.Collections.Generic;
using System.Linq;
public static class RootGreen13 {
 public static string Solve(string[] targets,int[] weights) {
  int m=targets.Length; char[][] d=new char[9][]; long total=1;
  for(int i=0;i<9;i++){int j=i;d[i]=targets.Where(t=>t.Length>j).Select(t=>t[j]).Concat(new[]{'9'}).Distinct().OrderBy(c=>c).ToArray();total*=d[i].Length;}
  if (targets.Any(t=>t.Contains("9"))) throw new Exception("dummy not absent");
  int[][] prefix=new int[10][];for(int i=0;i<10;i++)prefix[i]=new int[m];
  int[] best=new int[8],count=new int[8],freq=new int[100],tag=new int[100];int stamp=0;
  long leaves=0; var q=new char[9];
  Action<int> visit=null;visit=i=>{ if(i==9){leaves++;for(int c=1;c<=8;c++){stamp++;for(int k=0;k<m;k++){int a=prefix[c][k], b=prefix[9][k]-a, key=10*a+b;if(tag[key]!=stamp){tag[key]=stamp;freq[key]=1;}else freq[key]++;}int price=0;for(int k=0;k<m;k++){int a=prefix[c][k],b=prefix[9][k]-a;if(freq[10*a+b]==1)price+=weights[k];}if(price>best[c-1]){best[c-1]=price;count[c-1]=1;}else if(price==best[c-1])count[c-1]++;} return;}
  foreach(char ch in d[i]){q[i]=ch;for(int k=0;k<m;k++)prefix[i+1][k]=prefix[i][k]+((targets[k].Length>i&&targets[k][i]==ch)?1:0);visit(i+1);} };
  visit(0);if(leaves!=total)throw new Exception("bad enumeration");return total+" "+string.Join(",",best)+" "+string.Join(",",count);
 }
}
