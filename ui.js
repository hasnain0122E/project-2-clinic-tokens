// The page: buttons, messages, the token list and saving. The rules are in logic.js.

// R7: the tokens are saved in the browser, so a refresh does not lose them
const STORAGE_KEY = "clinic-tokens";
const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
const clinic = createClinic({ tokens: saved });

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(clinic.getTokens()));
}

const form = document.getElementById("book-form");
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const message = document.getElementById("message");
const tokenList = document.getElementById("token-list");
const emptyNote = document.getElementById("empty");
const nowServing = document.getElementById("now-serving");

// R8: tokens whose full phone is showing. Not saved, so a refresh hides them all.
const shownPhones = new Set();

function phoneCell(t) {
  const shown = shownPhones.has(t.token);
  const cell = document.createElement("td");
  const number = document.createElement("span");
  number.textContent = shown ? t.phone : maskPhone(t.phone);

  const button = document.createElement("button");
  button.type = "button";
  button.className = "toggle-phone";
  button.textContent = shown ? "Hide" : "Show";
  button.addEventListener("click", () => {
    if (shown) shownPhones.delete(t.token);
    else shownPhones.add(t.token);
    showTokens();
  });

  cell.appendChild(number);
  cell.appendChild(button);
  return cell;
}

function textCell(value) {
  const cell = document.createElement("td");
  // textContent shows names as plain text, never as HTML
  cell.textContent = value;
  return cell;
}

// R6: show a clear message, green when it worked and red when refused
function showMessage(result, successText) {
  message.textContent = result.ok ? successText : result.error;
  message.className = result.ok ? "ok" : "error";
}

function showTokens() {
  const tokens = clinic.getTokens();
  // R8: the large number patients look at
  nowServing.textContent = clinic.nowServing() ?? "-";
  emptyNote.hidden = tokens.length > 0;
  tokenList.textContent = "";

  for (const t of tokens) {
    const row = document.createElement("tr");
    row.className = t.status;

    row.appendChild(textCell(t.token));
    row.appendChild(textCell(t.name));
    row.appendChild(phoneCell(t));
    row.appendChild(textCell(t.status));

    const actionCell = document.createElement("td");
    if (t.status === "waiting") {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = "Cancel";
      button.addEventListener("click", () => {
        showMessage(clinic.cancel(t.token), "Token " + t.token + " cancelled.");
        save();
        showTokens();
      });
      actionCell.appendChild(button);
    }
    row.appendChild(actionCell);
    tokenList.appendChild(row);
  }
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const result = clinic.book({ name: nameInput.value, phone: phoneInput.value });
  showMessage(result, "Booked token " + result.token + ".");
  // Keep what was typed if refused, so it can be corrected
  if (result.ok) {
    save();
    form.reset();
    nameInput.focus();
  }
  showTokens();
});

document.getElementById("call-next").addEventListener("click", () => {
  const result = clinic.callNext();
  showMessage(result, "Now calling token " + result.token + ".");
  save();
  showTokens();
});

showTokens();
