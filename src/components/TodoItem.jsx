function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        {/* The text itself only gets struck through if the task is done */}
        <span className={todo.completed ? "todo-text done" : "todo-text"}>
          {todo.text}
        </span>
      </label>
      <button onClick={() => onDelete(todo.id)} aria-label="Delete task">
        Delete
      </button>
    </li>
  );
}

export default TodoItem;
