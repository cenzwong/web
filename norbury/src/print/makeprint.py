"""Create an offline, validated 1:100 kit. Metres in +X,-Z,+Y; mm on plate."""
import manifold3d as md, numpy as np, json, trimesh, lib3mf as lib
from pathlib import Path
p=json.load(open('parts.json'))
M=md.Manifold
W,D,H,S=(p[k] for k in ('W','D','H','S'))
sl=S-H
def box(x,X,z,Z,y,Y):
 assert min(X-x,Z-z,Y-y)>0
 return M.cube((X-x,Z-z,Y-y)).translate((x,-Z,y))
def union(items):return M.batch_boolean(items,md.OpType.Add)
def floor(i):
 height=H if i!=2 else p['eave']-2*S
 base=box(-.16,W+.16,-.16,D+.16,-sl,0)
 if i==2:
  base-=box(2.82,W,3.13,5.08,-sl-.01,.01)
 items=[base]
 for w in p['walls']:
  if w['floor']!=i:continue
  def segment(a,b,lo,hi,half):
   k=w['k']
   return box(k-half,k+half,a,b,lo,hi) if w['side'] else box(a,b,k-half,k+half,lo,hi)
  half=.08 if w['outer'] else .05
  wall=segment(w['a'],w['b'],-.03,height,half)
  for opening in w['holes']:
   c,d,*spec=opening
   l,r=c-d/2,c+d/2
   sill,head=spec or [0,2.06]
   if sill<.1:sill=0
   if i==2 and spec:continue
   if i==2 and not spec:head=2
   for a,b in ([(l,c-.06),(c+.06,r)] if d>1.3 else [(l,r)]):
    wall-=segment(a,b,sill-.001,head,half+.03)
  items.append(wall)
 if i<2:
  for j,path in enumerate(p['steps']):
   # Solid stepped flight fused to the lower slab. End at the underside
   # of the next plate, leaving clearance for lift-off.
   shape=md.CrossSection([[(x,-z) for x,z in path]])
   items.append(shape.extrude(min((j+1)*S/14,H-.01)+.03).translate((0,0,-.03)))
 return union(items)
def top():
 # Flat bottom, solid pitch, raised rooflights and simplified dormer.
 a=-.33;b=D+.33;pitchScale=(4.5*p['pitchRatio']+.155-.17)/(4.5-a)
 roof=md.CrossSection([[(a,0),(b,0),(b,.17),(4.5,.17+(4.5-a)*pitchScale),(a,.17)]]).extrude(W+.44)
 # local u maps to -Y, v to +Z, extrusion to -X
 roof=roof.transform([[0,0,-1,W+.16],[-1,0,0,0],[0,1,0,0]])
 dormer=box(.42,1.84,7.02,9.18,.05,1.69)-box(.68,1.58,9.05,9.21,.58,1.48)
 items=[roof,dormer]
 for x,z in [(.96,1),(3.04,1),(3.19,8)]:
  front=z>4
  pitch=np.degrees(np.arctan(pitchScale))
  y=.17+(min(z,9-z)-a)*pitchScale
  items.append(M.cube((.80,1.19,.22),True).rotate((pitch if front else -pitch,0,0)).translate((x,-z,y)))
 return union(items)
def check(v,f):
 t=trimesh.Trimesh(v,f,process=True)
 assert t.is_volume and t.is_watertight and t.is_winding_consistent and t.euler_number%2==0
 assert len(t.split(only_watertight=False))==1 and t.body_count==1
 assert np.all(np.bincount(t.edges_unique_inverse.flatten())==2)
 assert t.area_faces.min()>1e-8
 return t
w=lib.get_wrapper();model=w.CreateModel();model.SetUnit(lib.ModelUnit.MilliMeter)
for i,obj in enumerate([floor(0),floor(1),floor(2),top()]):
 obj=obj.simplify(.00005).scale((10,10,10))
 print(i,obj.status(),len(obj.decompose()),obj.bounding_box())
 assert obj.status()==md.Error.NoError
 mesh=obj.to_mesh()
 vertices=np.array(mesh.vert_properties[:,:3],float);faces=mesh.tri_verts
 vertices-=vertices.min(axis=0)
 vertices+=np.array([6+49*i,10,0])
 t=check(vertices,faces);print(t.extents,t.volume)
 m=model.AddMeshObject()
 m.SetName(['01 Ground 1-100','02 First 1-100','03 Loft cutaway 1-100','04 Roof 1-100'][i])
 m.SetGeometry([lib.Position(tuple(row)) for row in t.vertices],[lib.Triangle(tuple(row)) for row in t.faces])
 assert m.IsManifoldAndOriented()
 model.AddBuildItem(m,w.GetIdentityTransform())
file='Norbury-476-Printable.3mf'
model.QueryWriter('3mf').WriteToFile(file)
new=w.CreateModel();new.QueryReader('3mf').ReadFromFile(file)
assert new.GetUnit()==lib.ModelUnit.MilliMeter
it=new.GetMeshObjects();bounds=[]
while it.MoveNext():
 m=it.GetCurrentMeshObject()
 assert m.IsManifoldAndOriented()
 t=check(np.array([v.Coordinates[:] for v in m.GetVertices()]),np.array([v.Indices[:] for v in m.GetTriangleIndices()]))
 bounds.append(t.bounds)
assert len(bounds)==4
for a,b in zip(bounds,bounds[1:]):assert a[1,0]<b[0,0]
print('PASS',bounds)
