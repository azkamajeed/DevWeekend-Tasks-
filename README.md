# To-do list app

A small React app for tracking tasks, plus a separate counter component.
Built as a practice project to work with functional components, props,
`useState`, `useEffect`, conditional rendering, and list rendering.

## Run it

```
npm install
npm run dev
```

Then open the local address that Vite prints in the terminal.

## What it does

- A standalone counter with increment, decrement, and reset.
- Add a task, mark it complete, or delete it.
- Filter the task list by all, active, or completed.
- Tasks are saved to `localStorage`, so they are still there after a
  page refresh.
- The browser tab title updates to show how many tasks are still active.

## Where each requirement shows up

- **Functional components and props**: `App` owns the `todos` state and
  passes data and handlers (`onToggle`, `onDelete`, `onAddTodo`) down to
  `TodoForm`, `TodoList`, and `TodoItem`. The `Counter` component is
  fully self-contained and does not need any props, which is a useful
  contrast to the todo components that depend entirely on what they
  are given.
- **`useState`**: used for the todos array, the active filter, the count
  in `Counter`, and the text field in `TodoForm`.
- **`useEffect`**: one effect saves the todos array to `localStorage`
  whenever it changes. A second effect updates `document.title` based
  on how many tasks are still active. A third, in `Counter`, logs to the
  console whenever the count changes, just to show an effect reacting to
  a single piece of state.
- **Conditional rendering**: `TodoList` shows an empty message when the
  current filter has nothing to show. The remaining task count at the
  bottom only renders once there is at least one task. Completed tasks
  get a strike-through style that active tasks do not.
- **List rendering with keys**: `TodoList` maps over the filtered todos
  and gives each `TodoItem` a `key` based on the todo's own `id`.

## Folder layout

```
src/
  App.jsx
  App.css
  main.jsx
  components/
    Counter.jsx
    TodoForm.jsx
    TodoList.jsx
    TodoItem.jsx
```
