# spec.md: WHAT we are building

## Goal
A small shop owner in Karachi keeps udhaar on paper and makes mistakes. We build one simple offline web page (Mini Khata) that records customers, udhaar and payments, shows who owes how much, and refuses bad entries with a clear message so the khata stays correct.

## Features
- Add a customer: name, phone number, udhaar limit (whole rupees).
- Add udhaar for a customer, with a date.
- Receive a payment from a customer, with a date.
- Show every customer in a list with their balance (how much they owe).
- Show a clear message when an action is refused.

## Rules
(Use the same numbers as client-brief.md.)
- R1: A customer needs a name, a phone number and an udhaar limit (whole rupees, above 0). Two customers cannot have the same phone number.
- R2: Udhaar and payment amounts are whole rupees, more than 0.
- R3: Balance = all udhaar minus all payments. Each customer has a separate balance.
- R4: New udhaar cannot take the balance above the limit. Exactly at the limit is allowed.
- R5: A payment cannot be more than the balance.
- R6: If something is refused, nothing changes and the page shows a clear message.
- R7: The data is still there after refreshing the page.

## Edge cases
(What can go wrong? What should the app do then?)
- Name or phone left empty when adding a customer -> refuse with a clear message (R1).
- Limit or amount is 0, negative, or has paise (not a whole rupee) -> refuse, nothing changes (R1, R2).
- Udhaar or payment given for a phone number with no customer -> refuse with a clear message (R3, R6).
- Udhaar that would push the balance over the limit by even Re 1 -> refuse, balance stays the same (R4, R6).
- Payment bigger than the balance by even Re 1 -> refuse, balance stays the same (R5, R6).
- Same phone number entered twice for a new customer -> refuse, first customer stays (R1, R6).
- Phone numbers are compared as typed (text, e.g. "0300-1"), so only an exact match counts as a duplicate.
- First open with no saved data -> start with an empty customer list, no error (R7).
- Saved data missing or unreadable in the browser -> start empty instead of crashing the page (R7).

## Not included
(What are we NOT building?)
- Login / accounts.
- Online payment.
- SMS or any messages sent out.
- No server or internet needed: everything runs in the browser and is saved on this device only.
- No cloud sync between devices, no reports or printing.

## Change log
- Version 1: first version
