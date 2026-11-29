import { describe, expect, it, vi } from 'vitest';
import { handleTabCompletion } from '../tabCompletion';

const run = (command: string) => {
  const setCommand = vi.fn();
  const showMatches = vi.fn();
  handleTabCompletion(command, setCommand, showMatches);
  return { setCommand, showMatches };
};

describe('handleTabCompletion', () => {
  it('completes a unique match', () => {
    expect(run('neof').setCommand).toHaveBeenCalledWith('neofetch');
  });

  it('completes clear, which is not a bin export', () => {
    expect(run('cle').setCommand).toHaveBeenCalledWith('clear');
  });

  it('extends to the common prefix of several matches', () => {
    // vi, vim
    expect(run('v').setCommand).toHaveBeenCalledWith('vi');
  });

  it('lists matches when no further prefix is possible', () => {
    const { setCommand, showMatches } = run('vi');
    expect(setCommand).not.toHaveBeenCalled();
    expect(showMatches).toHaveBeenCalledWith('vi  vim');
  });

  it('does nothing once arguments are being typed', () => {
    const { setCommand, showMatches } = run('echo he');
    expect(setCommand).not.toHaveBeenCalled();
    expect(showMatches).not.toHaveBeenCalled();
  });
});
