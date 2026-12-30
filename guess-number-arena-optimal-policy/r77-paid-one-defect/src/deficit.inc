// Return a certified lower bound on deficit, saturated at 2. Optimistically return 0 on <17 cells.
map<V,int>deftab;
int deficit(const V&C){
 auto it=deftab.find(C);if(it!=deftab.end())return it->second;
 int n=C.size();if(n<17)return 0;if(n>25)return 2;if(identified(C))return deftab[C]=0;
 for(int a:high){if(D[a].h<n-1)break;unsigned z=0;int dup=0;for(int i:C){unsigned b=1u<<D[a].l[i];if(z&b&&++dup>1)break;z|=b;}if(dup<=1)return deftab[C]=1;}
 for(int w:{1,2,3,5}){int f=23&~bit(w),cap=0;for(int t:{1,2,3,5})if(f&bit(t))cap=max(cap,H[t]);
 for(int a:cheap[w]){if(D[a].h*cap<n-1)break;int h=0,cnt[16]{},over=0;for(int i:C){int v=D[a].l[i];if(!cnt[v])h++;if(++cnt[v]>cap&&++over>1)break;}if(over>1||h*cap<n-1)continue;
 int d=0;for(auto&g:groups(C,D[a].l)){if(g.size()==1)break;if(!perfect(g,f)){if(d||maximum(g,f).first+1<g.size()){d=2;break;}d++;}}if(d==1)return deftab[C]=1;}}
 return deftab[C]=2;}
int main(){init();bank();shadow();for(int w:{4,6,7,8,9}){green(w);redhigh(w);}stable_sort(high.begin(),high.end(),[](int a,int b){return D[a].h>D[b].h;});assert(D[high[0]].h==20&&paidraw==5546);cout<<"high distinct "<<high.size()<<endl;
 for(int w:{4,6,7,8,9})redroots(w);map<string,int>freq;for(auto t:T){sort(t.begin(),t.end());freq[t]++;}assert(freq["012345678"]==120);
 ofstream out("work/r77-root.tsv"),sur("work/r77-survive.tsv");out<<"opcode word multiplicity largest clipped_deficit selected_cells(n:d:mask0,mask1,mask2)\n";
 long long lits=0,remain=0;int nr=0;map<pair<int,int>,int>dist;
 for(auto&r:roots){Lab l;for(int i:all)l[i]=reply(r.k,r.q,i);auto gg=groups(all,l);assert(gg.front().size()==r.mx);
 int d=0;out<<r.k<<' '<<r.q<<' '<<r.mult<<' '<<r.mx;ostringstream ev;
 for(auto&g:gg){if(g.size()<17)break;int v=deficit(g);if(v){B m{};for(int i:g)m[i/64]|=1ull<<(i%64);ev<<' '<<g.size()<<':'<<v<<':'<<hex<<setfill('0')<<setw(16)<<m[0]<<','<<setw(16)<<m[1]<<','<<setw(16)<<m[2]<<dec;d+=v;if(d>=2)break;}}
 d=min(2,d);out<<' '<<d<<ev.str()<<'\n';lits+=r.mult;if(d<2){sur<<r.k<<' '<<r.q<<' '<<r.mult<<' '<<r.mx<<' '<<d<<'\n';remain+=r.mult;nr++;}dist[{r.k==139?139:128,int(r.q.size())}]++;}cout<<"root25 canon "<<roots.size()<<" literal "<<lits<<" survivor canon "<<nr<<" literal "<<remain<<" large cell cache "<<deftab.size()<<endl;for(auto&[k,n]:dist)cout<<"partition "<<k.first<<":"<<k.second<<" "<<n<<endl;}
