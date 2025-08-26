import React, { useState } from 'react'

export default function App() {
  const [task, setTasks] = useState([])
  const [input, setInput] = useState('')

  const addTask = () => {
    if (input.trim() === '') return
    setTasks([...task, { text: input, id: Date.now() }])
    setInput('')
  }

  return (
    <>
      <h2>Task Manager</h2>
      <input
        type="text"
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="Enter a task"
      />
      <button onClick={addTask}>Add Task</button>
      <ul>
        {task.map(task => (
            <li key={task.id}>{task.text}</li>
        ))}
      </ul>
    </>
  )}