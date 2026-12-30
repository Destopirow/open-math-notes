#include "full6.hpp"
int main(int ac,char**av){Full s(atoi(av[1]));s.build();s.full6();ofstream o("work/bank6.bin",ios::binary);int N=s.by[6].size();o.write((char*)&N,4);for(int i:s.by[6]){auto&a=s.A[i];o.write((char*)&a.k,4);o.write(a.word.data(),6);int m=a.g.size();o.write((char*)&m,4);o.write((char*)a.g.data(),m*sizeof(M));}cout<<s.n<<" "<<N<<endl;}
