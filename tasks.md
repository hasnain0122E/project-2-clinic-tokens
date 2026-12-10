# tasks.md: small steps in order

Do one task at a time. Stop after each one for checking.

- [ ] Task 1 (R1, R6): In logic.js, make `createClinic`, `getTokens` and `book` with name/phone checks and numbering. Check: T1 and T2 pass; a blank name or a phone with letters is refused.
- [ ] Task 2 (R2, R3, R6): Refuse a duplicate waiting phone and bookings over the limit. Check: T3 and T4 pass; the same phone typed with spaces instead of dashes is refused.
- [ ] Task 3 (R4, R6): Add `cancel`. Check: T5 and T6 pass; cancelling an unknown or cancelled token is refused.
- [ ] Task 4 (R5, R6): Add `callNext`. Check: T7 and T8 pass; a called token cannot be cancelled.
- [ ] Task 5 (R1 to R6): Build index.html and ui.js: form, buttons, token list, messages. Check: try each action and each refusal on the page.
- [ ] Task 6 (R7): Save and load with localStorage in ui.js. Check: refresh the page and the tokens and statuses are still there; the next booking gets the next number.
