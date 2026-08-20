import { Button } from '../components/Primitives.jsx';
import { Sheet } from '../components/Sheet.jsx';

export function AccountSheet({ open, onClose, onStart }) {
  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="You need an account"
      labelledBy="acct-title"
      actions={
        <>
          <Button onClick={onStart}>Get started</Button>
          <Button variant="ghost" onClick={onClose}>
            Maybe later
          </Button>
        </>
      }
    >
      <p className="m-0 text-center text-base leading-[1.55] text-white/60">
        Create an account to join events, earn HVTs, and party with extroverts near you — all for free!
      </p>
    </Sheet>
  );
}
