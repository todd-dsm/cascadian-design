import { Terminal } from 'cascadian-design';

export const Default = () => (
  <Terminal
    title="cascadian · verification"
    lines={[
      { prompt: '❯', text: 'cascadian run 6.4 --agents 4', tone: 'cmd' },
      { prompt: '✓', text: '6.4.1  requirements verification', tone: 'ok', note: 'agent-01   1.8s' },
      { prompt: '▸', text: '6.4.3  implementation verification', note: 'agent-03   running' },
    ]}
  />
);
