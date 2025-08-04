import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Task from './Task';

const ListTasks = () => {
  const { tasks, filter } = useSelector(state => state);
  const dispatch = useDispatch();

  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') return task.isDone;
    if (filter === 'active') return !task.isDone;
    return true;
  });

  return (
    <div className="task-list">
      <div className="filters">
        <button onClick={() => dispatch({ type: 'SET_FILTER', payload: 'all' })}>
          All
        </button>
        <button onClick={() => dispatch({ type: 'SET_FILTER', payload: 'active' })}>
          Active
        </button>
        <button onClick={() => dispatch({ type: 'SET_FILTER', payload: 'completed' })}>
          Completed
        </button>
      </div>
      
      {filteredTasks.map(task => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
};

export default ListTasks;