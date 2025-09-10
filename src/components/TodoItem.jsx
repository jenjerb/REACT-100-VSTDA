import { useState } from 'react';  // child component
import EditTodoForm from  './EditTodoForm.jsx';

function TodoItem({ todo, updateTodo, deleteTodo }) {
  const [isEditing, setIsEditing] = useState(false);  // Local state, manage the editing mode for this todo item

  const handleCheckboxChange = () => {                    /* change handler */
    updateTodo(todo.id, todo.text, !todo.completed, todo.priority);
  };

  const viewTemplate = (             // The component in "view" mode.
    <div className={`todo-item priority-${todo.priority}`}>
      <div className="todo-header">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={handleCheckboxChange}
      />
      <span className="priority-label">
        {todo.priority === '1' ? 'High' : todo.priority === '2' ? 'Medium' : 'Low'}
      </span>
      </div>
      <p className="todo-text" style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
        {todo.text}
      </p>
      <div className="todo-actions">
        <button data-testid="edit-todo" onClick={() => setIsEditing(true)} className="icon-button" title="Edit"><i className="bi bi-pencil-square"></i></button>
        <button data-testid="delete-todo" onClick={() => deleteTodo(todo.id)} className="icon-button" title="Delete"><i className="bi bi-trash"></i></button>
      </div>
    </div>
  );

  return (
     <li className="todo">         {/*This applies the listing of todo items in the UI on the right panel*/}
      {isEditing ? ( <EditTodoForm todo={todo} updateTodo={updateTodo} cancelEdit={() => setIsEditing(false)} />) : (viewTemplate)}
    </li>
  );
}


export default TodoItem;


  