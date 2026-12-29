/**
 * The scenes of the homepage hero, as GLSL distance fields. Units are those of
 * src/lib/iso.ts; the belt's surface is z = 0.
 */
const LIGHT = `
const vec3 KEY_DIR=vec3(-.35,.5,1.05); const float KEY_SPREAD=.13; const vec3 KEY_COLOR=vec3(.74,.73,.71);
const float CATCH_KEY=.6; const vec3 SHADOW=vec3(.0010,.0030,.0125); const float CATCH_STRENGTH=.86; const float SKY_REACH=230.;
`;
const ENV = `
vec3 env(vec3 d){
  vec3 base=mix(vec3(.03,.06,.17),vec3(.17,.23,.40),smoothstep(-.3,1.,d.z));
  base+=vec3(1.,1.,1.02)*1.25*soft(d,vec3(-1.,-.75,1.0),.12,.66);
  base+=vec3(.75,.86,1.)*.9*soft(d,vec3(-1.,1.3,.45),.15,.6);
  base+=vec3(1.,.95,.9)*.55*soft(d,vec3(1.3,-.6,.5),.1,.4);
  return base;
}`;

/** A turned flange, six bolt holes on a circle. A faulty one has only five. */
export const FLANGE = { radius: 47, bolt: 34.5, hole: 5.4, height: 21, base: 11 };
const FLANGE_SDF = `
float flange(vec3 p, float faulty){
  float R=length(p.xy);
  float d=cyl(p,47.,0.,11.,1.3);
  d=smin(d,cyl(p,20.,2.,21.,1.2),3.5);
  float bore=R-11.5; bore=min(bore,(R-11.5-max(0.,p.z-18.2))*.707);
  d=smax(d,-bore,.5);
  d=smax(d,-max(abs(R-26.)-.8,9.9-p.z),.4);
  float a=atan(p.y,p.x)-.2618, s=PI/3., i=floor(a/s+.5); a-=i*s;
  if(!(faulty>.5 && abs(mod(i,6.)-1.)<.1)){
    vec2 q=vec2(cos(a),sin(a))*R-vec2(34.5,0); float h=length(q); d=smax(d,-min(h-5.4,(h-5.4-max(0.,p.z-9.6))*.707),.35);
  }
  return d;
}`;

export const LINE = `
#define STEP .92
const float GLOSS=.0;
${LIGHT}${ENV}${FLANGE_SDF}
/* groups: 1 ground, 2 line, 4 camera post, 8 camera head, 16 part */
const float CELL=-300.;
int groupOf(int m){ if(m==0) return 1; if(m<20) return 2; if(m<30) return 4; if(m<40) return 8; return 16; }
vec2 turnCentre(vec3 p){ return p.xy; }
vec3 ringPoint(){ float f=2.*PI*rnd(); return vec3(36.*cos(f),36.*sin(f),117.); }
float beam(vec3 q){ /* cross-section: rails either side of a recessed belt */
  float d=rbox2(q.xz-vec2(0.,-15.),vec2(82.,19.),6.);
  d=smax(d,-rbox2(q.xz-vec2(0.,12.),vec2(68.,20.),1.5),1.2);
  d=smax(d,-rbox2(vec2(abs(q.x)-82.,q.z+17.),vec2(1.6,2.2),.8),.6);
  return d;
}
Hit map(vec3 p,int mask){
  Hit h=Hit(1e5,-1);
  if((mask&1)!=0) add(h,p.z+112.,0);
  if((mask&2)!=0){
    float side=beam(p);
    float gate=rbox(p-vec3(82.,CELL,12.),vec3(30.,68.,20.),1.5);
    vec3 c=vec3(p.y-CELL,p.x,p.z);
    float cross=max(beam(c),70.-p.x);
    float body=smax(side,-gate,1.2);
    body=min(body,cross);
    add(h,body,2);
    float beltM=max(rbox2(p.xz-vec2(0.,-3.),vec2(67.4,3.),.6), 73.-abs(p.y-CELL));
    float beltC=max(rbox2(c.xz-vec2(0.,-3.),vec2(67.4,3.),.6), 74.5-p.x);
    add(h,min(beltM,beltC),3);
    /* transfer cell: a field of small driven balls */
    vec3 e=p-vec3(3.,CELL,0.);
    float bed=rbox(e-vec3(0.,0.,-5.5),vec3(69.,69.,3.),1.); add(h,bed,4);
    if(bed<24.){ vec2 g=e.xy/18.4; vec2 id=clamp(floor(g+.5),-3.,3.); vec3 o=vec3(e.xy-id*18.4,e.z+5.6); add(h,length(o)-5.6,5); }
    /* legs */
    float ly=p.y-20.; float li=clamp(floor(ly/340.+.5),-4.,3.); vec3 q=vec3(p.x,ly-li*340.,p.z);
    float leg=rbox(q-vec3(0.,0.,-72.),vec3(46.,8.,42.),4.); leg=smin(leg,rbox(q-vec3(0.,0.,-110.),vec3(60.,20.,3.),2.),6.);
    add(h,leg,6);
    vec3 q2=vec3(c.x,p.x-330.,p.z); q2.y-=clamp(floor(q2.y/340.+.5),0.,2.)*340.;
    leg=rbox(q2-vec3(0.,0.,-72.),vec3(46.,8.,42.),4.); leg=smin(leg,rbox(q2-vec3(0.,0.,-110.),vec3(60.,20.,3.),2.),6.);
    add(h,leg,6);
  }
  if((mask&12)!=0){
    float post=rbox(p-vec3(-122.,0.,40.),vec3(17.,30.,152.),9.);
    float arm=rbox(p-vec3(-61.,0.,178.),vec3(78.,30.,14.),9.);
    float headD=cyl(p,49.,122.,192.,7.);
    float shell=smin(arm,headD,16.);
    /* one body, cut in two at the edge of the belt so parts can pass in between */
    if((mask&4)!=0){ add(h,smin(post,arm,26.)+max(0.,p.x+92.)*2.,20); add(h,rbox(p-vec3(-122.,0.,-108.),vec3(30.,44.,4.),2.5),21); }
    if((mask&8)!=0){
      float all=smin(post,shell,26.); float cut=max(all,-(p.x+92.));
      cut=smax(cut,-max(abs(length(p.xy)-49.)-1.4,abs(p.z-141.)-2.6),.5);
      add(h,cut,30);
      add(h,cyl(p,48.2,138.6,143.4,.4),31);
      add(h,max(abs(length(p.xy)-36.)-5.,abs(p.z-121.)-1.5),31);
      add(h,cyl(p,17.,106.,126.,2.),32);
      add(h,cyl(p-vec3(-74.,0.,0.),4.6,186.,194.,1.),33);
    }
  }
  if((mask&16)!=0) add(h,flange(p,uFaulty),40);
  return h;
}
Mat material(int m, vec3 p){
  Mat k=Mat(vec3(.80,.84,.92),.42,0.,vec3(0),0.);
  if(m==0) k=Mat(vec3(.005,.020,.115),.6,0.,vec3(0),0.);
  if(m==3) k=Mat(vec3(.022,.052,.17),.62,0.,vec3(0),0.);
  if(m==4) k=Mat(vec3(.022,.052,.17),.62,0.,vec3(0),0.);
  if(m==5) k=Mat(vec3(.74,.80,.92),.25,0.,vec3(0),0.);
  if(m==6||m==21) k=Mat(vec3(.20,.29,.52),.5,0.,vec3(0),0.);
  if(m==31) k=Mat(vec3(1.),.5,0.,vec3(1.5,1.6,1.7),0.);
  if(m==32) k=Mat(vec3(.01,.015,.03),.12,0.,vec3(0),0.);
  if(m==33) k=Mat(vec3(1.,.15,0.),.3,0.,vec3(1.6,.36,.0),0.);
  if(m==34) k=Mat(vec3(.03,.06,.18),.4,0.,vec3(0),0.);
  if(m==40) k=Mat(vec3(.80,.835,.90),.26,1.,vec3(0),.16);
  return k;
}`;

/** For the stills: a narrow strip light, which draws a sheen across turned faces. */
const STUDIO = `
vec3 env(vec3 d){
  vec3 base=mix(vec3(.04,.08,.22),vec3(.13,.19,.36),smoothstep(-.4,1.,d.z));
  vec3 c=normalize(vec3(-1.,-1.,1.)), a=normalize(vec3(1.,-1.,0.)), b=cross(c,a);
  vec3 q=vec3(dot(d,a),dot(d,b),dot(d,c));
  base+=vec3(1.,1.02,1.06)*2.5*smoothstep(.17,.03,abs(q.x-.04))*smoothstep(.9,.3,abs(q.y))*step(0.,q.z);
  base+=vec3(.7,.84,1.)*1.1*smoothstep(.16,.02,abs(q.x+.52))*smoothstep(.8,.2,abs(q.y))*step(0.,q.z);
  base+=vec3(.75,.86,1.)*.8*soft(d,vec3(-1.,1.3,.35),.1,.55);
  base+=vec3(1.,.95,.9)*.7*soft(d,vec3(1.4,-.8,.4),.1,.4);
  return base;
}`;

/** Flanges laid out in rows, one of them in brand orange. */
export const ROWS = `
#define STEP .92
const float GLOSS=.0;
${LIGHT}${STUDIO}${FLANGE_SDF}
const float PITCH=146.;
int groupOf(int m){ return m==0?1:2; }
vec2 cellOf(vec3 p){ vec2 id=floor(p.xy/PITCH+.5); id.x=max(id.x,0.); return id; }
vec2 turnCentre(vec3 p){ return p.xy-cellOf(p)*PITCH; }
vec3 ringPoint(){ return vec3(0,0,900); }
Hit map(vec3 p,int mask){
  Hit h=Hit(1e5,-1);
  if((mask&1)!=0) add(h,p.z,0);
  if((mask&2)!=0){
    vec2 id=cellOf(p); vec3 q=vec3(p.xy-id*PITCH,p.z);
    float d= p.z>40. ? p.z-24. : flange(q,0.);
    vec2 e=PITCH*.5-abs(q.xy); d=min(d,max(min(e.x,e.y),0.)+14.);   /* never step past a neighbour */
    add(h,d,(id.x==2.&&id.y==-1.)?41:40);
  }
  return h;
}
Mat material(int m, vec3 p){
  Mat k=Mat(vec3(.80,.835,.90),.26,1.,vec3(0),.5);
  if(m==0) k=Mat(vec3(.10,.17,.42),.6,0.,vec3(0),0.);
  if(m==41) k=Mat(vec3(1.,.165,.0),.34,0.,vec3(0),.05);
  return k;
}`;
