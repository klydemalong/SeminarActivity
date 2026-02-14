// Data persistence and storage management for guestbook entries

const STORAGE_KEY = "guestbook_entries";

/**
 * Retrieves all guestbook entries from local storage
 *
 * @returns {array} - Array of entry objects {name, learn}
 */
function getEntriesFromStorage() {
  const savedData = localStorage.getItem(STORAGE_KEY);
  if (savedData) {
    return JSON.parse(savedData);
  }
  return [];
}

/**
 * Saves a new entry to local storage
 * Appends to existing entries
 *
 * @param {string} name - The user's name
 * @param {string} learn - What the user learned
 */
function saveToStorage(name, learn) {
  let entries = getEntriesFromStorage();
  entries.push({
    name: name,
    learn: learn,
    timestamp: new Date().toISOString(),
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

/**
 * Clears all guestbook entries from storage
 */
function clearAllEntries() {
  localStorage.removeItem(STORAGE_KEY);
}

/**
 * Deletes a specific entry from storage by index
 *
 * @param {number} index - The index of the entry to delete
 */
function deleteEntry(index) {
  let entries = getEntriesFromStorage();
  entries.splice(index, 1);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}
