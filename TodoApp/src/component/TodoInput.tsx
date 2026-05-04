import React, { useState } from 'react';
import { useTodo } from '../context/TodoContext';

export const TodoInput = () => {
  const [text, setText] = useState('');
  const { dispatch } = useTodo();

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      dispatch({ type: 'ADD', payload: text });
      setText('');
    }
  };

  return (
    <form onSubmit={handleAdd} className="todo-input-form">
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Kya karna hai?" />
      <button type="submit">Add Todo</button>
    </form>
  );
};