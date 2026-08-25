import { Cascade, CascadeStep } from 'cascadian-design';

export const Wrapper = () => (
  <Cascade>
    <CascadeStep depth={0} id="6.4.1" name="Requirements verification" state="done" />
    <CascadeStep depth={1} id="6.4.2" name="Design verification" state="active" />
  </Cascade>
);
