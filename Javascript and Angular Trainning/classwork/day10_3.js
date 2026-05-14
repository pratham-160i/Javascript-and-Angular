const li = document.createElement("li");

// 2. Configure
li.textContent = "Buy milk";
li.classList.add("todo-item");
li.id = "todo-1";

// 3. Insert
const list = document.querySelector("#todo-list");
list.appendChild(li);     // adds to END

// Other inserts
list.prepend(li);         // adds to START
list.append(li1, li2);    // multiple at end