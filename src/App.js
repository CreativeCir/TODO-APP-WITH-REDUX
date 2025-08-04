import React from 'react';
import AddTask from './components/AddTask';
import ListTasks from './components/ListTasks';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>Redux ToDo App</h1>
      <AddTask />
      <ListTasks />
    </div>
  );
}

 export default App;