import { DEVICES } from './devices.mjs';
import { LINE, ROWS } from './scenes.mjs';
import { STYLES } from './styles.mjs';

/**
 * `box`: the picture's frame [x, y, width, height] in scene units, the same
 * numbers the components place it with; `scale`: pixels per unit; `spp`:
 * samples per pixel.
 *
 * `fade`: how many units the picture runs out over at its left and right side.
 *
 * `flat` pictures are laid on the card's Marine and carry no transparency.
 *
 * Masks pick groups of the scene (see `groupOf`): uAll is there at all, uSee is
 * visible, uCatch only shows the shadows that uOcc throws on it.
 */
const line = { scene: LINE, exposure: 1 };
const PART = [-80, -62, 160, 116];
const part = { ...line, box: PART, scale: 3, spp: 700 };

/** The services' devices as photographs (devices.mjs); below, the same drawn in other styles. */
const device = { exposure: 1, iso: false, fade: 14, scale: 2.4, quality: 74, uniforms: { uAll: 3, uSee: 2, uCatch: 1, uOcc: 2 } };
const photo = (name) => ({ ...device, scene: DEVICES[name], box: [-92, -90, 212, 130], spp: 700 });

const rows = { scene: ROWS, exposure: 1 };

export const jobs = {
  'linie-back': { ...line, box: [-790, -460, 1290, 740], scale: 2.2, spp: 260, quality: 70, flat: true, uniforms: { uAll: 15, uSee: 14, uCatch: 1, uOcc: 14, uRing: 1 } },
  'linie-front': { ...line, box: [-150, -270, 220, 200], scale: 2.4, spp: 500, uniforms: { uAll: 15, uSee: 8, uOcc: 0, uRing: 1 } },
  'teil-ok': { ...part, uniforms: { uAll: 19, uSee: 16, uCatch: 2, uOcc: 16 } },
  'teil-fehlt': { ...part, uniforms: { uAll: 19, uSee: 16, uCatch: 2, uOcc: 16, uFaulty: 1 } },
  'teil-ok-licht': { ...part, uniforms: { uAll: 31, uSee: 16, uCatch: 2, uOcc: 16, uRing: 1 } },
  'teil-fehlt-licht': { ...part, uniforms: { uAll: 31, uSee: 16, uCatch: 2, uOcc: 16, uRing: 1, uFaulty: 1 } },
  // The rows: their ground with all shadows, and the part by itself, plain and in orange.
  'reihen-grund': { ...rows, box: [-790, -630, 1500, 1000], scale: 1.4, spp: 300, quality: 60, flat: true, uniforms: { uAll: 3, uCatch: 1, uOcc: 2 } },
  'reihen-teil': { ...rows, box: [-62, 86, 124, 110], scale: 3, spp: 600, quality: 72, uniforms: { uAll: 3, uSee: 2 } },
  'reihen-teil-orange': { ...rows, box: [317.3, 13, 124, 110], scale: 3, spp: 600, quality: 72, uniforms: { uAll: 3, uSee: 2 } },
  'glanz-kamera': photo('camera'),
  'glanz-regler': photo('knob'),
  'glanz-rechner': photo('computer'),
};

/** The same three devices in every artistic style: `<style>-kamera`, `-regler`, `-rechner`. */
const samples = { flaechen: 64, koernung: 96 };
for (const [style, draw] of Object.entries(STYLES))
  for (const [model, name] of Object.entries({ camera: 'kamera', knob: 'regler', computer: 'rechner' }))
    jobs[`${style}-${name}`] = { ...device, ...draw(model), box: [-106, -92, 212, 148], fade: 6, spp: samples[style] ?? 700 };
