import React, { useState } from 'react'

function ToDoList () {
  
  const[task, setTask]= useState("")
  const[taskList, setTaskList]= useState([])

  const addTask = () => {
    if(task.trim() !== ""){
      setTaskList([...taskList, task]);
      setTask("");
    }
  };

  const deleteTask = (index) => {
    const updateTasks = taskList.filter((_,i) => i != index);
    setTaskList(updateTasks);
  }

  const moveUp = (index) => {
    if(index === 0) return;
    const newList= [...taskList];
    [newList[index-1], newList[index]] = [newList[index], newList[index-1]];
    setTaskList(newList);
  }

  const moveDown = (index) => {
     if (index === taskList.length - 1) return;
    const newList = [...taskList];
    [newList[index + 1], newList[index]] = [newList[index], newList[index + 1]];
    setTaskList(newList);
  }

  const handleKeyDown = (e) => {
    if(e.key === "Enter") {
      e.preventDefault();
      addTask();
    }
  };
  
    return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
  <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md">
    <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
      To Do List
    </h1>

    <div className="flex gap-2 mb-4">
      <input
        type="text"
        value={task}
        placeholder="Enter the task..."
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={handleKeyDown}
        className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        onClick={addTask}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
      >
        Add
      </button>
    </div>

    <ol className="space-y-3">
      {taskList.map((t, index) => (
        <li
          key={index}
          className="flex items-center justify-between bg-gray-100 px-3 py-2 rounded-lg shadow-sm"
        >
          <span className="flex-1 text-gray-800 font-medium">{t}</span>
          <div className="flex gap-1">
            <button
              onClick={() => deleteTask(index)}
              className="bg-gray-700 text-white px-2 py-1 rounded hover:bg-gray-400 transition"
            >
              Delete
            </button>
            <button
              onClick={() => moveUp(index)}
              className="bg-gray-700 px-2 py-1 rounded hover:bg-gray-400 transition"
            >
              👆
            </button>
            <button
              onClick={() => moveDown(index)}
              className="bg-gray-700 px-2 py-1 rounded hover:bg-gray-400 transition"
            >
              👇
            </button>
          </div>
        </li>
      ))}
    </ol>
  </div>
</div>

  )
}

export default ToDoList
