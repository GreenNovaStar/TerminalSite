import React from 'react';
import { getCommandNames } from './commandExists';

const commonPrefix = (words: string[]): string =>
  words.reduce((prefix, word) => {
    let i = 0;
    while (i < prefix.length && prefix[i] === word[i]) i += 1;
    return prefix.slice(0, i);
  });

// Mirrors bash: complete as far as is unambiguous, otherwise list the options.
export const handleTabCompletion = (
  command: string,
  setCommand: React.Dispatch<React.SetStateAction<string>>,
  showMatches: (output: string) => void,
) => {
  if (command.includes(' ')) return;

  const typed = command.toLowerCase();
  const matches = getCommandNames().filter((name) => name.startsWith(typed));

  if (matches.length === 1) {
    setCommand(matches[0]);
    return;
  }
  if (matches.length > 1) {
    const prefix = commonPrefix(matches);
    if (prefix.length > typed.length) {
      setCommand(prefix);
    } else {
      showMatches(matches.join('  '));
    }
  }
};
