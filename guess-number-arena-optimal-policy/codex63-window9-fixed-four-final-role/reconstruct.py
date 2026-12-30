import pathlib,hashlib,json
p=pathlib.Path(__file__).resolve().parent
j=json.loads((p/'INDEX.json').read_text())
out=p/j['archive']
with out.open('xb') as o:
 for row in j['parts']:
  b=(p/row['file']).read_bytes()
  assert len(b)==row['bytes'] and hashlib.sha256(b).hexdigest()==row['sha256']
  o.write(b)
assert out.stat().st_size==j['bytes'] and hashlib.sha256(out.read_bytes()).hexdigest()==j['sha256']
print(out.name,j['bytes'],j['sha256'])
