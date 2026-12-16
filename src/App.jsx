import { useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('Semua');

  const addTodo = (text) => {
    setTodos(prev => [...prev, { id: Date.now(), text, done: false }]);
  };

  const toggleTodo = (id) => {
    setTodos(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  };

  const doneCount = todos.filter(t => t.done).length;

  const filteredTodos = todos.filter(t => {
    if (filter === 'Aktif') return !t.done;
    if (filter === 'Selesai') return t.done;
    return true;
  });

  return (
    <div className="page">
      <main className="card">
        <p className="ornament">✦ ✦ ✦</p>
        <h1>To-Do List</h1>
        <p className="subtitle">Catatan Tugas Harian</p>

        <div className="stats">
          <span>Total: {todos.length}</span>
          <span>Selesai: {doneCount}</span>
        </div>

        <TodoForm onAdd={addTodo} />

        <div className="filters">
          {['Semua', 'Aktif', 'Selesai'].map(f => (
            <button
              key={f}
              className={filter === f ? 'filter active' : 'filter'}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <TodoList todos={filteredTodos} onToggle={toggleTodo} onDelete={deleteTodo} />
      </main>
    </div>
  );
}

export default App;