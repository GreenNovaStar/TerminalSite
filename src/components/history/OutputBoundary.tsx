import React from 'react';

interface Props {
  command: string;
  children: React.ReactNode;
}

interface State {
  failed: boolean;
}

// A component output that throws while rendering would otherwise unmount the
// whole app; contain it to the one history entry.
export class OutputBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  render() {
    const { failed } = this.state;
    const { command, children } = this.props;
    if (failed) {
      return (
        <p className="text-light-red dark:text-dark-red">
          {`shell: ${command.split(' ')[0]}: failed to display output.`}
        </p>
      );
    }
    return children;
  }
}

export default OutputBoundary;
