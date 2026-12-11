// logic.js: the rules only. It must not touch the page or localStorage.

function createKhata(savedData) {
  // R7: start from saved data, or start empty when there is none.
  var data = (savedData && typeof savedData === "object") ? savedData : { customers: [], udhaar: [], payments: [] };
  if (!Array.isArray(data.customers)) data.customers = [];
  if (!Array.isArray(data.udhaar)) data.udhaar = [];
  if (!Array.isArray(data.payments)) data.payments = [];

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

  // Task 1 skeleton (R3): always 0 for now. Counting udhaar/payments comes in Tasks 3 and 5.
  function getBalance(phone) {
    return 0;
  }

  // R7: hand the data back so ui.js can save it.
  function getData() {
    return data;
  }

  return {
    addCustomer: addCustomer,
    getBalance: getBalance,
    getData: getData
  };
}
