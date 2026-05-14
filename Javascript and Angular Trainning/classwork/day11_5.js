document.querySelectorAll("#todo-list li").forEach(li => {
  li.addEventListener("click", () => {
    li.classList.toggle("done");
  });
});

// WITH delegation — ONE listener on the parent
const list = document.querySelector("#todo-list");

list.addEventListener("click", (e) => {
  // Was the click on an <li>?
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("done");
    console.log("Toggled item", e.target.dataset.id);
  }
});

// Now even items added LATER work — no extra wiring
const newLi = document.createElement("li");
newLi.textContent = "Brand new task";
newLi.dataset.id = "4";
list.appendChild(newLi);    // clicking it just works