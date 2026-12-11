# Project 3: The To-Do App

**Lecture 14** · Lab: 35 minutes in class · Homework due before Lecture 15

---

## 1. What you are doing

Build a To-Do app where **every change updates the state, then calls `render()`**. Never edit the list directly. This is the start of Project 3.

## 2. Lab tasks

| # | Task | Done when |
|---|---|---|
| 1 | **Add** | Type a task and press Add |
| 2 | **Delete** | A Delete button on every task |
| 3 | **Complete** | Click a task to toggle it done |
| 4 | **Filter** | Show all, active or done tasks |
| 5 | **Count** | "3 tasks remaining", always correct |

✋ **Checkpoint:** show the trainer after tasks 2 and 5.

## 3. Homework

- [ ] Add, delete and complete all work
- [ ] A filter: all / active / done
- [ ] A "tasks remaining" count
- [ ] Every change goes through `tasks` + `render()`
- [ ] The five-step trace for one feature
- [ ] No errors in the Console

## 4. Stuck? Do this before asking

1. Did the event fire? `console.log` on the first line of the handler.
2. Did the selector find it? `console.log(btn)`. `null` means no match.
3. Is a listener attached? Elements → select the button → **Event Listeners** tab.
4. Did the state change? Breakpoint in the handler; check `tasks`.
5. Did `render()` run? Log inside it.

Still stuck after 5 minutes? Ask a neighbour, then the trainer. Bring your "expected vs actual" sentence.

## 5. Definition of done

- [ ] `render()` is the only function that touches the list
- [ ] The count is right after every add, delete and toggle
- [ ] No errors in the Console

## 6. What to submit

The To-Do app (in progress: Project 3) · `five-step-trace.md` for one feature
