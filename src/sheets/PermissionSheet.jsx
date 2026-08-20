import { Sheet } from '../components/Sheet.jsx';
import { Pin } from '../components/Icon.jsx';

const CHOICE =
  'w-full rounded-[10px] border-0 bg-transparent p-[17px] text-lg font-semibold hover:bg-white/[.07]';

/** Stand-in for the native Android location dialog seen in the app. */
export function PermissionSheet({ open, onClose, onDecide }) {
  return (
    <Sheet open={open} onClose={onClose} className="text-center" labelledBy="perm-title">
      <span className="sr-only" id="perm-title">
        Location permission
      </span>

      <div className="flex justify-center text-permission">
        <Pin size={34} />
      </div>

      <p className="my-[14px] mb-[22px] text-[17px] leading-[1.5]">
        Allow <b className="font-bold">Extroverts</b> to access this device's location?
      </p>

      <div className="mb-[26px] flex justify-center gap-[26px]">
        <div className="flex flex-col items-center gap-2.5 text-[15px] font-bold">
          <div className="h-28 w-28 overflow-hidden rounded-full border-[3px] border-permission bg-[#2B2B2E]">
            <svg viewBox="0 0 100 100" width="100%" height="100%">
              <rect width="100" height="100" fill="#3A3A3D" />
              <g stroke="#57575B" strokeWidth="2">
                <path d="M0 25h100M0 55h100M0 80h100M22 0v100M58 0v100M84 0v100" />
              </g>
              <circle cx="50" cy="46" r="10" fill="#8AB4F8" />
              <circle cx="50" cy="46" r="4" fill="#fff" />
            </svg>
          </div>
          <span>Precise</span>
        </div>

        <div className="flex flex-col items-center gap-2.5 text-[15px]">
          <div className="h-28 w-28 overflow-hidden rounded-full border-[3px] border-transparent bg-[#2B2B2E]">
            <svg viewBox="0 0 100 100" width="100%" height="100%">
              <rect width="100" height="100" fill="#3A3A3D" />
              <g stroke="#E8C15A" strokeWidth="4" fill="none">
                <path d="M18 0C24 30 40 46 34 100M70 0c-6 40 8 60 20 74" />
              </g>
              <g stroke="#9B9BA0" strokeWidth="2">
                <path d="M0 62h100M0 30h60" />
              </g>
            </svg>
          </div>
          <span>Approximate</span>
        </div>
      </div>

      <button className={CHOICE} onClick={() => onDecide(true)}>
        While using the app
      </button>
      <button className={CHOICE} onClick={() => onDecide(true)}>
        Only this time
      </button>
      <button className={CHOICE} onClick={() => onDecide(false)}>
        Don't allow
      </button>
    </Sheet>
  );
}
