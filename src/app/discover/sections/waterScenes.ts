import type { WaterScene } from './WaterRipple'

/**
 * Camera and can positions copied from the Blender scenes the pictures were
 * rendered from. If a picture is re-rendered with a new camera, change it here.
 */
const DIR = '/images/discover/'

export const aisleWide: WaterScene = {
  mask: `${DIR}level-water-wide-cans.webp`,
  camera: { el: 21, d: 58, ty: 1, tz: 0.9, lens: 56, shift: 0, fit: 'w' },
  cans: [[-13.9, 2, 0.4], [-5.2, 3.2, 0.4], [3.9, 2.6, 0.4], [13.1, 0.3, 0.8]],
  swell: 0.2,
  glint: 0.02,
}
export const aisleTall: WaterScene = {
  mask: `${DIR}level-water-tall-cans.webp`,
  camera: { el: 27, d: 58, ty: 4.4, tz: 0.6, lens: 84, shift: 0, fit: 'h' },
  cans: [[-5.6, 8, 0.4], [0.6, 16.5, 0.4], [6, 8.6, 0.4], [0, -3.6, 0.8]],
  swell: 0.2,
  glint: 0.02,
}
export const nightWide: WaterScene = {
  mask: `${DIR}night-water-cans.webp`,
  camera: { el: 8, d: 60, ty: 0, tz: 1, lens: 62, shift: 0.12, fit: 'w' },
  cans: [[7.2, 0, 1]],
  swell: 0.24,
  glint: 0.1,
}
export const heroWide: WaterScene = {
  mask: `${DIR}hero-night-wide-cans.webp`,
  camera: { el: 16, d: 23, ty: 0, tz: 0.8, lens: 39, shift: 0.07, fit: 'w' },
  cans: [[5.3, 0, 1]],
  swell: 0.16,
  glint: 0.1,
}
export const heroTall: WaterScene = {
  mask: `${DIR}hero-night-tall-cans.webp`,
  camera: { el: 10.5, d: 28, ty: 0, tz: 0.8, lens: 60, shift: 0.2, fit: 'h' },
  cans: [[0, 0, 1]],
  swell: 0.16,
  glint: 0.1,
}
/** The open can */
export const insideWide: WaterScene = {
  mask: `${DIR}open-water-wide-3-cans.webp`,
  camera: { el: 32, d: 22.5, ty: 2.3, tz: 1, lens: 40, shift: 0, fit: 'w' },
  cans: [[4.2, 0, 1]],
  swell: 0.12,
  glint: 0.1,
}
export const insideTall: WaterScene = {
  mask: `${DIR}open-water-tall-3-cans.webp`,
  camera: { el: 33, d: 27, ty: 2, tz: 1, lens: 72, shift: 0, fit: 'h' },
  cans: [[0, 0, 1]],
  swell: 0.12,
  glint: 0.1,
}
/** The 4-pack, stacked. Same picture and camera as the shop page. */
export const stackWide: WaterScene = {
  mask: `${DIR}stack-water-cans.webp`,
  camera: { el: 15, d: 44, ty: 0, tz: 3, lens: 50, shift: 0.09, fit: 'w' },
  cans: [[7, 0, 1]],
  swell: 0.2,
  glint: 0.1,
}
/** One pouch above the open can */
export const popTall: WaterScene = {
  mask: `${DIR}pop-water-cans.webp`,
  camera: { el: 20, d: 24, ty: 0, tz: 2.5, lens: 78, shift: 0, fit: 'h' },
  cans: [[0, 0, 1]],
  swell: 0.1,
  glint: 0.1,
}
