import { Button } from '../components/Primitives.jsx';
import { Sheet } from '../components/Sheet.jsx';

const CLAUSES = [
  ['1. Who can join', 'You must be 18 or older to create an account. Accounts found to belong to minors are removed.'],
  ['2. House rules', 'Keep it fun, safe and respectful. Harassment, hate speech, and unwanted contact get you removed with no refund of vibes.'],
  ['3. Events', 'Hosts are responsible for their own events. Extroverts is a place to find them, not the organiser of them.'],
  ['4. Your data', 'We store the name, age and pronouns you give us so other members know who they’re meeting. Location is used only to sort events by distance.'],
  ['5. Honorary Vibe Tokens', 'HVTs have no cash value and cannot be transferred or redeemed outside the app.'],
  ['6. This demo', 'This is a front-end replication built for a technical assessment. Nothing is submitted anywhere and no account is really created.'],
];

export function LegalSheet({ open, onClose }) {
  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="Terms & conditions"
      labelledBy="legal-title"
      actions={<Button onClick={onClose}>Close</Button>}
    >
      <div className="max-h-[52vh] overflow-y-auto pr-1 text-[14.5px] leading-[1.65] text-white/60">
        {CLAUSES.map(([h, body], i) => (
          <div key={h}>
            <h4 className={`${i ? 'mt-5' : 'mt-0'} mb-1.5 text-[15px] uppercase tracking-[.04em] text-white`}>{h}</h4>
            <p className="m-0">{body}</p>
          </div>
        ))}
      </div>
    </Sheet>
  );
}
