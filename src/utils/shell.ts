import React from 'react';
import * as bin from './bin';
import { recordCommand } from './commandHistory';

export const shell = async (
  command: string,
  setHistory: (value: string | React.ReactNode) => void,
  clearHistory: () => void,
  setCommand: React.Dispatch<React.SetStateAction<string>>,
) => {
  const args = command.split(' ');
  args[0] = args[0].toLowerCase();

  if (command.trim() !== '') {
    recordCommand(command);
  }

  if (args[0] === 'clear') {
    clearHistory();
  } else if (command === '') {
    setHistory('');
  } else if (Object.keys(bin).indexOf(args[0]) === -1) {
    setHistory(
      `shell: command not found: ${args[0]}. Try 'help' to get started.`,
    );
  } else {
    try {
      const output = await bin[args[0]](args.slice(1));
      setHistory(output);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setHistory(`shell: ${args[0]}: ${message}`);
    }
  }

  setCommand('');
};
