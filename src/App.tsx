import React from 'react';
import { Input } from './components/input';
import { useHistory } from './components/history/hook';
import { History } from './components/history/History';
import { banner } from './utils/bin';
import { getDeepLinkCommand } from './utils/deepLink';
import { shell } from './utils/shell';

const App = () => {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const {
    history,
    command,
    lastCommandIndex,
    setCommand,
    setHistory,
    clearHistory,
    setLastCommandIndex,
  } = useHistory([]);

  // StrictMode runs effects twice in dev; history appends, so guard it.
  const initialized = React.useRef(false);

  React.useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    setHistory(banner(), '');
    const linked = getDeepLinkCommand(window.location.search);
    if (linked) {
      shell(
        linked,
        (output) => setHistory(output, linked),
        clearHistory,
        setCommand,
      );
    }
  }, []);

  React.useEffect(() => {
    if (inputRef.current) {
      inputRef.current.scrollIntoView();
      inputRef.current.focus({ preventScroll: true });
    }
  }, [history]);

  const onClickAnywhere = () => {
    inputRef.current?.focus();
  };

  return (
    <div
      className="text-light-foreground dark:text-dark-foreground min-w-max text-xs md:min-w-full md:text-base h-full"
      onClick={onClickAnywhere}
    >
      <main className="bg-light-background dark:bg-dark-background w-full h-full p-2">
        <div className="p-8 overflow-hidden h-full border-2 rounded border-light-gray dark:border-dark-gray">
          <div ref={containerRef} className="overflow-y-auto h-full">
            <History history={history} />

            <Input
              inputRef={inputRef}
              containerRef={containerRef}
              command={command}
              lastCommandIndex={lastCommandIndex}
              setCommand={setCommand}
              setHistory={setHistory}
              setLastCommandIndex={setLastCommandIndex}
              clearHistory={clearHistory}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
