'use client';
import { useEffect } from 'react';
import * as THREE from 'three';
import Link from 'next/link';
import Image from 'next/image';

type V3 = [number, number, number];
type Row = number[];

const css = `
.cc{--sky:#cfe8f0;--card:#f7fbf4;--ink:#16351f;--go:#2f5d2b;--shade:#16351f33}
@media(prefers-color-scheme:dark){.cc{color-scheme:dark;--sky:#0f2430;--card:#183026;--ink:#eaf6e4;--go:#2f5d2b;--shade:#0008}}
.cc{background:var(--sky);color:var(--ink);font-family:'Baloo 2',system-ui,sans-serif}
.cc canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}
.cc header{position:fixed;top:0;left:0;right:0;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:calc(8px + env(safe-area-inset-top,0px)) 5vw;font-weight:800;font-size:1.1rem;z-index:5}.cc header img{width:76px;height:50px;object-fit:contain}.cc header .brand{display:flex;align-items:center;gap:10px;margin:0;padding:0;border:0;border-radius:0;background:transparent;color:var(--ink);text-decoration:none;box-shadow:none;backdrop-filter:none}.cc header .brand:hover{transform:none;background:transparent;box-shadow:none}.cc header nav{display:flex;align-items:center;gap:10px}.cc header nav a{margin:0;padding:9px 18px}.cc header nav a:first-child{background:color-mix(in srgb,var(--go) 36%,transparent);color:var(--ink)}
.cc main{position:relative;z-index:1;display:flex;flex-direction:column}
.cc section{min-height:100vh;display:flex;align-items:center;padding:0 5vw}
.c{position:relative;isolation:isolate;overflow:hidden;max-width:390px;background:color-mix(in srgb,var(--card) 48%,transparent);padding:25px 28px;border:1px solid color-mix(in srgb,var(--card) 72%,transparent);border-top:6px solid var(--go);border-radius:28px;box-shadow:0 14px 30px var(--shade),inset 0 -5px 10px #0000000f,inset 0 4px 8px #ffffff30;backdrop-filter:blur(24px) saturate(1.45);-webkit-backdrop-filter:blur(24px) saturate(1.45);transition:transform .28s ease,box-shadow .28s ease,background-color .28s ease,border-color .28s ease}
.c::before{content:'';position:absolute;z-index:-1;inset:0;background:linear-gradient(135deg,#ffffff55,transparent 42%,#ffffff12);pointer-events:none}
.c:hover,.c:focus-within{transform:translateY(-5px);background:color-mix(in srgb,var(--card) 58%,transparent);border-color:color-mix(in srgb,var(--card) 92%,transparent);box-shadow:0 22px 42px var(--shade),inset 0 -5px 10px #0000000f,inset 0 4px 12px #ffffff50}
.c:active{transform:translateY(-2px) scale(.995)}
.cc h1,.cc h2{margin:0 0 14px;line-height:1.15;font-weight:800;color:white;background:transparent;padding:0;border-radius:0}.cc h1{font-size:2.25rem}.cc h2{font-size:1.65rem}
.cc p{margin:0;font-size:1.04rem;line-height:1.55}.cc ul{margin:14px 0 0;padding-left:24px;list-style:disc}.cc li{padding:4px 0 4px 3px;line-height:1.45}.cc li::marker{color:white;font-size:1.15em}
.cc a{display:inline-block;margin:16px 8px 0 0;padding:10px 20px;border-radius:99px;border:1px solid color-mix(in srgb,var(--card) 70%,transparent);background:color-mix(in srgb,var(--go) 70%,transparent);color:white;text-decoration:none;font-weight:800;box-shadow:0 8px 16px var(--shade),inset 0 1px 2px #ffffff80;backdrop-filter:blur(10px)}
.cc a:hover{background:color-mix(in srgb,var(--go) 85%,transparent);box-shadow:0 10px 20px var(--shade),inset 0 1px 2px #ffffff80;transform:translateY(-1px)}
@media(max-width:700px){.cc header{padding-right:4vw;padding-left:4vw;font-size:.95rem}.cc header img{width:54px;height:36px}.cc header .brand{gap:4px}.cc header nav{gap:6px}.cc header nav a{padding:8px 12px}.cc section{align-items:flex-end;padding-bottom:6vh}.c{max-width:none;width:100%}.cc h1{font-size:1.9rem}}
@media(prefers-reduced-motion:reduce){.c{transition:none}.c:hover,.c:focus-within,.c:active{transform:none}}
`;

export default function Landing() {
  useEffect(() => {
const T=THREE,cv=document.getElementById('v') as HTMLCanvasElement,M=innerWidth<700;
const R=new T.WebGLRenderer({canvas:cv,antialias:true});
R.setPixelRatio(Math.min(devicePixelRatio,M?1.5:2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
R.toneMapping=T.ACESFilmicToneMapping;R.outputEncoding=T.sRGBEncoding;
const S=new T.Scene(),C=new T.PerspectiveCamera(40,1,.1,400);S.fog=new T.Fog(0xe8d9bd,35,130);
const col=(h:number)=>new T.Color(h).convertSRGBToLinear();
S.add(new T.Mesh(new T.SphereGeometry(200,32,16),new T.ShaderMaterial({side:T.BackSide,fog:false,
vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'varying vec3 p;void main(){vec3 c=mix(vec3(.82,.70,.50),vec3(.18,.40,.70),pow(max(p.y,0.),.55));float s=max(dot(p,normalize(vec3(-.6,.25,-.75))),0.);c+=vec3(1.,.75,.4)*(pow(s,600.)*3.+pow(s,12.)*.3);gl_FragColor=vec4(c,1.);}'})));
S.add(new T.HemisphereLight(col(0xbfd8ff),col(0x6a5030),.9));
const sun=new T.DirectionalLight(col(0xffdcA0),2);sun.position.set(-14,12,6);sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-26,right:26,top:24,bottom:-24,far:80});sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0005;S.add(sun);
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
function noise(base:string,specks:string[],rows?:boolean){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d')!;g.fillStyle=base;g.fillRect(0,0,512,512);
for(let i=0;i<9000;i++){g.fillStyle=specks[i%specks.length];g.globalAlpha=.25+rnd()*.6;g.beginPath();g.arc(rnd()*512,rnd()*512,1+rnd()*4,0,7);g.fill()}
if(rows)for(let y=0;y<512;y+=64){g.globalAlpha=.65;g.fillStyle='#2b1a0e';g.fillRect(0,y,512,24);g.globalAlpha=.25;g.fillStyle='#b08a60';g.fillRect(0,y+36,512,12)}
const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;t.anisotropy=8;return t}
const std=(c:number,o:THREE.MeshStandardMaterialParameters={})=>new T.MeshStandardMaterial(Object.assign({color:col(c),roughness:.8},o));
function mesh(g:THREE.BufferGeometry,m:THREE.Material|THREE.Material[],x:number,y:number,z:number,p:THREE.Object3D=S){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o}
const box=(w:number,h:number,d:number,m:THREE.Material,x:number,y:number,z:number,p?:THREE.Object3D)=>mesh(new T.BoxGeometry(w,h,d),m,x,y,z,p);
function ground(w:number,d:number,y:number,tex:THREE.Texture,rx:number,rz:number){tex.repeat.set(rx,rz);const o=mesh(new T.PlaneGeometry(w,d),std(0xffffff,{map:tex,bumpMap:tex,bumpScale:.12,roughness:1}),0,y,0);o.rotation.x=-Math.PI/2;o.castShadow=false;return o}
ground(300,300,-.03,noise('#5d7a32',['#41601f','#86983f','#6b5a30']),40,40);
ground(21,14,0,noise('#8a6845',['#5f4329','#a8865c','#6f5238']),4,3);
const plowed=ground(1,14,.01,noise('#5a3d26',['#3a2515','#7b5a3c'],true),.3,2);
for(const z of[-7.2,7.2])box(21.8,.22,.45,std(0x6d5433),0,.08,z);
for(const x of[-10.7,10.7])box(.45,.22,14,std(0x6d5433),x,.08,0);
// village backdrop
const dm=new T.Object3D();
function inst(g:THREE.BufferGeometry,m:THREE.Material,list:Row[]){const o=new T.InstancedMesh(g,m,list.length);list.forEach((v,i)=>{dm.position.set(v[0],v[1],v[2]);dm.rotation.set(v[3],v[4],v[5],'YXZ');dm.scale.set(v[6],v[7],v[8]);dm.updateMatrix();o.setMatrixAt(i,dm.matrix)});o.castShadow=o.receiveShadow=true;o.frustumCulled=false;S.add(o);return o}
const trunks:Row[]=[],crowns:Row[]=[],talT:Row[]=[],rings:Row[]=[],talL:Row[]=[],nuts:Row[]=[],cocoT:Row[]=[],fronds:Row[]=[],bananas:Row[]=[],tufts:Row[]=[];
// round leafy trees (aam, kathal)
function tree(x:number,z:number,s:number){const h=1.9*s;trunks.push([x,h/2,z,0,0,0,.26*s,h,.26*s]);
for(const[a,b,c,r]of[[0,1.15,0,1.35],[-1,.55,.2,.95],[1,.6,-.1,1],[.1,.5,.85,.85],[0,.6,-.9,.9],[.35,1.95,.1,.8]])crowns.push([x+a*s,h+b*s,z+c*s,0,rnd()*6.28,0,r*s,r*s*.82,r*s])}
// tal gach
function tal(x:number,z:number,h:number){talT.push([x,h/2,z,0,0,0,.27,h,.27]);
for(let y=.5;y<h-.6;y+=.38){const r=.27*(1-.25*y/h);rings.push([x,y,z,Math.PI/2,0,0,r,r,r])}
for(let j=0;j<22;j++){const up=j<8?1:j<16?.25:-.45,s=.85+rnd()*.25;talL.push([x,h+up*.25,z,-up,j*2.4,0,s,s,s])}
for(let j=0;j<7;j++)nuts.push([x+Math.cos(j*.9)*.34,h-.25-(j%2)*.22,z+Math.sin(j*.9)*.34,0,0,0,.2,.2,.2])}
// narikel gach
function coco(x:number,z:number,h:number,lean:number){for(let k=0;k<10;k++){const t=(k+.5)/10;cocoT.push([x+lean*t*t,h*t,z,0,0,-Math.atan(2*lean*t/h),.2-t*.08,h/10*1.06,.2-t*.08])}
for(let j=0;j<12;j++)fronds.push([x+lean,h,z,j%2?-.35:.1,j*.524,0,1,1,1])}
// tin-roof house
const mud=std(0xb98a5a,{roughness:1}),wood=std(0x4a2f1c),tin=noise('#a9b4b8',['#8f9a9f','#c3ccd0','#9c6a4a']),red=noise('#9c4630',['#7d3422','#b85f42','#8a3a28']);
function roof(w:number,d:number,h:number,tex:THREE.Texture){const a=w/2,b=d/2,e=a*.72,v=[[-a,0,b],[a,0,b],[e,h,0],[-a,0,b],[e,h,0],[-e,h,0],[a,0,-b],[-a,0,-b],[-e,h,0],[a,0,-b],[-e,h,0],[e,h,0],[a,0,b],[a,0,-b],[e,h,0],[-a,0,-b],[-a,0,b],[-e,h,0]];
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v.flat(),3));g.setAttribute('uv',new T.Float32BufferAttribute(v.flatMap(p=>[p[0]*.35,(p[2]+p[1])*.35]),2));g.computeVertexNormals();
return new T.Mesh(g,std(0xffffff,{map:tex,side:T.DoubleSide,roughness:.55,metalness:.25}))}
function house(x:number,z:number,ry:number,tex:THREE.Texture,w=4){const g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry;S.add(g);
box(w+.5,.35,3.1,std(0x8a6240,{roughness:1}),0,.17,0,g);box(w,1.7,2.5,mud,0,1.2,0,g);
box(.75,1.25,.06,wood,0,.98,1.27,g);for(const s of[-1,1]){box(.65,.6,.06,wood,s*w*.31,1.35,1.27,g);box(.05,.6,.08,mud,s*w*.31,1.35,1.28,g);box(.09,1.75,.09,wood,s*w*.47,1.22,1.62,g)}
const r=roof(w+.9,3.8,1.25,tex);r.position.y=2.03;r.castShadow=r.receiveShadow=true;g.add(r)}
house(-6,-14.5,.18,tin);house(2.5,-16.5,-.08,red,4.6);house(10.5,-14,-.35,tin);house(-19,-9,.9,red);house(18.5,-6,-.95,tin);house(-22,-22,.35,tin,4.5);house(19,-23,-.3,red,4.5);
// khorer gada
const straw=std(0xd8ac4a,{roughness:1,flatShading:true});
function stack(x:number,z:number,s:number){const p=[[0,0],[.9,0],[1.25,.7],[1.15,1.4],[.6,2.1],[0,2.4]].map(q=>new T.Vector2(q[0],q[1]));const o=mesh(new T.LatheGeometry(p,14),straw,x,0,z);o.scale.setScalar(s);mesh(new T.CylinderGeometry(.04,.04,.8,6),wood,x,2.6*s,z)}
stack(-1.8,-13,1);stack(6.5,-12.2,.8);stack(-13.5,-9.5,.9);
// pukur, nouka, path
const flat=(r:number,m:THREE.Material,x:number,y:number,z:number,sx:number,sz:number)=>{const o=mesh(new T.CircleGeometry(r,40),m,x,y,z);o.rotation.x=-Math.PI/2;o.scale.set(sx,sz,1);o.castShadow=false;return o};
flat(4,std(0x7d6240),-13,.005,-17,1.3,.85);flat(3.6,std(0x3f7f95,{roughness:.12,metalness:.5}),-13,.02,-17,1.3,.85);
const hull=mesh(new T.SphereGeometry(1,16,8,0,6.29,Math.PI/2,Math.PI/2),std(0x5a3820,{side:T.DoubleSide}),-12.5,.35,-16.5);hull.scale.set(1.6,.35,.45);hull.rotation.y=.4;
const road=ground(70,1.3,.005,noise('#b0926a',['#977852','#c4a87e','#8a6e4a']),20,1);road.position.z=-9.4;
// bamboo fence
for(let x=-9;x<=13;x+=.7){if(Math.abs(x-2.5)<1.2)continue;box(.09,.75,.09,straw,x,.37,-11.6);box(.72,.06,.05,straw,x+.35,.55,-11.6)}
for(const[x,z,h]of[[-12.5,-10.8,6.2],[-10.8,-11.6,5.2],[13.5,-10.5,6.6],[15.2,-11.8,5.4],[-18,-18,7],[7,-21,7.2],[23,-14,6.5],[-26,-8,6]])tal(x,z,h);
for(const[x,z,h,l]of[[-8.8,-18,6,.8],[6,-18.5,5.4,-.7],[14,-18,6.2,.6],[-3,-21,6.5,-.5],[-24,-3,5.5,.7],[23,-1,5.8,-.8]])coco(x,z,h,l);
// groves and far tree line
for(let x=-30;x<=30;x+=3.6)tree(x+rnd()*1.5,-23-rnd()*3,1+rnd()*.4);
for(let x=-55;x<=55;x+=3.2)tree(x+rnd()*2,-33-rnd()*8,1.3+rnd()*.6);
for(const s of[-1,1])for(let z=-17;z<8;z+=4.2)tree(s*(24+rnd()*5),z,1+rnd()*.5);
// kola gach
for(const[x,z]of[[-9.3,-13.8],[-2.6,-16],[7,-15.5],[13.8,-13.5],[-16,-8],[15,-7.5],[-15,-2],[15.5,1]])for(let p=0;p<3;p++){const a=x+p*.55-.5,b=z+(p%2)*.5,h=.9+rnd()*.6;
cocoT.push([a,h/2,b,0,0,0,.09,h,.09]);for(let j=0;j<6;j++)bananas.push([a,h,b,-.5-rnd()*.5,j*1.05+p,0,.6,.6,.7])}
for(let i=0;i<(M?900:2200);i++){const x=-30+rnd()*60,z=-22+rnd()*38;if((Math.abs(x)<11.5&&Math.abs(z)<8)||(z<-8.4&&z>-10.4)||((x+13)/5)**2+((z+17)/3.5)**2<1)continue;const s=.2+rnd()*.3;tufts.push([x,0,z,0,rnd()*6.28,0,s,s,s])}
const trunkG=new T.CylinderGeometry(.75,1,1,8),bark=noise('#6a5138',['#4a3622','#8a7050','#57432c']);
inst(trunkG,std(0xffffff,{map:bark,bumpMap:bark,bumpScale:.08}),trunks);
inst(trunkG,std(0x4d4036,{roughness:1}),talT);inst(new T.TorusGeometry(1,.16,6,12),std(0x2f2720),rings);
inst(trunkG,std(0x8a7458),cocoT);inst(new T.SphereGeometry(1,10,8),std(0x2a1a22,{roughness:.4}),nuts);
const blob=new T.IcosahedronGeometry(1,2),bp=blob.attributes.position as THREE.BufferAttribute;
for(let i=0;i<bp.count;i++){const x=bp.getX(i),y=bp.getY(i),z=bp.getZ(i),k=1+.14*Math.sin(x*7+y*3)*Math.sin(y*6+z*5);bp.setXYZ(i,x*k,y*k,z*k)}
blob.computeVertexNormals();
const crown=inst(blob,std(0xffffff,{flatShading:true,roughness:.9}),crowns),greens=[0x356b27,0x47802c,0x5b9433,0x2d5c2a];
crowns.forEach((_,i)=>crown.setColorAt(i,col(greens[(i/6|0)%4])));
// pleated fan leaf of tal
function fan(){const a:number[]=[],n=18;for(let i=0;i<n;i++){const at=(k:number,r:number,y:number):V3=>{const q=-1.7+3.4*k/n;return[Math.sin(q)*r,y,.55+Math.cos(q)*r]},u=at(i,.65,.05),v=at(i+1,.65,.05),tip=at(i+.5,1.55+(i%2)*.15,-.22);
a.push(0,0,.55,...u,...at(i+.5,.75,.14),0,0,.55,...at(i+.5,.75,.14),...v,...u,...tip,...at(i+.5,.75,.14),...at(i+.5,.75,.14),...tip,...v)}
a.push(-.03,0,0,.03,0,0,0,0,.6);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.computeVertexNormals();return g}
inst(fan(),std(0x4c7a2a,{side:T.DoubleSide}),talL);
function frond(len:number,w:number,gap:number){const a:number[]=[];for(let k=0;k<24;k++){const t=k/24,u=t+1/24,y=(v:number)=>v*len*.45-v*v*len*.75,W=w*Math.sin(3.14*(t*.85+.1));
for(const s of[-1,1])a.push(0,y(t),t*len, s*W,y(t)-W*.3,t*len+w*.5, 0,y(u-gap),(u-gap)*len)}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.computeVertexNormals();return g}
inst(frond(3,.7,.012),std(0x3f7a24,{side:T.DoubleSide}),fronds);
inst(frond(2.4,.55,0),std(0x6a9a2c,{side:T.DoubleSide}),bananas);
// rice geometry
function tri(a:number[],p:number[],q:number[],r:number[]){a.push(...p,...q,...r)}
function strip(a:number[],yaw:number,len:number,lean:number,w:number){const cs=Math.cos(yaw),sn=Math.sin(yaw),pt=(t:number,s:number):V3=>{const o=lean*t*t,h=len*(t-lean*.9*t*t*t),k=s*w*(1-t*t*.95);return[cs*o-sn*k,h,sn*o+cs*k]};
for(let i=0;i<6;i++){const t=i/6,u=(i+1)/6;tri(a,pt(t,-1),pt(t,1),pt(u,1));tri(a,pt(t,-1),pt(u,1),pt(u,-1))}}
function build(a:number[]){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.setAttribute('color',new T.Float32BufferAttribute(a.flatMap((v,i)=>{if(i%3!=1)return[];const k=.4+.65*Math.min(v,1);return[k,k,k*.85]}),3));g.computeVertexNormals();return g}
const L:number[]=[],P:number[]=[];for(let i=0;i<24;i++)strip(L,rnd()*6.28,.65+rnd()*.65,.15+rnd()*.5,.014);
for(let i=0;i<8;i++){const yaw=rnd()*6.28,h=.85+rnd()*.25,lean=.3+rnd()*.3,cs=Math.cos(yaw),sn=Math.sin(yaw);
const at=(t:number):V3=>{const o=lean*t*t*t;return[cs*o,h*(1.5*t-.6*t*t*t*t),sn*o]};
for(let k=0;k<8;k++){const p=at(k/8),q=at((k+1)/8);tri(P,[p[0]-.006,p[1],p[2]],[p[0]+.006,p[1],p[2]],q)}
for(let k=0;k<22;k++){const p=at(.68+k*.0145),s=k%2?1:-1,x=p[0]-sn*s*.022,y=p[1]-.02,z=p[2]+cs*s*.022,r=.014,l=.035;
const v=[[x+r,y,z],[x,y,z+r],[x-r,y,z],[x,y,z-r]];for(let j=0;j<4;j++){tri(P,[x,y+l,z],v[(j+1)%4],v[j]);tri(P,[x,y-l,z],v[j],v[(j+1)%4])}}}
const time={value:0};
function plant(c:number){const m=std(c,{side:T.DoubleSide,roughness:.65,vertexColors:true});m.onBeforeCompile=s=>{s.uniforms.t=time;s.vertexShader='uniform float t;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat w=sin(t*1.6+instanceMatrix[3][0]*.7+instanceMatrix[3][2]*.4);transformed.x+=w*.09*position.y*position.y;')};return m}
inst(build(L),std(0x5c8c2a,{side:T.DoubleSide,vertexColors:true}),tufts);
const nx=M?34:48,nz=M?22:32,N=nx*nz,lm=plant(0x4f8a24),pm=plant(0x8fae3a);
const leaves=new T.InstancedMesh(build(L),lm,N),heads=new T.InstancedMesh(build(P),pm,N),d=new T.Object3D();
const spots=[...Array(N)].map((_,i)=>({x:-10+(i%nx+rnd()*.6)*20/nx,z:-6.6+((i/nx|0)+rnd()*.6)*13.2/nz,r:rnd()*6.28,s:.8+rnd()*.35}));
[leaves,heads].forEach(m=>{m.receiveShadow=true;m.frustumCulled=false;S.add(m)});leaves.castShadow=true;
// machines
const rubber=std(0x151515),steel=std(0x9aa0a6,{metalness:.8,roughness:.35}),glass=std(0x9cc4d8,{transparent:true,opacity:.35,metalness:.6,roughness:.1}),wheels:[THREE.Group,number][]=[];
function wheel(g:THREE.Group,r:number,x:number,z:number){const w=new T.Group();w.position.set(x,r,z);g.add(w);mesh(new T.TorusGeometry(r*.75,r*.25,12,28),rubber,0,0,0,w);
const h=mesh(new T.CylinderGeometry(r*.5,r*.5,r*.35,20),std(0xe0a81c),0,0,0,w);h.rotation.x=Math.PI/2;
for(let i=0;i<18;i++){const a=i*Math.PI/9,b=box(r*.1,r*.14,r*.55,rubber,Math.cos(a)*r*.97,Math.sin(a)*r*.97,0,w);b.rotation.z=a}wheels.push([w,r])}
function vehicle(c:number){const g=new T.Group(),p=std(c,{roughness:.35,metalness:.3});S.add(g);
box(2.3,.3,.8,rubber,0,.75,0,g);box(1.1,.55,.7,p,.75,1.15,0,g);box(.08,.45,.6,steel,1.32,1.12,0,g);box(1,.35,1.05,p,-.55,1.05,0,g);
box(.85,.85,.9,glass,-.55,1.65,0,g);for(const x of[-.98,-.12])for(const z of[-.46,.46])box(.06,.9,.06,rubber,x,1.65,z,g);
box(1.05,.12,1.1,p,-.55,2.14,0,g);mesh(new T.CylinderGeometry(.06,.06,.9,10),steel,.5,1.8,.25,g);
for(const z of[-.72,.72]){wheel(g,.65,-.7,z);wheel(g,.38,.85,z*.9)}return g}
const tractor=vehicle(0xb3261b),planter=vehicle(0x1f5f9e),harv=vehicle(0x2d7a35);
box(.25,.2,13,steel,-1.9,.5,0,tractor);for(let z=-6.3;z<6.5;z+=.6){const b=mesh(new T.ConeGeometry(.13,.45,6),steel,-1.9,.22,z,tractor);b.rotation.x=Math.PI}
box(.7,.35,13,std(0x2b6cab),-2,.9,0,planter);for(let z=-6.3;z<6.5;z+=.6)box(.07,.7,.07,steel,-2,.4,z,planter);
box(1.2,.9,1.3,std(0x2d7a35),-.9,2.6,0,harv);const pipe=mesh(new T.CylinderGeometry(.11,.11,2.4,10),steel,-1.2,2.9,1.4,harv);pipe.rotation.x=1.2;
box(.9,.15,13.4,std(0xd9a21b),2.2,.22,0,harv);const reel=new T.Group();reel.position.set(2.3,.95,0);harv.add(reel);
for(let i=0;i<6;i++){const a=i*Math.PI/3;box(.07,.07,13,steel,Math.cos(a)*.5,Math.sin(a)*.5,0,reel);for(const z of[-6.4,0,6.4]){const s=box(.5,.05,.05,steel,Math.cos(a)*.25,Math.sin(a)*.25,z,reel);s.rotation.z=a}}
const dg=new T.BufferGeometry();dg.setAttribute('position',new T.Float32BufferAttribute([...Array(900)].map((_,i)=>i%3==1?rnd()*1.6:i%3?rnd()*12-6:-rnd()*3),3));
const dust=new T.Points(dg,new T.PointsMaterial({color:0xd9bd8a,size:.09,transparent:true,opacity:.5}));S.add(dust);
const cc=document.createElement('canvas');cc.width=cc.height=128;const cg=cc.getContext('2d')!;cg.fillStyle='#ffd24a';cg.fillRect(0,0,128,128);cg.strokeStyle=cg.fillStyle='#a86f00';cg.lineWidth=7;cg.beginPath();cg.arc(64,64,52,0,7);cg.stroke();cg.font='bold 78px sans-serif';cg.textAlign='center';cg.textBaseline='middle';cg.fillText('৳',64,68);
const face=new T.CanvasTexture(cc);face.encoding=T.sRGBEncoding;const gold=std(0xffc21f,{metalness:.45,roughness:.22,emissive:col(0x5a3a00)}),top=std(0xffffff,{map:face,metalness:.35,roughness:.25,emissive:col(0x3a2800)});
const coins=[...Array(40)].map(()=>mesh(new T.CylinderGeometry(.35,.35,.08,24),[gold,top,top],rnd()*14-7,8,rnd()*9-4.5));
const big=[...Array(5)].map((_,i)=>{const c=mesh(new T.CylinderGeometry(.75,.75,.14,40),[gold,top,top],-4+i*2,2,8);c.rotation.x=Math.PI/2;return c});
const sacks=[...Array(10)].map((_,i)=>{const s=mesh(new T.SphereGeometry(.55,16,12),std(0xb59b6a,{roughness:1}),3+(i%5)*.95,.55,8+(i/5|0));s.scale.set(.85,1.15,.75);mesh(new T.ConeGeometry(.18,.3,10),std(0x9a8055),s.position.x,1.2,s.position.z,s.parent!);const n=S.children[S.children.length-1];s.add(n);n.position.set(0,.55,0);return s});
const stacks=[4,7,11].map((n,k)=>{const g=new T.Group();for(let i=0;i<n;i++)mesh(new T.CylinderGeometry(.38,.38,.14,24),coins[0].material,-5+k,.1+i*.15,8.3,g);S.add(g);return g});
const cl=(v:number,a=0,b=1)=>Math.min(b,Math.max(a,v)),seg=(p:number,a:number,b:number)=>cl((p-a)/(b-a));
const g1=col(0x4f8a24),g2=col(0xb89a3a),h1=col(0x8fae3a),h2=col(0xe0a92e);
// camera: progress, position, target
const K=[[0,3,2.3,13,0,.8,3],[.09,18,9,20,0,0,0],[.17,8,12,19,0,0,0],[.33,-9,5,15,-2,0,0],[.5,5,4,13,0,0,0],[.65,2.6,1.7,9.6,0,.8,4],[.72,1.2,1.5,8.6,-.3,.9,5],[.8,14,7,17,0,.5,0],[1,3,8,22,0,0,4]];
let old=-1;
function draw(p:number,now:number){
const money=seg(p,.08,.24),plow=seg(p,.26,.40),sow=seg(p,.42,.55),grow=seg(p,.53,.68),ripe=seg(p,.62,.72),cut=seg(p,.75,.88),win=seg(p,.88,.98),at=(t:number)=>-14+28*t,hero=1-seg(p,.03,.1);
time.value=now/1000;
coins.forEach((c,i)=>{const t=seg(money,i/60,i/60+.33);c.visible=t>0&&t<1;c.position.y=8*(1-t)+.2;c.rotation.x=t*10});
([[tractor,plow],[planter,sow],[harv,cut]] as [THREE.Group,number][]).forEach(([m,t])=>{m.visible=t>0&&t<1;m.position.x=at(t)});
const m=[tractor,planter,harv].find(o=>o.visible);dust.visible=!!m;if(m){dust.position.x=m.position.x-1.5;dust.position.y=(now/900)%.4}
wheels.forEach(([w,r])=>w.rotation.z=-at(plow+sow+cut)/r);reel.rotation.z=-now/250;
const done=cl(at(plow)+10.5-2,0,21);plowed.visible=done>0;plowed.scale.x=done||1;plowed.position.x=-10.5+done/2;
if(Math.abs(p-old)>.0004){old=p;const rp=hero>0?.8:ripe;lm.color.copy(g1).lerp(g2,rp);pm.color.copy(h1).lerp(h2,rp);
spots.forEach((s,i)=>{const in_=sow>=1||(sow>0&&s.x<at(sow)-2),out=cut>=1||(cut>0&&s.x<at(cut)+2.2);
const h=hero>0?s.s*hero:in_?(.22+.78*grow)*s.s:0;d.position.set(s.x,0,s.z);d.rotation.y=s.r;d.scale.set(h?s.s:0,out?h*.16:h,h?s.s:0);d.updateMatrix();leaves.setMatrixAt(i,d.matrix);
const q=hero>0?h:out||grow<.6?0:h*seg(grow,.6,1);d.scale.setScalar(q);d.updateMatrix();heads.setMatrixAt(i,d.matrix)});
leaves.instanceMatrix.needsUpdate=heads.instanceMatrix.needsUpdate=true}
sacks.forEach((s,i)=>s.visible=p>.885+i*.004);
big.forEach((c,i)=>{const t=seg(p,.93+i*.01,.96+i*.01);c.visible=t>0;c.scale.setScalar(t||.01);c.position.y=1.9+Math.sin(now/500+i)*.25;c.rotation.z=Math.sin(now/900+i)*.5});
stacks.forEach((g,i)=>{const t=seg(win,i*.2,i*.2+.6);g.visible=t>0;g.position.y=-2*(1-t)});
let i=1;while(i<K.length-1&&p>K[i][0])i++;const a=K[i-1],b=K[i];let t=seg(p,a[0],b[0]);t=t*t*(3-2*t);const v=(j:number)=>a[j]+(b[j]-a[j])*t,f=innerWidth<700?1.5:1;
C.position.set(v(1)*f,v(2)*f,v(3)*f);C.lookAt(v(4),v(5),v(6));R.render(S,C)}
let cur=0,goal=0;
// endless season: after reaching an end, scrolling back starts a new cycle
const main=document.querySelector<HTMLElement>('.cc main')!,root=document.documentElement;
root.style.overflowAnchor='none';
let rev=false,armed=false,prevY=scrollY;
function read(){
const y=scrollY,max=root.scrollHeight-innerHeight||1,left=rev?y:max-y,back=rev?y>prevY:y<prevY;prevY=y;
const prog=()=>cl(rev?1-y/max:y/max);
if(left<=8)armed=true;
else if(armed&&back){armed=false;rev=!rev;main.style.flexDirection=rev?'column-reverse':'column';cur=prog();
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)[cv,main].forEach(e=>e.animate([{opacity:0},{opacity:1}],600))}
goal=prog()}
function size(){const w=innerWidth,h=innerHeight,m=w<700;R.setSize(w,h,false);C.aspect=w/h;C.fov=m?50:40;C.setViewOffset(w,h,m?0:-w*.15,m?h*.14:0,w,h);read()}
addEventListener('resize',size);addEventListener('scroll',read,{passive:true});size();
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let raf=requestAnimationFrame(function loop(now:number){cur+=(goal-cur)*(calm?1:.08);draw(cur,calm?0:now);raf=requestAnimationFrame(loop)});

return()=>{cancelAnimationFrame(raf);removeEventListener('resize',size);removeEventListener('scroll',read);root.style.overflowAnchor='';R.dispose()};
  }, []);

  return (
    <div className="cc">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;800&display=swap" />
      <style>{css}</style>
      <canvas id="v" />
      <header><Link href="/" className="brand"><Image src="/cashiconnect-logo.png" alt="" width={114} height={76} priority /><span>cashiConnect</span></Link><nav aria-label="Account"><Link href="/login">Log in</Link><Link href="/register">Register</Link></nav></header>
<main>
<section><div className="c"><h1>Grow your farm with a clear project plan</h1><p>cashiConnect brings farmers, landowners and investors together to fund farming projects with a shared progress record.</p><ul><li>Build your farmer profile</li><li>Choose available land and describe your crop</li><li>Post updates and record your harvest</li></ul><Link href="/register">Create your account</Link><Link href="/login">Log in</Link></div></section>
<section><div className="c"><h2>Start with your farmer profile</h2><p>Add your farming experience, specialization and address. Your profile is reviewed by an administrator before you can create a project.</p><ul><li>One profile for each farmer account</li><li>Keep your farming details up to date</li><li>Project creation depends on profile setup</li></ul></div></section>
<section><div className="c"><h2>Choose available land</h2><p>Browse land listings and select an available plot for your farming project.</p><ul><li>Review location, soil and land details</li><li>New projects must be linked to land</li><li>Selected land is reserved when the project is created</li></ul></div></section>
<section><div className="c"><h2>Submit a crop project</h2><p>Describe the crop, explain the plan, set the funding target and add the project dates.</p><ul><li>Projects are submitted as pending</li><li>An administrator approves or rejects them</li><li>Investors can browse approved or active projects</li></ul></div></section>
<section><div className="c"><h2>Share progress as the crop grows</h2><p>Keep a project timeline with dated milestones, progress and expense updates.</p><ul><li>Record progress from 0 to 100 percent</li><li>Add a milestone and project update</li><li>Investors can follow the project timeline</li></ul></div></section>
<section><div className="c"><h2>Record the harvest</h2><p>When the crop is ready, add harvest quantity, unit, amount sold and sale price details.</p><ul><li>Keep individual harvest records</li><li>View totals in the project harvest summary</li><li>Share clear records with project participants</li></ul></div></section>
<section><div className="c"><h2>Track funding and returns</h2><p>Investments and payments follow review steps. Payment is only confirmed after an administrator marks it successful.</p><ul><li>See project funding progress</li><li>Returns are distributed by an administrator</li><li>Investment returns are not guaranteed</li></ul><Link href="/register">Join cashiConnect</Link><Link href="/login">Log in</Link></div></section>
</main>
    </div>
  );
}
