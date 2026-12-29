/**
 * The three services' devices, each drawn in several artistic styles. All stand
 * in the same isometric view; only the way of drawing changes.
 */
import { PARTS } from './devices.mjs';
import { ALUMINIUM } from './aluminium.mjs';
import { LIGHT, place, size, VIEW } from './view.mjs';

const plainMap = (d) => `
Hit map(vec3 p,int mask){
  Hit h=Hit(1e5,-1);
  if((mask&1)!=0) add(h,p.z,0);
  if((mask&2)!=0){ Hit o=Hit(1e5,-1); ${d}(o,at(p)); add(h,o.d*float(${size[d]}),o.m); }
  return h;
}`;

/** What the drawn styles share: brand colours and one hard light. */
const DRAWN = `
vec3 rgb(int c){ vec3 s=vec3(float((c>>16)&255),float((c>>8)&255),float(c&255))/255.; return mix(s/12.92,pow((s+.055)/1.055,vec3(2.4)),step(.04045,s)); }
const int MARINE=0x0a265f, ORANGE=0xff6a00, PALE=0xbacbed;
const vec3 SUN=normalize(vec3(-.35,.75,1.15));
float occlusion(vec3 p, vec3 n){ float o=0.; for(int i=1;i<=6;i++){ float d=float(i*i)*.55; o+=max(0.,d-map(p+n*d,uAll).d)/d; } return clamp(1.-o/6.,0.,1.); }
float sun(vec3 p, vec3 n){ float l=max(0.,dot(n,SUN)); return l>0.&&blocked(p+n*.15,SUN,uAll,400.)?0.:l; }
struct Seen { bool hit; float t; int m; vec3 n; };
Seen see(vec3 ro, vec3 rd){ Seen s; s.hit=march(ro,rd,uSee,2000.,s.t,s.m); s.n=s.hit?normalAt(ro+rd*s.t,uSee):vec3(0); return s; }
float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
`;

/** Printed in a few flat tones, without a single gradient. */
const FLAT = `
vec4 look(vec3 ro, vec3 rd, vec2 s){
  Seen c=see(ro,rd);
  if(!c.hit){ vec3 g=onGround(ro,rd); return blocked(g+vec3(0,0,.1),SUN,uOcc,400.)?vec4(rgb(MARINE),1.)*.24:vec4(0); }
  vec3 p=ro+rd*c.t; float l=sun(p,c.n);
  int k=l>.70?0:l>.34?1:l>.02?2:3; if(l<=.02&&c.n.z>.7) k=2;
  int q=0;
  if(c.m==4) q=k<2?ORANGE:0xd95200;
  else if(c.m==2||c.m==7||c.m==3) q=c.m==7?(k<2?0x4d74d6:0x2a4ea8):k==0?0x35528f:k==1?0x1c3a78:k==2?0x122f6b:0x081d4a;
  else if(c.m==5||c.m==6) q=k==0?0xffffff:k==1?0xe4ebf8:k==2?0xa6b9e0:0x6f8ac2;
  else q=k==0?0xeaf0fb:k==1?PALE:k==2?0x7c96cd:0x4a67a8;
  return vec4(rgb(q),1.);
}`;

/** Sprayed: soft tones broken up into grain, like the glass behind it. */
const GRAIN = `
vec4 look(vec3 ro, vec3 rd, vec2 s){
  Seen c=see(ro,rd); float r=hash(floor(s*1.45)+uFaulty*17.);
  if(!c.hit){ vec3 g=onGround(ro,rd); float b=0.; for(int i=0;i<3;i++) if(blocked(g+vec3(0,0,.1),coneDir(SUN,.3),uOcc,300.)) b+=1./3.;
    return vec4(rgb(MARINE),1.)*b*(r<.42?.75:.06); }
  vec3 p=ro+rd*c.t, q=at(p); float l=0.; for(int i=0;i<3;i++){ vec3 d=coneDir(SUN,.3); float k=max(0.,dot(c.n,d)); if(k>0.&&!blocked(p+c.n*.15,d,uAll,400.)) l+=k/3.; }
  float o=occlusion(p,c.n);
  float tone=.05+.86*l+.16*o+.10*c.n.z; tone*=mix(.35,1.,o); tone-=.26*(1.-smoothstep(0.,60.,q.z))*(1.-c.n.z);
  vec3 dark=rgb(MARINE), light=rgb(0xf4f7fd);
  if(c.m==2) { tone*=.42; dark=rgb(0x05163c); light=rgb(0x9db4e6); }
  if(c.m==7) { tone=.25+.6*l; light=rgb(0x7ea0f0); }
  if(c.m==4) { dark=rgb(0xe04e00); light=rgb(0xff9a3d); }
  if(c.m==5||c.m==6) tone+=.1;
  tone=smoothstep(-.02,1.,tone);
  return vec4(mix(dark,light,mix(tone,step(r,tone),c.m==2?.34:.6)),1.);
}`;

const drawn = (look) => (d) => ({
  scene: `${LIGHT}${VIEW}int groupOf(int m){ return m==0?1:2; }
vec3 env(vec3 d){ return vec3(1); }
Mat material(int m, vec3 p){ return Mat(vec3(.8),.8,0.,vec3(0),0.); }
${PARTS}${place[d]}${plainMap(d)}`,
  look: `${DRAWN}${look}`,
  raw: true,
});

export const STYLES = { flaechen: drawn(FLAT), koernung: drawn(GRAIN), ...ALUMINIUM };
