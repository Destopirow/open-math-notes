"""Extract one checked constant as inert input. Never import/run the input file."""
from pathlib import Path
import base64, hashlib, lzma, re, sys
if len(sys.argv)!=3:
    raise SystemExit("python extract-data.py PATH/solution-6.3A.py OUTPUT-tree.bin")
src=Path(sys.argv[1]).read_bytes()
if len(src)>6_000_000 or hashlib.sha256(src).hexdigest()!="fd722769bd86239414cf1026b20a2ae0a39762a548e9c3f6cbb9db6043506c9c":
    raise SystemExit("unrecognized source bytes")
hits=re.findall(rb'b64decode\(\s*b?"""([A-Za-z0-9+/=\s]+)"""\s*\)',src)
if len(hits)!=1: raise SystemExit("expected one literal")
code=b"".join(hits[0].split())
if len(code)!=5_470_528: raise SystemExit("unexpected base64 length")
blob=base64.b64decode(code,validate=True)
reader=lzma.LZMADecompressor(format=lzma.FORMAT_XZ,memlimit=256<<20)
data=reader.decompress(blob,max_length=7_221_933)
if not reader.eof or reader.unused_data or len(data)!=7_221_932 or hashlib.sha256(data).hexdigest()!="5850f2e8b8ea7a1de35059b0c21470766b6529629e475a880d580487347fdec4":
    raise SystemExit("unrecognized, truncated or oversized expanded tree")
with Path(sys.argv[2]).open("xb") as out: out.write(data)
