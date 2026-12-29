from inspectb import *
def make():
    heads={}
    priorities=collections.Counter()
    ranks={int(row[0]):list(map(int,row[5:7])) for row in loadrows('triple.txt')}
    for v in D:
        j=v['J'];a=v['new_FYLRG']
        datum=[j,v['lower'],v['upper'],*a,*ranks[j],G[j][3],G[j][4],R[j][3],R[j][4]]
        assert heads.setdefault(j,datum)==datum
        priorities[j]+=v['ct_min']*(v['upper']-v['lower'])
    order=[9176,9215,9398,0,9414,9243,5755,9972,5645,24,10410,406]
    order+=sorted(set(heads)-set(order),key=lambda j:(-priorities[j],j))
    return [' '.join(map(str,heads[j]+T[j])) for j in order]
if __name__=='__main__':
    a=make();Path('states.txt').write_text('\n'.join(a)+'\n',encoding='utf8')
    print(len(a),a[0][:84])
