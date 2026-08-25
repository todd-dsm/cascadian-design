import { Card, Badge } from 'cascadian-design';

export const Default = () => (
  <Card
    title="6.4.2 Design verification"
    meta={<Badge tone="warn">review</Badge>}
    footer={<><Badge>agent-02</Badge><span className="faint">4.1s</span></>}
  >
    Two findings recorded against the architecture description.
  </Card>
);

export const Linked = () => (
  <Card href="#" title="6.4.3 Implementation verification" meta={<Badge tone="ok">passed</Badge>}>
    Clickable card — accent border and a 1px lift on hover.
  </Card>
);
