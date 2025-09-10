import TodoItem from './TodoItem.jsx';

function TodoList({ todos, updateTodo, deleteTodo }) {
  if (!todos || todos.length === 0) {
    return (
      <div className="startMessage">
        <p>Welcome to Very Simple Todo App!</p>
        <p style={{ marginTop: "0px" }}>
          Get started now by adding a new todo on the left.
        </p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => {
        const priorityClass =
          todo.priority === '1'
            ? 'priority-high'
            : todo.priority === '2'
            ? 'priority-medium'
            : 'priority-low';

        return (
          <li
            key={todo.id}
            data-testid="todo-item"
            className={priorityClass}
          >
            <TodoItem
              todo={todo}
              updateTodo={updateTodo}
              deleteTodo={deleteTodo}
            />
          </li>
        );
      })}
    </ul>
  );
}

export default TodoList;


