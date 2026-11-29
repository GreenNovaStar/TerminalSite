import { beforeEach, describe, expect, it, vi } from 'vitest';

const loadModule = async () => {
  vi.resetModules();
  return import('../commandHistory');
};

beforeEach(() => {
  localStorage.clear();
});

describe('commandHistory', () => {
  it('restores commands saved by a previous visit', async () => {
    localStorage.setItem('commandHistory', JSON.stringify(['help', 'about']));
    const { getCommandHistory } = await loadModule();
    expect(getCommandHistory()).toEqual(['help', 'about']);
  });

  it('saves new commands', async () => {
    const { recordCommand } = await loadModule();
    recordCommand('skills');
    expect(JSON.parse(localStorage.getItem('commandHistory')!)).toEqual([
      'skills',
    ]);
  });

  it('keeps only the most recent 100 commands', async () => {
    const { recordCommand, getCommandHistory } = await loadModule();
    for (let i = 0; i < 105; i++) recordCommand(`echo ${i}`);
    const log = getCommandHistory();
    expect(log).toHaveLength(100);
    expect(log[0]).toBe('echo 5');
  });

  it('ignores corrupt stored data', async () => {
    localStorage.setItem('commandHistory', '{not json');
    const { getCommandHistory } = await loadModule();
    expect(getCommandHistory()).toEqual([]);
  });
});
