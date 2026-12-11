# plan.md: HOW we will build it

## Files
(What does each file do?)
- index.html - the page: title, three forms (add customer, add udhaar, receive payment), a table of customers with balances, a message area for R6 messages, and a small <style> block. Loads scripts with normal script tags: logic.js first, then ui.js.
- ui.js - the buttons and saving: reads the form inputs, calls the logic functions, shows the returned message, renders the customer table, and saves/loads the data with localStorage (R7). It never decides the rules itself.
- logic.js - the rules only (R1-R5, R6 inside each function): checks, balances, and the data structure. It must not touch the page or localStorage. Exposes createKhata(savedData).
- tests.html, test-tool.js, tests.js - the given test runner and tests T1 to T8. Not changed.
- No build step, no packages: open the files in a browser.

## Data
(What do we save, and what does it look like?)
One JSON object, saved in localStorage under the key "mini-khata-v1":

```js
{
  "customers": [
    { "name": "Ahmed", "phone": "0300-1", "limit": 5000 }
  ],
  "udhaar": [
    { "phone": "0300-1", "amount": 1500, "date": "2026-12-01" }
  ],
  "payments": [
    { "phone": "0300-1", "amount": 500, "date": "2026-12-02" }
  ]
}
```

- phone is text (e.g. "0300-1"), limit/amount are whole rupees (numbers), date is "YYYY-MM-DD".
- logic.js only receives this object (createKhata(savedData)) and gives it back (getData()). ui.js is the only file that reads and writes localStorage.

## Functions
(Which function follows which rule?)
In logic.js, all return { ok: true } or { ok: false, error: "clear message" } where stated:
- createKhata(savedData) - builds the khata from saved data, or starts empty if none. (R7 data handover)
- addCustomer({ name, phone, limit }) - checks name and phone are not empty, limit is a whole number > 0, phone not used before. (R1, R6)
- addUdhaar(phone, amount, date) - checks customer exists, amount is a whole rupee > 0, balance + amount <= limit; on any failure nothing is stored. (R2, R3, R4, R6)
- addPayment(phone, amount, date) - checks customer exists, amount is a whole rupee > 0, amount <= balance; on any failure nothing is stored. (R2, R3, R5, R6)
- getBalance(phone) - sum of that phone's udhaar minus sum of its payments. (R3)
- getData() - returns the current data so ui.js can save it. (R7)

In ui.js:
- load() / save() - read and write localStorage, pass saved data to createKhata. (R7)
- render() - draws the customer table with balances from getBalance. (R3)
- submit handlers for the three buttons - call the logic functions, show the returned error or a success message. (R6)

## How we will test
- Open tests.html in a browser: all given tests T1 to T8 must pass. test-tool.js, tests.html and T1 to T8 are never changed.
- Add our own extra tests at the bottom of tests.js only (empty name, unknown phone, non-whole amount, first-open empty data).
- Manual checks in index.html: add a customer; add udhaar exactly to the limit (accepted) and Re 1 over (refused with a message, balance unchanged); pay more than the balance (refused); refresh the page and confirm customers and balances are still there.
- After any change, re-open tests.html and confirm all tests still pass.
