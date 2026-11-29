import React from 'react';
import * as bin from './bin';
import { recordCommand } from './commandHistory';

type Command = (args: string[]) => React.ReactNode | Promise<React.ReactNode>;

// The bin module is the command table; view it as one so names typed by the
// user can index it.
const commands = bin as unknown as Record<string, Command>;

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
  } else if (!Object.hasOwn(commands, args[0])) {
    setHistory(
      `shell: command not found: ${args[0]}. Try 'help' to get started.`,
    );
  } else {
    try {
      const output = await commands[args[0]](args.slice(1));
      setHistory(output);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setHistory(`shell: ${args[0]}: ${message}`);
    }
  }

  setCommand('');
};
