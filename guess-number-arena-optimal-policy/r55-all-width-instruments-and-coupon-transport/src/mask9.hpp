// Independent raw-position subset transform, no moment polynomial.
void audit_mask(const string &q,int cut,const K &k){
 int bits[512]{},ok[512]{};ok[0]=1;
 int F[2][512]{};
 for(int z=0;z<512;z++){
  if(z){int p=__builtin_ctz(z),u=z&(z-1),bit=1<<(q[p]-'0');bits[z]=bits[u]|bit;ok[z]=ok[u]&&!(bits[u]&bit);}
  if(!ok[z])continue;int size=__builtin_popcount((unsigned)z);
  if(!(bits[z]&512))F[0][z]=fa[9-size];
  if((z<128)&&!(bits[z]&(1<<7))){
   int extra=__builtin_popcount((unsigned)bits[z]&((1<<1)|(1<<2)|(1<<9)));
   if(extra<=1)F[1][z]=(extra?1:3)*fa[7-size];
  }
 }
 for(int a=0;a<2;a++){
  for(int j=0;j<9;j++)for(int z=0;z<512;z++)if(!(z&(1<<j)))F[a][z]-=F[a][z|(1<<j)];
  array<int,100> H{};for(int z=0;z<512;z++){assert(F[a][z]>=0);int l=__builtin_popcount((unsigned)z&((1<<cut)-1)),r=__builtin_popcount((unsigned)z>>cut);H[10*l+r]+=F[a][z];}
  assert(H==layer(k,a?7:9));
 }
}
