// logic.js: the rules only. It must not touch the page or localStorage.

function createKhata(savedData) {
  // R7: start from saved data, or start empty when there is none.
  var data = (savedData && typeof savedData === "object") ? savedData : { customers: [], udhaar: [], payments: [] };
  if (!Array.isArray(data.customers)) data.customers = [];
  if (!Array.isArray(data.udhaar)) data.udhaar = [];
  if (!Array.isArray(data.payments)) data.payments = [];

  // Helper: find a customer by phone (phone is compared as typed).
  function findCustomer(phone) {
    for (var i = 0; i < data.customers.length; i++) {
      if (data.customers[i].phone === phone) return data.customers[i];
    }
    return null;
  }

  // R1 + R6: add a customer, or refuse with a clear message and change nothing.
  function addCustomer(input) {
    var name = (input && typeof input.name === "string") ? input.name.trim() : "";
    var phone = (input && input.phone != null) ? String(input.phone).trim() : "";
    var limit = input ? input.limit : undefined;

    if (!name) return { ok: false, error: "Name is required." };
    if (!phone) return { ok: false, error: "Phone number is required." };
    if (typeof limit !== "number" || !isFinite(limit) || Math.floor(limit) !== limit || limit <= 0) {
      return { ok: false, error: "Udhaar limit must be a whole number of rupees above 0." };
    }
    for (var i = 0; i < data.customers.length; i++) {
      if (data.customers[i].phone === phone) {
        return { ok: false, error: "A customer with phone number " + phone + " already exists." };
      }
    }

    data.customers.push({ name: name, phone: phone, limit: limit });
    return { ok: true };
  }

  // R2 + R3: record udhaar for a known customer, whole rupees only.
  function addUdhaar(phone, amount, date) {
    var p = (phone != null) ? String(phone).trim() : "";
    var customer = findCustomer(p);
    if (!customer) return { ok: false, error: "There is no customer with phone number " + p + "." };
    if (typeof amount !== "number" || !isFinite(amount) || Math.floor(amount) !== amount || amount <= 0) {
      return { ok: false, error: "Udhaar amount must be a whole number of rupees above 0." };
    }
    // R4: the balance may not go above the limit; exactly at the limit is allowed.
    if (getBalance(p) + amount > customer.limit) {
      return { ok: false, error: "This udhaar would go above the limit of Rs " + customer.limit + ". Balance is Rs " + getBalance(p) + "." };
    }
    data.udhaar.push({ phone: p, amount: amount, date: date });
    return { ok: true };
  }

  // R2 + R5 + R6: record a payment, whole rupees only, never more than the balance.
  function addPayment(phone, amount, date) {
    var p = (phone != null) ? String(phone).trim() : "";
    var customer = findCustomer(p);
    if (!customer) return { ok: false, error: "There is no customer with phone number " + p + "." };
    if (typeof amount !== "number" || !isFinite(amount) || Math.floor(amount) !== amount || amount <= 0) {
      return { ok: false, error: "Payment amount must be a whole number of rupees above 0." };
    }
    if (amount > getBalance(p)) {
      return { ok: false, error: "A payment cannot be more than the balance of Rs " + getBalance(p) + "." };
    }
    data.payments.push({ phone: p, amount: amount, date: date });
    return { ok: true };
  }

  // R3: balance = all udhaar minus all payments for this phone.
  function getBalance(phone) {
    var p = (phone != null) ? String(phone).trim() : "";
    var total = 0;
    for (var i = 0; i < data.udhaar.length; i++) {
      if (data.udhaar[i].phone === p) total += data.udhaar[i].amount;
    }
    for (var j = 0; j < data.payments.length; j++) {
      if (data.payments[j].phone === p) total -= data.payments[j].amount;
    }
    return total;
  }

  // R7: hand the data back so ui.js can save it.
  function getData() {
    return data;
  }

  return {
    addCustomer: addCustomer,
    addUdhaar: addUdhaar,
    addPayment: addPayment,
    getBalance: getBalance,
    getData: getData
  };
}
