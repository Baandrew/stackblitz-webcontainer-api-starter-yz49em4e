import React, { useState } from 'react';
import './style.css'; // Assuming StackBlitz has a style.css file for basic styling
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getFirestore, collection,addDoc,getDoc,deleteDoc, doc, getDocs} from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCjWZdzbpMf3AW9rA0GrHNgS1LM8Um1pZs",
  authDomain: "database2025-aa789.firebaseapp.com",
  projectId: "database2025-aa789",
  storageBucket: "database2025-aa789.firebasestorage.app",
  messagingSenderId: "636338839013",
  appId: "1:636338839013:web:d4c50a4f17562b4732e30c",
  measurementId: "G-JE9MGQ6EVM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);
const lists = collection(db,'sammy');

addDoc(lists,{content: "bread", style: "cool"});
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

  async function saveit(){

    const querysnapshot = await getDoc(lists);
    console.log(querysnapshot.size);
    querysnapshot.forEach((doc) => {
      console.log( "id: " + doc.id + "Data: " + doc.data());
      deleteDoc(doc.ref);
    });
  };
  /*async function loaddata(){
    const querysnapshot = await getDocs(lists);
    querysnapshot.forEach((doc) => {
      var ids
    }
  }*/

   /* for (var i = 0; i < tasklist.length; i++ ){
      var taskdata = id: i, content: tasklist[i].content, style: tasklist[i].style};
      await addDoc(lists, taskdata);
    }*/
  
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
      <button className="counter-button" onClick = {saveit}>
        Save
        </button>
    </div>
  );
}

export default App;
