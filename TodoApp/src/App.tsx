import { TodoInput } from './component/TodoInput';
import { TodoList } from './component/TodoList';
import { useTheme } from './context/ThemeContext';


function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`app ${theme}`}>
      <div className="container">
        <h1>Todo App</h1>
        <button onClick={toggleTheme}>Switch to {theme === 'dark' ? 'Light' : 'Dark'}</button>
        <TodoInput />
        <TodoList />
      </div>
    </div>
  );
}

export default App;