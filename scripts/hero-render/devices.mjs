/**
 * Devices for the three services, photographed like products: aluminium and
 * black, on the page's white. Units are about millimetres; z is up, and a
 * device's front looks along +y.
 */

/** Building blocks. Every one adds itself to the hit `h`, standing on z = 0. */
export const PARTS = `
vec2 rot(vec2 v, float a){ float c=cos(a), s=sin(a); return vec2(c*v.x-s*v.y,s*v.x+c*v.y); }
float cap(vec3 p, vec3 a, vec3 b, float r){ vec3 q=p-a, d=b-a; return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-r; }

/* A compact machine-vision camera with its lens. */
void camera(inout Hit h, vec3 p){
  float far=rbox(p-vec3(0.,-3.,31.),vec3(33.,72.,33.),1.); if(far>14.){ add(h,far,1); return; }
  vec3 q=vec3(p.x,p.z-31.,p.y);                       /* z of q runs along the lens */
  float body=rbox(p-vec3(0.,-34.,31.),vec3(30.,37.,31.),1.8);
  float g=abs(mod(p.y+66.,7.)-3.5)-1.1; g=max(g,abs(p.y+42.)-20.);
  body=smax(body,-max(g,-rbox(p-vec3(0.,-34.,31.),vec3(28.,60.,29.),1.)),.5);
  vec2 c=vec2(abs(q.x)-24.5,abs(q.y)-25.5);
  body=smax(body,-max(length(c)-2.7,-(q.z-2.)),.3);
  add(h,body,1);
  add(h,max(length(c)-2.1,abs(q.z-1.2)-.7),5);
  add(h,cyl(q,24.,2.,9.,.6),5);
  float a=atan(q.y,q.x);
  float lens=cyl(q,27.,9.,25.,.8);
  lens=min(lens,cyl(q,29.4+.55*smoothstep(-.3,.3,cos(a*52.)),26.,43.,.8));
  lens=min(lens,cyl(q,26.,40.,49.,.6));
  lens=min(lens,cyl(q,29.4,51.5,64.,1.));
  lens=smax(lens,-cyl(q,25.6,58.,90.,.4),.5);
  lens=smax(lens,-(length(q.xy)-20.+max(0.,59.-q.z)*.30+max(0.,-(q.z-44.))*9.),.4);
  add(h,lens,2);
  add(h,max(cyl(q,27.4,49.,51.4,.3),24.-length(q.xy)),4);
  add(h,max(length(q-vec3(0.,0.,14.))-37.,length(q.xy)-19.),7);
}

/* A control knob on its scale. */
void knob(inout Hit h, vec3 p){
  float R=length(p.xy), a=atan(p.y,p.x);
  add(h,cyl(p,54.,0.,9.,1.2),1);
  float s=2.*PI/60., i=floor(a/s+.5), b=a-i*s; bool five=abs(mod(i,5.))<.1;
  add(h,rbox(vec3(R*cos(b)-(five?46.:47.8),R*sin(b),p.z-9.),vec3(five?4.:2.2,.55,.35),.2),5);
  add(h,cyl(p,38.5,9.,12.5,.5),2);
  float side=36.+.6*smoothstep(-.4,.4,cos(a*72.))*smoothstep(15.,16.,p.z)*smoothstep(43.,42.,p.z);
  float k=cyl(p,side,12.5,48.,1.6);
  k=smax(k,-(abs(R-31.5)-.5+max(0.,46.6-p.z)*4.),.3);
  add(h,k,R<31.5&&p.z>44.?6:1);
  vec2 e=rot(p.xy,-2.42);
  add(h,rbox(vec3(e.x-22.,e.y,p.z-48.),vec3(7.5,1.25,.5),.3),4);
}

/* A fanless edge computer: ribs on top, sockets in front. */
void computer(inout Hit h, vec3 p){
  float far=rbox(p-vec3(0.,0.,30.),vec3(71.,46.,31.),1.); if(far>14.){ add(h,far,1); return; }
  add(h,rbox(p-vec3(0.,0.,21.),vec3(68.,40.,20.),1.6),1);
  float x=p.x-clamp(floor(p.x/8.6+.5),-7.,7.)*8.6;
  add(h,rbox(vec3(x,p.y,p.z-48.),vec3(1.7,38.,10.),.9),1);
  vec3 f=vec3(p.x,p.z,p.y-40.);
  add(h,rbox(f-vec3(0.,21.,0.),vec3(62.,14.,1.),.6),2);
  vec3 s=f-vec3(4.+clamp(floor((f.x-4.)/19.+.5),0.,2.)*19.,20.,1.);
  add(h,max(rbox(s,vec3(7.6,6.4,1.2),.5),-rbox(s,vec3(6.3,5.1,6.),.3)),5);
  vec3 u=f-vec3(-32.+clamp(floor((f.x+32.)/12.+.5),0.,1.)*12.,20.,1.);
  add(h,max(rbox(u,vec3(3.2,7.,1.2),.5),-rbox(u,vec3(2.1,5.9,6.),.3)),5);
  add(h,cyl(f-vec3(-50.,20.,0.),4.4,0.,2.6,.5),5);
  add(h,cyl(f-vec3(-50.,20.,0.),2.4,2.,3.1,.3),4);
}
`;

/** `turn`: where the viewer stands around the scene, `rise`: how far above it, in radians. */
const photo = (map, { turn = -0.62, rise = 0.3 } = {}) => `
#define STEP .85
const float GLOSS=.0;
const vec3 KEY_DIR=vec3(.55,.35,1.15); const float KEY_SPREAD=.22; const vec3 KEY_COLOR=vec3(.80,.79,.77);
const float CATCH_KEY=.5; const vec3 SHADOW=vec3(.0010,.0030,.0125); const float CATCH_STRENGTH=.5; const float SKY_REACH=45.;
void camera(vec2 s, out vec3 ro, out vec3 rd){
  float a=float(${turn}), e=float(${rise});
  vec3 f=vec3(sin(a)*cos(e),cos(a)*cos(e),sin(e)), r=normalize(cross(vec3(0,0,1),f)), u=cross(f,r);
  ro=r*s.x-u*s.y+f*900.; rd=-f;
}
vec3 env(vec3 d){
  vec3 base=mix(vec3(.40,.44,.53),vec3(.05,.07,.13),smoothstep(-.25,.12,d.z));
  base+=vec3(1.,1.,1.02)*2.6*smoothstep(.62,.72,d.z)*smoothstep(.99,.93,d.z);        /* overhead softbox */
  float side=atan(d.x,d.y);
  base+=vec3(.95,.98,1.05)*1.6*smoothstep(.30,.20,abs(side+1.75))*smoothstep(-.1,.05,d.z)*smoothstep(.85,.6,d.z);
  base+=vec3(.80,.88,1.)*1.1*smoothstep(.34,.18,abs(side-1.1))*smoothstep(-.1,.05,d.z)*smoothstep(.8,.55,d.z);
  base+=vec3(.55,.66,.95)*.35*smoothstep(.9,.0,abs(side))*smoothstep(-.05,.2,d.z);
  return base;
}
int groupOf(int m){ return m==0?1:2; }
vec2 turnCentre(vec3 p){ return p.xy; }
vec3 ringPoint(){ return vec3(0,0,900); }
${PARTS}
Hit map(vec3 p,int mask){
  Hit h=Hit(1e5,-1);
  if((mask&1)!=0) add(h,p.z,0);
  if((mask&2)!=0){ ${map} }
  return h;
}
/* 1 housing, 2 black, 4 orange, 5 bright metal, 6 turned metal, 7 lens coating */
Mat material(int m, vec3 p){
  Mat k=Mat(vec3(.56,.59,.64),.35,1.,vec3(0),0.);
  if(m==0) k=Mat(vec3(.80,.83,.88),.8,0.,vec3(0),0.);
  if(m==2) k=Mat(vec3(.024,.034,.066),.4,0.,vec3(0),0.);
  if(m==4) k=Mat(vec3(1.,.165,.0),.34,0.,vec3(0),0.);
  if(m==5) k=Mat(vec3(.50,.53,.59),.27,1.,vec3(0),0.);
  if(m==6) k=Mat(vec3(.62,.65,.70),.20,1.,vec3(0),.12);
  if(m==7) k=Mat(vec3(.022,.05,.22),.10,1.,vec3(0),0.);
  return k;
}`;

export const DEVICES = {
  camera: photo('camera(h,p);'),
  knob: photo('knob(h,p);', { turn: -0.5, rise: 0.5 }),
  computer: photo('computer(h,p);', { turn: -0.5, rise: 0.36 }),
};
