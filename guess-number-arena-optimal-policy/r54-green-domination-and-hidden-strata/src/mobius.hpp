// Independent ordered two-layer receipt histogram: Boolean-lattice inversion on 8 marked physical positions.
// Does not know the signed factorial hit polynomial, factor keys, canonical digit ordering or cache encoding.
static std::pair<std::array<int,81>,std::array<int,81>> literalMasks(const std::string&q,int cut){
 std::array<int,81>L{},S{};std::array<int,10>fac{};fac[0]=1;for(int k=1;k<=9;k++)fac[k]=k*fac[k-1];
 for(std::string support:{"012345678","0345681","0345682","0345689"}){
 int l=support.size(),mom[256]={};int allowed=0;for(char d:support)allowed|=1<<(d-'0');
 for(int z=0;z<256;z++){bool ok=true;int used=0,num=0;for(int j=0;j<8;j++)if(z&(1<<j)){
 int v=1<<(q[j]-'0');if(j>=l||(used&v)||!(allowed&v)){ok=false;break;}used|=v;num++;}
 if(ok)mom[z]=fac[l-num];}
 for(int j=0;j<8;j++)for(int z=0;z<256;z++)if(!(z>>j&1))mom[z]-=mom[z|(1<<j)];
 for(int z=0;z<256;z++){assert(mom[z]>=0);int x=__builtin_popcount(z&((1<<cut)-1)),y=__builtin_popcount((unsigned)(z>>cut));(l==9?L:S)[9*x+y]+=mom[z];}}
 return {L,S};
}
