/** Tiny class-name joiner — avoids pulling in clsx for six characters of logic. */
export const cx = (...parts) => parts.flat(Infinity).filter(Boolean).join(' ');
