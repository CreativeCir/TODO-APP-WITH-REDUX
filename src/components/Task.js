import React from 'react';
import { useDispatch } from 'react-redux';

const Task = ({ task }) => {
  const dispatch = useDispatch();

  return (
    <div className="task">
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch({ type: 'TOGGLE_TASK', payload: task.id })}
      />
      <span style={{ textDecoration: task.isDone ? 'line-through' : 'none' }}>
        {task.description}
      </span>
      <button 
        onClick={() => dispatch({ type: 'DELETE_TASK', payload: task.id })}
        className="delete-btn"
      >
        Delete
      </button>
    </div>
  );
};

export default Task;