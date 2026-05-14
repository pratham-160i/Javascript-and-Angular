// Grab input and preview elements
const input = document.querySelector("#live-input");
const preview = document.querySelector("#preview");

// Listen for input event
input.addEventListener("input", () => {
  // Check if input is empty
  if (input.value.trim() === "") {
    preview.textContent = "Start typing...";
  } else {
    // Copy input value to preview
    preview.textContent = input.value;
  }
});