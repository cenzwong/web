import {build} from 'esbuild'
import {readFileSync,writeFileSync} from 'node:fs'
const read=f=>readFileSync(f,'utf8')
const result=await build({entryPoints:['model.js'],minify:true,loader:{'.3mf':'binary'},bundle:true,write:false})
const script='/*'+read('node_modules/three/LICENSE')+'\n'+read('node_modules/suncalc/LICENSE')+'*/\n'+result.outputFiles[0].text
writeFileSync('../index.html',read('template.html').replace('SCRIPT',()=>script))
