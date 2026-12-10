# plan.md: HOW we will build it

Only HTML, CSS and JavaScript. Nothing to install, no build step. Normal script tags.

## Files
- index.html: the page (large "Now serving" number, booking form, "Call next" button, message area, token list with cancel buttons). Loads logic.js, then ui.js.
- logic.js: the rules only. It does not touch the page or localStorage.
- ui.js: handles the buttons (including show/hide phone), shows messages, "Now serving" and the list, saves and loads with localStorage.
- tests.js: tests T1 to T8 (not changed); our own tests (T9, T10) go at the bottom.
- test-tool.js, tests.html: not changed.

## Data
- A list of tokens: `[{ token: 1, name: "Ali", phone: "0300-1234567", status: "waiting" }]`
- Status is "waiting", "called" or "cancelled".
- Tokens are never removed, so the next number is the highest token + 1 and cancelled numbers are never reused.
- The phone is saved as typed; spaces and dashes are removed only when comparing.
- The list is saved in localStorage after every successful change.
- "Now serving" is worked out from the list (the highest called token), so nothing new is saved.
- Which phones are shown is not saved, so a refresh masks them all (R8).

## Functions
- `createClinic({ limit = 20, tokens = [] })`: makes a clinic, optionally from saved data (R3, R7).
- `book({ name, phone })`: checks name and phone (R1), duplicate waiting phone (R2), daily limit (R3). Returns `{ ok: true, token }`.
- `cancel(token)`: only a waiting token (R4). Returns `{ ok: true }`.
- `callNext()`: lowest waiting token becomes called (R5). Returns `{ ok: true, token }`.
- `getTokens()`: returns the list of tokens (with full phones).
- `nowServing()`: returns the highest called token number, or `null` if nobody has been called (R8). Call next always goes upwards, so this is the most recent call.
- `maskPhone(phone)`: a separate function. It drops spaces and dashes, then shows "•" for every digit except the last 3. With 3 digits or fewer, all are hidden (R8).
- Any refusal returns `{ ok: false, error: "clear message" }` and changes nothing (R6).
- ui.js: shows the error message (R6), saves and reloads the list (R7), shows "Now serving" and masked phones with show/hide buttons (R8).

## How we will test
- Open tests.html in the browser: T1 to T10 must pass.
- T9 (R8): "Now serving" is `null` at first, then 1 after one call, then 2 after another.
- T10 (R8): `maskPhone("0300-1234567")` gives "••••••••567", and `maskPhone("12")` gives "••".
- By hand on index.html: try each action and each edge case in spec.md.
- Refresh the page and check the tokens are still there.
