# plan.md: HOW we will build it

Only HTML, CSS and JavaScript. Nothing to install, no build step. Normal script tags.

## Files
- index.html: the page (booking form, "Call next" button, message area, token list with cancel buttons). Loads logic.js, then ui.js.
- logic.js: the rules only. It does not touch the page or localStorage.
- ui.js: handles the buttons, shows messages and the list, saves and loads with localStorage.
- tests.js: tests T1 to T8 (not changed); our own tests go at the bottom.
- test-tool.js, tests.html: not changed.

## Data
- A list of tokens: `[{ token: 1, name: "Ali", phone: "0300-1234567", status: "waiting" }]`
- Status is "waiting", "called" or "cancelled".
- Tokens are never removed, so the next number is the highest token + 1 and cancelled numbers are never reused.
- The phone is saved as typed; spaces and dashes are removed only when comparing.
- The list is saved in localStorage after every successful change.

## Functions
- `createClinic({ limit = 20, tokens = [] })`: makes a clinic, optionally from saved data (R3, R7).
- `book({ name, phone })`: checks name and phone (R1), duplicate waiting phone (R2), daily limit (R3). Returns `{ ok: true, token }`.
- `cancel(token)`: only a waiting token (R4). Returns `{ ok: true }`.
- `callNext()`: lowest waiting token becomes called (R5). Returns `{ ok: true, token }`.
- `getTokens()`: returns the list of tokens.
- Any refusal returns `{ ok: false, error: "clear message" }` and changes nothing (R6).
- ui.js: shows the error message (R6), saves and reloads the list (R7).

## How we will test
- Open tests.html in the browser: T1 to T8 must pass.
- By hand on index.html: try each action and each edge case in spec.md.
- Refresh the page and check the tokens are still there.
