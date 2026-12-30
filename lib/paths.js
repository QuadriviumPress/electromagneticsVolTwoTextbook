import path from 'node:path';
import config from './config.js';

// The pristine VT Publishing source distribution. Nothing in the build may write
// into this directory; it is read-only ground truth.
export const SRC_ROOT = config.srcRoot;

export function srcRoot(root) {
  return path.join(root, SRC_ROOT);
}

export function bookFile(root) {
  return path.join(srcRoot(root), 'orbd.tex');
}

export function modulesDir(root) {
  return path.join(srcRoot(root), 'modules');
}

// EPS files sit beside the modules. scripts/convert-figures.js reads this name.
export const figuresSrcDir = modulesDir;

export function generatedFiguresDir(root) {
  return path.join(root, 'generated', 'figures');
}
