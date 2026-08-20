/**
 * Mock API layer.
 *
 * This is a front-end-only exercise, so every call here is a promise that
 * resolves (or rejects) after an artificial delay. Keeping them behind a
 * module boundary means the screens are written exactly as they would be
 * against a real backend — swap this file out and nothing else changes.
 */

const LATENCY = { short: 650, normal: 1150, long: 1700 };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/** Errors the UI is expected to render, as opposed to real bugs. */
export class ApiError extends Error {
  constructor(message, { field = null, code = 'api_error' } = {}) {
    super(message);
    this.name = 'ApiError';
    this.field = field;
    this.code = code;
  }
}

export const OTP_CODE = '123456';
export const MAX_OTP_ATTEMPTS = 3;

const TAKEN_USERNAMES = ['chetan', 'admin', 'extroverts', 'party', 'test', 'john'];
const INVITE_CODES = { EXTRO30: 30, VIBE20: 20, PARTY10: 10 };

export const api = {
  async acceptTerms() {
    await wait(LATENCY.short);
    return { ok: true };
  },

  /** Simulated device permission prompt + reverse geocode. */
  async resolveLocation(granted) {
    await wait(LATENCY.short + 250);
    if (!granted) {
      throw new ApiError('Location permission denied.', { code: 'permission_denied' });
    }
    return { city: 'Bengaluru, KA' };
  },

  async sendOtp(email) {
    await wait(LATENCY.normal);
    if (email.toLowerCase().startsWith('fail')) {
      throw new ApiError('We could not send a code to this address.', {
        field: 'email',
        code: 'mail_rejected',
      });
    }
    return { sentTo: email, length: 6 };
  },

  async verifyOtp(code) {
    await wait(LATENCY.normal);
    if (code !== OTP_CODE) {
      throw new ApiError('That code is incorrect.', { field: 'otp', code: 'bad_otp' });
    }
    return { verified: true };
  },

  async checkUsername(username) {
    await wait(LATENCY.short);
    return { available: !TAKEN_USERNAMES.includes(username.toLowerCase()) };
  },

  async signUp({ invite }) {
    await wait(LATENCY.long);
    if (invite === 'FAILME') {
      throw new ApiError('We could not reach the server. Please try again.', {
        field: 'invite',
        code: 'server_error',
      });
    }
    if (invite && !(invite in INVITE_CODES)) {
      throw new ApiError('That invite code is not valid or has expired.', {
        field: 'invite',
        code: 'bad_invite',
      });
    }
    return { userId: 'usr_' + Math.random().toString(36).slice(2, 10), hvts: invite ? INVITE_CODES[invite] : 0 };
  },
};
