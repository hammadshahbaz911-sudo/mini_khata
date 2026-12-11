// ui.js: buttons, messages and rendering. The rules live in logic.js.
// This file never decides a rule itself - it only shows what logic.js answers.

// R7: one key in localStorage holds everything we save.
var STORAGE_KEY = "mini-khata-v1";

// Load saved data on open. Missing or unreadable data -> start empty, never crash.
function loadKhata() {
  try {
    var raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createKhata();
    return createKhata(JSON.parse(raw));
  } catch (e) {
    return createKhata();
  }
}

// Save after every accepted action.
function saveKhata() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(khata.getData()));
  } catch (e) {
    // Storage unavailable (e.g. private mode): keep working in memory, do not crash.
  }
}

var khata = loadKhata();

// Turn a form value into a number, or NaN when it is empty.
function numberOrNaN(value) {
  var raw = String(value).trim();
  return raw === "" ? NaN : Number(raw);
}

// R6: always show a clear message - the error from logic.js, or a short success note.
function showResult(result, successText) {
  var box = document.getElementById("message");
  box.textContent = result.ok ? successText : result.error;
  box.className = "message " + (result.ok ? "ok" : "error");
  box.hidden = false;
}

// R3: draw the table - every customer with their own balance.
function render() {
  var data = khata.getData();
  var tbody = document.getElementById("customer-rows");
  tbody.innerHTML = "";
  for (var i = 0; i < data.customers.length; i++) {
    var c = data.customers[i];
    var tr = document.createElement("tr");
    var cells = [c.name, c.phone, "Rs " + c.limit, "Rs " + khata.getBalance(c.phone)];
    for (var j = 0; j < cells.length; j++) {
      var td = document.createElement("td");
      td.textContent = cells[j];
      if (j === 3) td.className = "balance";
      tr.appendChild(td);
    }
    tbody.appendChild(tr);
  }
  document.getElementById("empty-note").hidden = data.customers.length > 0;
}

// Default date fields to today (local time).
function todayString() {
  var d = new Date();
  var m = String(d.getMonth() + 1);
  var day = String(d.getDate());
  return d.getFullYear() + "-" + (m.length < 2 ? "0" + m : m) + "-" + (day.length < 2 ? "0" + day : day);
}

document.getElementById("customer-form").addEventListener("submit", function (e) {
  e.preventDefault();
  var result = khata.addCustomer({
    name: document.getElementById("customer-name").value,
    phone: document.getElementById("customer-phone").value,
    limit: numberOrNaN(document.getElementById("customer-limit").value)
  });
  showResult(result, "Customer added.");
  if (result.ok) { this.reset(); saveKhata(); render(); }   // on refusal: nothing changes
});

document.getElementById("udhaar-form").addEventListener("submit", function (e) {
  e.preventDefault();
  var result = khata.addUdhaar(
    document.getElementById("udhaar-phone").value,
    numberOrNaN(document.getElementById("udhaar-amount").value),
    document.getElementById("udhaar-date").value
  );
  showResult(result, "Udhaar added.");
  if (result.ok) { this.reset(); document.getElementById("udhaar-date").value = todayString(); saveKhata(); render(); }
});

document.getElementById("payment-form").addEventListener("submit", function (e) {
  e.preventDefault();
  var result = khata.addPayment(
    document.getElementById("payment-phone").value,
    numberOrNaN(document.getElementById("payment-amount").value),
    document.getElementById("payment-date").value
  );
  showResult(result, "Payment received.");
  if (result.ok) { this.reset(); document.getElementById("payment-date").value = todayString(); saveKhata(); render(); }
});

// Start: date fields show today, table shows what we have.
document.getElementById("udhaar-date").value = todayString();
document.getElementById("payment-date").value = todayString();
render();
