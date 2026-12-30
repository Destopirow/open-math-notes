#define R71_LIB
#include "rescue.cpp"
struct E{int loss,v,act;vector<int>pick;};
struct Fr:D{
 using D::D;bool ideal;map<tuple<M,int,int>,vector<E>> memo;
 vector<E>reduce(vector<E>v){sort(v.begin(),v.end(),[](auto&x,auto&y){return x.loss!=y.loss?x.loss<y.loss:x.v>y.v;});vector<E>o;int best=-1;for(auto&e:v)if(e.v>best){o.push_back(move(e));best=o.back().v;}return o;}
 const vector<E>&go(M z,int b,int f){auto [it,ins]=memo.try_emplace({z,b,f});auto &out=it->second;if(!ins)return out;
 auto cost=[&](M z,int b){int r=0;for(M u=z;u;u&=u-1){int j=lo(u);r+=(1+int(bool(heavy&(1u<<j))))*max(0,orig[j]-b);}return r;};
 if(b<=0)return out;if(pc(z)==1){out.push_back({cost(z,b),b*mass(z),-1,{}});return out;}if(b==1)return out;
 if(ideal&&b>=3)out.push_back({cost(z,b-2),(b-2)*mass(z),-2,{}});
 for(int w=1;w<=9;w++){int fr=!!(f&bit(w)),bb=b-2+fr;if(bb<=0||(!fr&&ideal))continue;unordered_set<string>seen;
 for(int i:by[w]){vector<M>g;for(M r:a[i].rows)if(M u=z&r)g.push_back(u);if(g.size()==1)continue;string key((char*)g.data(),sizeof(M)*g.size());if(!seen.insert(key).second)continue;
 vector<E>cur={{0,0,i,{}}};
 for(M u:g){auto&s=go(u,bb,f&~bit(w));if(s.empty()){cur.clear();break;}vector<E>x;for(auto&e:cur)for(int j=0;j<s.size();j++){auto q=e;q.loss+=s[j].loss;q.v+=s[j].v;q.pick.push_back(j);x.push_back(move(q));}cur=reduce(move(x));}
 out.insert(out.end(),make_move_iterator(cur.begin()),make_move_iterator(cur.end()));if(out.size()>32)out=reduce(move(out));}}
 out=reduce(move(out));return out;
 }
 string tree(M z,int b,int f,int index){auto&e=go(z,b,f).at(index);if(e.act<0)return "null";auto&q=a[e.act];int bb=b-2+!!(f&bit(q.w)),j=0,ff=f&~bit(q.w);string s="["+to_string(q.k)+",\""+q.q+"\",[";bool x=false;for(M r:q.rows)if(M u=r&z){int k=e.pick[j++];if(pc(u)>1){if(x)s+=",";x=true;s+="[\""+T[lo(u)]+"\","+tree(u,bb,ff,k)+"]";}}return s+"]]";}
};
int main(int argc,char**argv){int id=atoi(argv[1]);Fr s(id);s.build();string split="276160531";if(id==1)for(char&x:split)x=string("6123485709").at(x-48);s.add(139,split);for(int stock:{3,7,11,15})for(int ideal:{0,1}){s.memo.clear();s.ideal=ideal;auto z=s.go(s.all,s.B,stock);for(int j=0;j<z.size();j++)cout<<id<<" "<<stock<<" "<<ideal<<" "<<z[j].loss<<" "<<z[j].v<<" "<<(ideal?"null":s.tree(s.all,s.B,stock,j))<<endl;}}
