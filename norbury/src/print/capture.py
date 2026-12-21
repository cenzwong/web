from playwright.sync_api import sync_playwright
from pathlib import Path
import json,subprocess
p=Path('..')
s=(p/'model.js').read_text()
s="window.parts={walls:[],steps:[]}\n"+s.replace('function partition(side,k,a,b,holes=[],outer=false){','function partition(side,k,a,b,holes=[],outer=false){window.parts.walls.push({floor,side,k,a,b,holes,outer})').replace('sh.closePath()\nlet a=mesh(new T.ExtrudeGeometry(sh,{depth:S/14','sh.closePath();if(floor===0)window.parts.steps.push(sh.getPoints().map(p=>[p.x,-p.y]))\nlet a=mesh(new T.ExtrudeGeometry(sh,{depth:S/14')
s+='\nObject.assign(window.parts,{W,D,H,S,eave,pitchRatio})'
(p/'trace.js').write_text(s)
subprocess.run(['./node_modules/.bin/esbuild','trace.js','--bundle','--loader:.3mf=binary','--outfile=traced.js'],cwd=p,check=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(args=['--enable-unsafe-swiftshader'])
 t=b.new_page()
 t.set_content((p/'template.html').read_text().replace('SCRIPT',''));t.add_script_tag(path=str(p/'traced.js'))
 data=t.evaluate('parts');assert len(data['walls'])==27 and len(data['steps'])==14, 'Review changed geometry before regenerating'
 Path('parts.json').write_text(json.dumps(data))
(p/'traced.js').unlink();(p/'trace.js').unlink()
