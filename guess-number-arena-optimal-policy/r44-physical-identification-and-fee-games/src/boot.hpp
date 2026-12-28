// Before tightening, load safeRanks and the five certified fresh-width caps.
// For wide R/G, all omitted parent partitions have rank <=11. Y/L are also <=11.
// A partition projected to a subset cannot gain answer classes.
int boot(int y){set<string>sy;for(int i=0;i<N;i++){auto t=T[i];sort(t.begin(),t.end());sy.insert(t);}assert(sy.size()<=11&&1+dist()<=11);
 for(int w:{5,6,7,8,9}){int r=min(11,rankCap[w]);for(string fam:{"b","z"}){ifstream f("work/"+fam+to_string(y)+"-"+to_string(w)+".bin",ios::binary);assert(f);int h[2];vector<uint8_t>v(N);while(f.read((char*)h,8)){assert(f.read((char*)v.data(),N));r=max(r,1+*max_element(v.begin(),v.end()));}}rankCap[w]=min(rankCap[w],r);}return *max_element(rankCap+1,rankCap+10);}
