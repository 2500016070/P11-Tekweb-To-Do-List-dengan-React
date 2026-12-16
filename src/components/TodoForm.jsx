import { useState } from 'react';

function TodoForm({ onAdd }) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() === '') {
      setError('Tugas tidak boleh kosong!');
      return;
    }
    onAdd(text.trim());
    setText('');
    setError('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-row">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Tulis tugas baru..."
        />
        <button type="submit" className="btn-add">Tambah</button>
      </div>
      {error && <p className="error">{error}</p>}
    </form>
  );
}

export default TodoForm;