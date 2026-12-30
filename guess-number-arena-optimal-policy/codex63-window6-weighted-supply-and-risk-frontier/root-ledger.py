import json, collections, hashlib, math
from pathlib import Path
base=Path(__file__).parent/"frozen"
def rows(p):return [json.loads(l) for l in (base/p).read_text(encoding="utf-8").splitlines()]
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
anchors={"ledger.jsonl":"be553f1f59aafc6b84ff3541678f843be3804f826b74042d682c729a9164d3c0","roots.txt":"089a81aa4bcf03f52c9029d05ab5d648319f1a013beab2b8141c63b6ba836ca6","MANIFEST.sha256":"eada7f23333fe0458440741cf475d0297b0f5c1b1fa194480927fcaffe648e84"}
for p,h in anchors.items():assert sha(base/"basis"/p)==h
old=rows("basis/ledger.jsonl")
assert len(old)==len({x["f"] for x in old})==416
prior={x["f"]:x for x in old if not x["closed"]}
new=rows("ledger.jsonl");byf={x["f"]:x for x in new}
assert len(byf)==len(new)==335 and byf.keys()==prior.keys()
roots={int(a[0]):a[16:] for a in (l.split() for l in (base/"basis/roots.txt").read_text().splitlines())}
def mass(t):return math.factorial(9-len(t))
for j in {x["j"] for x in new}:
    T=roots[j];assert len(T)==len(set(T)) and all(t.isdigit() and len(t)==len(set(t)) and 1<=len(t)<=9 for t in T)
for f,x in byf.items():
    o=prior[f]
    for k in ("f","j","ct","exact","site","address"):assert x[k]==o[k]
    assert x["ct"]==1 and x["low"]==o["lower"] and x["high"]==o["upper"] and x["before"]==o["after"]
    assert x["low"]<=x["lower"]<=x["upper"]<=x["high"]
    assert all(a<=b for a,b in zip(x["after"],x["before"]))
    assert x["upper"]==min(x["high"],max(x["low"],*x["after"]))
    assert x["delta"]==x["lower"]-x["low"] and x["drop"]==x["high"]-x["upper"]
    assert x["closed"]==(x["lower"]==x["upper"])
assert len({(x["site"],json.dumps(x["address"])) for x in new})==335
for name,L in [("all",new),("known",[x for x in new if x["exact"]]),("once",[x for x in new if not x["exact"]]),("raw",[x for x in new if x["site"]=="raw"]),("atlas",[x for x in new if x["site"]=="atlas"])]:
    print(name, len({x["j"] for x in L}),len(L),sum(x["delta"] for x in L),sum(x["drop"] for x in L),len({x["j"] for x in L if x["closed"]}),sum(x["upper"]-x["lower"] for x in L))
assert sum(x["delta"] for x in new)==154 and sum(x["drop"] for x in new)==4193
assert len({x["j"] for x in new if x["closed"]})==287
def reply(q,t):
    op,s=q.split(".")
    if op=="Y":return (sum(c in t for c in s),)
    if op=="R":return tuple(sum(s[i:i+k] in t for i in range(len(s)-k+1)) for k in range(len(s),1,-1))
    if op=="L":
        d=[[0]*(len(t)+1) for _ in range(len(s)+1)]
        for i,a in enumerate(s,1):
            for j,b in enumerate(t,1):d[i][j]=max(d[i-1][j],d[i][j-1],d[i-1][j-1]+(a==b))
        return (d[-1][-1],)
    assert op[0]=="G"; c=int(op[1:]);a=[x==y for x,y in zip(s,t)]
    return (sum(a),) if c==0 else (sum(a[:c]),sum(a[c:]))
def eval_tree(T,tree,b=4,used={4,5,6,7,8,9}):
    if isinstance(tree,str):
        if tree=="zero":return {t:0 for t in T}
        assert tree in T
        return {t:b if t==tree else -1 for t in T}
    q,bs=tree;kind,s=q.split(".");assert s.isascii() and s.isdigit() and 1<=len(s)<=9
    if kind[0]=="G":assert (len(s)==1 and kind=="G0") or 1<=int(kind[1:])<len(s)
    else:assert kind in ("Y","L","R")
    c=1+(len(s) in used)
    assert c<=b
    A=collections.defaultdict(list)
    for t in T:A[reply(q,t)].append(t)
    B={tuple(r):v for r,v in bs};assert set(A)==set(B) and len(bs)==len(B)
    z={}
    for r,P in A.items():z.update(eval_tree(P,B[r],b-c,used|{len(s)}))
    return z
policies=rows("policies.jsonl");assert len(policies)==70
pmap={x["j"]:x for x in policies};assert len(pmap)==70
assert pmap.keys()=={x["j"] for x in new if x["delta"]>0}
for x in new:
    if x["delta"]:
        p=pmap[x["j"]];assert p["score"]==x["lower"] and p["tree"][0]==x["action"]
extra=rows("leaders.jsonl")+[dict(j=5714,**x) for x in json.loads((base/"curves.json").read_text())["trees"]]
N=0
for p in policies+extra:
    T=roots[p["j"]];s=eval_tree(T,p["tree"])
    assert p["signed"]==[[t,mass(t),s[t]] for t in T]
    assert p["score"]==sum(mass(t)*s[t] for t in T)
    if p.get("safe"):assert min(s.values())>=0
    N+=len(T)
print("Independent literal full-tree replay:",len(policies),"+",len(extra),"trees;",N,"target signatures; all pass")
