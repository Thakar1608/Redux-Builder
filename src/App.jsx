import React, { useState } from 'react'
import { addTask, updateTask, deleteTask } from './redux/TaskSlice'
import { useSelector, useDispatch } from 'react-redux'
import './App.css'

function App() {

  const [task, settask] = useState("")
  const [editIndex, seteditIndex] = useState(null)
  const [updateText, setupdateText] = useState("")


  //useselector
  const tasks = useSelector((state) => { return state.tasks.list })

  const dispatch = useDispatch()

  const handleAdd = () => {

    if (task.trim() == "") {
      return ""
    }
    dispatch(addTask(task))

    settask("")

  }

  //handle update
  const handleUpdate = (index) => {
    dispatch(updateTask({ index, newText: updateText }))
    seteditIndex(null)
    setupdateText("")
  }

  return (
    <div className="app-container">
      <div className="todo-card">
        <h1 className="title">To-Do List</h1>

        <div className="input-group">
          <input 
            type="text" 
            className="todo-input"
            placeholder="Add a new task..."
            value={task} 
            onChange={(e) => { settask(e.target.value) }} 
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          />
          <button className="add-btn" onClick={handleAdd}>Add</button>
        </div>

        <ul className="todo-list">
          {
            tasks.map((x, ind) => (
              <li key={ind} className="todo-item">
                {editIndex === ind ? (
                  <div className="edit-mode">
                    <input 
                      type="text" 
                      className="edit-input"
                      value={updateText} 
                      onChange={(e) => { setupdateText(e.target.value) }} 
                      autoFocus
                    />
                    <button className="save-btn" onClick={() => { handleUpdate(ind) }}>Save</button>
                  </div>
                ) : (
                  <div className="view-mode">
                    <span className="task-text">{x}</span>
                    <div className="action-buttons">
                      <button className="edit-btn" onClick={() => {
                        seteditIndex(ind);
                        setupdateText(x)
                      }}>Edit</button>
                      <button className="delete-btn" onClick={() => { dispatch(deleteTask(ind)) }}>Delete</button>
                    </div>
                  </div>
                )}
              </li>
            ))}
        </ul >
      </div>
    </div>
  );
};

export default App