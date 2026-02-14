// UI rendering and user interface tasks for the guestbook

const list = document.getElementById("guest-list");

/**
 * Renders a single guestbook entry in the DOM
 *
 * @param {string} name - The user's name
 * @param {string} learn - What the user learned
 */
function renderEntry(name, learn) {
  const li = document.createElement("li");
  li.className = "guest-entry";

  const sanitizedName = sanitizeInput(name);
  const sanitizedLearn = sanitizeInput(learn);

  li.innerHTML = `<div class="guest-info"><strong>${sanitizedName}</strong><span>Learned: ${sanitizedLearn}</span></div>`;
  list.appendChild(li);
}

/**
 * Clears all entries from the DOM
 */
function clearAllRenderedEntries() {
  list.innerHTML = "";
}

/**
 * Renders all stored entries on page load
 */
function renderAllStoredEntries() {
  clearAllRenderedEntries();
  const entries = getEntriesFromStorage();
  entries.forEach((entry) => {
    renderEntry(entry.name, entry.learn);
  });
}

/**
 * Clears input fields after submission
 */
function clearInputFields() {
  document.getElementById("nameInput").value = "";
  document.getElementById("learnInput").value = "";
}
