import { describe, expect, it } from 'vitest';
import { getDeepLinkCommand } from '../deepLink';

describe('getDeepLinkCommand', () => {
  it('returns an allowed command', () => {
    expect(getDeepLinkCommand('?cmd=projects')).toBe('projects');
  });

  it('keeps arguments', () => {
    expect(getDeepLinkCommand('?cmd=theme+nord')).toBe('theme nord');
  });

  it('rejects commands with side effects', () => {
    expect(getDeepLinkCommand('?cmd=sudo')).toBeNull();
    expect(getDeepLinkCommand('?cmd=resume')).toBeNull();
  });

  it('returns null when absent or empty', () => {
    expect(getDeepLinkCommand('')).toBeNull();
    expect(getDeepLinkCommand('?cmd=')).toBeNull();
  });
});
