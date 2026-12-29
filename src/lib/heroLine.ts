/**
 * How the parts of HeroLinie.astro move: along the belt, under the camera, and
 * for the faulty ones off to the side. The artwork is rendered in advance
 * (scripts/hero-render); this file only places it, in the scene's own units.
 *
 * The belt runs along y towards the upper right, its surface at z = 0. The
 * camera looks down on the origin.
 */
import { projectXY } from './iso';

/** Frames of the rendered pictures: x, y, width, height. Keep in step with scripts/hero-render/jobs.mjs. */
export const FRAMES = {
  back: [-790, -460, 1290, 740],
  front: [-150, -270, 220, 200],
  part: [-80, -62, 160, 116],
} as const;

export const PARTS = 9;
const SPACING = 180;
/** Where parts enter, and where the side belt branches off. */
const START = 720;
const CELL = -300;
const TURN = 34;
/** Every n-th part is faulty. */
const EVERY = 5;

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** Where a part is after `travel` spacings, and what the camera knows about it. */
export function partPose(slot: number, travel: number) {
  const steps = Math.floor(travel);
  const ahead = PARTS - 1 - slot;
  const along = (ahead + travel - steps) * SPACING;
  const id = steps - ahead;
  const faulty = ((id % EVERY) + EVERY) % EVERY === 0;

  let x = 0;
  let y = START - along;
  if (faulty && y < CELL + TURN) {
    // A quarter circle onto the side belt, then straight on.
    const beyond = CELL + TURN - y;
    const arc = (TURN * Math.PI) / 2;
    const angle = Math.min(1, beyond / arc) * (Math.PI / 2);
    x = TURN * (1 - Math.cos(angle)) + Math.max(0, beyond - arc);
    y = CELL + TURN * (1 - Math.sin(angle));
  }
  const [px, py] = projectXY([x, y, 0]);
  return {
    x: px,
    y: py,
    faulty,
    /** How much of the camera's light falls on it. */
    light: clamp(1.25 - Math.abs(START - along) / 88),
    /** The marks on its holes: they appear under the camera; on good parts they fade again. */
    marks: clamp((along - START + 34) / 26) * (faulty ? 1 : clamp((START + 190 - along) / 70)),
    /** Right below the lens: this part decides what the readout says. */
    read: Math.abs(START - along - 6) < 14,
  };
}

/** The bolt holes on the part's face, as seen on screen; the second is the one a faulty part lacks. */
export const HOLES = Array.from({ length: 6 }, (_, i) => {
  const angle = Math.PI / 12 + (i * Math.PI) / 3;
  const [x, y] = projectXY([34.5 * Math.cos(angle), 34.5 * Math.sin(angle), 11]);
  return { x, y, missing: i === 1 };
});

/** Joints of the belts: line segments, and how far they slide before they repeat. */
export const JOINT = SPACING / 4;
const line = (a: [number, number], b: [number, number]) => {
  const [x1, y1] = projectXY([...a, 0]);
  const [x2, y2] = projectXY([...b, 0]);
  return `M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`;
};
const range = (from: number, to: number) => Array.from({ length: Math.ceil((to - from) / JOINT) }, (_, i) => from + i * JOINT);
export const joints = {
  main: range(-675, 855).map((y) => line([-66, y], [66, y])).join(''),
  side: range(0, 420).map((x) => line([x, CELL - 66], [x, CELL + 66])).join(''),
};
const area = (points: [number, number][]) => points.map(([x, y]) => projectXY([x, y, 0]).map((n) => n.toFixed(1)).join(',')).join(' ');
/** The visible belts, without the transfer cell between them. */
export const belts = {
  near: area([[-66, CELL + 74], [66, CELL + 74], [66, 800], [-66, 800]]),
  far: area([[-66, -700], [66, -700], [66, CELL - 74], [-66, CELL - 74]]),
  side: area([[75, CELL - 66], [420, CELL - 66], [420, CELL + 66], [75, CELL + 66]]),
};
export const slide = (travel: number) => {
  const shift = ((travel * SPACING) % JOINT);
  return { main: projectXY([0, -shift, 0]), side: projectXY([shift, 0, 0]) };
};
