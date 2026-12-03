import * as T from 'three';
import { cylinder,mesh,material,instances,consolidate,combineColors } from '../palette.js';
// A narrow blade running along +x that rises and then arches over; scaled per instance.
function blade(width,segments=8){
  const pos=[],point=t=>[t,2*t-1.6*t*t],half=t=>width*Math.min(1,t/.12)*Math.pow(1-t,.6)/2;
  for(let i=0;i<segments;i++){const a=i/segments,b=(i+1)/segments,[ax,ay]=point(a),[bx,by]=point(b),wa=half(a),wb=half(b);pos.push(ax,ay,-wa,bx,by,-wb,bx,by,wb,ax,ay,-wa,bx,by,wb,ax,ay,wa);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals();return g;
}
const doubleSided=color=>material(color,{side:T.DoubleSide});
function orchid(parent,pos,seed){
  const g=new T.Group();g.position.set(...pos);parent.add(g);
  cylinder(g,0,.16,0,.2,.14,.32,'#ece7da',10);cylinder(g,0,.21,0,.188,.176,.07,'#3f6587',10);cylinder(g,0,.33,0,.225,.21,.05,'#3f6587',10);cylinder(g,0,.355,0,.19,.19,.02,'soil',10);
  const blades=[],flowers=[],centers=[];
  for(let i=0;i<16;i++){const a=i*2.399+seed,len=.5+((i*37+seed*10)%10)/10*.4,rise=.3+((i*53)%10)/10*.35;blades.push([Math.cos(a)*.04,.36,Math.sin(a)*.04,len,rise,1,0,a,0]);}
  for(let k=0;k<2;k++){const a=seed*1.7+k*2.6,tilt=.18+k*.08,dx=Math.cos(a),dz=Math.sin(a),h=.62+k*.1;
    const stem=cylinder(g,dx*Math.sin(tilt)*h/2,.36+h/2,dz*Math.sin(tilt)*h/2,.008,.012,h,'#7d9a52',4);stem.rotation.set(dz*tilt,0,-dx*tilt);
    for(let f=0;f<4;f++){const y=h*(.55+f*.13),r=Math.sin(tilt)*y,side=f%2?1:-1,px=dx*r-dz*.05*side,pz=dz*r+dx*.05*side,py=.36+y*Math.cos(tilt);
      flowers.push([px,py,pz,.06,.035,.06,.3*side,a+f,0]);centers.push([px,py+.02,pz,.022,.03,.022,0,0,0]);}}
  instances(g,blade(.07),doubleSided('#56803c'),blades);instances(g,new T.IcosahedronGeometry(1,0),'#f1ead0',flowers);instances(g,new T.IcosahedronGeometry(1,0),'#8c3b5a',centers);
  consolidate(g,false);combineColors(g);return g;
}
function bambooGrove(parent,pos){
  const g=new T.Group();g.position.set(...pos);parent.add(g);const stems=[],nodes=[],leaves=[];
  for(let i=0;i<16;i++){const a=i*2.4,r=.14+(i%4)*.17,h=3.6+(i%5)*.36,x=Math.cos(a)*r,z=Math.sin(a)*r,rad=.038+(i%3)*.008,lx=Math.sin(a)*.05,lz=-Math.cos(a)*.05;
    const at=y=>[x-y*Math.sin(lz),y*Math.cos(lz),z+y*Math.sin(lx)];
    stems.push([...at(h/2),rad,h,rad,lx,0,lz]);
    for(let y=.4;y<h-.1;y+=.44)nodes.push([...at(y),rad*1.3,.035,rad*1.3,lx,0,lz]);
    for(let y=h*.45,k=0;y<h;y+=.3,k++){const [nx,ny,nz]=at(y);for(let l=0;l<4;l++){const yaw=a+k*1.9+l*1.57;leaves.push([nx+Math.cos(yaw)*.05,ny,nz-Math.sin(yaw)*.05,.42+(l%2)*.1,.12,1,0,yaw,-.55-(l%3)*.18]);}}
  }
  instances(g,new T.CylinderGeometry(.5,.5,1,6),'#6f914c',stems);instances(g,new T.CylinderGeometry(.5,.5,1,6),'#4f6d37',nodes);instances(g,blade(.16,5),doubleSided('#5b8a3a'),leaves);
  return g;
}
export function tree(parent,pos,height=3.2,leaf='leaf') {
  const g=new T.Group();parent.add(g);g.position.set(...pos);
  const isLoquat=leaf==='loquat',isOsmanthus=leaf==='osmanthus',canopy=[],fruit=[],radius=isLoquat?1.8:isOsmanthus?height*.42:height*.48,center=isLoquat?3.2:isOsmanthus?height*.72:height*.84,depth=isLoquat?.8:isOsmanthus?height*.34:height*.22;
  cylinder(g,0,(center-1)/2,0,.10,.17,center-1,'wood');
  for(let i=0;i<4;i++){const angle=i*Math.PI/2+.35,start=new T.Vector3(0,center-1,0),end=new T.Vector3(Math.cos(angle)*radius*.45,center-.12,Math.sin(angle)*radius*.45),delta=end.clone().sub(start),branch=cylinder(g,...start.clone().add(end).multiplyScalar(.5).toArray(),.07,.115,delta.length(),'wood');branch.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());}
  for(let i=0;i<61;i++){const angle=i*2.399,r=(radius-.45)*Math.sqrt(i/60),x=Math.cos(angle)*r,z=Math.sin(angle)*r,y=center+.13*(1-r/radius)+(i%3-1)*.10;
    canopy.push([x,y,z,.55,depth*(.82-.22*r/radius),.53,0,angle,0]);
    if(isLoquat){const sy=depth*(.82-.22*r/radius);for(let k=0;k<9;k++){const u=((i*7+k*3)%11)/10,dy=-.3+u*1.2,around=angle+k*.698+i*.37,flat=Math.sqrt(Math.max(0,1-dy*dy)),px=x+Math.cos(around)*flat*.55*.97,py=y+dy*sy*.97,pz=z+Math.sin(around)*flat*.53*.97;
      for(let c=0;c<3;c++)fruit.push([px+Math.cos(c*2.1+k)*.07,py-c*.05,pz+Math.sin(c*2.1+k)*.07,.08,.095,.08,0,c+k,0]);}}
    if(isOsmanthus){const sy=depth*(.82-.22*r/radius);for(let k=0;k<16;k++){const u=((i*5+k*3)%11)/10,dy=-.5+u*1.3,around=angle+k*.393+i*.41,flat=Math.sqrt(Math.max(0,1-dy*dy)),px=x+Math.cos(around)*flat*.55,py=y+dy*sy,pz=z+Math.sin(around)*flat*.53;
      for(let c=0;c<3;c++)fruit.push([px+Math.cos(c*2.1+k)*.03,py-c*.025,pz+Math.sin(c*2.1+k)*.03,.028,.028,.028,0,c+k,0]);}}
  }
  const leaves=instances(g,new T.IcosahedronGeometry(1,1),isLoquat?'loquat':'leaf',canopy),color=new T.Color();
  canopy.forEach((_,i)=>leaves.setColorAt(i,color.set(['#e8edcc','#ffffff','#bfceac','#d3dcba'][i%4])));
  // Dark lower facets give depth without adding another shell.
  const geo=leaves.geometry,colors=new Float32Array(geo.attributes.position.count*3);for(let i=0;i<geo.attributes.position.count;i++){const shade=geo.attributes.position.getY(i)<0?.7:1;colors.set([shade,shade,shade],i*3);}geo.setAttribute('color',new T.BufferAttribute(colors,3));leaves.material=leaves.material.clone();leaves.material.vertexColors=true;leaves.material.color.set(isLoquat?'#6b8847':isOsmanthus?'#3d5c35':'#78974f');
  let fruits=null;
  if(fruit.length){fruits=instances(g,new T.IcosahedronGeometry(1,0),'#ffffff',fruit);fruits.castShadow=false;fruit.forEach((_,i)=>fruits.setColorAt(i,color.set((isOsmanthus?['#f5c242','#eaa52f','#f8d368']:['#f2a93b','#e8922c','#f6c04a','#dd8a2a'])[i%(isOsmanthus?3:4)])));}
  let growth=()=>{};
  if(isLoquat){
    const mature=canopy.map(p=>[...p]),transform=new T.Object3D();let lastGrowth=-1;
    growth=value=>{const q=T.MathUtils.smoothstep(value,.12,1);if(q===lastGrowth)return;lastGrowth=q;
      canopy.forEach((p,i)=>{const j=i%22,angle=j*2.399,r=height*.43*Math.sqrt((j+.5)/22),seed=[Math.cos(angle)*r,height*(.8+.16*(1-r/(height*.5)))+(j%3-1)*height*.065,Math.sin(angle)*r,height*.16,height*.085,height*.14,0,angle,0];const target=mature[i];const v=seed.map((n,k)=>T.MathUtils.lerp(n,target[k],q));transform.position.set(...v.slice(0,3));transform.scale.set(...v.slice(3,6));transform.rotation.set(...v.slice(6));transform.updateMatrix();leaves.setMatrixAt(i,transform.matrix);});leaves.instanceMatrix.needsUpdate=true;
      const ripe=T.MathUtils.smoothstep(q,.75,1);fruits.visible=ripe>0;if(ripe>0){fruit.forEach((p,i)=>{transform.position.set(...p.slice(0,3));transform.scale.set(p[3]*ripe,p[4]*ripe,p[5]*ripe);transform.rotation.set(...p.slice(6));transform.updateMatrix();fruits.setMatrixAt(i,transform.matrix);});fruits.instanceMatrix.needsUpdate=true;}
    };
  }
  consolidate(g,false);
  if(isLoquat){
    const seedWood=new T.Group();cylinder(seedWood,0,height*.38,0,.055,.13,height*.76,'wood');
    for(let i=0;i<22;i+=2){const angle=i*2.399,r=height*.43*Math.sqrt((i+.5)/22),x=Math.cos(angle)*r,z=Math.sin(angle)*r,branch=cylinder(seedWood,x*.5,height*.73,z*.5,.026,.045,height*.32,'wood');branch.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(x,height*.35,z).normalize());}
    consolidate(seedWood,false);const wood=g.children.find(o=>o.isMesh&&!o.isInstancedMesh),source=seedWood.children[0].geometry,target=wood.geometry,count=Math.max(source.attributes.position.count,target.attributes.position.count),geometry=new T.BufferGeometry();
    for(const key of ['position','normal']){const from=new Float32Array(count*3),to=new Float32Array(count*3),a=source.attributes[key],b=target.attributes[key];for(let i=0;i<count;i++){from.set([a.getX(i%a.count),a.getY(i%a.count),a.getZ(i%a.count)],i*3);to.set([b.getX(i%b.count),b.getY(i%b.count),b.getZ(i%b.count)],i*3);}geometry.setAttribute(key,new T.BufferAttribute(from,3));geometry.morphAttributes[key]=[new T.BufferAttribute(to,3)];}
    wood.geometry=geometry;wood.updateMorphTargets();source.dispose();target.dispose();const growLeaves=growth;
    g.userData.grow=value=>{growLeaves(value);wood.morphTargetInfluences[0]=T.MathUtils.smoothstep(value,.12,1);};
  }
  g.userData.tree=true;return g;
}
export function buildPlants(scene){
  const plants=[];plants.push(tree(scene,[-3.7,0,2],3.4));plants.push(tree(scene,[-4,0,-1.2],2.9,'osmanthus'));
  plants.push(bambooGrove(scene,[4.2,0,2.4]));
  [[-1.6,.45,3.65],[1.6,.45,3.65],[-.95,0,2.5],[.95,0,2.5]].forEach((p,i)=>plants.push(orchid(scene,p,i)));
  const loquat=tree(scene,[-1.4,0,.1],4.5,'loquat');
  const weeds=new T.Group();scene.add(weeds);const wt=[];for(let i=0;i<150;i++){const x=Math.sin(i*127.1)*4.8,z=-5.7+((i*71)%100)/100*8.8;wt.push([x,.13,z,.12,.26,.12,0,i,0]);}for(let i=0;i<65;i++){const cluster=i%13,x=-2.1+(cluster%7)*.68,z=2.8+Math.floor(cluster/7)*.72;wt.push([x+Math.sin(i*7)*.22,.2,z+Math.cos(i*9)*.22,.12,.4+(i%4)*.06,.1,0,i,.15]);}instances(weeds,new T.ConeGeometry(.5,1,3),'bamboo',wt);
  const landscape=new T.Group();scene.add(landscape);for(let i=0;i<17;i++){const a=i/17*Math.PI*2,r=42+(i%3)*9;const m=mesh(new T.ConeGeometry(9+(i%4)*2,8+(i%5)*2,5),['#a8b2a4','#bcc2b3','#c7cbbd'][i%3],landscape,[Math.cos(a)*r,2,Math.sin(a)*r]);m.rotation.y=i;m.scale.z=.6;}consolidate(landscape,false);
  return {plants,loquat,weeds,landscape};
}
