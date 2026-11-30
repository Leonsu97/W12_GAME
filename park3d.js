import * as THREE from './three.module.js';

const host = document.querySelector('#map');
const canvas = document.querySelector('#park3d');
if (host && canvas) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xb7e4fa);
  scene.fog = new THREE.Fog(0xb7e4fa, 23, 42);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const camera = new THREE.OrthographicCamera(-12, 12, 7.2, -7.2, .1, 80);
  camera.position.set(0, 17, 22);
  camera.lookAt(0, .8, 0);
  const hemi = new THREE.HemisphereLight(0xe9f8ff, 0x557553, 2.05);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0ce, 3.2);
  sun.position.set(-8, 17, 10);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -15; sun.shadow.camera.right = 15;
  sun.shadow.camera.top = 12; sun.shadow.camera.bottom = -12;
  sun.shadow.bias = -.00025;
  scene.add(sun);

  const mat = (color, roughness=.82, extra={}) => new THREE.MeshStandardMaterial({ color, roughness, ...extra });
  const sea = new THREE.Mesh(new THREE.CylinderGeometry(11.9, 12.4, .7, 96), mat(0x4bb9cc, .48));
  sea.position.set(0, -1.25, 0); sea.receiveShadow = true; scene.add(sea);

  // Soft-edged floating island: broad landscaped top, warm layered earth below.
  const outline = new THREE.Shape();
  outline.moveTo(-9.25,-2.2); outline.bezierCurveTo(-9.5,-4.1,-7.2,-5.1,-4.8,-4.8);
  outline.bezierCurveTo(-2.8,-5.5,-.2,-5.05,1.25,-4.6); outline.bezierCurveTo(3.8,-5.25,6.8,-4.8,8.65,-3.5);
  outline.bezierCurveTo(10,-2.5,9.2,-.7,9.45,.7); outline.bezierCurveTo(10,2.8,8.35,4.2,6.2,4.45);
  outline.bezierCurveTo(3.7,5.15,1.8,4.55,-.2,4.8); outline.bezierCurveTo(-3,5.2,-5.5,4.55,-7.1,3.8);
  outline.bezierCurveTo(-9.6,3.3,-10,1.2,-9.25,-.1); outline.bezierCurveTo(-9.8,-1,-9.6,-1.65,-9.25,-2.2);
  const island = new THREE.Mesh(new THREE.ExtrudeGeometry(outline,{depth:1.05,bevelEnabled:true,bevelSegments:4,steps:1,bevelSize:.18,bevelThickness:.2,curveSegments:12}), mat(0x8a6246));
  island.rotation.x=-Math.PI/2; island.position.y=-.2; island.castShadow=true; island.receiveShadow=true; scene.add(island);
  const lawn = new THREE.Mesh(new THREE.ShapeGeometry(outline,36), mat(0x76c98c));
  lawn.rotation.x=-Math.PI/2; lawn.position.y=.84; lawn.receiveShadow=true; scene.add(lawn);

  function mesh(geometry, material, x,y,z, sx=1,sy=1,sz=1, parent=scene) {
    const o=new THREE.Mesh(geometry,material); o.position.set(x,y,z); o.scale.set(sx,sy,sz); o.castShadow=true; o.receiveShadow=true; parent.add(o); return o;
  }
  // Mounded lawns create a tiered storybook landscape rather than a flat plane.
  for (const h of [
    [-5.7,1.04,-1.8,2.7,.48,1.7,0x8bd38f],[-1.8,1.02,2.8,2.3,.35,1.25,0x91d89a],
    [5.2,1.03,2.6,2.65,.42,1.45,0xa1dda0],[7.3,1.02,-1.8,1.75,.3,1.3,0x88d297]
  ]) mesh(new THREE.SphereGeometry(1,32,20),mat(h[6]),h[0],h[1],h[2],h[3],h[4],h[5]);

  // Paved fairy-tale promenade with a cream rim and inset golden cobbles.
  const route = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-7.4,1.02,.1), new THREE.Vector3(-5.6,1.03,-2.5), new THREE.Vector3(-2.7,1.04,-2.8),
    new THREE.Vector3(-1.2,1.04,-.4), new THREE.Vector3(.5,1.05,1.05), new THREE.Vector3(2.7,1.04,.1),
    new THREE.Vector3(4.5,1.04,-1.5), new THREE.Vector3(6.6,1.03,-1.2), new THREE.Vector3(7.8,1.03,1.3)
  ],false,'catmullrom',.32);
  const road = new THREE.Mesh(new THREE.TubeGeometry(route,180,.48,12,false),mat(0xffe3a1)); road.receiveShadow=true; scene.add(road);
  const roadStripe = new THREE.Mesh(new THREE.TubeGeometry(route,180,.36,12,false),mat(0xf8c96c)); roadStripe.position.y=.09; scene.add(roadStripe);
  // Pebble lane markers.
  for(let i=4;i<100;i+=5){const p=route.getPointAt(i/104);mesh(new THREE.SphereGeometry(.055,8,6),mat(0xfff6dc),p.x,1.16,p.z,.85,.45,.85);}

  // Pond, lily pads, ripples.
  const pond=mesh(new THREE.CylinderGeometry(1.22,1.3,.16,48),mat(0x51bfd0,.3),6.1,1.02,2.2,1.3,1, .68);
  pond.material.metalness=.08;
  for(const [x,z,s] of [[5.5,2.05,.35],[6.55,2.55,.25],[6.85,1.9,.31]]){
    const pad=mesh(new THREE.CircleGeometry(.28,24),mat(0x4baf7a),x,1.16,z,s,1,s);pad.rotation.x=-Math.PI/2;
    mesh(new THREE.SphereGeometry(.09,10,8),mat(0xfff2c1),x+.04,1.2,z-.04,.7,.45,.7);
  }

  // Tiny flower clusters along the lawns.
  const flowerMats=[0xff8fad,0xffd772,0xfff8ec,0xb69ae8].map(c=>mat(c));
  for(let i=0;i<90;i++){
    const a=i*2.399, r=7.5+(i%7)*.19, x=Math.cos(a)*r, z=Math.sin(a)*r*.48;
    if(Math.abs(x)<5.3 && Math.abs(z)<1.5) continue;
    const stem=mesh(new THREE.CylinderGeometry(.018,.024,.19,5),mat(0x4d9f68),x,1.05,z);
    const f=mesh(new THREE.SphereGeometry(.075,8,6),flowerMats[i%4],x,1.16,z,.85,.8,.85);
  }

  function tree(x,z,size=1,tint=0x4eaa70){
    const g=new THREE.Group(); g.position.set(x,.95,z); scene.add(g);
    mesh(new THREE.CylinderGeometry(.12*size,.2*size,.95*size,7),mat(0x946144),0,.45*size,0,1,1,1,g);
    const leafMat=mat(tint);
    mesh(new THREE.IcosahedronGeometry(.63*size,1),leafMat,0,1.25*size,0,1,1.06,1,g);
    mesh(new THREE.IcosahedronGeometry(.45*size,1),mat(new THREE.Color(tint).multiplyScalar(1.08)), -.34*size,1.07*size,.12*size,1,1,1,g);
    mesh(new THREE.IcosahedronGeometry(.41*size,1),mat(new THREE.Color(tint).multiplyScalar(.86)), .3*size,1.02*size,-.08*size,1,1,1,g);
    return g;
  }
  [[-8.2,2.4,1.15],[-7.2,3.3,.9],[-6.8,-3.9,.95],[-4.4,-4.1,1.05],[-3.1,3.9,.85],[-.2,3.8,.95],[2.4,3.7,1.05],[4.3,3.7,.9],[8.3,2.8,1.05],[8.1,-3.4,1.05],[4.5,-3.9,.8],[-8.3,-1.2,.75]].forEach((t,i)=>tree(t[0],t[1],t[2],[0x54b67a,0x55aa7a,0x6ac28a,0x498f70][i%4]));

  function building(x,z,w,d,h,wall,roof,kind='shop'){
    const g=new THREE.Group();g.position.set(x,1.02,z);scene.add(g);
    const walls=mat(wall), roofMat=mat(roof);
    mesh(new THREE.BoxGeometry(w,h,d),walls,0,h/2,0,1,1,1,g);
    mesh(new THREE.BoxGeometry(w+.2,.12,d+.2),mat(0xf5ead1),0,h-.02,0,1,1,1,g);
    if(kind==='school'){
      const r=mesh(new THREE.ConeGeometry(w*.82,h*.45,4),roofMat,0,h+h*.19,0,1,1,1,g);r.rotation.y=Math.PI/4;
      mesh(new THREE.BoxGeometry(w*.34,h*.34,.08),mat(0x9b6c51),0,h*.18,d/2+.045,1,1,1,g);
      for(const xx of [-.31*w,0,.31*w])mesh(new THREE.BoxGeometry(.24,.25,.08),mat(0x86d5e5),xx,h*.62,d/2+.05);
    } else {
      mesh(new THREE.BoxGeometry(w+.12,.2,d+.12),roofMat,0,h+.09,0,1,1,1,g);
      mesh(new THREE.BoxGeometry(w+.12,.12,d+.12),mat(0xfff0cf),0,h+.25,0,1,1,1,g);
      const awning=mesh(new THREE.BoxGeometry(w+.18,.22,.85),roofMat,0,h-.13,d/2+.34,1,1,1,g);
      for(let i=0;i<4;i++)mesh(new THREE.BoxGeometry(w/4.2,.225,.86),mat(i%2?0xffe6a5:roof),-w*.39+i*w*.26,h-.13,d/2+.35,1,1,1,g);
      mesh(new THREE.BoxGeometry(.34,.52,.09),mat(0x9acfe0),-w*.25,h*.35,d/2+.052);
      mesh(new THREE.BoxGeometry(.42,.65,.1),mat(0xa66e52),w*.24,h*.3,d/2+.055);
    }
    // Signboard and warm glass details.
    mesh(new THREE.BoxGeometry(w*.55,.25,.12),mat(0xfff8e8),0,h+.38,d/2+.08);
    mesh(new THREE.BoxGeometry(w*.48,.08,.14),mat(kind==='school'?0xf0c85f:0x71c9b2),0,h+.4,d/2+.16);
    return g;
  }
  building(-6.9,.45,1.8,1.25,1.25,0xffedc7,0xe68f64,'home');
  building(-8.15,-2.55,1.8,1.25,1.3,0xfff0d8,0xf07860,'shop');
  building(-4.05,2.55,2.05,1.35,1.42,0xfff4d8,0x8296df,'school');
  building(-2.3,-3.1,1.75,1.2,1.15,0xfff4d9,0x65afd1,'shop');
  building(7.65,-2.6,1.9,1.25,1.3,0xf7efda,0x60bd9d,'shop');
  building(6.55,.0,1.7,1.2,1.32,0xfff2d9,0xe98baa,'home');
  building(4.45,2.65,1.85,1.3,1.3,0xe7f4f1,0x82b8df,'shop');

  // A small carnival centerpiece with radial spokes and colored gondolas.
  const wheel=new THREE.Group();wheel.position.set(.8,1.15,-.25);scene.add(wheel);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(1.12,.09,10,48),mat(0xf18780));rim.castShadow=true;wheel.add(rim);rim.position.y=1.42;
  mesh(new THREE.CylinderGeometry(.09,.09,1.85,10),mat(0xa98267),0,.7,0,1,1,1,wheel).rotation.z=-.53;
  mesh(new THREE.CylinderGeometry(.09,.09,1.85,10),mat(0xa98267),0,.7,0,1,1,1,wheel).rotation.z=.53;
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4, x=Math.cos(a)*1.12,y=1.42+Math.sin(a)*1.12;
    const spoke=mesh(new THREE.CylinderGeometry(.025,.025,2.22,6),mat(0xffd16a),0,0,0,1,1,1,wheel);spoke.position.set(x/2,y/2+1.42,0);spoke.rotation.z=-a;
    mesh(new THREE.SphereGeometry(.14,14,10),mat([0x82d7c6,0xffc56a,0x9db9ed,0xf19bb1][i%4]),x,y,0);
    mesh(new THREE.BoxGeometry(.28,.22,.24),mat([0x82d7c6,0xffc56a,0x9db9ed,0xf19bb1][i%4]),x,y-.12,0);
  }
  mesh(new THREE.SphereGeometry(.17,18,12),mat(0xffe08c),0,1.42,0,1,1,1,wheel);
  for(const x of [-.85,.85])mesh(new THREE.CylinderGeometry(.07,.1,1.05,8),mat(0x967154),x,.53,0,1,1,1,wheel);

  // Confetti pennants and floating cloud puffs keep the scene lively.
  for(let i=0;i<9;i++){
    const x=-7.4+i*1.82,z=(i%2?3.8:-3.65),y=2.7+(i%3)*.16;
    const mast=mesh(new THREE.CylinderGeometry(.025,.03,.9,6),mat(0xfffaf0),x,y,z);
    const flag=mesh(new THREE.ConeGeometry(.23,.5,3),mat([0xf18e82,0xffd369,0x74cbbb,0xa696e5][i%4]),x+.17,y+.23,z,.75,1,.75);flag.rotation.z=-Math.PI/2;
  }

  // Original six-frame child sprite, set into the 3D world with a soft contact shadow.
  const walker = new THREE.Group(); scene.add(walker);
  const texture = new THREE.TextureLoader().load('assets/kid-walk.svg');
  texture.colorSpace=THREE.SRGBColorSpace; texture.wrapS=THREE.RepeatWrapping; texture.repeat.set(1/6,1);
  const personMat = new THREE.MeshBasicMaterial({map:texture,transparent:true,side:THREE.DoubleSide,alphaTest:.08,depthWrite:false});
  const person = new THREE.Mesh(new THREE.PlaneGeometry(.88,1.45),personMat); person.position.y=.78; walker.add(person);
  const shade = new THREE.Mesh(new THREE.CircleGeometry(.32,24),new THREE.MeshBasicMaterial({color:0x284351,transparent:true,opacity:.23,depthWrite:false}));
  shade.rotation.x=-Math.PI/2;shade.position.y=.035;walker.add(shade);
  const path = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-7.35,1.02,.05),new THREE.Vector3(-5.5,1.05,-2.5),new THREE.Vector3(-2.7,1.06,-2.8),
    new THREE.Vector3(-1.15,1.07,-.35),new THREE.Vector3(.4,1.07,1.05),new THREE.Vector3(2.6,1.06,.1),
    new THREE.Vector3(4.45,1.06,-1.45),new THREE.Vector3(6.55,1.05,-1.2),new THREE.Vector3(7.55,1.05,1.15)
  ],false,'catmullrom',.32);

  function resize(){
    const w=Math.max(host.clientWidth,320),h=Math.max(host.clientHeight,300),aspect=w/h,viewH=13.5;
    renderer.setSize(w,h,false);camera.left=-viewH*aspect/2;camera.right=viewH*aspect/2;camera.top=viewH/2;camera.bottom=-viewH/2;camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(host); resize();
  const clock=new THREE.Clock();let elapsed=0,frame=0,frameClock=0;
  function animate(){
    requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.05);elapsed+=dt;frameClock+=dt;
    if(frameClock>.13){frame=(frame+1)%6;frameClock=0;texture.offset.x=frame/6;}
    const t=(elapsed/21)%1;const p=path.getPointAt(t);const tangent=path.getTangentAt(t);
    walker.position.set(p.x,p.y,p.z);walker.rotation.y=tangent.x<-.05?Math.PI:0;
    person.position.y=.78+Math.abs(Math.sin(elapsed*12))*.045;
    renderer.render(scene,camera);
  }
  animate();
}
