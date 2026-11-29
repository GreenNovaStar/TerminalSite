import React from 'react';
import { History } from './interface';

export const useHistory = (defaultValue: Array<History>) => {
  const [history, setHistory] = React.useState<Array<History>>(defaultValue);
  const [command, setCommand] = React.useState<string>('');
  const [lastCommandIndex, setLastCommandIndex] = React.useState<number>(0);

  return {
    history,
    command,
    lastCommandIndex,
    // Functional update so several entries added in one tick (banner plus a
    // deep-linked command) don't overwrite each other.
    setHistory: (value: string | React.ReactNode, entryCommand = command) =>
      setHistory((previous) => [
        ...previous,
        {
          id: previous.length,
          date: new Date(),
          command: entryCommand,
          output: value,
        },
      ]),
    setCommand,
    setLastCommandIndex,
    clearHistory: () => setHistory([]),
  };
};
