import React, { createContext, useReducer, useEffect, useContext, useMemo } from 'react';
import type { Action, Todo } from './types';


const TodoContext = createContext<{todos: Todo[], dispatch: React.Dispatch<Action>} | undefined>(undefined);

function todoReducer(state: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case 'ADD':
      return [...state, { id: Date.now().toString(), text: action.payload, completed: false }];
    case 'TOGGLE':
      return state.map(t => t.id === action.payload ? { ...t, completed: !t.completed } : t);
    case 'DELETE':
      return state.filter(t => t.id !== action.payload);
    case 'EDIT':
      return state.map(t => t.id === action.payload.id ? { ...t, text: action.payload.text } : t);
    case 'CLEAR_COMPLETED':
      return state.filter(t => !t.completed);
    default: return state;
  }
}

export const TodoProvider = ({ children }: { children: React.ReactNode }) => {
  const [todos, dispatch] = useReducer(todoReducer, [], () => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const value = useMemo(() => ({ todos, dispatch }), [todos]);

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};

export const useTodo = () => {
  const context = useContext(TodoContext);
  if (!context) throw new Error("useTodo must be used within TodoProvider");
  return context;
};