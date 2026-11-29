import React from 'react';
import { History as HistoryInterface } from './interface';
import { Ps1 } from '../Ps1';
import { OutputBoundary } from './OutputBoundary';

export const History: React.FC<{ history: Array<HistoryInterface> }> = ({
  history,
}) => (
  <>
    {history.map((entry: HistoryInterface, index: number) => (
      <div key={entry.command + index}>
        <div className="flex flex-row space-x-2">
          <div className="flex-shrink">
            <Ps1 />
          </div>

          <div className="flex-grow">{entry.command}</div>
        </div>

        {typeof entry.output === 'string' ? (
          <p
            className="whitespace-pre-wrap mb-2"
            style={{ lineHeight: 'normal' }}
          >
            {entry.output}
          </p>
        ) : (
          <div className="mb-2">
            <OutputBoundary command={entry.command}>
              {entry.output}
            </OutputBoundary>
          </div>
        )}
      </div>
    ))}
  </>
);

export default History;
