# Answer Key · Lecture 14 · DOM & Events (don't hand out)

## Exercises

| Version | Cause | Evidence | Fix |
|---|---|---|---|
| 1 | The script is in `<head>` without `defer`, so it runs before `#add` exists | Console: `Cannot read properties of null (reading 'addEventListener')`; `btn` is `null` | Add `defer`, or move the script to the end of `body` |
| 2 | Typo in the selector: `#ad` | Console: TypeError on null; `console.log(btn)` shows `null` | `#add` |
| 3 | `handleAdd()` is **called** once at load; its return value (`undefined`) is passed as the listener | No error. Event Listeners tab: no click listener on the button | `addEventListener("click", handleAdd)` |
| 4 | Listeners are attached to the first set of buttons, then `render()` replaces every button with new ones that have no listener | Event Listeners tab on a Delete button: empty | One listener on `#list` (event delegation), or attach listeners inside `render()` |
