// Grab button and span
const button = document.querySelector("#counter-btn");
const countSpan = document.querySelector("#count");

// Counter variable
let count = 0;

// Add click event
button.addEventListener("click", () => {
  count++;

  // Update span text
  countSpan.textContent = count;

  // Bonus condition
  if (count >= 10) {
    button.textContent = "Stop clicking!";
  }
});