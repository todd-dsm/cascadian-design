import { Cascade, CascadeStep, StatusDot } from 'cascadian-design';

export const Chain = () => (
  <Cascade>
    <CascadeStep depth={0} id="6.4.1" name="Requirements verification" state="done" meta={<StatusDot state="ok">recorded</StatusDot>} />
    <CascadeStep depth={1} id="6.4.2" name="Design verification" state="active" meta={<StatusDot state="running">running</StatusDot>} />
    <CascadeStep depth={2} id="6.4.3" name="Implementation verification" />
  </Cascade>
);
