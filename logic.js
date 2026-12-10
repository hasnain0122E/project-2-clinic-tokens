// The clinic rules only. No page code and no localStorage here.

// R8: hide every digit except the last 3. Very short numbers are fully hidden.
function maskPhone(phone) {
  const digits = String(phone).replace(/[ -]/g, "");
  const shown = digits.length > 3 ? digits.slice(-3) : "";
  return "•".repeat(digits.length - shown.length) + shown;
}

function createClinic({ limit = 20, tokens = [] } = {}) {
  const list = tokens.map(t => ({ ...t }));

  function refuse(error) {
    return { ok: false, error };
  }

  // "0300-1234567", "0300 1234567" and "03001234567" are the same phone
  function digitsOnly(phone) {
    return phone.replace(/[ -]/g, "");
  }

  function book({ name, phone } = {}) {
    const cleanName = String(name || "").trim();
    const cleanPhone = String(phone || "").trim();

    // R1: name and phone are needed
    if (!cleanName) return refuse("Please enter the patient's name.");
    if (!cleanPhone) return refuse("Please enter a phone number.");
    if (!/^[0-9 -]+$/.test(cleanPhone) || !/[0-9]/.test(cleanPhone)) {
      return refuse("The phone number can only have digits, spaces and dashes.");
    }

    // R2: one phone cannot have two waiting tokens
    const alreadyWaiting = list.some(t => t.status === "waiting" && digitsOnly(t.phone) === digitsOnly(cleanPhone));
    if (alreadyWaiting) return refuse("This phone number already has a waiting token.");

    // R3: cancelled tokens do not count towards the limit
    const counted = list.filter(t => t.status !== "cancelled").length;
    if (counted >= limit) return refuse("The daily limit of " + limit + " patients is reached.");

    // R1: tokens start at 1 and go up by 1
    const token = list.reduce((highest, t) => Math.max(highest, t.token), 0) + 1;
    list.push({ token, name: cleanName, phone: cleanPhone, status: "waiting" });
    return { ok: true, token };
  }

  function cancel(token) {
    const found = list.find(t => t.token === token);

    // R4: only a waiting token can be cancelled
    if (!found) return refuse("Token " + token + " does not exist.");
    if (found.status !== "waiting") return refuse("Token " + token + " is already " + found.status + ", so it cannot be cancelled.");

    // The token stays in the list, so its number is never used again
    found.status = "cancelled";
    return { ok: true };
  }

  function callNext() {
    // R5: pick the lowest waiting token
    const next = list.filter(t => t.status === "waiting").sort((a, b) => a.token - b.token)[0];

    // R6: nobody waiting changes nothing
    if (!next) return refuse("Nobody is waiting.");

    next.status = "called";
    return { ok: true, token: next.token };
  }

  // R8: calls always go upwards, so the highest called token is the latest one
  function nowServing() {
    const called = list.filter(t => t.status === "called").map(t => t.token);
    return called.length ? Math.max(...called) : null;
  }

  function getTokens() {
    return list.map(t => ({ ...t }));
  }

  return { book, cancel, callNext, nowServing, getTokens };
}
