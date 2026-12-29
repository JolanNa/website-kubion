/**
 * Fluted (reeded) glass with a soft light behind it, drawn live with WebGL:
 * vertical ribs that each bend what lies behind them. The card is plain Marine
 * on the left and fades into grainy glass towards the right; on narrow cards,
 * towards the bottom.
 *
 * The ribs never move. Only the light behind them does: it drifts slowly by
 * itself and gathers a little around the pointer. Runs only while on screen;
 * with reduced motion it draws a single picture. Without WebGL the card simply
 * is Marine.
 */
const VERTEX = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

const FRAGMENT = `
precision highp float;
uniform vec2 uSize, uPointer;          /* CSS pixels */
uniform float uDpr, uTime, uNear;      /* uNear: 0 to 1, how present the pointer is */
uniform vec3 uMarine, uHellblau, uWeiss;

float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }

/* On narrow cards the copy fills the width, so the glass comes from below instead. */
float narrow(){ return 1. - smoothstep(700., 1000., uSize.x); }

/* Where the glass begins (0) and where it is fully there (1). */
float presence(vec2 q){
  float across = mix(q.x + (q.y - .5) * .10, q.y * 1.12 + q.x * .10 - .30, narrow());
  return smoothstep(FROM, TO, across);
}

/* The light behind the glass, from 0 (Marine) to about 1.5 (nearly white). */
float light(vec2 p){
  vec2 q = p / uSize;
  float a = uTime * .23, b = uTime * .17, t;
  t = mix(q.x * .78 + q.y * .62, q.y * .95 + q.x * .42, narrow()) + .05 * sin(q.y * 3.2 + a) + .04 * sin(q.x * 4.1 - b);
  /* Light gathers around the pointer, and leans towards it as a whole. */
  vec2 off = (p - uPointer) / vec2(300., 380.);
  t += uNear * (GATHER * exp(-dot(off, off)) + LEAN * (uPointer.x / uSize.x - .5));
  return t;
}

vec3 tint(float t){
  vec3 c = mix(uMarine, mix(uMarine, uHellblau, .34), smoothstep(.66, .98, t));
  c = mix(c, mix(uMarine, uHellblau, .84), smoothstep(.98, 1.22, t));
  return mix(c, mix(uHellblau, uWeiss, WHITE), smoothstep(1.18, 1.46, t));
}

void main(){
  vec2 p = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr;
  float there = presence(p / uSize);

  /* Counted from the right edge, so no rib is cut off there. */
  float rib = clamp(uSize.x / COUNT, RIBMIN, 90.);
  float left = uSize.x - (floor((uSize.x - p.x) / rib) + 1.) * rib;
  float u = clamp((p.x - left) / rib, 0., 1.), s = 1. - u, px = 1. / rib;

  /* Towards its left edge a rib looks ever further into the light. */
  vec3 c = tint(light(vec2(left + rib * (.5 + .7 * s + REACH * pow(s, 6.)), p.y)));
  c *= 1. - .16 * smoothstep(.72, 1., u);
  c = mix(c, uHellblau, .10 * smoothstep(.30, 0., u) * smoothstep(0., px * 1.5, u));
  c *= 1. - .22 * smoothstep(px * 1.6, 0., min(u, s));

  c = mix(uMarine, c, there);

  /* Film grain: strongest in the half-tones, none on plain Marine. */
  float g = hash(gl_FragCoord.xy) + hash(gl_FragCoord.xy + 71.7) - 1.;
  float bright = dot(c, vec3(.3, .5, .2));
  c += g * (.006 + GRAIN * there * (.45 + .75 * smoothstep(.12, .45, bright)));
  gl_FragColor = vec4(c, 1.);
}`;

/**
 * FROM, TO: where the glass begins and is fully there, as parts of the width.
 * COUNT, RIBMIN: ribs across the card, and their least width in pixels. REACH:
 * how far a rib's edge looks into the light. GATHER, LEAN: how much the light
 * answers the pointer, around it and as a whole. WHITE: how white the brightest
 * light gets. GRAIN: strength of the film grain.
 */
const SETTINGS = { FROM: '.24', TO: '.74', COUNT: '26.', RIBMIN: '21.', REACH: '3.8', GATHER: '.11', LEAN: '.06', WHITE: '.60', GRAIN: '.085' };

/** Any CSS colour as three numbers from 0 to 1. */
function rgb(name: string): [number, number, number] {
  const ctx = document.createElement('canvas').getContext('2d')!;
  ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`).trim();
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255];
}

export function mountGlass(canvas: HTMLCanvasElement, card: HTMLElement) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false });
  if (!gl) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const program = gl.createProgram()!;
  const defines = Object.entries(SETTINGS).map(([key, value]) => `#define ${key} ${value}\n`).join('');
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, defines + FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return console.error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  const at = (name: string) => gl.getUniformLocation(program, name);
  const place = { size: at('uSize'), pointer: at('uPointer'), near: at('uNear'), dpr: at('uDpr'), time: at('uTime') };
  for (const [uniform, colour] of [['uMarine', 'marine'], ['uHellblau', 'hellblau'], ['uWeiss', 'weiss']]) {
    gl.uniform3f(at(uniform), ...rgb(colour));
  }

  let width = 0;
  let height = 0;
  let dpr = 1;
  let time = 6;
  let last = 0;
  let frame = 0;
  /** The pointer, and a slower copy of it that the glass follows. */
  const aim = { x: 0, y: 0, near: 0 };
  const lean = { x: 0, y: 0, near: 0 };

  const paint = () => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(place.size, width, height);
    gl.uniform2f(place.pointer, lean.x, lean.y);
    gl.uniform1f(place.near, lean.near);
    gl.uniform1f(place.dpr, dpr);
    gl.uniform1f(place.time, time);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const tick = (now: number) => {
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0);
    last = now;
    time += dt;
    const follow = 1 - Math.exp(-dt * 2.4);
    lean.x += (aim.x - lean.x) * follow;
    lean.y += (aim.y - lean.y) * follow;
    lean.near += (aim.near - lean.near) * (1 - Math.exp(-dt * 1.4));
    paint();
    frame = requestAnimationFrame(tick);
  };

  new ResizeObserver(() => {
    width = card.clientWidth;
    height = card.clientHeight;
    dpr = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    paint();
    canvas.dataset.ready = '';
  }).observe(card);
  if (still) return;

  new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    last = 0;
    if (entry.isIntersecting) frame = requestAnimationFrame(tick);
  }).observe(card);
  card.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    const box = card.getBoundingClientRect();
    aim.x = event.clientX - box.left;
    aim.y = event.clientY - box.top;
    aim.near = 1;
    // Coming in, the effect fades up where the pointer is instead of sliding there.
    if (lean.near < 0.02) Object.assign(lean, { x: aim.x, y: aim.y });
  });
  card.addEventListener('pointerleave', () => (aim.near = 0));
}
