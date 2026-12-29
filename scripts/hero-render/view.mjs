/** The isometric view, and the light, that all of the devices' styles share. */

/** Where each device stands in its picture, and how large. */
export const place = {
  camera: 'vec3 at(vec3 p){ return p/.92+vec3(0.,-3.,0.); }',
  knob: 'vec3 at(vec3 p){ return p/1.02; }',
  computer: 'vec3 at(vec3 p){ return p/.86; }',
};
export const size = { camera: 0.92, knob: 1.02, computer: 0.86 };

export const VIEW = `
void camera(vec2 s, out vec3 ro, out vec3 rd){
  vec3 r=vec3(1,-1,0)/sqrt(2.), u=vec3(-1,-1,2)/sqrt(6.), f=vec3(1,1,1)/sqrt(3.);
  ro=r*s.x-u*s.y+f*700.; rd=-f;
}
vec2 turnCentre(vec3 p){ return p.xy; }
vec3 ringPoint(){ return vec3(0,0,900); }
vec3 onGround(vec3 ro, vec3 rd){ return ro+rd*(-ro.z/rd.z); }
`;
export const LIGHT = `
#define STEP .85
const float GLOSS=.0;
const vec3 KEY_DIR=vec3(-.35,.75,1.15); const float KEY_SPREAD=.16; const vec3 KEY_COLOR=vec3(1.25,1.22,1.18);
const float CATCH_KEY=.55; const vec3 SHADOW=vec3(.0010,.0030,.0125); const float CATCH_STRENGTH=.42; const float SKY_REACH=45.;
`;
