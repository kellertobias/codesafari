import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { isWithinDirectory } from './devServer.js';

describe('isWithinDirectory', () => {
  const viewer = path.resolve('viewer-dist');

  it('accepts files inside the viewer directory', () => {
    expect(isWithinDirectory(viewer, path.join(viewer, 'assets', 'main.js'))).toBe(true);
  });

  it('rejects a sibling directory with the same name prefix', () => {
    const sibling = path.resolve('viewer-dist-backup', 'index.html');
    expect(isWithinDirectory(viewer, sibling)).toBe(false);
  });
});
