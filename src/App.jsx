import { useState } from 'react';
import './App.css'
import TodoForm from './components/TodoForm.jsx';
import TodoList from './components/TodoList.jsx';



function App() {
 const [todos, setTodos] = useState([]);

  const addTodo = ({ text, priority }) => {
    const newTodo = {
      id: Date.now(),
      text,
      priority,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };

  const updateTodo = (id, newText, newCompleted = null, newPriority = null) => {    /*applies todo changes in UI from the EditTodoForm*/
    setTodos(todos.map(todo =>
      todo.id === id
        ? {
            ...todo,
            text: newText,
            completed: newCompleted !== null ? newCompleted : todo.completed,
            priority: newPriority !==null ? newPriority : todo.priority
          }
        : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  
  return (
    <>
      <h1>Very Simple Todo App</h1>
      <div className="custom-line"></div>
          <h2 style={{ color: 'white', textAlign: 'center' }}><em>**Track all of the things**</em></h2>
      <div className="app-layout">
        <div className="left-panel">
          <TodoForm addTodo={addTodo} onSubmit={addTodo} />
          </div>
          <div className="right-panel">
             <h2 className="todo-list-heading">View Todos</h2>
          <TodoList
            todos={todos}
            updateTodo={updateTodo}
            deleteTodo={deleteTodo}
          />
          </div>
          </div>
          </>
  )
}

export default App
