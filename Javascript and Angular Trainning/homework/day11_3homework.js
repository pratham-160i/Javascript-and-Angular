// Grab elements
const form = document.querySelector("#reg-form");
const nameField = document.querySelector("#name-field");
const welcome = document.querySelector("#welcome");

// Submit event
form.addEventListener("submit", (e) => {
  // Prevent page reload
  e.preventDefault();

  // Get input value
  const name = nameField.value.trim();

  // Check if empty
  if (name === "") {
    welcome.textContent = "Please enter your name";
  } else {
    // Show welcome message
    welcome.textContent = `Welcome, ${name}!`;
  }
});