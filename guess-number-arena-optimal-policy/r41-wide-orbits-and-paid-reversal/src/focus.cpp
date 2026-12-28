#define main r40_unused
#include "../up/factor/paycert.cpp"
#undef main
int main(){setup();assert(N==16&&H==0);int F=30,b=5;for(int i=1;i<10;i++)factorial[i]=i*factorial[i-1];for(int w:{1,2,3,4})build(w);for(int w:{5,6,7,8})build(w,true);sortRows();dists();redbanks(P,9);for(int w=1;w<=9;w++)other(w);int top=0,tight=0;for(int w:{1,2,3,4}){int v=0,n=0,lower=0;for(int i=0;i<(int)B[w].q.size();i++){int l=0,h=0;for(U g:cells(ALL,w,i)){auto z=solve(g,b-1,F^(1<<w));l+=z.l;h+=z.h;}if(h>v)v=h,n=1;else if(h==v)n++;lower=max(lower,l);}cout<<"freshfocus "<<w<<" "<<lower<<" "<<v<<" "<<n<<endl;top=max(top,v);}cout<<"freshfocusmax "<<top<<endl;price(ALL,b,F,42);}
