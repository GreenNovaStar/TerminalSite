import { describe, expect, it, vi } from 'vitest';
import { shell } from '../shell';
import { getCommandHistory } from '../commandHistory';

const run = async (command: string) => {
  const setHistory = vi.fn();
  const clearHistory = vi.fn();
  const setCommand = vi.fn();
  await shell(command, setHistory, clearHistory, setCommand);
  return { setHistory, clearHistory, setCommand };
};

describe('shell', () => {
  it('runs a bin command and resets the prompt', async () => {
    const { setHistory, setCommand } = await run('echo hi there');
    expect(setHistory).toHaveBeenCalledWith('hi there');
    expect(setCommand).toHaveBeenCalledWith('');
  });

  it('reports unknown commands', async () => {
    const { setHistory } = await run('nope');
    expect(setHistory.mock.calls[0][0]).toMatch(/command not found: nope/);
  });

  it('handles clear without touching history output', async () => {
    const { setHistory, clearHistory } = await run('clear');
    expect(clearHistory).toHaveBeenCalled();
    expect(setHistory).not.toHaveBeenCalled();
  });

  it('records non-empty commands in the session log', async () => {
    await run('whoami');
    await run('');
    const log = getCommandHistory();
    expect(log[log.length - 1]).toBe('whoami');
  });
});
