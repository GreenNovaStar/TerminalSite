import * as bin from './bin';

// 'clear' is handled directly by the shell rather than exported from bin.
export const getCommandNames = (): string[] =>
  ['clear', ...Object.keys(bin)].sort();

export const commandExists = (command: string) =>
  getCommandNames().includes(command.split(' ')[0].toLowerCase());
