function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={todo.done ? 'todo-item done' : 'todo-item'}>
      <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />
      <span>{todo.text}</span>
      <button className="btn-delete" onClick={() => onDelete(todo.id)}>Hapus</button>
    </li>
  );
}

export default TodoItem;