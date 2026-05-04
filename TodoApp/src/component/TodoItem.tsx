import React, { useState } from 'react';
import type { Todo } from '../context/types';
import { useTodo } from '../context/TodoContext';


export const TodoItem = ({ todo }: { todo: Todo }) => {
  const { dispatch } = useTodo();
  const [isEditing, setIsEditing] = useState(false);
  const [tempText, setTempText] = useState(todo.text);

  return (
    <div className="todo-item">
      <input type="checkbox" checked={todo.completed} onChange={() => dispatch({ type: 'TOGGLE', payload: todo.id })} />
      
      {isEditing ? (
        <input value={tempText} onChange={(e) => setTempText(e.target.value)} onBlur={() => {
          dispatch({ type: 'EDIT', payload: { id: todo.id, text: tempText } });
          setIsEditing(false);
        }} autoFocus />
      ) : (
        <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>{todo.text}</span>
      )}

      <button onClick={() => setIsEditing(!isEditing)}>{isEditing ? 'Save' : 'Edit'}</button>
      <button onClick={() => dispatch({ type: 'DELETE', payload: todo.id })}>Delete</button>
    </div>
  );
};