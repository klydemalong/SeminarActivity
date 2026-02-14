// Main application logic and event handlers

/**
 * Handles adding a new entry to the guestbook
 * Orchestrates validation, storage, and UI updates
 */
function addEntry() {
  const name = document.getElementById("nameInput").value;
  const learn = document.getElementById("learnInput").value;

  // Step 1: Validate input (Security)
  const validation = validateInput(name, learn);
  if (!validation.isValid) {
    alert(validation.error);
    return;
  }

  // Step 2: Render entry to UI
  renderEntry(name, learn);

  // Step 3: Save to storage (Data Persistence)
  saveToStorage(name, learn);

  // Step 4: Clear input fields
  clearInputFields();
}

/**
 * Initializes the application on page load
 * Restores previously saved entries
 */
function initializeApp() {
  renderAllStoredEntries();
}

// Initialize app when DOM is ready
window.onload = function () {
  initializeApp();
};
