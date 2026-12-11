// Project 3: The To-Do App Solution (Lecture 14)
// Mental model: Every action updates state (tasks, filter) → render() updates the DOM.
// Event delegation handles dynamic elements safely.

// 1. STATE
let tasks = [
  { id: 1, text: "Review Lecture 13 array methods", done: true },
  { id: 2, text: "Build To-Do app with event delegation", done: false },
  { id: 3, text: "Complete five-step trace worksheet", done: false },
];
let currentFilter = "all"; // "all" | "active" | "done"

// DOM Elements
const form = document.querySelector("#todo-form");
const input = document.querySelector("#task");
const list = document.querySelector("#list");
const countDisplay = document.querySelector("#count");
const filterButtons = document.querySelectorAll(".filter");

// 2. RENDER: The ONLY function that modifies the DOM list
function render() {
  list.innerHTML = "";

  // Filter tasks based on currentFilter
  const visibleTasks = tasks.filter(task => {
    if (currentFilter === "active") return !task.done;
    if (currentFilter === "done") return task.done;
    return true; // "all"
  });

  if (visibleTasks.length === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.textContent = "No tasks to display.";
    emptyLi.style.color = "#94a3b8";
    emptyLi.style.padding = "16px";
    emptyLi.style.textAlign = "center";
    list.append(emptyLi);
  } else {
    for (const task of visibleTasks) {
      const li = document.createElement("li");
      li.className = "task-item";
      li.dataset.id = task.id;

      const content = document.createElement("div");
      content.className = "task-content";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = task.done;
      checkbox.className = "toggle-check";
      checkbox.setAttribute("aria-label", `Mark ${task.text} as ${task.done ? 'active' : 'completed'}`);

      const span = document.createElement("span");
      span.className = `task-text ${task.done ? "done" : ""}`;
      span.textContent = task.text;

      content.append(checkbox, span);

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "delete-btn";
      deleteBtn.textContent = "Delete";
      deleteBtn.setAttribute("aria-label", `Delete task ${task.text}`);

      li.append(content, deleteBtn);
      list.append(li);
    }
  }

  // Update remaining tasks count
  const remainingCount = tasks.filter(t => !t.done).length;
  countDisplay.textContent = `${remainingCount} task${remainingCount === 1 ? "" : "s"} remaining`;

  // Update active class on filter buttons
  filterButtons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filter === currentFilter);
  });

  console.log(`Rendered ${visibleTasks.length}/${tasks.length} tasks. Active filter: ${currentFilter}`);
}

// 3. STATE MUTATIONS (State Changes)
function addTask(text) {
  const newTask = {
    id: Date.now(),
    text,
    done: false,
  };
  tasks.push(newTask);
  console.log("Task added:", newTask);
  render();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  console.log("Task deleted. Remaining count:", tasks.length);
  render();
}

function toggleTask(id) {
  tasks = tasks.map(task => {
    if (task.id === id) {
      return { ...task, done: !task.done };
    }
    return task;
  });
  console.log("Toggled task:", id);
  render();
}

function setFilter(filter) {
  currentFilter = filter;
  console.log("Filter changed to:", currentFilter);
  render();
}

// 4. EVENTS

// Form submit event for adding tasks
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    addTask(text);
    input.value = "";
    input.focus();
  });
}

// Event Delegation on #list for Click actions (Toggle & Delete)
list.addEventListener("click", (e) => {
  const target = e.target;
  const li = target.closest("li.task-item");
  if (!li) return;

  const taskId = Number(li.dataset.id);

  // Case 1: Clicked delete button
  if (target.classList.contains("delete-btn")) {
    deleteTask(taskId);
    return;
  }

  // Case 2: Clicked checkbox or text content
  if (target.classList.contains("toggle-check") || target.classList.contains("task-text") || target.classList.contains("task-content")) {
    toggleTask(taskId);
  }
});

// Filter button events
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    setFilter(btn.dataset.filter);
  });
});

// Initial Render
render();
