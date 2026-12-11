# Five-Step Trace (Completed Solution)

## Feature 1: "Complete / Toggle Task"

| Step | What happens in my app | The line of code |
|---|---|---|
| **1. User action** | User clicks the checkbox or task label inside the list item | `User clicks <input type="checkbox">` |
| **2. Event** | The `click` event fires on the element, bubbles up to `#list` | `list.addEventListener("click", (e) => { ... })` |
| **3. Function** | The handler checks `e.target` and calls `toggleTask(taskId)` | `toggleTask(taskId)` |
| **4. State change** | `tasks` array updates the target task's `done` property (`!task.done`) | `tasks = tasks.map(t => t.id === id ? {...t, done: !t.done} : t)` |
| **5. DOM update** | `render()` clears `#list`, regenerates items with `.done` class, and recalculates remaining count | `render()` → `countDisplay.textContent = ...` |

---

## Feature 2: "Delete Task"

| Step | What happens in my app | The line of code |
|---|---|---|
| **1. User action** | User clicks the "Delete" button next to a task | `User clicks <button class="delete-btn">Delete</button>` |
| **2. Event** | `click` event bubbles up to `#list` | Delegated listener captures event |
| **3. Function** | Checks `e.target.classList.contains("delete-btn")` and invokes `deleteTask(taskId)` | `deleteTask(taskId)` |
| **4. State change** | `tasks` array filters out the item with matching `id` | `tasks = tasks.filter(t => t.id !== id)` |
| **5. DOM update** | `render()` re-renders the filtered list and updates the remaining task count badge | `render()` |
