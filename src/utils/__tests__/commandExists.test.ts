import { describe, expect, it } from 'vitest';
import { commandExists, getCommandNames } from '../commandExists';

describe('commandExists', () => {
  it('recognises bin commands and the built-in clear', () => {
    expect(commandExists('help')).toBe(true);
    expect(commandExists('clear')).toBe(true);
  });

  it('ignores arguments and case', () => {
    expect(commandExists('ECHO hello world')).toBe(true);
  });

  it('rejects unknown commands', () => {
    expect(commandExists('rm -rf /')).toBe(false);
  });

  it('returns a sorted list including clear', () => {
    const names = getCommandNames();
    expect(names).toContain('clear');
    expect(names).toEqual([...names].sort());
  });
});
