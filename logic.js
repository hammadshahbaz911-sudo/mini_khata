// logic.js: the rules only. It must not touch the page or localStorage.

function createKhata(savedData) {
  // R7: start from saved data, or start empty when there is none.
  var data = (savedData && typeof savedData === "object") ? savedData : { customers: [], udhaar: [], payments: [] };
  if (!Array.isArray(data.customers)) data.customers = [];
  if (!Array.isArray(data.udhaar)) data.udhaar = [];
  if (!Array.isArray(data.payments)) data.payments = [];

  // Task 1 skeleton (R3): always 0 for now. Counting udhaar/payments comes in Tasks 3 and 5.
  function getBalance(phone) {
    return 0;
  }

  // R7: hand the data back so ui.js can save it.
  function getData() {
    return data;
  }

  return {
    getBalance: getBalance,
    getData: getData
  };
}
