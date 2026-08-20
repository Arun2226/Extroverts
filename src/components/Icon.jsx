/** Small inline SVG set — avoids an icon-font dependency. */

const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };

export const Warn = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={2}>
    <circle cx="12" cy="12" r="9.4" />
    <path d="M12 7.4v5.4M12 16.2v.1" />
  </svg>
);

export const Tick = ({ size = 14, strokeWidth = 2.2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={strokeWidth}>
    <path d="M4.5 12.5l5 5 10-11" />
  </svg>
);

export const CircleTick = ({ size = 19 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <circle cx="12" cy="12" r="9.4" />
    <path d="M8 12.4l2.8 2.8L16 9.4" />
  </svg>
);

export const Info = ({ size = 19 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <circle cx="12" cy="12" r="9.4" />
    <path d="M12 11v5.4M12 7.6v.1" />
  </svg>
);

export const X = ({ size = 24, strokeWidth = 1.9 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={strokeWidth}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const Pin = ({ size = 20, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={color || 'currentColor'} strokeWidth={1.7}>
    <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
);

export const Clock = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={1.6}>
    <rect x="3" y="3" width="18" height="18" rx="4" />
    <path d="M12 8v4.4l3 1.8" />
  </svg>
);

export const Calendar = ({ size = 20, opacity = 1 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={1.6} style={{ opacity }}>
    <rect x="3" y="4.5" width="18" height="16" rx="3" />
    <path d="M3 9h18M8 2.5v4M16 2.5v4" />
  </svg>
);

export const Chevron = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <path d="M6.5 9.5L12 15l5.5-5.5" />
  </svg>
);

export const Bell = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={1.7}>
    <path d="M18 8.5a6 6 0 1 0-12 0c0 6-2.4 7.5-2.4 7.5h16.8S18 14.5 18 8.5z" />
    <path d="M13.7 20a2 2 0 0 1-3.4 0" />
  </svg>
);

export const Chat = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={1.7}>
    <path d="M20 12a7.5 7.5 0 0 1-10.9 6.7L4 20l1.4-4.9A7.5 7.5 0 1 1 20 12z" />
  </svg>
);

export const Home = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={1.7}>
    <path d="M3.5 10.5L12 3.5l8.5 7M5.5 9.5V20h13V9.5" />
  </svg>
);

export const Plus = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={1.7}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
    <path d="M12 8.5v7M8.5 12h7" />
  </svg>
);

export const Person = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={1.7}>
    <circle cx="12" cy="8.5" r="3.6" />
    <path d="M4.8 20c.7-3.7 3.6-5.6 7.2-5.6s6.5 1.9 7.2 5.6" />
  </svg>
);

export const Gem = ({ tone = 'silver', className = 'h-[34px] w-[38px] shrink-0' }) => {
  const c =
    tone === 'bronze'
      ? { face: '#C2703A', edge: '#8A4B22', hi: '#E29A63' }
      : { face: '#C9D2DA', edge: '#8C97A1', hi: '#E9EEF2' };
  return (
    <svg className={className} viewBox="0 0 40 36" fill="none">
      <path d="M11 2h18l10 16-10 16H11L1 18z" fill={c.face} stroke={c.edge} strokeWidth="1.5" />
      <path d="M11 2l-4 16 13 16 4-16z" fill={c.hi} opacity=".8" />
    </svg>
  );
};

export const VipTag = () => (
  <svg width="22" height="14" viewBox="0 0 24 15" fill="none">
    <rect x="1" y="1" width="22" height="13" rx="3" stroke="#fff" strokeWidth="1.6" />
    <text x="12" y="10.5" fontSize="8" fontWeight="700" fill="#fff" textAnchor="middle" fontFamily="Poppins">
      VIP
    </text>
  </svg>
);
