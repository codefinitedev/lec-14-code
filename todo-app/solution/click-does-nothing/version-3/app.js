let tasks = [];
const input = document.querySelector("#task");
const list = document.querySelector("#list");

function render() {
  list.innerHTML = "";
  for (const task of tasks) {
    const li = document.createElement("li");
    li.textContent = task.text;
    list.append(li);
  }
}

function handleAdd() {
  const text = input.value.trim();
  if (text === "") return;
  tasks.push({ text, done: false });
  input.value = "";
  render();
}

const btn = document.querySelector("#add");
// Bug Fix: Pass the function reference `handleAdd`, don't invoke it with `handleAdd()`!
btn.addEventListener("click", handleAdd);
