import printData from './Norbury-476-Printable.3mf'
import SunCalc from 'suncalc'
import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
const $=s=>document.getElementById(s),world=new T.Scene(),house=new T.Group(),r=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
document.body.prepend(r.domElement);world.add(house)
world.add(new T.HemisphereLight(0xfffaf3,0xb8b2a4,1.88))
const sun=new T.DirectionalLight(0xfff4de,2.04);sun.position.set(4,10,5);world.add(sun)
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-8,right:8,bottom:-8,top:8,near:.1,far:34});sun.shadow.camera.updateProjectionMatrix()
sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.00025;sun.shadow.normalBias=.012;sun.shadow.radius=4
sun.position.set(6,13,7);sun.target.position.set(2,0,4.5);world.add(sun.target)
const W=4.056,D=9,H=2.42,S=2.68,white=0xfffdf6,wall=0xeee8da,oak=0xbc8759,ink=0x373e3b,sage=0x738d83,steel=0xa8b1b1,blue=0xbad7df
const floors=[],furniture=[],upper=[],roofs=[],mats=new Map(),cube=new T.BoxGeometry(),round=new Map()
let g
function material(c){if(c.isMaterial)return c;if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.82}));return mats.get(c)}
function mesh(geo,x,y,z,c){let a=new T.Mesh(geo,material(c));a.castShadow=!a.material.transparent&&c!==blue;a.receiveShadow=!a.material.transparent;a.position.set(x,y,z);g.add(a);return a}
function box(x,y,z,w,h,d,c=white,b=0){let geo=cube;if(b){let key=[w,h,d,b].join();if(!round.has(key))round.set(key,new RoundedBoxGeometry(w,h,d,2,b));geo=round.get(key)}
let a=mesh(geo,x,y,z,c);if(!b)a.scale.set(w,h,d);return a}
const cyl=new T.CylinderGeometry(1,1,1,32),ball=new T.SphereGeometry(1,20,14)
function disc(x,y,z,r,h,c){let a=mesh(cyl,x,y,z,c);a.scale.set(r,h,r);return a}
function orb(x,y,z,w,h,d,c){let a=mesh(ball,x,y,z,c);a.scale.set(w,h,d);return a}
function group(name,list,fn){let p=g;g=new T.Group();g.name=name;p.add(g);list?.push(g);fn();g=p}
function texture(shadow){let c=document.createElement('canvas');c.width=c.height=512;let a=c.getContext('2d')
if(shadow){let f=a.createRadialGradient(256,256,0,256,256,256);f.addColorStop(0,'#38261899');f.addColorStop(.7,'#38261844');f.addColorStop(1,'#38261800');a.fillStyle=f;a.fillRect(0,0,512,512)}
else{for(let i=0;i<16;i++){a.fillStyle=['#dbc4a6','#e3ceb4','#dec9ae','#d9c3a9'][i%4];a.fillRect(i*32,0,32,512);a.fillStyle='#66422138';a.fillRect(i*32,0,1,512);a.fillRect(i*32,i*171%512,32,1);for(let j=0;j<140;j++){a.fillStyle='#8455310a';a.fillRect(i*32+Math.random()*32,Math.random()*512,1,Math.random()*100)}}}
let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;if(!shadow)t.repeat.set(1.5,3);return t}
const wood=new T.MeshStandardMaterial({map:texture(false)}),shade=new T.MeshBasicMaterial({map:texture(true),transparent:true,depthWrite:false}),plane=new T.PlaneGeometry()
function shadow(x,z,w,d,y=.009){let a=mesh(plane,x,y,z,shade);a.scale.set(w,d,1);a.rotation.x=-Math.PI/2}
function slab(x,z,w,d){box(x,-.1325,z,w,.255,d,0xb3a696).name="FloorSlab";box(x,-.005,z,w,.01,d,wood).name="FloorFinish"}
// Walls run along x, or along z when side is true. Openings: centre, width, sill, head.
let floor=0
const sides=[],blocks=[[],[],[]],walkOnly=[],walls=[],shell=new T.Group()
world.add(shell)
function block(x,z,w,d,f=false){blocks[floor].push([x-w/2,x+w/2,z-d/2,z+d/2,f])}
function partition(side,k,a,b,holes=[],outer=false){
let t=outer?.16:.1,cut=outer?H:.77
function part(l,u,y,h,t,c){if(u>l&&h>.0001)return side?box(k,y,(l+u)/2,t,h,u-l,c):box((l+u)/2,y,k,u-l,h,t,c)}
function solid(l,u){if(u<=l)return
if(side)block(k,(l+u)/2,t,u-l);else block((l+u)/2,k,u-l,t)
part(l,u,cut/2,cut,t,wall).name="WallBase";part(l,u,.055,.11,t+.03,white)
if(!outer)group('Upper wall',upper,()=>part(l,u,(H+cut)/2,H-cut,t,wall))}
function build(){
for(let [p,w,s=0,h=2.06] of holes){let l=p-w/2,u=p+w/2;solid(a,l);a=u
if(s||h>2.1){part(l,u,s/2,s,t,wall);part(l,u,s,.055,t+.065,white);part(l,u,(s+h)/2,h-s,.012,blue)
let n=w>2?4:w>1.2?2:1;for(let j=0;j<=n;j++){let q=l+j*w/n;part(q-.033,q+.033,(s+h)/2,h-s,.085,white)}
part(l,u,h,.065,.085,white);part(l,u,(h+H)/2,H-h,t,wall)
if(s<.1)for(let x of [p-.08,p+.08])box(x,1,k+.06,.025,.19,.035,ink)}
else {for(let q of [l,u]){part(q-.027,q+.027,cut/2,cut,t+.04,white);if(!outer)group('Casing',upper,()=>part(q-.027,q+.027,(cut+h)/2,h-cut,t+.04,white))}
group('Lintel',upper,()=>part(l,u,(h+H)/2,H-h,t,wall))
if(outer){part(l,u,1.04,2.08,.08,ink);part(l+.07,u-.07,1.04,1.92,.09,0x515858);box(p+.28,1.07,k-.06,.14,.035,.04,steel)}}
}solid(a,b)}
if(outer){let start=a;group('Exterior wall',sides,build);sides.at(-1).userData={side,k};group('Plan edge',walls,()=>part(start,b,.065,.13,.14,0x857f72))}
else build()}
const X=(...a)=>partition(false,...a),Z=(...a)=>partition(true,...a)
function rad(x,z,w,side=false){box(x,.46,z,side?.09:w,.57,side?w:.09,white,.015)
for(let i=-w/2+.03;i<w/2;i+=.04)box(x+(side?.048:i),.46,z+(side?i:.048),side?.012:.016,.53,side?.016:.012,0xe0ded8)}
function plant(x,z,h){shadow(x,z,.8,.8);disc(x,.15,z,.174,.3,0xc8936e);disc(x,.302,z,.154,.01,ink)
for(let i=0;i<17;i++){let a=i*2.4,y=.32+(h-.32)*i/17;disc(x,y/2+.15,z,.009,y-.3,0x465538);let leaf=orb(x+.13*Math.sin(a),y,z+.13*Math.cos(a),.082,.19,.042,[0x587657,0x385a44,0x879764][i%3]);leaf.rotation.order='YXZ';leaf.rotation.y=a;leaf.rotation.x=1.03}}
function basin(x,z){box(x,.41,z,.18,.82,.2);box(x,.82,z,.53,.17,.395,white,.06);orb(x,.905,z,.2,.012,.13,0xc1d1ce);disc(x,.98,z-.14,.025,.17,steel);box(x,1.06,z-.09,.04,.04,.13,steel)}
function loo(x,z){box(x,.42,z,.4,.78,.18,white,.05);orb(x,.245,z+.26,.19,.215,.3,white);orb(x,.44,z+.26,.2,.035,.28,0xe3e5df)}
function kitchen(){
for(let i=0;i<6;i++){let z=5.62+i*.61;box(.31,.455,z,.59,.85,.601,i===5?white:sage,.01)
if(i!==1&&i!==5)box(.623,.72,z-.20,.032,.21,.026,ink)
if(i!==1){box(.17,1.81,z,.34,.71,.604,sage,.01);box(.36,1.64,z-.2,.025,.2,.024,ink)}}
box(.32,.914,7.05,.64,.062,3.9,oak);box(.93,.43,5.41,.61,.86,.58,sage);box(.94,.91,5.41,.62,.07,.62,oak)
box(.95,1.79,5.28,.64,.74,.34,sage);box(1.55,1.08,5.42,.63,2.16,.63,sage,.015)
for(let i=0;i<3;i++)box(.93,.23+i*.255,5.717,.3,.028,.04,ink)
box(1.31,1.25,5.75,.026,.34,.035,ink)
box(.32,.95,6.23,.53,.03,.58,steel);for(let x of [.2,.445])for(let z of [6.10,6.36]){disc(x,.972,z,.103,.028,ink);disc(x,.99,z,.06,.018,steel)}
box(.61,.46,6.23,.035,.58,.57,ink);box(.64,.68,6.23,.04,.028,.46,steel)
box(.235,1.61,6.23,.47,.085,.61,steel);box(.12,1.99,6.23,.24,.69,.27,steel)
box(.33,.95,7.63,.48,.024,.85,steel,.01);box(.355,.97,7.78,.36,.012,.38,0x737d7e)
disc(.1,1.1,7.78,.018,.3,steel);box(.2,1.25,7.78,.235,.035,.035,steel)
for(let [c,b,x] of [[steel,.22,.61],[ink,.174,.624]])disc(x,.435,8.67,b,.03,c).rotation.z=Math.PI/2
rad(1.83,8.19,.77,true)}
function living(){
box(1.94,.017,1.72,2.49,.03,2.26,0xb0b5a1,.02)
for(let j=0;j<2;j++)for(let i=0;i<4;i++)box(1.94,.034,.67+j*2.02+i*.026,2.38,.003,.012,white)
shadow(.73,1.72,2,3.25,.038);box(.64,.24,1.73,.97,.38,2.34,0xc2ac90,.09);box(.26,.55,1.73,.27,.8,2.36,0xd3bd9e,.09)
for(let i of [-1,1]){box(.71,.47,1.73+i*.50,.81,.21,.99,0xe4cfb3,.088);box(.62,.49,1.73+i*1.093,.99,.47,.2,0xd7c3ac,.07);box(.52,.746,1.73+i*.72,.214,.45,.47,i===1?sage:0xb96e46,.08).rotation.z=.28}
shadow(1.99,1.7,1.42,1.42,.039);disc(1.99,.22,1.7,.26,.39,0x835536);disc(1.99,.428,1.7,.46,.054,oak);box(2,.47,1.66,.28,.04,.2,white);disc(1.83,.52,1.86,.07,.16,sage)
box(3.8,.3,1.75,.41,.52,1.77,oak,.03);box(3.89,1.05,1.75,.044,.75,1.32,ink)
shadow(1.24,4,2.45,1.93);box(1.26,.76,4,1.38,.07,.76,oak,.034)
for(let x of [.9,1.62])for(let j of [-1,1]){let z=4+j*.56;box(x,.455,z,.423,.105,.42,sage,.04);box(x,.65,z+j*.19,.42,.49,.07,sage,.03);for(let i of [-1,1])for(let k of [-1,1])box(x+i*.16,.22,z+k*.16,.034,.44,.034,ink);box(x,.38,4+j*.26,.07,.74,.07,oak)}
plant(3.63,.43,1.5);plant(.29,3.41,.88)}
function sideBed(x,z,w,dir){
group('Staged bed',null,()=>bed(0,0,w,1))
let obj=g.children.at(-1);obj.position.set(x,0,z);obj.rotation.y=dir*Math.PI/2
}
function bed(x,z,w,dir){shadow(x,z,w+1.25,3);box(x,.023,z,w+.93,.035,2.44,0xc1bda9);box(x,.235,z,w+.09,.33,2.05,oak,.05);box(x,.63,z-dir*.997,w+.19,1.11,.1,0x9c836e,.045);box(x,.49,z,w,.24,2,white,.09);box(x,.635,z+.28*dir,w+.078,.16,1.49,0xe4dccb,.07);box(x,.72,z+.68*dir,w+.09,.058,.49,sage,.027)
for(let i of [-1,1]){box(x+i*w*.246,.695,z-.672*dir,w*.44,.176,.44,white,.085);let a=x+i*(w/2+.30),b=z-.7*dir;box(a,.27,b,.42,.5,.43,oak,.03);disc(a,.68,b,.032,.34,ink);disc(a,.85,b,.145,.19,white)}}
// Turning treads follow a U-shaped walking line.
function stairs(){
const path=[[2.82,6.02],[3.30,6.02],[3.72,6.02],[4.04,6.02],[4.04,5.54],[4.04,5.12],[4.04,4.90],[4.04,4.66],[4.04,4.42],[4.04,4.18],[4.04,3.94],[4.04,3.54],[4.04,3.10],[3.54,3.10],[2.82,3.10]]
const inner=[[2.82,5.12],[3.12,5.12],[3.12,5.12],[3.12,5.12],[3.12,5.12],[3.12,5.12],[3.12,4.9],[3.12,4.66],[3.12,4.42],[3.12,4.18],[3.12,3.94],[3.12,3.94],[3.12,3.94],[3.12,3.94],[2.82,3.94]]
for(let j=0;j<14;j++){
let sh=new T.Shape(),y=(j+1)*S/14
for(let [i,[x,z]] of [path[j],path[j+1],inner[j+1],inner[j]].entries())sh[i?'lineTo':'moveTo'](x,-z)
sh.closePath()
let a=mesh(new T.ExtrudeGeometry(sh,{depth:S/14,bevelEnabled:false}),0,y-S/14,0,j%2?0xc89364:0xd4a979);a.rotation.x=-Math.PI/2
}
for(let j=0;j<10;j++){let z=5.05-j*.116;box(3.12,1.46+j*.092,z,.038,.86,.038)}
box(3.12,2.31,4.52,.086,.065,1.48,oak).rotation.x=.667
block(3.445,4.56,1.27,2.92)
}
function fixture(x,z,angle,fn){group('Fitting',null,()=>fn(0,0));let a=g.children.at(-1);a.position.set(x,0,z);a.rotation.y=angle}
for(let i=0;i<3;i++){
floor=i;g=new T.Group();g.name=['Ground','First','Loft'][i];house.add(g);floors.push(g)
if(!i)slab(W/2,D/2,W+.32,D+.32)
else{slab(1.33,4.5,2.98,9.32);slab(3.518,1.47,1.396,3.26);slab(3.518,7.59,1.396,3.14);slab(W+.08,4.56,.16,2.92)}
Z(4.136,-.16,9.16,[],true);Z(-.08,-.16,9.16,i===0?[[4.33,.7,.98,2.11]]:i===1?[[4.33,.68,1.06,2.11]]:[],true)
X(-.08,0,W,i===0?[[1.98,2.36,.035,2.16]]:i===1?[[1.12,.93,.84,2.14],[2.98,.93,.84,2.14]]:[],true)
X(9.08,0,W,i===0?[[1.12,.91,.39,2.16],[2.63,.92]]:i===1?[[2.62,1.34,.81,2.12]]:[[1.13,.89,.92,2.15]],true)
if(i===0){
X(4.9,0,3.05,[[2.49,.86]]);Z(1.951,4.9,9,[[6.62,.86]]);Z(3.108,6.64,9,[[7.55,.82]]);X(6.64,3.06,W)
Z(3.045,3.01,4.9,[[3.61,.79]]);X(3.01,3,W);group('Flight',null,stairs);kitchen()
fixture(3.59,8.88,Math.PI,loo);basin(3.58,6.96);rad(3.96,2.34,.7,true)
block(.32,7.03,.64,3.93);block(1.23,5.36,1.29,.84);block(3.58,8.65,.48,.68);block(3.58,6.96,.55,.41)
group('Staging',furniture,living)
block(.64,1.73,1,2.37,true);block(2,1.7,.83,.83,true);block(3.8,1.75,.43,1.8,true);block(1.26,3.98,1.41,1.36,true)
}else if(i===1){
X(3.07,0,W,[[1.08,.75],[2.24,.80]]);X(6.05,1.76,W,[[2.31,.81]]);X(5.38,0,1.76);Z(1.75,3.06,6.05,[[4.16,.775]])
box(.85,.011,4.21,1.69,.02,2.17,0xccc7ba);box(.85,.29,4.94,1.67,.56,.72,white,.045);box(.85,.58,4.94,1.47,.025,.52,blue,.012)
fixture(.16,4.19,Math.PI/2,basin);fixture(.12,3.53,Math.PI/2,loo)
block(.85,4.94,1.67,.72);block(.24,3.96,.48,1.15)
group('Flight',null,stairs);rad(3.05,.085,1);rad(2.66,8.9,1)
group('Staging',furniture,()=>{sideBed(3.01,1.33,1.35,-1);sideBed(1.04,7.77,1.35,1);box(.85,1.04,5.75,1.65,2.08,.61,sage);plant(.42,.45,1.15);plant(3.62,8.52,1.1)})
block(3.02,1.33,2.08,1.4,true);block(1.04,7.77,2.08,1.4,true);block(.85,5.75,1.65,.61,true)
}else{
Z(2.84,2.19,6.06,[[2.82,.78],[5.52,.72]]);X(2.19,2.79,W);X(5.08,2.84,W);X(6.06,2.18,W);Z(2.185,6.05,9,[[6.84,.83]])
box(3.45,.48,4.96,1.2,.94,.09);box(3.45,.965,4.96,1.23,.06,.12,oak);block(3.46,4.55,1.24,1.13)
box(3.14,.018,7.55,1.77,.032,2.87,0xd4ccbf);box(3.45,.09,6.54,1.18,.14,.82,white)
box(3.52,1.08,6.96,1.02,1.99,.022,new T.MeshStandardMaterial({color:blue,transparent:true,opacity:.35}));fixture(3.86,7.66,-Math.PI/2,basin);fixture(3.94,8.33,-Math.PI/2,loo)
block(3.47,6.54,1.15,.82);block(3.84,8,.48,1.24)
rad(.95,.11,1);rad(2.73,4.36,.88,true)
group('Slopes',roofs,()=>{
function slope(x,z,w,d,sign,c){let y=1.05+(sign===1?z:9-z)*.685;let a=box(x,y,z,w,.085,d*1.214,c);a.rotation.x=-sign*.60}
for(let [x,w] of [[.285,.57],[1.995,1.29],[3.75,.61]])slope(x,1,w,2,1,wall)
for(let x of [.96,3.04]){slope(x,.22,.8,.44,1,wall);slope(x,1.78,.8,.44,1,wall);slope(x,1,.8,1.12,1,blue)}
slope(.21,8,.42,2,-1,wall);slope(2.18,8,1.21,2,-1,wall);slope(3.83,8,.47,2,-1,wall);slope(3.19,8,.81,1.14,-1,blue);for(let z of [7.22,8.78])slope(3.19,z,.81,.44,-1,wall)
})
group('Staging',furniture,()=>{sideBed(1.04,4.3,1.5,1);box(.317,1.01,6.86,.61,2.02,1.53,sage);plant(1.48,8.44,.89);plant(3.52,1.76,1.15)})
block(1.04,4.3,2.08,1.53,true);block(.317,6.86,.61,1.53,true)
}}
g=floors[2];box(3.44,-.07,5.56,1.23,.14,.99,wood)
group('Ceiling',walkOnly,()=>{let a=box(2.03,2.445,4.5,4.06,.045,9,white);a.castShadow=false})
// A separate street elevation keeps the cutaway and street views independent.
g=shell
function surface(w,h,tile=false){
let c=document.createElement('canvas');c.width=c.height=512;let p=c.getContext('2d');p.fillStyle=tile?'#27272c':'#e6d4ba';p.fillRect(0,0,512,512)
for(let i=0;i<32;i++)for(let j=-1;j<11;j++){let n=Math.floor(Math.random()*34),x=(j+i%2*.5)*51.2,y=i*16
p.fillStyle=tile?'rgb('+(60+n/3)+','+(62+n/3)+','+(69+n/3)+')':'rgb('+(177+n)+','+(153+n)+','+(125+n)+')';p.fillRect(x,y,50,tile?13:14.5)
p.fillStyle='#fff2';p.fillRect(x,y,49,1)}
let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(w/2.38,h/(tile?4:2.38));t.anisotropy=4;return new T.MeshStandardMaterial({map:t})}
const slate=0x393b41,metal=0x4a4843,glass=0x6b8293,trim=0x87827a
function panel(x,y,z,w,h,d){let a=box(x,y,z,w,h,d,surface(w,h));let m=a.material,side=surface(d,h);a.material=[side,side,m,m,m,m]}
function windowAt(x,y,z,w,h,dir=1){
box(x,y,z,w+.1,h+.1,.085,slate);box(x,y,z+dir*.05,w-.054,h-.055,.045,glass)
box(x,y-.31*h,z+dir*.08,w,.042,.045,slate);box(x,y-.402*h,z+dir*.075,w-.06,h*.144,.035,0xa9b5bc);box(x,y-h/2-.05,z+dir*.02,w+.13,.06,.17,trim)
box(x,y+h*.42,z+dir*.08,w-.06,.027,.04,0xc3d1d9)}
function gable(x,y,z,width,height,depth,rot){
let sh=new T.Shape();sh.moveTo(-width/2,0);sh.lineTo(0,height);sh.lineTo(width/2,0);sh.closePath()
let geo=new T.ExtrudeGeometry(sh,{depth,bevelEnabled:false}),uv=geo.attributes.uv
let a=mesh(geo,x,y,z,surface(1,1));a.rotation.y=rot}
// Use the structural openings from the walk-through. Never export the solid
// street-view massing as the house, even when the cutaway is hidden.
function node(parent,name){
 const n=new T.Group(); n.name=name; parent.add(n);return n
}
const envelope=node(shell,'Exterior')
const skins=node(envelope,'ExternalWalls'),roof=node(envelope,'Roof')
const frames=node(envelope,'Windows'),doors=node(envelope,'Doors')
const siteRoot=node(shell,'SiteContext')
const nextDoor=node(siteRoot,'NeighbouringProperty')
const garden=node(siteRoot,'Garden'),parking=node(siteRoot,'Driveway'),fencing=node(siteRoot,'Fencing')
const brick=surface(2.38,2.38),tiles=surface(2.38,4,true)
const eave=2*S+1.05,pitchRatio=.685
const elevation=z=>eave+pitchRatio*Math.min(z,D-z)
// Vertical end cuts keep the ridge, reveals and gables joined.
function section(parent,name,x0,x1,z0,z1,bottom,top,mat){
 const geometry=cube.clone(),pos=geometry.attributes.position,uv=geometry.attributes.uv
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i)<0?x0:x1,z=pos.getZ(i)<0?z0:z1
  const y=pos.getY(i)<0?bottom(z):top(z)
  pos.setXYZ(i,x,y,z)
  const normal=geometry.attributes.normal
  if(normal.getY(i))uv.setXY(i,x,z*1.212)
  else uv.setXY(i,normal.getX(i)?z:x,y)
 }
 geometry.computeVertexNormals()
 const a=new T.Mesh(geometry,material(mat));a.name=name;a.castShadow=a.receiveShadow=true;parent.add(a);return a
}
function masonry(x0,x1,z0,z1,y0,y1){
 return section(skins,'Masonry',x0,x1,z0,z1,()=>y0,()=>y1,brick)
}
// Interior-size walls are reused. Brick is applied to their outward faces,
// not to a second overlapping building. Join the slab bands at each storey.
function finishWall(copy,side,k,base){
 const geom=copy.geometry.clone(),p=geom.attributes.position,n=geom.attributes.normal,uv=geom.attributes.uv
 for(let j=0;j<p.count;j++){
  uv.setXY(j,n.getX(j)?copy.position.z+p.getZ(j)*copy.scale.z:copy.position.x+p.getX(j)*copy.scale.x,base+copy.position.y+p.getY(j)*copy.scale.y)
 }
 copy.geometry=geom;copy.material=Array(6).fill(material(wall))
 copy.material[(side?0:4)+(k<0?1:0)]=brick
 if(side){copy.material[4]=brick;copy.material[5]=brick}
}
// The exterior view uses the same slab meshes as the complete export.
const edges=node(shell,'StreetSlabs')
function slabFinish(slab,base){
 if(slab.name!=='FloorSlab')return
 const keep=slab.material
 finishWall(slab,true,0,base)
 slab.material=[brick,brick,keep,keep,brick,brick]
}
for(const [i,f] of floors.entries()){
 for(let slab of f.children.filter(c=>c.name.startsWith('Floor'))){
  const a=slab.clone();slabFinish(a,i*S);a.position.y+=i*S;edges.add(a)
 }
 const band=node(skins,['GroundEnvelope','FirstEnvelope','LoftEnvelope'][i])
 band.position.y=i*S
 for(const part of f.children.filter(c=>sides.includes(c))){
  let {side,k}=part.userData
  if(i===2)continue
  part.traverse(item=>{
   if(!item.isMesh)return
   // Exterior skirting should not project through the brickwork.
   if(item.material===material(white)&&Math.abs(item.position.y-.055)<.0001) return
   let a=item.clone()
   if(item.material===material(wall)){finishWall(a,side,k,i*S);band.add(a);a.name='Wall'}
   else {
    a.position.y+=i*S
    const entry=!side&&k>0&&a.position.x>2&&i===0
    if(a.material===material(blue))a.material=material(glass)
    else if(a.material===material(white)&&Math.abs(a.position.y-i*S-.055)>.002)a.material=material(slate)
    const dest=entry||(!side&&k<0&&i===0)?doors:frames
    dest.add(a);a.name=entry?'Entry':dest===doors?'PatioDoors':'Window'
   }
  })
 }
 // The bottom 0.26 m of each level is the actual slab, not another wall.
}
for(const x of [-.16,W]){
 for(const [a,b] of [[-.16,4.5],[4.5,9.16]])
  section(skins,'Gable',x,x+.16,a,b,()=>2*S,elevation,brick)
}
section(skins,'RearKneeWall',0,W,-.16,0,()=>2*S,elevation,brick)
for(const [a,b] of [[0,.42],[1.84,W]])section(skins,'FrontKneeWall',a,b,9,9.16,()=>2*S,elevation,brick)
const dormerTop=2*S+H
masonry(.42,.685,9,9.16,2*S,dormerTop)
masonry(1.575,1.84,9,9.16,2*S,dormerTop)
masonry(.685,1.575,9,9.16,2*S,2*S+.92)
masonry(.685,1.575,9,9.16,2*S+2.15,dormerTop)
g=frames;windowAt(1.13,2*S+1.535,9.125,.89,1.23)
for(let x of [.42,1.745])section(roof,'DormerCheek',x,x+.095,7.03,9,elevation,()=>dormerTop,trim)
g=roof;box(1.13,dormerTop+.06,8.165,1.56,.12,2.47,slate)
function tile(a,b,l,h){
 if(b-a>.0001&&h-l>.0001)section(roof,'RoofSlope',a,b,l,h,elevation,z=>elevation(z)+.155,tiles)
}
function lightOpening(a,b,l,h){
 const strip=.045
 for(const [x,X,z,Z] of [[a,a+strip,l,h],[b-strip,b,l,h],[a+strip,b-strip,l,l+strip],[a+strip,b-strip,h-strip,h]])
  section(frames,'RooflightFrame',x,X,z,Z,elevation,u=>elevation(u)+.18,slate)
 section(frames,'Rooflight',a+strip,b-strip,l+strip,h-strip,u=>elevation(u)+.09,u=>elevation(u)+.12,glass)
}
for(const [lo,hi,openings] of [[-.33,4.5,[[.56,1.36,.44,1.56],[2.64,3.44,.44,1.56]]],[4.5,9.33,[[.42,1.84,7.03,9.33,true],[2.785,3.595,7.43,8.57]]]]){
 let left=-.28
 for(const [a,b,l,h,dormer] of openings){
  tile(left,a,lo,hi);tile(a,b,lo,l);tile(a,b,h,hi)
  if(!dormer)lightOpening(a,b,l,h)
  left=b
 }
 tile(left,W+.16,lo,hi)
}
g=roof
for(let z of [-.33,9.33])box(1.968,elevation(z),z,4.496,.1,.082,slate)
g=frames
// The front reference shows a narrow high-level glazed panel above the
// kitchen. Preserve the underlying wall, as the floor plan shows no opening.
for(let j=0;j<34;j++)if(j<8||j>21)box(1.12,2.43+j*.106,9.20,.97,.099,.08,metal)
windowAt(1.12,3.99,9.205,.84,1.29)
g=doors
box(2.63,2.36,9.49,1.56,.09,.84,metal);box(2.63,2.43,9.49,1.61,.05,.95,trim)
box(2.63,.046,9.46,1.22,.092,.6,0xc5bda9)
g=skins
for(let x of [-.06,4.12])disc(x,3,9.21,.048,6,slate)
g=nextDoor
panel(6.05,3.82,4.78,3.62,7.64,9.92)
gable(6.05,7.63,-.18,3.62,1.95,9.92,0)
for(let d of [-1,1]){
 box(6.05+d*.94,8.56,4.78,2.81,.145,10.23,surface(2.8,10,true)).rotation.z=-d*.82
 box(6.05+d*.94,8.55,9.91,2.83,.145,.095,slate).rotation.z=-d*.82
}
windowAt(6.08,1.45,9.76,.65,1.61);windowAt(6.08,4.02,9.76,.68,1.38);windowAt(6.08,6.77,9.76,.7,1.38)
for(let x of [5.3,6.95])windowAt(x,4,-.2,.88,1.25,-1)
windowAt(6.03,1.1,-.2,2.32,2.03,-1)
disc(7.82,3,9.84,.048,6,slate)
g=garden
// Approximate plot envelope traced from the supplied plan. +Z faces the street.
const turf=0x96ae71
// Keep the site clear of the 476 slab.
for(const [l,r,a,b] of [[-3.6,8.1,-10.73,-.16],[-3.6,8.1,9.16,13.87],[-3.6,-.16,-.16,9.16],[W+.16,8.1,-.16,9.16]])
 box((l+r)/2,-.227,(a+b)/2,r-l,.38,b-a,0xb1ba91)
let wedge=new T.Shape();wedge.moveTo(-4.68,10.73);wedge.lineTo(-3.52,10.73);wedge.lineTo(-3.52,-1.22);wedge.closePath()
mesh(new T.ExtrudeGeometry(wedge,{depth:.37,bevelEnabled:false}),0,-.42,0,0x848e72).rotation.x=-Math.PI/2
box(2.25,-.03,13.07,11.7,.052,1.55,0xb5b2aa)
function patch(points,c,y){
 let shape=new T.Shape();points.forEach(([x,z],i)=>shape[i?'lineTo':'moveTo'](x,-z));shape.closePath()
 let a=mesh(new T.ShapeGeometry(shape),0,y,0,c);a.rotation.x=-Math.PI/2;a.castShadow=false;return a
}
patch([[-4.64,-10.7],[4.23,-9.26],[4.23,-.18],[-.18,-.18],[-.18,1],[-3.6,1]],turf,-.018)
patch([[-4.64,-10.7],[-3.59,-10.7],[-3.59,1]],0x848e72,-.041)
g=parking
patch([[-3.6,1],[-.18,1],[-.18,12.28],[-3.13,12.28]],0x9e8071,.006)
for(let i=0;i<2;i++){
 let z=1.24+5.4*i
 for(let v of [z,z+5.35])box(-1.70,.013,v,2.8,.009,.036,0xe0d5bd)
}
g=garden
box(2.76,.002,10.9,1.02,.02,2.83,0xd2c9b6)
for(let j=0;j<9;j++)for(let k=0;k<2;k++)box(-.75+.565*j,.006,-.48-.565*k,.555,.044,.555,0xc8bba2)
for(let z of [.075,.64])box(-.65,.006,z,.79,.044,.555,0xc8bba2)
g=fencing
function fence(x,z,x2,z2,h=1.78){
 let len=Math.hypot(x2-x,z2-z),n=Math.ceil(len/1.86)
 group('Fence',null,()=>{
 for(let j=0;j<=n;j++){
  box(j*len/n,h/2,0,.1,h+.075,.1,0x826448)
  if(j<n){box((j+.5)*len/n,h/2,0,len/n,h,.065,0xb89770)
  for(let y of [.23,h-.22])box((j+.5)*len/n,y,0,len/n,.075,.116,0x947351)}
 }})
 let f=g.children.at(-1);f.position.set(x,0,z);f.rotation.y=-Math.atan2(z2-z,x2-x)
}
fence(-4.64,-10.7,4.23,-9.26);fence(4.23,-9.26,4.23,-.18)
fence(-4.64,-10.7,-3.6,1);fence(-3.6,1,-.18,1)
fence(-3.6,1,-3.13,12.26,.14)
box(-.77,.86,1.08,.94,1.72,.08,0x806044);box(-.47,1.05,1.14,.14,.04,.06,slate)
for(let [x,w] of [[1.04,2.34],[5.7,4.77]]){
for(let j=0;j<w;j+=.135)box(x-w/2+j,.47,12.17,.022,.94,.023,ink)
for(let y of [.16,.78])box(x,y,12.17,w,.037,.036,ink)
for(let i=0;i<Math.floor(w*4);i++){let h=.22+.14*Math.sin(i*7.1);orb(x-w/2+.15+i*.25,h*.6,11.68,.27,h,.31,[0x62733f,0x859653,0x405537][i%3])}}
g=parking
group('Driveway',null,()=>{
box(-1.8,.62,8.68,1.84,.78,4.19,0xd7d9d9,.24);box(-1.8,1.12,8.42,1.61,.82,2.65,slate,.31);box(-1.8,1.49,8.46,1.44,.12,2.19,white,.06)
for(let j of [-1,1]){for(let z of [7.41,9.95])disc(-1.8+j*.85,.365,z,.35,.226,0x272627).rotation.z=Math.PI/2;box(-1.8+j*.61,.73,10.75,.46,.153,.06,white,.03)}
box(-1.8,.51,10.78,.9,.345,.04,ink,.02);box(-1.8,.46,10.81,.42,.13,.03,white)})
const firstCar=g.children.at(-1),secondCar=firstCar.clone()
firstCar.position.set(.11,0,.62);secondCar.position.set(.06,0,-4.74)
secondCar.children[0].material=material(0x496278);secondCar.children[2].material=material(0x496278);g.add(secondCar);firstCar.name="FrontCar";secondCar.name="RearCar"
const neighbour=new T.Group();shell.add(neighbour);g=neighbour
// Neighbour is a shadow caster only so it cannot obstruct the site view.
box(-10.86,3,4.5,8.5,6,9.4,wall)
gable(-15.11,6,4.5,9.4,3.35,8.5,Math.PI/2)
neighbour.traverse(o=>{if(o.isMesh)o.material=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false,side:T.DoubleSide})})
const windows=new T.MeshStandardMaterial({color:glass,emissive:0xffb669})
shell.traverse(o=>{if(o.isMesh&&o.material===material(glass))o.material=windows})
const porch=new T.PointLight(0xffcc8b,0,5);porch.position.set(2.8,2.1,10);shell.add(porch)
const ambient=world.children.find(a=>a.isHemisphereLight)
let site='front',study=false,playing=false,tick=0,cars=true,shadow477=true
const dateInput=$('day'),slider=$('clock'),lat=52.086,lon=-.46,radUnit=Math.PI/180
const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
const uk=t=>fmt.format(t)
function midnight(date){
 const t=Date.parse(date+'T00:00:00Z')
 return t-(uk(t).startsWith('01')?3600000:0)
}
let start,times
function schedule(){
 if(!dateInput.value||!dateInput.validity.valid)return
 start=midnight(dateInput.value)
 const noon=new Date(dateInput.value+'T12:00:00Z')
 slider.max=(midnight(new Date(+noon+86400000).toISOString().slice(0,10))-start)/60000-5
 times=SunCalc.getTimes(noon,lat,lon)
 $('rise').textContent='日出 '+uk(times.sunrise)+'　日落 '+uk(times.sunset)
}
function daylight(){
 const active=outside()&&study
 const when=new Date(start+Number(slider.value)*60000)
 const pos=SunCalc.getPosition(when,lat,lon)
 const alt=pos.altitude/radUnit,az=(pos.azimuth/radUnit+540)%360
 const bearing=(az-17)*radUnit
 const day=T.MathUtils.smoothstep(alt,-7,8),direct=T.MathUtils.smoothstep(alt,0,9)
 const night=active?1-day:0
 const warm=new T.Color(0xffad63).lerp(new T.Color(0xfff5de),T.MathUtils.smoothstep(alt,0,28))
 if(active){
  sun.target.position.set(1,2,1)
  sun.position.set(Math.cos(bearing)*Math.cos(pos.altitude),Math.sin(pos.altitude),Math.sin(bearing)*Math.cos(pos.altitude)).multiplyScalar(34).add(sun.target.position)
  $('hour').textContent=uk(when)+(when.getUTCHours()===Number(uk(when).slice(0,2))?' GMT':' BST')
  $('angles').textContent=alt>0?'方位 '+Math.round(az)+'° · 仰角 '+Math.round(alt)+'°':alt> -6?'晨昏 · 無直射':'夜間 · 無直射'
  $('bearing').hidden=alt<=0
  $('bearing').style.transform='rotate('+az+'deg)'
  document.body.style.background='radial-gradient(ellipse at 55% 45%,#'+new T.Color(0x263a54).lerp(new T.Color(0xfbf7ea),day).getHexString()+',#'+new T.Color(0x111d31).lerp(new T.Color(0xc9d9e0),day).getHexString()+')'
 }else{
  sun.position.set(outside()?-6:6,13,12);sun.target.position.set(2,0,4.5)
  document.body.style.background=''
 }
 document.body.classList.toggle('night',night>.55)
 ambient.intensity=active?.61+.8*day:1.88
 ambient.color.set(active?0x93b9ff:0xfffaf3).lerp(new T.Color(0xf4f8ff),active?day:0)
 ambient.groundColor.set(active?0x546787:0xb8b2a4).lerp(new T.Color(0xb8b2a4),active?day:0)
 sun.intensity=active?2.52*direct:2.04;sun.color.copy(active?warm:new T.Color(0xfff4de))
 windows.emissiveIntensity=night*1.25;porch.intensity=night*7
 neighbour.visible=active&&shadow477
 let extent=outside()?19:13
 Object.assign(sun.shadow.camera,{left:-extent,right:extent,bottom:-extent,top:extent,far:63})
 sun.shadow.camera.updateProjectionMatrix();r.shadowMap.needsUpdate=true;dirty=true
}
function pause(){playing=false;$('play').textContent='▶ 播放'}
function solarUI(){
 let active=outside()&&study
 $('solar').hidden=$('compass').hidden=!active;$('study').hidden=!outside()
 $('study').textContent=active?'退出日照':'☀ 日照'
 document.body.classList.toggle('study',active)
 if(!active)pause()
 daylight()
}
function pointNorth(){
 if(!$('compass').hidden&&controls){
 let v=cam.position.clone().sub(controls.target)
 $('rose').style.transform='rotate('+(163-Math.atan2(v.z,v.x)/radUnit)+'deg)'
 }}
$('study').onclick=()=>{study=!study;view()}
$('play').onclick=()=>{if(playing)pause();else{playing=true;tick=performance.now();$('play').textContent='Ⅱ 暫停'}}
$('neighbour').onclick=()=>{shadow477=!shadow477;$('neighbour').classList.toggle('on',shadow477);daylight()}
$('cars').onclick=()=>{cars=!cars;firstCar.visible=secondCar.visible=cars;$('cars').classList.toggle('on',cars);daylight()}
slider.oninput=()=>{pause();daylight()}
dateInput.value='2026-06-21';schedule()
dateInput.onchange=()=>{pause();if(!dateInput.value||!dateInput.validity.valid)dateInput.value='2026-06-21';schedule();daylight()}
for(let b of document.querySelectorAll('[data-date]'))b.onclick=()=>{dateInput.value='2026-'+b.dataset.date;dateInput.onchange()}

const names=['客飯廳 · 廚房','睡房 · 浴室','主人套房','左側車道旁 · Plot 476']
const spots=[[['玄關',2.53,8.44,2.46,4.6],['客飯廳',2.47,4.61,1.95,.1],['廚房',1.46,6.15,.8,8.9],['地下洗手間',3.54,7.63,3.57,8.72]],[['樓梯平台',2.34,3.65,2.3,5.7],['後房',2.2,2.78,2.94,.27],['前房',2.4,6.38,1.1,8.6],['浴室',1.44,4.13,.24,4.72]],[['主人房',2.5,4.87,1.37,.4],['衣帽區',1.31,5.89,1.1,8.74],['套廁',2.62,7.18,3.36,8.2],['樓梯平台',3.43,2.75,2,2.8]]]
spots[0].push(['上樓梯口',2.33,5.59,3.6,5.59])
spots[1].push(['上樓梯口',2.33,5.59,3.6,5.59],['落樓梯口',2.33,3.52,3.6,3.52])
spots[2].push(['落樓梯口',3.42,2.58,3.42,3.6])
let level=3,mode=0,explode=false,cam,controls,dirty=true,visible=true,cut=true,travel=null,yaw=0,pitch=0,joy=[0,0],keys=new Set(),last=0
const outside=()=>level===3&&!explode
const canvas=r.domElement
function updateWalls(all=false){
let d=cam&&controls?cam.position.clone().sub(controls.target):new T.Vector3()
for(let a of sides){let {side,k}=a.userData;a.visible=all||mode===2||mode===0&&(!cut||(side?d.x:d.z)*(k>0?1:-1)<-.02)}
walls.forEach(a=>a.visible=!all&&mode!==2)
upper.forEach(a=>a.visible=all||mode===2||(!cut&&mode===0&&level!==3))}
function setHouse(all=false){
shell.visible=!all&&outside();house.visible=!shell.visible
floors.forEach((f,i)=>{f.visible=all||level===3||mode===2||level===i;f.position.y=all||mode===2?i*S:level===3?(i-1)*3.49:0})
roofs.forEach(a=>a.visible=all||mode===2);walkOnly.forEach(a=>a.visible=mode===2&&!all)
furniture.forEach(a=>a.visible=visible);updateWalls(all)}
function action(label,fn,active=false){let a=document.createElement('button');a.textContent=label;a.onclick=fn;a.classList.toggle('on',active);$('actions').append(a)}
let wide=false
function fov(aspect){return aspect>1?(wide?92:71):(wide?110:89)}
function updateLens(){
 cam.fov=fov(cam.aspect)
 cam.updateProjectionMatrix()
 dirty=true
}
const lenses=Array.from($('lens').children)
lenses.forEach((button,i)=>button.onclick=()=>{
 if(mode!==2)return
 wide=i===1
 lenses.forEach((b,j)=>{b.classList.toggle('on',i===j);b.setAttribute('aria-pressed',String(i===j))})
 updateLens()
})
function ui(){
let walk=mode===2
$('lens').hidden=!walk
document.body.classList.toggle('walk',walk);$('rooms').hidden=$('guide').hidden=$('stick').hidden=!walk
$('sub').textContent=names[level];$('furn').hidden=outside()
$('hint').textContent=mode===1?'拖動平移 · 雙指縮放':'拖動旋轉 · 雙指縮放'
Array.from($('levels').children).forEach((b,i)=>b.classList.toggle('on',3-i===level))
Array.from($('modes').children).forEach((b,i)=>b.classList.toggle('on',mode===i))
$('actions').replaceChildren()
if(walk){$('rooms').replaceChildren(...spots[level].map(([name],i)=>new Option(name,i)));if(level>0)action('↓ 落樓',()=>climb(-1));if(level<2)action('↑ 上樓',()=>climb(1))}
else if(level===3){for(let [k,label] of [['front','正門'],['garden','後園'],['drive','車位'],['map','總圖']])action(label,()=>{explode=false;site=k;view()},!explode&&site===k);action('分層',()=>{explode=true;view()},explode)}
else if(mode===0)action(cut?'自動隱牆':'完整牆身',()=>{cut=!cut;ui();updateWalls();dirty=true},cut)
}
for(let i of [3,2,1,0]){let b=document.createElement('button');b.innerHTML='<b>'+['G','1F','2F','◫'][i]+'</b>'+['地下','一樓','二樓','全屋'][i];$('levels').append(b);b.onclick=()=>{level=i;if(i===3){mode=0;explode=false}view()}}
Array.from($('modes').children).forEach((b,i)=>b.onclick=()=>{if(i<3){mode=i;if(level===3&&i)level=0}view()})
function view(){
travel=null;stop();controls?.dispose();controls=null;let w=innerWidth,h=innerHeight,A=w/h,small=w<801
r.setPixelRatio(Math.min(devicePixelRatio,2));r.setSize(w,h)
ui();setHouse()
document.body.classList.toggle('site',outside());solarUI()
world.background=mode===2?new T.Color(0xf6f3e9):null
r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=true
if(mode===2){cam=new T.PerspectiveCamera(fov(A),A,.024,65);inside();return}
let solar=study&&outside(),landscape=solar&&h<551&&w>h
let garden=site==='garden',drive=site==='drive',mapView=outside()&&site==='map'
let L=outside()?(mapView?24:garden?17:drive?18:21):level===3?17:mode===1?12.1:12.8
L=Math.max(L*(small&&h>w?1.32:1),(outside()?(mapView?30:garden?15:drive?16:22):mode===1?5.5:11.8)/A)
if(solar)L=Math.max(L,(mapView?22:garden?15:drive?16:19)*h/Math.max(180,h-(landscape?70:290)),(mapView?30:garden?15:drive?16:22)*h/Math.max(180,w-(landscape?330:0)))
cam=new T.OrthographicCamera(-L*A/2,L*A/2,L/2,-L/2,.05,120)
let target=outside()?(mapView?new T.Vector3(1.7,0,1.52):garden?new T.Vector3(.15,1.6,-4.8):drive?new T.Vector3(-1.4,1.4,5.8):new T.Vector3(2.08,3.6,5.1)):new T.Vector3(2,.85,4.5)
cam.position.copy(target).add(outside()?(mapView?new T.Vector3(-.09563,20,.02924):garden?new T.Vector3(2,20,-12):drive?new T.Vector3(-7,22,3):new T.Vector3(-6,6,20)):mode===1?new T.Vector3(0,20,.001):level===3?new T.Vector3(13,9,9):new T.Vector3(10,16,9))
if(solar)cam.setViewOffset(w,h,landscape?155:0,landscape?-16:(small?34:57),w,h);else if(small&&h>w)cam.setViewOffset(w,h,0,h*.035,w,h)
controls=new OrbitControls(cam,canvas);controls.target.copy(target);controls.maxPolarAngle=outside()?1.555:1.48;controls.minZoom=.45;controls.maxZoom=7
if(mode===1){controls.enableRotate=false;controls.mouseButtons.LEFT=T.MOUSE.PAN;controls.touches.ONE=T.TOUCH.PAN}
controls.addEventListener('change',()=>{updateWalls();r.shadowMap.needsUpdate=true;dirty=true});controls.update();updateWalls();dirty=true}
const lamp=new T.PointLight(0xfff4de,2.2,5,1.4)
world.add(lamp)
function look(){cam.rotation.set(pitch,yaw,0,'YXZ');dirty=true}
function inside(){if(travel){let idx=$('rooms').selectedIndex;travel=null;ui();$('rooms').selectedIndex=idx}stop();let [,x,z,tx,tz]=spots[level][+$('rooms').value||0];cam.position.set(x,level*S+1.54,z);yaw=Math.atan2(x-tx,z-tz);pitch=-.16;hint();look()}
function stop(){keys.clear();joy=[0,0];$('stick').firstChild.style.transform=''}
let drag=null
canvas.onpointerdown=e=>{if(mode===2&&(!travel||travel.manual)){canvas.setPointerCapture(e.pointerId);drag=[e.pointerId,e.clientX,e.clientY]}}
canvas.onpointermove=e=>{if(mode!==2||!drag||drag[0]!==e.pointerId)return
if(travel){travel.offset-=(e.clientX-drag[1])*.005;travel.vertical=T.MathUtils.clamp(travel.vertical-(e.clientY-drag[2])*.005,-.9,1);drag=[e.pointerId,e.clientX,e.clientY];dirty=true;return}
yaw-=(e.clientX-drag[1])*.005;pitch=T.MathUtils.clamp(pitch-(e.clientY-drag[2])*.005,-1.4,1.4);drag=[e.pointerId,e.clientX,e.clientY];look()}
canvas.onlostpointercapture=()=>drag=null
let stick=$('stick')
stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);stick.onpointermove(e)}
stick.onpointermove=e=>{if(!stick.hasPointerCapture(e.pointerId))return
let b=stick.getBoundingClientRect(),x=e.clientX-b.x-53,y=e.clientY-b.y-53,n=Math.max(31,Math.hypot(x,y))
joy=[x/n,y/n];stick.firstChild.style.transform='translate('+31*joy[0]+'px,'+31*joy[1]+'px)'}
stick.onlostpointercapture=stop;window.onblur=stop
window.onkeydown=e=>{if(mode!==2||exportBox.open||$('details').open||e.target.tagName==='SELECT')return
if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyS','KeyA','KeyD'].includes(e.code)){e.preventDefault();keys.add(e.code)}}
window.onkeyup=e=>keys.delete(e.code)
function valid(x,z){let m=.155
return x>m&&z>m&&x<W-m&&z<D-m&&!blocks[level].some(([a,b,c,d,f])=>(visible||!f)&&x>a-m&&x<b+m&&z>c-m&&z<d+m)}
function input(){
 const k=(a,b)=>Number(keys.has(a)||keys.has(b))
 return [joy[0]+k('KeyD','ArrowRight')-k('KeyA','ArrowLeft'),joy[1]+k('KeyS','ArrowDown')-k('KeyW','ArrowUp')]
}
function entrance(p){
 if(level===2)return p.x>3.05&&p.x<3.9&&p.z>=2.39&&p.z<3.35?-1:0
 if(p.x<2.06||p.x>2.82)return 0
 if(Math.abs(p.z-5.59)<.39)return 1
 return level===1&&Math.abs(p.z-3.52)<.35?-1:0
}
function hint(){
 let dir=entrance(cam.position)
 $('guide').textContent=dir?(dir>0?'向梯級行 ↑ 上樓':'向梯級行 ↓ 落樓'):'搖桿 / WASD 移動 · 拖動轉向'
}
function move(dt){
let [x,z]=input()
if(!x&&!z)return
if($('rooms').value!=='here'){
let opt=$('rooms').querySelector('[value="here"]')
if(!opt){opt=new Option('自由行走','here');$('rooms').add(opt)}
opt.textContent='自由行走';opt.disabled=true;opt.selected=true
}
let d=dt*1.78/Math.max(1,Math.hypot(x,z)),dx=(x*Math.cos(yaw)+z*Math.sin(yaw))*d,dz=(z*Math.cos(yaw)-x*Math.sin(yaw))*d,p=cam.position
let dir=entrance(p)
if(dir&&(level===2?dz>Math.abs(dx)*.6&&p.z+dz>=3.05:dx>Math.abs(dz)*.6&&p.x+dx>=2.64)){
 climb(dir,[x,z]);return
}
if(valid(p.x+dx,p.z))p.x+=dx
if(valid(p.x,p.z+dz)&&!(level===2&&p.x>2.85&&p.z+dz>3.1&&p.z<3.11))p.z+=dz
hint();dirty=true}
function climb(dir,manual=null){
 if(travel)return
 const base=Math.min(level,level+dir)
 const points=[[2.41,0,5.59],[2.86,.12,5.59],[3.43,.63,5.48],[3.61,1.04,5.09],[3.61,1.93,4],[3.45,2.24,3.64],...(base?[[3.39,2.57,3.29],[3.39,S,2.78]]:[[2.91,2.56,3.52],[2.42,S,3.52]])]
 if(dir<0)points.reverse()
 let nodes=points.map(([x,y,z])=>new T.Vector3(x,base*S+1.54+y,z))
 if(manual)nodes[0]=cam.position.clone()
 let path=new T.CatmullRomCurve3(nodes)
 travel={dir,path,manual,t:0,start:performance.now(),angle:yaw,tilt:pitch,offset:0,vertical:0}
 if(!manual)stop()
 drag=null
 $('actions').replaceChildren()
 action(dir>0?'↑ 上樓中':'↓ 落樓中',()=>{},true)
 $('guide').textContent=manual?'向前行 · 放手停 · 向後退':'沿樓梯轉層中'
}
function step(now,dt){
 let a=travel
 if(a.manual){
  let [x,z]=input()
  if(!x&&!z&&!dirty)return
  let speed=-z
  if(Math.abs(a.manual[0])>Math.abs(a.manual[1])&&Math.abs(x)>Math.abs(z))speed=x*Math.sign(a.manual[0])
  if(a.manual[1]>.5)speed=z
  a.t=T.MathUtils.clamp(a.t+T.MathUtils.clamp(speed,-1,1)*dt*1.4/a.path.getLength(),0,1)
  if(!a.t&&speed>=0)return
 }else a.t=T.MathUtils.clamp((now-a.start)/3250,0,1)
 let u=a.manual?a.t:a.t*a.t*(3-2*a.t),p=a.path.getPointAt(u),v=a.path.getTangentAt(u)
 let blend=T.MathUtils.smoothstep(u,0,.16),end=T.MathUtils.smoothstep(u,.81,1)
 let turn=(a,b,t)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*t
 let out=a.dir>0?(level===1?Math.PI/2:Math.PI):0
 cam.position.copy(p)
 yaw=turn(turn(a.angle,Math.atan2(-v.x,-v.z),blend),out,end)+a.offset
 pitch=T.MathUtils.clamp(T.MathUtils.lerp(T.MathUtils.lerp(a.tilt,a.dir>0?-.18:-.59,blend),-.16,end)+a.vertical,-1.38,1.38)
 look()
 if(u===1||u===0&&a.manual){
  if(u===1)level+=a.dir
  travel=null;ui();hint()
  $('rooms').add(new Option('樓梯口','here',true,true));$('rooms').lastChild.disabled=true
 }
}
$('rooms').onchange=()=>{inside();$('rooms').blur()};$('info').onclick=()=>{stop();$('details').showModal()}
$('furn').onclick=()=>{visible=!visible;$('furn').classList.toggle('on',visible);setHouse();if(mode===2&&!travel&&!valid(cam.position.x,cam.position.z)){$('rooms').selectedIndex=0;inside()}r.shadowMap.needsUpdate=true;dirty=true}
// Construct detached graphs. No scene visibility, transforms, controls or
// lighting state are changed, even if the serializer throws.
function snapshot(src){
 const a=src.clone()
 a.traverse(o=>{
  o.visible=true
  if(o.material===windows)o.material=material(glass)
 })
 return a
}
function assemble(complete,staged,context){
 const root=new T.Group();root.name='Norbury476'
 root.userData={units:'metres',up:'+Y',front:'+Z',description:'Approximate visual model. Not surveyed.'}
 if(complete)root.add(snapshot(envelope))
 const interior=node(root,'Interior'),stairRoot=node(interior,'Stairs')
 const fittings=staged?node(root,'Furniture'):null
 for(const [i,f] of floors.entries()){
  const levelName=['GroundFloor','FirstFloor','LoftFloor'][i]
  const layer=node(interior,levelName);layer.position.y=i*S
  for(const part of f.children){
   if(walls.includes(part)||part.material===shade)continue
   if(furniture.includes(part)){
    if(fittings){
     const a=snapshot(part);a.name=levelName+'Furniture';a.position.y=i*S
     const shadows=[];a.traverse(c=>{if(c.material===shade)shadows.push(c)});shadows.forEach(c=>c.removeFromParent())
     fittings.add(a)
    }
    continue
   }
   if(part.name==='Flight'){
    const flight=snapshot(part);flight.name=i?'FirstToLoft':'GroundToFirst'
    flight.position.y=i*S;stairRoot.add(flight);continue
   }
   if(complete&&(sides.includes(part)||roofs.includes(part)))continue
   if(walkOnly.includes(part)&&!complete)continue
   let a=snapshot(part)
   if(complete)slabFinish(a,i*S)
   if(complete&&i===2){
    if(walkOnly.includes(part)){
     // Flat ceiling only between pitches, with a return into the dormer.
     a.children[0].scale.z=4.84
     
    }
    a.traverse(m=>{
     if(!m.isMesh||m.geometry!==cube||m.position.y+m.scale.y/2<1.04)return
     if(m.material!==material(wall)&&m.material!==material(white))return
     const geom=cube.clone(),v=geom.attributes.position
     let changed=false
     for(let j=0;j<v.count;j++){
      const z=m.position.z+v.getZ(j)*m.scale.z
      const cap=(elevation(z)-2*S-m.position.y)/m.scale.y
      if(v.getY(j)>cap){v.setY(j,Math.max(-.5,cap));changed=true}
     }
     if(changed){geom.computeVertexNormals();m.geometry=geom}
    })
   }
   layer.add(a)
  }
 }
 if(context)root.add(snapshot(siteRoot))
 return root
}
const exportBox=$('exportBox'),form=$('options'),save=$('download')
let modalStart=0;exportBox.onclose=()=>{if(travel&&!travel.manual)travel.start+=performance.now()-modalStart};function openExport(){modalStart=performance.now();$('message').textContent='';exportBox.showModal()}
$('exportOpen').onclick=openExport
$('fromNotes').onclick=()=>{$('details').close();openExport()}
$('cancelExport').onclick=()=>exportBox.close()
function download(data,filename,type){
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([data],{type}))
 try{a.href=url;a.download=filename;document.body.appendChild(a);a.click()}
 finally{a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)}
}
form.onchange=()=>{
 const print=form.elements.type.value==='Printable'
 $('preferences').hidden=print;$('printNotes').hidden=!print
 save.textContent=print?'下載 3MF':'下載 GLB'
 $('message').textContent=''
}
form.onsubmit=async e=>{
 e.preventDefault()
 const kind=form.elements.type.value
 const filename='Norbury-476-'+kind
 save.disabled=true;$('message').textContent='正在準備模型…'
 try{
  if(kind==='Printable'){
   download(printData,filename+'.3mf','model/3mf')
  }else{
   const model=assemble(kind==='Complete',$('staged').checked,$('context').checked)
   const data=await new GLTFExporter().parseAsync(model,{binary:true,onlyVisible:false})
   download(data,filename+'.glb','model/gltf-binary')
  }
  $('message').textContent='已送出下載要求。'
 }catch(err){console.error(err);$('message').textContent='匯出失敗，請重試。'}
 finally{save.disabled=false}
}
window.onresize=()=>{if(mode===2){r.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;updateLens()}else view()}
view();r.setAnimationLoop(now=>{let dt=Math.min(.095,(now-last)/1000);last=now
if(!exportBox.open&&mode===2){if(travel)step(now,dt);else move(dt)}
if(!exportBox.open&&playing&&now-tick>95){let n=Number(slider.value)+5;slider.value=n>Number(slider.max)?0:n;tick=now;daylight()}
if(dirty){pointNorth();lamp.visible=mode===2;lamp.position.copy(cam.position);lamp.position.y+=.38;r.render(world,cam);dirty=false}})
