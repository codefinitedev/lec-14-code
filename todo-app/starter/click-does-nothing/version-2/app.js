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

// the button is <button id="add">
const btn = document.querySelector("#ad");
btn.addEventListener("click", handleAdd);
