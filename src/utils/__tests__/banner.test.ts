import { afterEach, describe, expect, it, vi } from 'vitest';
import { banner } from '../bin/commands';

// jsdom has no matchMedia, so provide one.
const setWide = (wide: boolean) => {
  vi.stubGlobal('matchMedia', () => ({ matches: wide } as MediaQueryList));
};

afterEach(() => {
  vi.unstubAllGlobals();
});

const widest = (text: string) =>
  Math.max(...text.split('\n').map((line) => line.length));

describe('banner', () => {
  it('uses the full art on wide screens', () => {
    setWide(true);
    expect(banner()).toContain('███');
  });

  it('uses art that fits a phone on narrow screens', () => {
    setWide(false);
    const output = banner();
    expect(output).not.toContain('███');
    const art = output.split('\nType')[0];
    expect(widest(art)).toBeLessThanOrEqual(40);
  });

  it('always includes the getting-started hints', () => {
    setWide(false);
    expect(banner()).toContain("Type 'help'");
  });
});
