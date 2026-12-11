# tasks.md: small steps in order

Write 5 to 8 tasks. Each one needs its rule numbers and a check.

- [ ] Task 1 (R3, R7): Write the logic.js skeleton: createKhata(savedData) that starts empty or from saved data, getBalance(phone) returning 0, and getData(). Check: tests.html opens with no console errors and the page shows the test results (some tests still fail - that is fine).
- [ ] Task 2 (R1, R6): Write addCustomer({ name, phone, limit }) - refuse empty name or phone, limit not a whole number above 0, or a phone number already used. Check: T3 passes, and a new test with an empty name and one with limit 0 are refused with a message.
- [ ] Task 3 (R2, R3): Write addUdhaar(phone, amount, date) for a known customer, whole rupees only, and make getBalance count udhaar. Check: T1 and T4 pass.
- [ ] Task 4 (R4, R6): Add the limit check to addUdhaar - refuse when balance + amount goes above the limit, exactly at the limit is allowed, and nothing changes on refusal. Check: T5 and T6 pass.
- [ ] Task 5 (R2, R5, R6): Write addPayment(phone, amount, date) - whole rupees only, cannot be more than the balance, balance goes down on success and stays the same on refusal. Check: T2 and T7 pass.
- [ ] Task 6 (R3): Confirm each customer keeps a separate balance and re-check all rules together. Check: T8 passes and all tests T1 to T8 show PASS in tests.html.
- [ ] Task 7 (R1, R2, R4, R5, R6): Build index.html and ui.js - the three forms, the buttons, the customer table with balances, and the message area; show the logic error message when something is refused. Check: in the browser, each refusal (duplicate phone, amount 0, over the limit, over-payment) shows a clear message and the table does not change.
- [ ] Task 8 (R7): Save with localStorage in ui.js - save after every accepted action and load into createKhata on open. Check: refresh index.html and the customers, udhaar, payments and balances are still there; tests.html still passes.
