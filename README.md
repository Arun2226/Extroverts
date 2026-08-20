<div align="center">

# Extroverts — Signup Wizard

**A pixel-faithful web replication of the onboarding flow from the Extroverts Android app —
rebuilt as a responsive React site, with the app's UX gaps fixed along the way.**

[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-A855F7.svg)](LICENSE)

[**Live demo**](https://your-demo-url.vercel.app) · [Screens](#screens) · [What I improved](#what-i-improved-and-why) · [Run it locally](#getting-started)

<img src="docs/screenshots/D1-landing.png" alt="Desktop landing page" width="100%">

</div>

---

## About

The [Extroverts app](https://play.google.com/store/apps/details?id=com.pro.nubpack) gates every
new user behind a multi-step signup. This project rebuilds that entire flow for the web —
landing page mechanism, terms & conditions, location permission, guest feed, account gate,
email + OTP verification, and a five-step profile wizard — matching the app's typography,
spacing, colour palette and component behaviour.

**It is front-end only.** There is no server. Every network call lives in
[`src/lib/api.js`](src/lib/api.js) and resolves or rejects after an artificial delay, so the UI
exercises genuine loading, success and failure states rather than pretending they don't exist.

The brief that prompted this asked for more than a copy: *"identify and improve any details,
interactions, usability issues, or edge cases you find along the way."* The
[improvements section](#what-i-improved-and-why) is where most of the engineering went.

---

## Screens

<table>
<tr>
<td width="25%"><img src="docs/screenshots/01-landing.png" alt="Landing page"><p align="center"><sub><b>Landing</b><br>Animated CSS gradient</sub></p></td>
<td width="25%"><img src="docs/screenshots/02-terms.png" alt="Terms and conditions"><p align="center"><sub><b>Terms</b><br>Readable full T&amp;C in a sheet</sub></p></td>
<td width="25%"><img src="docs/screenshots/03-permission.png" alt="Location permission"><p align="center"><sub><b>Location</b><br>Permission dialog stand-in</sub></p></td>
<td width="25%"><img src="docs/screenshots/04-feed.png" alt="Guest event feed"><p align="center"><sub><b>Guest feed</b><br>Browsable before signup</sub></p></td>
</tr>
<tr>
<td><img src="docs/screenshots/05-account-gate.png" alt="Account required sheet"><p align="center"><sub><b>Account gate</b><br>JOIN triggers the wizard</sub></p></td>
<td><img src="docs/screenshots/06-email-error.png" alt="Email validation error"><p align="center"><sub><b>Email</b><br>Validated on blur, then live</sub></p></td>
<td><img src="docs/screenshots/07-otp-error.png" alt="OTP failure state"><p align="center"><sub><b>OTP</b><br>Rebuilt — see below</sub></p></td>
<td><img src="docs/screenshots/08-username-taken.png" alt="Username taken"><p align="center"><sub><b>Username</b><br>Debounced availability check</sub></p></td>
</tr>
<tr>
<td><img src="docs/screenshots/10-under18.png" alt="Under 18 blocked"><p align="center"><sub><b>Age</b><br>Under-18 refused</sub></p></td>
<td><img src="docs/screenshots/11-pronouns.png" alt="Pronoun picker"><p align="center"><sub><b>Pronouns</b><br>Capped at three</sub></p></td>
<td><img src="docs/screenshots/13-invite.png" alt="Invite code step"><p align="center"><sub><b>Invite code</b><br>Optional, still validated</sub></p></td>
<td><img src="docs/screenshots/14-success.png" alt="Success screen"><p align="center"><sub><b>Success</b><br>Full profile summary</sub></p></td>
</tr>
</table>

### Responsive

The app is portrait-only. On the web that would waste most of a monitor, so above 1024px the
page becomes a two-pane layout — gradient brand rail on the left, form column on the right.
Between 700px and 1024px, bottom sheets become centred modals.

<table>
<tr>
<td width="60%"><img src="docs/screenshots/D3-otp.png" alt="Desktop two-pane layout"><p align="center"><sub><b>Desktop</b> — 1440px</sub></p></td>
<td width="40%"><img src="docs/screenshots/T1-modal.png" alt="Tablet centred modal"><p align="center"><sub><b>Tablet</b> — 834px</sub></p></td>
</tr>
</table>

---

## What I improved, and why

Replicating the bugs would have been the easy read of the brief. These are the places where
the app's flow breaks down, and what this build does instead.

| # | In the app | In this build |
|---|---|---|
| 1 | **OTP is six dots on hairlines.** No cursor, no indication which digit you're editing, no paste support, and a wrong code produces no visible feedback at all. | Six boxed inputs behaving as one control: auto-advance, backspace-to-previous, arrow keys, whole-code paste, auto-submit on the sixth digit, shake + red state on failure, a remaining-attempts counter, lockout after three misses, and a 30-second resend countdown. |
| 2 | **Age is never checked.** It collects a date of birth, displays an age, and lets a 12-year-old straight through. | Age is computed live inside the picker. Under 18 is refused with a clear reason. Impossible dates (31 February), future dates and ages over 100 are rejected too. |
| 3 | **A denied location permission is a dead end** — it sits on "Trying to fetch your location…" forever with a disabled button. | Explicit failed state, a **Try again** button, and a **Continue without location** escape hatch so the user is never stuck. |
| 4 | **No sense of progress.** Every profile step shows the same undifferentiated "GETTING READY" header. | A five-segment progress bar and "Step N of 5". |
| 5 | **Username clashes surface on submit.** | Debounced availability check with an inline spinner, then an explicit available/taken message before you can advance. |
| 6 | **Going back risks your data.** | All wizard state lives in a context, so back and forward preserve everything. Returning to the email screen with an unchanged, already-verified address skips the OTP round trip rather than re-sending a code. |
| 7 | **Errors are invisible or silent.** | Two layers: contextual messages beneath the field that caused the problem, plus toast banners for anything that fails at the "server". |
| 8 | **Portrait only.** | Mobile, tablet and desktop layouts, with sheets that become modals and a two-pane desktop composition. |
| 9 | **No accessibility affordances.** | Labelled fields, `aria-invalid` + `aria-describedby`, `role="alert"` on errors, focus-visible rings, focus trap and Escape in every sheet, focus restored on close, and `prefers-reduced-motion` honoured. |

---

## Try these values

The mock API is seeded so every path — including the failures — is reachable on demand.

| Field | Input | Result |
|---|---|---|
| **Email** | any valid address | code sent |
| | anything starting `fail` | simulated send failure + toast |
| **OTP** | `123456` | verifies |
| | any other 6 digits | fails; three misses locks until resend |
| **Username** | `chetan`, `admin`, `test`, `john`, `party`, `extroverts` | taken |
| | anything else, 3–20 chars | available |
| **Date of birth** | a year making you under 18 | blocked |
| **Invite code** | `EXTRO30` | valid, +30 HVTs |
| | `VIBE20` / `PARTY10` | valid, +20 / +10 HVTs |
| | `FAILME` | forces a server error on sign-up |
| | anything else | invalid code |

---

## Tech stack

| | |
|---|---|
| **Framework** | React 18 (hooks + context, no state library) |
| **Build** | Vite 5 |
| **Styling** | Tailwind CSS 3.4.17, utility-first, no `@apply` in components |
| **Fonts** | Poppins + Playfair Display, self-hosted via `@fontsource` |
| **Images** | None — every background is a CSS gradient |
| **Dependencies** | React, React DOM, the two fonts. That's it. |

No component library, no form library, no validation library, no animation library. Validation,
the wizard state machine, the toast queue, the bottom sheet and the OTP control are all written
from scratch — that was the point of the exercise.

---

## Getting started

```bash
git clone https://github.com/your-username/extroverts-signup.git
cd extroverts-signup
npm install

npm run dev            # http://localhost:5173
```

| Script | Does |
|---|---|
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | Static production bundle in `dist/` |
| `npm run preview` | Serve the built bundle locally |
| `npm run build:single` | Build, then squash everything into one self-contained `.html` |

### Deploying

`dist/` is a static bundle — drag it onto [Netlify Drop](https://app.netlify.com/drop), or point
Vercel/GitHub Pages at the repo with build command `npm run build` and output directory `dist`.

`npm run build:single` produces `extroverts-signup-demo.html`: a single ~316 kB file with the
JavaScript, the Tailwind CSS and the Latin font subsets inlined. It opens by double-clicking,
with no server and no network connection. Useful for sharing or for recording a walkthrough.

---

## Project structure

```
tailwind.config.js         design tokens — colours, fonts, sizes, keyframes, bg-blobs
postcss.config.js
scripts/
  inline.mjs               dist/ → one self-contained html file
  shots.mjs                regenerates the screenshots in this README
src/
  App.jsx                  screen registry + browser-back wiring
  index.css                @tailwind layers + the few things utilities can't express
  context/
    SignupContext.jsx      wizard state, navigation, history stack
    ToastContext.jsx       global toast queue (max 2 visible)
  lib/
    api.js                 mock API — latency, ApiError, seeded failures
    validators.js          pure validation functions, shared by every screen
    cx.js                  class-name joiner
  components/
    Primitives.jsx         Screen, Mark, BrandRail, Steps, Button, TextField, Checkbox…
    OtpInput.jsx           the six-box code control
    Sheet.jsx              bottom sheet / modal with focus trap
    Toaster.jsx            renders the toast queue
    Icon.jsx               inline SVG set
  screens/                 one file per screen
  sheets/                  permission, account gate, DOB, pronouns, legal
```

**Validation lives in one place.** `validators.js` exports pure functions that take a value and
return an error string or `''`. The same function runs on change, on blur and on submit, so a
rule can never drift between the three — and the screens stay free of validation logic.

**Navigation is explicit.** `SignupContext` keeps a history stack rather than inferring the
previous screen, so a Back button always knows exactly where it came from, and `popstate` is
wired up so the browser's back button behaves the way a user expects.

---

<details>
<summary><b>Design system notes</b> — how the Tailwind config is organised</summary>

<br>

The design system lives in `tailwind.config.js` rather than in scattered arbitrary values:

- **Colours** — `ink`, `surface` (+ `raised` / `toast` / `card`), `brand`, `danger`, `ok`, `gold`
- **Fonts** — `font-sans` (Poppins), `font-display` (Playfair Display, for the wordmark)
- **Sizing** — `h-ctl` (the 60px control height), `h-otp`, `rounded-ctl`, `rounded-sheet`
- **Safe areas** — `pt-safe-top`, `pb-safe-bottom`, `pb-safe-nav` wrap `env(safe-area-inset-*)`,
  so notched phones are handled by a class rather than inline styles
- **Backdrop** — the whole colour field is one `bg-blobs` utility built from eight stacked
  radial gradients, which is why the project ships with zero image assets
- **Motion** — `animate-paneIn`, `animate-shake`, `animate-toastIn`, `animate-drift`,
  `animate-pingOut`, `animate-pop`
- **Breakpoints** — the default scale plus `sheet: 700px`, the width at which bottom sheets
  become centred modals. `lg` (1024px) is where the two-pane desktop layout starts.

Repeated class strings are encapsulated in components (`Button`, `TextField`, `Sheet`, `Screen`)
rather than in a CSS layer, so screen files stay readable. `src/index.css` is about 60 lines and
holds only what Tailwind has no utility for: base element defaults, the reduced-motion reset,
the animated `…` after LOCATION (keyframes that mutate `content`), the confetti keyframes, and a
`dvh`-with-`vh`-fallback helper. Each is commented with why it's there.

</details>

<details>
<summary><b>Accessibility</b> — what was done</summary>

<br>

- Every input has a real `<label>`; the OTP boxes are a labelled `role="group"` with per-digit
  `aria-label`s
- Errors set `aria-invalid` on the field, are linked with `aria-describedby`, and announce via
  `role="alert"`
- Toasts live in an `aria-live="polite"` region
- Sheets are `role="dialog" aria-modal="true"` with a focus trap, Escape to close, and focus
  restored to the trigger afterwards
- `:focus-visible` rings — keyboard users get them, pointer users don't
- Every interactive element is reachable and operable by keyboard, including the read-only
  fields that open pickers (Enter / Space)
- `@media (prefers-reduced-motion: reduce)` disables every animation, and the confetti is
  skipped entirely
- Colour is never the only signal — error states pair red with an icon and a text message

</details>

<details>
<summary><b>Regenerating the screenshots</b></summary>

<br>

```bash
npm run build
npm run preview          # in one shell
node scripts/shots.mjs   # in another
```

Requires `playwright` (`npm i -D playwright`). Screenshots land in `docs/screenshots/`.

</details>

---

## Disclaimer

This is an independent front-end replication built as a technical assessment exercise. It is
not affiliated with, endorsed by, or connected to the developers of the Extroverts app. No
account is created, no data is transmitted, and no email is ever sent — every "request" is a
timer. The name and wordmark belong to their respective owners; the code in this repository is
mine.

## License

[MIT](LICENSE) — do what you like with the code.
