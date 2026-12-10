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

// R6: show a clear message, green when it worked and red when refused
function showMessage(result, successText) {
  message.textContent = result.ok ? successText : result.error;
  message.className = result.ok ? "ok" : "error";
}

function showTokens() {
  const tokens = clinic.getTokens();
  emptyNote.hidden = tokens.length > 0;
  tokenList.textContent = "";

  for (const t of tokens) {
    const row = document.createElement("tr");
    row.className = t.status;

    // textContent shows names as plain text, never as HTML
    for (const value of [t.token, t.name, t.phone, t.status]) {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    }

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
