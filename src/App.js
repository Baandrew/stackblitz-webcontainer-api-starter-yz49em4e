import React, { useState } from 'react';
import './style.css'; // Assuming StackBlitz has a style.css file for basic styling

// Define the main App component using a function (Functional Component)
function App() {
  // 1. Declare a state variable named 'count' and a function 'setCount' to update it.
  // The starting value of count is 0.
  const [count, setCount] = useState(0);
  const [totalcount, setTotalcount] = useState(0);

  var testdata = [
    { id: 1, content: 'milk', style: 'cool' },
    { id: 2, content: 'candy', style: 'complete' },
  ];
  const [tasklist, setTasklist] = useState(testdata);

  // 2. Define the function to run when the button is clicked
  const incrementCount = () => {
    // Use the setCount function to update the state, which triggers a re-render
    setCount(count + 1);
  };

  const decreaseCount = () => {
    setCount(count - 1);
  };
  const changeStyle = (event) => {
    var id = event.target.id;
    var style = event.target.className;
    style == 'cool' ? (style = 'complete') : (style = 'cool');
    //event.target.className = style;
    var newtasklist = tasklist.map((task) =>
      task.id == id ? { ...task, style: style } : task
    );

    setTasklist(newtasklist);
  };

  const addtask = (event) => {
    if (event.key == 'Enter') {
      var inputvalue = event.target.value;
      incrementCount();
      var newtask = { id: totalcount + 1, content: inputvalue, style: 'cool' };
      tasklist.push(newtask);
      setTotalcount(totalcount + 1);
    }
  };
  const listitems = tasklist.map((task) => (
    <li key={task.id} id={task.id} className={task.style} onClick={changeStyle}>
      {' '}
      {task.content}{' '}
    </li>
  ));
  const clearlist = () => {
};
  const removecomplete = () => {
    const leftitems = tasklist.filter((task) => task.style == "cool");
    setCount(leftitems.length);
    setTasklist(leftitems);
  };
  // 3. The component returns JSX (HTML-like syntax) to define the UI
  return (
    <div className="app-container">
      <h2>Shopping List -Andrew ⚛️</h2>

      <button className="counter-button" onClick={incrementCount}>
        Add
      </button>

      <button className="counter-button" onClick={decreaseCount}>
        Subtract
      </button>

      <button className="counter-button" onClick ={removecomplete}>
        remove
      </button>

      <button className="counter-button" onClick = {clearlist}>
        clear
        </button>

      <ul id="todo">{listitems}</ul>

      {/* Display the current value of the state */}
      <input type="text" onKeyDown={addtask} />

      <div className="count-display">
        Total Tasks: <strong>{count}</strong>
      </div>
    </div>
  );
}

export default App;
