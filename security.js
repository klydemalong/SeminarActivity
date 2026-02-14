// Security and validation logic for the guestbook application

/**
 * Validates user input for name and learning content
 * Prevents empty submissions and validates input length
 *
 * @param {string} name - The user's name
 * @param {string} learn - What the user learned
 * @returns {object} - {isValid: boolean, error: string}
 */
function validateInput(name, learn) {
  if (name === "" || learn === "") {
    return {
      isValid: false,
      error: "Please fill in both fields!",
    };
  }

  if (name.length > 100) {
    return {
      isValid: false,
      error: "Name is too long (max 100 characters)",
    };
  }

  if (learn.length > 500) {
    return {
      isValid: false,
      error: "Learning content is too long (max 500 characters)",
    };
  }

  return {
    isValid: true,
    error: null,
  };
}

/**
 * Sanitizes user input to prevent XSS attacks
 * Escapes HTML special characters
 *
 * @param {string} input - The input string to sanitize
 * @returns {string} - The sanitized string
 */
function sanitizeInput(input) {
  const div = document.createElement("div");
  div.textContent = input;
  return div.innerHTML;
}
