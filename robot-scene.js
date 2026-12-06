import * as T from "./assets/vendor/arm-engine.js";

import {homes, trays} from "./arm-controller.js";

const baseX = -0.18, baseZ = -0.60, shoulderY = 1.00, palmOffset = 0.66;
const upperLength = 1.83, lowerLength = 1.61;
const up = new T.Vector3(0, 1, 0);
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));

export function makeArmScene(host) {
  const scene = new T.Scene();
  scene.background = new T.Color(0x151515);
  const camera = new T.OrthographicCamera(-3, 3, 2, -2, 0.01, 60);
  camera.position.set(4, 3.65, 10);
  camera.lookAt(-0.15, 1.42, 0.63);
  let renderer;
  try {
    renderer = new T.WebGLRenderer({antialias:true, alpha:false, powerPreference:"low-power"});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
  } catch {
    renderer = new T.SVGRenderer();
    renderer.setQuality("low");
  }
  host.append(renderer.domElement);
  renderer.domElement.setAttribute("aria-hidden", "true");

  const shadows = Boolean(renderer.isWebGLRenderer);
  const facets = shadows ? 28 : 12;
  const material = (gray, shine=38) => new T.MeshPhongMaterial({color:gray, specular:0x555555, shininess:shine});
  const enamel=material(0xe4e4e4), plate=material(0x868686), black=material(0x343434);
  const rubber=material(0x171717,9), steel=material(0xadadad,85);
  const active=material(0x9c9c9c,18), passive=material(0x656565,14);
  const table=material(0x282828,8), inset=material(0x121212);
  function mesh(parent, geom, mat, x=0, y=0, z=0) {
    const part=new T.Mesh(geom,mat);
    part.position.set(x,y,z);part.castShadow=shadows;part.receiveShadow=shadows;parent.add(part);return part;
  }
  function box(parent,x,y,z,w,h,d,mat) {return mesh(parent,new T.BoxGeometry(w,h,d),mat,x,y,z);}
  function disc(parent,x,y,z,upper,lower,height,mat,sides=facets) {
    return mesh(parent,new T.CylinderGeometry(upper,lower,height,sides),mat,x,y,z);
  }
  function pin(parent,x,y,z,radius,depth,mat) {
    const part=disc(parent,x,y,z,radius,radius,depth,mat);part.rotation.x=Math.PI/2;return part;
  }
  function rod(parent,a,b,radius,mat) {
    const start=new T.Vector3(...a),end=new T.Vector3(...b),delta=end.clone().sub(start);
    const part=disc(parent,0,0,0,radius,radius,delta.length(),mat,10);
    part.position.copy(start).addScaledVector(delta,0.5);
    part.quaternion.setFromUnitVectors(up,delta.normalize());return part;
  }
  function group(parent,x=0,y=0,z=0) {
    const node=new T.Group();node.position.set(x,y,z);parent.add(node);return node;
  }
  function link(parent,length,rootRadius,tipRadius,depth) {
    // A tapering die-cast housing with circular ends, a recessed side and an exposed actuator.
    const outline=new T.Shape();
    outline.moveTo(0,rootRadius);outline.lineTo(length,tipRadius);
    outline.absarc(length,0,tipRadius,Math.PI/2,-Math.PI/2,true);
    outline.lineTo(0,-rootRadius);outline.absarc(0,0,rootRadius,-Math.PI/2,Math.PI/2,true);
    const geometry=new T.ExtrudeGeometry(outline,{depth,bevelEnabled:true,bevelThickness:.035,bevelSize:.035,bevelSegments:1,curveSegments:shadows?8:3});
    geometry.translate(0,0,-depth/2);mesh(parent,geometry,enamel);
    for (const sign of [-1,1]) {
      const face=sign*(depth/2+.045);
      rod(parent,[length*.19,.035,face],[length*.78,.035,face],.032,plate);
      for (const u of [.22,.71]) pin(parent,length*u,-.055,face,.032,.028,black);
    }
    rod(parent,[.11,-rootRadius-.03,-depth*.37],[length*.60,-tipRadius-.09,-depth*.37],.083,black);
    rod(parent,[length*.55,-tipRadius-.09,-depth*.37],[length-.05,-tipRadius-.035,-depth*.37],.042,steel);
  }
  function joint(parent,x,radius,depth) {
    pin(parent,x,0,0,radius,depth,black);
    for (const side of [-1,1]) {
      const end=side*(depth/2+.01);
      pin(parent,x,0,end,radius*.83,.045,plate);
      pin(parent,x,0,end+side*.035,radius*.58,.048,black);
      pin(parent,x,0,end+side*.065,radius*.24,.048,steel);
      for(let i=0;i<4;i++) {
        const a=i*Math.PI/2+Math.PI/4;
        pin(parent,x+Math.cos(a)*radius*.7,Math.sin(a)*radius*.7,end+side*.04,radius*.065,.034,rubber);
      }
    }
  }
  scene.add(new T.AmbientLight(0xffffff,.70),new T.HemisphereLight(0xffffff,0x404040,1.30));
  const key=new T.DirectionalLight(0xffffff,2.5);key.position.set(-3.5,7,4.5);scene.add(key);
  key.castShadow=shadows;key.shadow.mapSize.set(512,512);
  Object.assign(key.shadow.camera,{left:-4,right:4,top:4,bottom:-4});key.shadow.normalBias=.025;
  const rim=new T.DirectionalLight(0xffffff,1.35);rim.position.set(3,4,-3);scene.add(rim);

  box(scene,0,-.20,.58,5.65,.34,4.35,black);
  box(scene,0,-.041,.58,5.67,.07,4.37,table);
  const grid=[];
  for(let x=-2.5;x<=2.5;x+=.5) grid.push(x,.002,-1.53,x,.002,2.70);
  for(let z=-1.5;z<=2.51;z+=.5) grid.push(-2.80,.002,z,2.80,.002,z);
  const gridGeom=new T.BufferGeometry();gridGeom.setAttribute("position",new T.Float32BufferAttribute(grid,3));
  scene.add(new T.LineSegments(gridGeom,new T.LineBasicMaterial({color:0x4a4a4a})));
  const pads=[];
  for(const [index,site] of [...homes,...trays].entries()) {
    const [x,,z]=site;
    const pad=box(scene,x,.018,z,.86,.035,.86,plate);
    box(scene,x,.041,z,.78,.02,.78,inset);pads.push(pad);
    if(index>=2) for(let i=0;i<3;i++) box(scene,x-.19+i*.18,.059,z+.28,.10,.012,.025,steel);
  }
  const chassis=group(scene,baseX,0,baseZ);
  box(chassis,0,.094,0,1.15,.18,1.06,black);
  for(const x of [-.44,.44]) for(const z of [-.40,.40]) disc(chassis,x,.20,z,.061,.064,.065,steel,6);
  disc(chassis,0,.28,0,.49,.55,.20,plate);
  disc(chassis,0,.43,0,.44,.49,.14,enamel);
  disc(chassis,0,.525,0,.42,.44,.07,black);
  const turret=group(chassis);
  disc(turret,0,.63,0,.34,.42,.15,enamel);
  box(turret,0,.79,0,.54,.35,.61,plate);
  const upper=group(turret,0,shoulderY,0);
  link(upper,upperLength,.255,.192,.37);joint(upper,0,.33,.68);
  const forearm=group(upper,upperLength,0,0);
  link(forearm,lowerLength,.207,.125,.29);joint(forearm,0,.235,.52);
  // A counterweight and motor pod give the elbow a silhouette from either side.
  box(forearm,-.22,.015,-.015,.49,.32,.40,black);
  const wrist=group(forearm,lowerLength,0,0);joint(wrist,0,.15,.37);
  const gripper=group(wrist);
  disc(gripper,0,-.16,0,.136,.157,.23,steel);
  disc(gripper,0,-.258,0,.16,.16,.052,black);
  box(gripper,0,-.34,0,.84,.14,.33,plate);
  box(gripper,0,-.415,0,.73,.055,.22,black);
  const jaws=[-1,1].map(sign=>{
    const jaw=group(gripper);
    box(jaw,0,-.54,0,.075,.30,.205,enamel);
    box(jaw,-sign*.035,-.65,0,.075,.14,.205,rubber);
    return jaw;
  });
  const objects=[mesh(scene,new T.BoxGeometry(.52,.52,.52),active),disc(scene,0,0,0,.266,.266,.52,passive)];
  // The contrasting top marks make transport and wrist rotation easy to follow.
  box(objects[0],0,-.095,0,.524,.061,.524,black);
  disc(objects[1],0,-.095,0,.269,.269,.061,black);
  box(objects[0],0,.267,0,.32,.013,.055,black);
  box(objects[0],-.12,.267,.068,.055,.013,.15,black);
  const ring=mesh(objects[1],new T.TorusGeometry(.15,.015,5,20),black,0,.267,0);
  ring.rotation.x=-Math.PI/2;
  const locators=homes.map(()=>{
    const pts=[];
    for(const sx of [-1,1]) for(const sz of [-1,1]) {
      const x=sx*.43,z=sz*.43;pts.push(x,.075,z,x-sx*.14,.075,z,x,.075,z,x,.075,z-sz*.14);
    }
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pts,3));
    const mark=new T.LineSegments(g,new T.LineBasicMaterial({color:0xffffff}));scene.add(mark);return mark;
  });
  let lastWidth=0,lastHeight=0;
  function resize() {
    const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);
    if(w===lastWidth&&h===lastHeight)return;
    lastWidth=w;lastHeight=h;renderer.setSize(w,h);
    const aspect=w/h, half=Math.max(1.96,2.94/aspect);
    camera.left=-half*aspect;camera.right=half*aspect;camera.top=half;camera.bottom=-half;
    camera.updateProjectionMatrix();
  }
  function render(state) {
    resize();
    const [x,y,z]=state.tip, dx=x-baseX, dz=z-baseZ, r=Math.hypot(dx,dz), vert=y+palmOffset-shoulderY;
    const d=clamp(Math.hypot(r,vert),Math.abs(upperLength-lowerLength)+.001,upperLength+lowerLength-.001);
    const a=Math.atan2(vert,r)+Math.acos(clamp((upperLength**2+d**2-lowerLength**2)/(2*upperLength*d),-1,1));
    const b=Math.atan2(vert-upperLength*Math.sin(a),r-upperLength*Math.cos(a));
    turret.rotation.y=-Math.atan2(dz,dx);upper.rotation.z=a;forearm.rotation.z=b-a;wrist.rotation.z=-b;
    gripper.rotation.y=state.twist-turret.rotation.y;
    jaws.forEach((jaw,i)=>{jaw.position.x=(i?1:-1)*(state.gap/2+.074);});
    objects.forEach((object,i)=>{
      object.position.fromArray(state.objects[i]);object.rotation.y=state.turns[i];
      object.material=i===state.target?active:passive;
      locators[i].visible=i===state.target;
      locators[i].position.set(state.objects[i][0],0,state.objects[i][2]);
    });
    pads.forEach((pad,i)=>{pad.material=(i%2===state.target)?plate:black;});
    renderer.render(scene,camera);
  }
  return {render};
}
