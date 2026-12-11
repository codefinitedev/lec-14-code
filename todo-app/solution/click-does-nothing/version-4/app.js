let tasks = [
  { text: "Finish Project 2", done: false },
  { text: "Read about the DOM", done: false },
  { text: "Practise for the quiz", done: false },
];
const list = document.querySelector("#list");

function render() {
  list.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task.text + " ";
    const del = document.createElement("button");
    del.type = "button";
    del.className = "delete";
    del.dataset.index = index;
    del.textContent = "Delete";
    li.append(del);
    list.append(li);
  });
}

function del(event) {
  if (event.target.classList.contains("delete")) {
    const index = Number(event.target.dataset.index);
    tasks.splice(index, 1);
    render();
  }
}

// Bug Fix: Use event delegation on parent `#list` so new/re-rendered buttons always work
list.addEventListener("click", del);

render();
