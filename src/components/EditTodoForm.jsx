import { useState } from 'react';

function EditTodoForm({ todo, updateTodo, cancelEdit }) {     /*the component in edit/update form after initial creation */
  const [description, setDescription] = useState(todo.text);
  const [priority, setPriority] = useState(todo.priority);

  const handleSubmit = (e) => {              /* sends the updated todo priority to parent component*/
    e.preventDefault();
    updateTodo(todo.id, description, todo.completed, priority);
    cancelEdit();
  };

  return (                  /*logic to create the actual form in the UI to update the existing todos */
    <form onSubmit={handleSubmit} className="todo-form">    
      <label htmlFor="description" style={{ marginBottom: 5, display: 'block' }}>Description:</label>
      <textarea
        id="description"
        data-testid="update-todo-text"
        className="description"
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Update your todo..."
        style={{ marginTop: '-1rem' }}   /*moved the text field up slightly */
      />
<br/>
      <label htmlFor="priority">Priority:</label>
      <select
        id="priority"
        data-testid="update-todo-priority"
        style={{ width: '120px', marginTop: '-1rem' }}
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="1">High Priority</option>
        <option value="2">Medium Priority</option>
        <option value="3">Low Priority</option>
      </select>
      <button type="submit" data-testid="update-todo" style={{ width: '350px' }}>Save</button>
      <button type="button" onClick={cancelEdit} style={{ width: '350px' }}>Cancel</button>
    </form>
  );
}

export default EditTodoForm;