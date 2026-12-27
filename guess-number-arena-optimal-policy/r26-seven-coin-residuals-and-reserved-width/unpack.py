"""Restore authenticated deterministic numeric records; standard library only; no dynamic source execution."""
from pathlib import Path
import sys,json,hashlib,base64,gzip
P=Path(__file__).resolve().parent
def sha(s):return hashlib.sha256(s).hexdigest()
def gh(s):return hashlib.sha1(b'blob '+str(len(s)).encode()+b'\0'+s).hexdigest()
def safe(root,s):
 p=(root/s).resolve()
 if root not in p.parents:raise ValueError('unsafe relative path')
 return p
def verify():
 m=json.loads((P/'MANIFEST.json').read_bytes())
 for n,h,k,z in m['files']:
  s=safe(P,n).read_bytes()
  assert (gh(s),sha(s),len(s))==(h,k,z),n
 return m
def unpack(write=True):
 verify(); m=json.loads((P/'data-index.json').read_bytes());chunks=[]
 for n,k in m['chunks']:
  x=safe(P,n).read_bytes();assert sha(x)==k;chunks.append(x.strip())
 compressed=base64.b64decode(b''.join(chunks),validate=True);assert sha(compressed)==m['gzip_sha256']
 blob=gzip.decompress(compressed);assert sha(blob)==m['raw_sha256'];ptr=0
 items=list(m['items'])
 for n,k in m.get('item_chunks',[]):
  raw=safe(P,n).read_bytes();assert sha(raw)==k;items.extend(json.loads(raw))
 for n,size,h,k in items:
  s=blob[ptr:ptr+size];ptr+=size;assert sha(s)==k and gh(s)==h,n
  if write:
   p=safe(P,n);p.parent.mkdir(exist_ok=True,parents=True);p.write_bytes(s)
 assert ptr==len(blob);print('CHECKED',len(items),'immutable data items;',len(blob),'bytes')
if __name__=='__main__':unpack('--verify-only' not in sys.argv)
