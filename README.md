# Lecture 14 · DOM & Events

> **"Every change updates the state, then calls render(). Never edit the list directly."**

This folder contains the complete course code, classroom demonstrations, student exercises, and solutions for **Lecture 14** of the Web Designing Course.

---

## 📁 Directory Structure

```
code/lec14/
├── README.md                              # This overview
├── class-code/                            # Live classroom demonstrations
│   ├── index.html                         # Interactive event delegation playground
│   └── app.js                             # Event bubbling & dynamic listener demos
└── todo-app/                              # Lab & homework project (Project 3: The To-Do App)
    ├── project-brief.md                   # Full lab requirements & definition of done
    ├── answer-key.md                      # Trainer answer key & bug breakdown
    ├── starter/                           # Unsolved student starter templates
    │   ├── five-step-trace.md             # The 5-step trace worksheet
    │   ├── todo-app/                      # Starter HTML, CSS, & JS with TODOs
    │   └── click-does-nothing/            # 4 event-listener debugging challenges
    └── solution/                          # Complete, working, tested solution
        ├── todo-app/                      # State-driven To-Do App with event delegation
        ├── five-step-trace.md             # Completed traces for toggle and delete
        └── click-does-nothing/            # All 4 versions debugged & explained
```

---

## 🎯 Six Core Rules to Remember

1. **State → Render mental model:** State is the single source of truth. UI is simply a pure projection of that state.
2. **`render()` is the ONLY function that touches the DOM list:** event handlers mutate data, then trigger `render()`.
3. **Pass function references, don't invoke them:** `btn.addEventListener("click", handleClick)` NOT `handleClick()`.
4. **Use `<script defer>`:** scripts without `defer` running in `<head>` execute before elements exist, yielding `TypeError: Cannot read properties of null`.
5. **Use Event Delegation:** attach a single listener to the parent container (`#list`) using `event.target` instead of attaching listeners to re-rendered children.
6. **Master the Five-Step Trace:** User Action → Event → Handler Function → State Mutation → DOM Render.
