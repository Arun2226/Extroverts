/**
 * Pure validation functions. Each returns an error string, or '' when valid,
 * so screens can call them on change, on blur and on submit identically.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@,]+\.[A-Za-z]{2,}$/;

export function validateEmail(raw) {
  const v = raw.trim();
  if (!v) return 'Email is required.';
  if (/\s/.test(v)) return 'Email cannot contain spaces.';
  if (v.length > 254) return 'Email is too long.';
  if (!EMAIL_RE.test(v)) return 'That doesn’t look like a valid email address.';
  return '';
}

export function validateUsername(raw) {
  const v = raw.trim();
  if (!v) return 'Username is required.';
  if (/\s/.test(raw)) return 'Username cannot contain spaces.';
  if (v.length < 3) return 'Use at least 3 characters.';
  if (v.length > 20) return 'Use at most 20 characters.';
  if (!/^[a-zA-Z0-9._]+$/.test(v)) return 'Only letters, numbers, dots and underscores.';
  if (/^[._]|[._]$/.test(v)) return 'Cannot start or end with a dot or underscore.';
  return '';
}

export function validateName(raw) {
  const v = raw.trim();
  if (!raw) return 'Name is required.';
  if (!v) return 'Name cannot be only spaces.';
  if (v.length < 2) return 'Use at least 2 characters.';
  if (v.length > 40) return 'Use at most 40 characters.';
  if (!/^[\p{L}][\p{L}\s'.-]*$/u.test(v)) return 'Use letters, spaces, apostrophes and hyphens only.';
  return '';
}

export function validateInvite(raw) {
  const v = raw.trim();
  if (!v) return '';                       // optional field
  if (v.length < 4) return 'Invite codes are at least 4 characters. Leave it blank to skip.';
  return '';
}

/* ---------------- date of birth ---------------- */

export function isRealDate(y, m, d) {
  const dt = new Date(y, m - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
}

export function ageFromDob(y, m, d) {
  const today = new Date();
  let age = today.getFullYear() - y;
  const stamp = (today.getMonth() + 1) * 100 + today.getDate();
  if (stamp < m * 100 + d) age -= 1;
  return age;
}

export const MIN_AGE = 18;

/**
 * @returns {{age:number|null, error:string, pending:boolean}}
 * `pending` means "not enough input yet" — show a neutral hint, not an error.
 */
export function validateDob({ d, m, y }) {
  const nowY = new Date().getFullYear();
  if (!d || !m || !y) return { age: null, error: '', pending: true };

  const dd = parseInt(d, 10);
  const mm = parseInt(m, 10);
  const yy = parseInt(y, 10);

  if (Number.isNaN(dd) || dd < 1 || dd > 31) return { age: null, error: 'Day must be between 1 and 31.', pending: false };
  if (Number.isNaN(mm) || mm < 1 || mm > 12) return { age: null, error: 'Month must be between 1 and 12.', pending: false };
  if (Number.isNaN(yy) || String(y).length < 4 || yy < 1900 || yy > nowY)
    return { age: null, error: `Enter a year between 1900 and ${nowY}.`, pending: false };
  if (!isRealDate(yy, mm, dd)) return { age: null, error: 'That date doesn’t exist.', pending: false };

  const age = ageFromDob(yy, mm, dd);
  if (age < 0) return { age: null, error: 'That date is in the future.', pending: false };
  if (age < MIN_AGE)
    return { age, error: `You’re ${age} — you must be ${MIN_AGE} or older to join Extroverts.`, pending: false };
  if (age > 100) return { age: null, error: 'Please check the year — that’s over 100.', pending: false };

  return { age, error: '', pending: false };
}
