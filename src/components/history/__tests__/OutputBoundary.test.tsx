import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { OutputBoundary } from '../OutputBoundary';

// Tell React this environment supports act().
(globalThis as any).IS_REACT_ACT_ENVIRONMENT = true;

const Broken = () => {
  throw new Error('render failed');
};

afterEach(() => {
  vi.restoreAllMocks();
});

describe('OutputBoundary', () => {
  it('replaces a crashing output with an error line', () => {
    // React logs caught render errors; keep test output quiet.
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const container = document.createElement('div');
    const root = createRoot(container);
    act(() => {
      root.render(
        <OutputBoundary command="projects --all">
          <Broken />
        </OutputBoundary>,
      );
    });
    expect(container.textContent).toBe(
      'shell: projects: failed to display output.',
    );
    act(() => root.unmount());
  });
});
