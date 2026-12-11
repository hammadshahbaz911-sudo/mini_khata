// The 8 given tests. Do not change them. Add your own at the bottom.
function shop() { const k = createKhata(); accepted(k.addCustomer({ name: "Ahmed", phone: "0300-1", limit: 5000 }), "Add customer"); return k; }

test("T1 (R3) Udhaar of 1,500 makes the balance 1,500", () => {
  const k = shop(); accepted(k.addUdhaar("0300-1", 1500, "2026-12-01")); equal(k.getBalance("0300-1"), 1500, "Balance");
});
test("T2 (R3) Payment of 500 makes the balance 1,000", () => {
  const k = shop(); k.addUdhaar("0300-1", 1500, "2026-12-01"); accepted(k.addPayment("0300-1", 500, "2026-12-02")); equal(k.getBalance("0300-1"), 1000, "Balance");
});
test("T3 (R1) The same phone number twice is refused", () => {
  const k = shop(); refused(k.addCustomer({ name: "Sara", phone: "0300-1", limit: 3000 }), "Second customer");
});
test("T4 (R2) Amounts of 0 and -100 are refused", () => {
  const k = shop(); refused(k.addUdhaar("0300-1", 0, "2026-12-01"), "Amount 0"); refused(k.addUdhaar("0300-1", -100, "2026-12-01"), "Amount -100"); equal(k.getBalance("0300-1"), 0, "Balance");
});
test("T5 (R4) Udhaar exactly up to the limit is accepted", () => {
  const k = shop(); k.addUdhaar("0300-1", 4000, "2026-12-01"); accepted(k.addUdhaar("0300-1", 1000, "2026-12-02")); equal(k.getBalance("0300-1"), 5000, "Balance");
});
test("T6 (R4, R6) Rs 1 above the limit is refused and the balance stays the same", () => {
  const k = shop(); k.addUdhaar("0300-1", 5000, "2026-12-01"); refused(k.addUdhaar("0300-1", 1, "2026-12-02")); equal(k.getBalance("0300-1"), 5000, "Balance");
});
test("T7 (R5) A payment bigger than the balance is refused", () => {
  const k = shop(); k.addUdhaar("0300-1", 1000, "2026-12-01"); refused(k.addPayment("0300-1", 1001, "2026-12-02")); equal(k.getBalance("0300-1"), 1000, "Balance");
});
test("T8 (R3) Two customers have separate balances", () => {
  const k = shop(); accepted(k.addCustomer({ name: "Sara", phone: "0300-2", limit: 3000 })); k.addUdhaar("0300-1", 700, "2026-12-01"); k.addUdhaar("0300-2", 200, "2026-12-01");
  equal(k.getBalance("0300-1"), 700, "Ahmed"); equal(k.getBalance("0300-2"), 200, "Sara");
});

// MY TESTS (write these after the client change)
// test("T9 (R8) ...", () => { ... });

// Task 2 checks (R1, R6)
test("X1 (R1) A customer with an empty name is refused with a message", () => {
  const k = createKhata(); refused(k.addCustomer({ name: "  ", phone: "0300-9", limit: 1000 }), "Empty name"); equal(k.getData().customers.length, 0, "Customers");
});
test("X2 (R1) A limit of 0 is refused with a message", () => {
  const k = createKhata(); refused(k.addCustomer({ name: "Ali", phone: "0300-9", limit: 0 }), "Limit 0"); equal(k.getData().customers.length, 0, "Customers");
});

// Task 3 checks (R2, R3)
test("X3 (R3) Udhaar for an unknown phone number is refused with a message", () => {
  const k = shop(); refused(k.addUdhaar("0300-7", 500, "2026-12-01"), "Unknown phone"); equal(k.getBalance("0300-7"), 0, "Balance");
});
test("X4 (R2) An amount with paise (100.5) is refused with a message", () => {
  const k = shop(); refused(k.addUdhaar("0300-1", 100.5, "2026-12-01"), "100.5"); equal(k.getBalance("0300-1"), 0, "Balance");
});

// Task 5 checks (R2, R5, R6)
test("X5 (R2) A payment of 0 is refused with a message", () => {
  const k = shop(); k.addUdhaar("0300-1", 1000, "2026-12-01"); refused(k.addPayment("0300-1", 0, "2026-12-02"), "Payment 0"); equal(k.getBalance("0300-1"), 1000, "Balance");
});

// Task 6 checks (R3): udhaar and payments of two customers stay separate
test("X6 (R3) Two customers with udhaar and payments keep separate balances", () => {
  const k = shop(); accepted(k.addCustomer({ name: "Sara", phone: "0300-2", limit: 3000 }));
  k.addUdhaar("0300-1", 1500, "2026-12-01"); k.addPayment("0300-1", 500, "2026-12-02");
  k.addUdhaar("0300-2", 800, "2026-12-01"); k.addPayment("0300-2", 300, "2026-12-02");
  equal(k.getBalance("0300-1"), 1000, "Ahmed"); equal(k.getBalance("0300-2"), 500, "Sara");
});
