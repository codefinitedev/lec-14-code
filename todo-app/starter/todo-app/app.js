// STATE: everything the app needs to remember.
let tasks = [];
let filter = "all";   // "all", "active" or "done"

const input = document.querySelector("#task");
const addBtn = document.querySelector("#add");
const list = document.querySelector("#list");
const count = document.querySelector("#count");

// RENDER: rebuild the list from the state. The only function that touches the list.
function render() {
  list.innerHTML = "";
  for (const task of tasks) {
    // TODO: skip tasks that don't match the current filter
    const li = document.createElement("li");
    li.textContent = task.text;
    // TODO: add the "done" class when task.done is true
    // TODO: a Delete button inside the li
    list.append(li);
  }
  // TODO: count.textContent = "3 tasks remaining" (count the ones that aren't done)
}

// CHANGES: every feature updates the state, then calls render().
function addTask(text) {
  tasks.push({ id: Date.now(), text, done: false });
  render();
}

// TODO: function deleteTask(id) { ... render(); }
// TODO: function toggleTask(id) { ... render(); }

// EVENTS: pass the function, don't call it.
addBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (text === "") return;
  addTask(text);
  input.value = "";
});

// TODO: one listener on the list (event delegation) for Delete and for toggling done.
//       Hint: event.target tells you what was clicked.

// TODO: listeners on the .filter buttons that set `filter` and call render().

render();
