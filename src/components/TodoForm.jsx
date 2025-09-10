import React, { useState } from 'react';

function TodoForm({ addTodo }) {
  const [value, setValue] = useState(''); // State to hold the current input value
  const [priority, setPriority] = useState(''); // State to hold current priority of todo item

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission behavior (page reload)
    if (!value.trim()) return; // Prevent adding empty todos

     addTodo({ text: value, priority });
 // Call the addTodo function passed from the parent component
    setValue(''); // Clear the input field after submission
  };

  return (
    <div className="col-sm-4">
    <form onSubmit={handleSubmit}>
            <div className="form-group"><label htmlFor="todo-text">Add NEW TODO UPDATED TODO</label>
              <div>
                <label htmlFor="todo-text">I want to...</label>
                <br></br>
                <div className="form-wrapper">
                 <input
                  data-testid="create-todo-text"
                  id="todo-text"
                  type="text"
                  className="form-control"
                  value={value}
                  onChange={(e) => setValue(e.target.value)} // Update state on input change
                  placeholder="Add a new todo..."
                  style={{width: 375, height: 100, border: "1px solid"}}
                />
               </div>
                <br></br>
                <label htmlFor="priority">How much of a priority is this?</label>
                <br></br>
                <div className="form-wrapper">
                <select id="priority" data-testid="create-todo-priority" value={priority} onChange={(e) => setPriority(e.target.value)}
                 className="form-control">
                  <option value="1">1 - NEW TODO HIGH</option>
                  <option value="2">2 - NEW TODO MEDIUM</option>
                  <option value="3">3 - NEW TODO LOW</option>
                </select>
                </div>
                <div className="form-wrapper">
                <button data-testid="create-todo" className="btn btn-primary btn-block"
                style={{ width: "380px" }}
                >Add</button>
                </div>
                </div>
            </div>
             </form>
          </div>     
   
  );
}

export default TodoForm;


/*  <option value="" disabled selected>Select a Priority </option>*/

