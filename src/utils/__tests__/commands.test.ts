import { afterEach, describe, expect, it, vi } from 'vitest';
import axios from 'axios';
import { cowsay, duckduckgo, google, help } from '../bin/commands';
import { weather } from '../bin/api_commands';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('search commands', () => {
  it('URL-encodes the query', async () => {
    const open = vi.spyOn(window, 'open').mockReturnValue(null);
    await google(['c++', '&', 'rust']);
    await duckduckgo(['a#b']);
    expect(open.mock.calls[0][0]).toBe(
      'https://google.com/search?q=c%2B%2B%20%26%20rust',
    );
    expect(open.mock.calls[1][0]).toBe('https://duckduckgo.com/?q=a%23b');
  });
});

describe('help', () => {
  it('lists clear', async () => {
    expect(await help([])).toMatch(/\bclear\b/);
  });
});

describe('cowsay', () => {
  it('keeps angle brackets literal now that output is plain text', async () => {
    expect(await cowsay(['<hi>'])).toContain('< <hi> >');
  });
});

describe('weather', () => {
  it('returns a string instead of the error object on failure', async () => {
    vi.spyOn(axios, 'get').mockRejectedValue(new Error('offline'));
    const output = await weather(['new', 'york']);
    expect(typeof output).toBe('string');
    expect(output).toMatch(/could not fetch/);
  });

  it('joins words with + for wttr.in', async () => {
    const get = vi.spyOn(axios, 'get').mockResolvedValue({ data: 'sunny' });
    expect(await weather(['new', 'york'])).toBe('sunny');
    expect(get.mock.calls[0][0]).toBe('https://wttr.in/new+york?ATm');
  });
});
