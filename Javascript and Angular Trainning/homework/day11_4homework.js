// Grab parent list
const todoList = document.querySelector("#todo-list");

// ONE click listener on parent
todoList.addEventListener("click", (e) => {

  // Check if clicked element is LI
  if (e.target.tagName === "LI") {

    // Toggle done class
    e.target.classList.toggle("done");
  }
});

// Bonus: create new li dynamically
const newItem = document.createElement("li");

newItem.textContent = "Master Event Delegation";

// Add new item to list
todoList.appendChild(newItem);