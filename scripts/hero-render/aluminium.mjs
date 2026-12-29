/**
 * The three services' devices in matt aluminium: as detailed
 * devices (on the homepage) and reduced to simple shapes. Same isometric view
 * as the drawn styles.
 */
import { PARTS } from './devices.mjs';
import { LIGHT, place, size, VIEW } from './view.mjs';

/** 1 housing, 2 black, 4 orange, 5 bright metal, 6 turned metal, 7 lens coating */
const MATERIALS = `
float n3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float r=0.; for(int k=0;k<8;k++){ vec3 o=vec3(k&1,(k>>1)&1,(k>>2)&1); vec3 q=fract((i+o)*.1031); q+=dot(q,q.yzx+33.33); vec3 w=mix(1.-f,f,o); r+=fract((q.x+q.y)*q.z)*w.x*w.y*w.z; } return r; }
Mat basic(int m, vec3 p){
  Mat k=Mat(vec3(.54,.56,.60),.47,1.,vec3(0),0.);
  if(m==0) k=Mat(vec3(.40,.42,.47),.8,0.,vec3(0),0.);
  if(m==2) k=Mat(vec3(.022,.026,.038),.62,0.,vec3(0),0.);
  if(m==4) k=Mat(vec3(1.,.165,.0),.5,0.,vec3(0),0.);
  if(m==5) k=Mat(vec3(.64,.66,.70),.34,1.,vec3(0),0.);
  if(m==6) k=Mat(vec3(.56,.58,.62),.30,1.,vec3(0),.16);
  if(m==7) k=Mat(vec3(.03,.07,.30),.12,1.,vec3(0),0.);
  return k;
}
`;

/** Soft lights from three sides: satin metal shows its form, not mirror images. */
const STUDIO = `
vec3 env(vec3 d){
  vec3 c=mix(vec3(.26,.29,.37),vec3(.40,.44,.54),smoothstep(-.3,.6,d.z));
  c+=vec3(1.25,1.25,1.28)*soft(d,vec3(-.45,-.75,.62),.15,.75);
  c+=vec3(1.15,1.2,1.3)*soft(d,vec3(-.5,1.,.35),.12,.6); c+=vec3(.7,.78,.95)*soft(d,vec3(1.,-.5,.35),.1,.45);
  return c;
}`;

/** As little as possible: closed bodies, one detail each. */
const PLAIN = `
void plainCamera(inout Hit h, vec3 p){
  vec3 q=vec3(p.x,p.z-32.,p.y); float R=length(q.xy);
  float b=rbox(p-vec3(0.,-32.,32.),vec3(31.,36.,31.),2.2); b=smax(b,-(max(abs(p.y+8.)-.55,-rbox(p-vec3(0.,-32.,32.),vec3(29.8,60.,29.8),2.))),.2); add(h,b,1);
  float l=cyl(q,25.,2.,38.,1.4); l=smax(l,-(R-19.5+max(0.,36.-q.z)*.35),.5); add(h,l,2);
  float r=cyl(q,25.7,29.,38.6,1.); add(h,max(r,22.4-R),1);
  add(h,max(length(q-vec3(0.,0.,-2.))-31.,R-17.),7);
  add(h,cyl(p-vec3(17.,-54.,62.6),2.6,0.,.9,.3),4);
}
void plainKnob(inout Hit h, vec3 p){
  float R=length(p.xy); add(h,cyl(p,45.,0.,5.,.6),2);
  float a=atan(p.y,p.x), k=cyl(p,49.+.5*smoothstep(-.4,.4,cos(a*96.))*smoothstep(7.,8.,p.z)*smoothstep(21.,20.,p.z),4.,36.,1.6);
  k=smax(k,-max(abs(p.z-23.5)-.6,47.5-R),.2); k=smax(k,-cyl(p,42.,34.6,60.,.3),.3); add(h,k,R<41.8&&p.z>30.?6:1);
  vec2 e=rot(p.xy,-2.42); add(h,rbox(vec3(e.x-31.,e.y,p.z-34.8),vec3(8.,1.5,.6),.3),4);
}
void plainComputer(inout Hit h, vec3 p){
  add(h,rbox(p-vec3(0.,0.,3.),vec3(60.,40.,3.),.6),2);
  float b=rbox(p-vec3(0.,0.,23.),vec3(66.,45.,18.),2.2);
  float x=p.x-10.-clamp(floor((p.x-10.)/8.+.5),-6.,5.)*8.; b=smax(b,-max(rbox(vec3(x,p.y,p.z-40.),vec3(1.5,33.,6.),1.4),-1e3),.5); add(h,b,1);
  vec3 f=vec3(p.x,p.z-22.,p.y-45.); vec3 s=f-vec3(26.,0.,0.); s.x-=clamp(floor(s.x/18.+.5),-1.,1.)*18.; add(h,rbox(s,vec3(6.4,4.8,.35),.8),2);
  add(h,cyl(f-vec3(-46.,0.,0.),2.8,-1.,.9,.3),4);
}`;

/** Fine marks along the device's long side. */
const BRUSHED = 'k.c*=.80+.36*(.6*n3(p*vec3(.05,1.7,1.7))+.4*n3(p*vec3(.09,3.5,3.5)));';

/** `draw`: the function that models each device; `material`: GLSL that changes `k` for material `m` at `p`. */
const aluminium = ({ parts = '', draw = {}, material = '' }) => (d) => ({
  scene: `${LIGHT}${VIEW}
int groupOf(int m){ return m==0?1:2; }
${STUDIO}${PARTS}${parts}${MATERIALS}${place[d]}
Hit map(vec3 w,int mask){
  Hit h=Hit(1e5,-1); if((mask&1)!=0) add(h,w.z,0);
  if((mask&2)!=0){ Hit o=Hit(1e5,-1); ${draw[d] ?? d}(o,at(w)); add(h,o.d*float(${size[d]}),o.m); }
  return h;
}
Mat material(int m, vec3 w){ vec3 p=at(w); Mat k=basic(m,p); ${material} return k; }`,
});

export const ALUMINIUM = {
  matt: aluminium({}),
  schlicht: aluminium({
    parts: PLAIN,
    draw: { camera: 'plainCamera', knob: 'plainKnob', computer: 'plainComputer' },
    material: `if(m==1) ${BRUSHED}`,
  }),
};
