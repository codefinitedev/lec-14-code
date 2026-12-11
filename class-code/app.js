// Lecture 14 Class Code: Event Delegation
const parent = document.getElementById("parent-container");
const log = document.getElementById("console-log");
const addDynamicBtn = document.getElementById("btn-add-dynamic");

let count = 1;

// Event Delegation: One listener on parent captures all child clicks!
parent.addEventListener("click", (event) => {
  if (event.target.tagName === "BUTTON") {
    const action = event.target.dataset.action;
    const text = event.target.textContent;
    const msg = `Captured Click! Target: "${text}", data-action="${action}"`;
    console.log(msg, event.target);
    log.textContent = msg;
  }
});

// Adding new button at runtime
addDynamicBtn.addEventListener("click", () => {
  const newBtn = document.createElement("button");
  newBtn.type = "button";
  newBtn.dataset.action = `custom-${count}`;
  newBtn.textContent = `Dynamic Button ${count++}`;
  parent.appendChild(newBtn);
  log.textContent = `Added new button without attaching any new listener! It works via delegation.`;
});
