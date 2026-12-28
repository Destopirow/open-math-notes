#include "../up/kernel.hpp"
#include "boot.hpp"
int main(int ac,char**av){init();safeRanks();loadrank(av[1]);int y=atoi(av[2]);int c=boot(y);assert(c==(y==11?18:20));for(int w=1;w<=9;w++)cout<<w<<" "<<rankCap[w]<<"\n";}
