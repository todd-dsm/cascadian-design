import { Dialog, Button } from 'cascadian-design';

export const Confirm = () => (
  <Dialog
    open
    title="Halt run 6.4?"
    onClose={() => {}}
    actions={
      <>
        <Button variant="secondary" onClick={() => {}}>Keep running</Button>
        <Button variant="danger" onClick={() => {}}>Halt</Button>
      </>
    }
  >
    Four agents will stop. Recorded outcomes are kept.
  </Dialog>
);
