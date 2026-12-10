# spec.md: WHAT we are building

## Goal
Patients at a small clinic crowd the desk and argue about their turn. This is a simple page for the receptionist that gives token numbers and calls the next patient.

## Features
- Book a token (name, phone)
- Cancel a token
- Call the next patient
- Show all tokens (number, name, phone) with their status: waiting, called or cancelled

## Rules
(Same numbers as client-brief.md.)
- R1: A booking needs a name and a phone number. Neither can be blank. The phone may contain only digits, spaces and dashes, with at least one digit (no length rule). Tokens start at 1 and go up by 1.
- R2: One phone number cannot have two waiting tokens. Spaces and dashes are ignored when comparing, so "0300-1234567", "0300 1234567" and "03001234567" are the same phone. After being called or cancelled, the patient can book again.
- R3: The daily limit is 20 patients. Cancelled tokens do not count. Called patients do count.
- R4: Only a waiting token can be cancelled. A cancelled number is never used again.
- R5: "Call next" picks the lowest waiting token and marks it called.
- R6: If something is refused, or nobody is waiting, nothing changes and the page shows a clear message.
- R7: The data is still there after refreshing the page.

## Edge cases
- Name or phone is blank or only spaces: refuse the booking.
- Phone contains letters or other symbols, or has no digit: refuse the booking.
- Same phone typed differently while its token is waiting: refuse the booking.
- 20 tokens are already waiting or called: refuse the booking.
- Cancelling a called, cancelled or unknown token: refuse.
- "Call next" when nobody is waiting: refuse.
- Every refusal changes nothing and shows a clear message.

## Not included
- Login
- SMS
- Automatic new day (this version is for one day only)
- Reset button

## Change log
- Version 1: first version
