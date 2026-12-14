from pathlib import Path
import hashlib
import json
import sys
import zipfile

root=Path(__file__).resolve().parents[1]
out=Path(sys.argv[1]).resolve()
dirs={'dist','backend','authoring','docs','tests','tools','sql'}
names={'README.md','CURRICULUM_COVERAGE.md','DEVELOPMENT_TRACKER.md','CHAY_DATABASE_MASTERY.cmd','HOC_OFFLINE.cmd','Dockerfile','compose.yaml','.dockerignore','.gitignore','.env.example','package.json','package-lock.json','contract.md'}
required={'README.md','CURRICULUM_COVERAGE.md','DEVELOPMENT_TRACKER.md','dist/index.html','dist/data/curriculum.js','dist/data/practice.js','backend/server.js','backend/hidden.json','CHAY_DATABASE_MASTERY.cmd','HOC_OFFLINE.cmd'}
files=[]
for p in root.rglob('*'):
    rel=p.relative_to(root)
    if len(rel.parts)>1 and rel.parts[0] not in dirs: continue
    if len(rel.parts)==1 and rel.name not in names: continue
    if p.is_symlink() or not p.is_file() or p.suffix in {'.pdf','.pyc','.log','.zip','.gz'}: continue
    if any(x=='__pycache__' or x in {'.git','node_modules'} or (x.startswith('.env') and x!='.env.example') for x in rel.parts): continue
    files.append((rel.as_posix(),p))
assert required<={n for n,_ in files}, sorted(required-{n for n,_ in files})
out.parent.mkdir(exist_ok=True,parents=True)
with zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED,compresslevel=8) as z:
    for n,p in sorted(files):z.write(p,'Database-Mastery-CSDL-II/'+n)
with zipfile.ZipFile(out) as z:
    assert z.testzip() is None
    for n,p in files: assert z.read('Database-Mastery-CSDL-II/'+n)==p.read_bytes(),n
print(json.dumps({'file':out.name,'bytes':out.stat().st_size,'sha256':hashlib.sha256(out.read_bytes()).hexdigest(),'files':len(files)}))
