#define COVER_LIB
#include "coverage.cpp"
int main(){S s(4);s.build();s.signedfirst=true;vector<int>miss;for(int i=0;i<s.n;i++)if(s.orig[i]<=0)miss.push_back(i);assert(miss.size()==3);for(int m=0;m<8;m++){s.must=0;s.mem.clear();for(int j=0;j<3;j++)if(m>>j&1)s.must|=1<<miss[j];auto x=s.get(s.all,s.B,s.F);cout<<m<<" "<<(x.e<0?-1:x.e/64)<<" "<<(x.e<0?-1:x.e%64)<<" "<<(x.e<0?"null":s.tree(s.all,s.B,s.F))<<endl;}}
