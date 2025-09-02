import React, { useState } from "react";

const TaskManager = () => {
  const initialTasks = [
    { id: 1, task: "Learn React", completed: false },
    { id: 2, task: "Read about Vite", completed: false },
    { id: 3, task: "Practice JavaScript", completed: false },
  ];

  const [tasks, setTasks] = useState(initialTasks);

  // Toggle task completion
  const handleCheckboxChange = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h2>Task Manager</h2>
      <ul style={{ listStyleType: "none", padding: 0 }}>
        {tasks.map((task) => (
          <li key={task.id} style={{ margin: "8px 0" }}>
            <label
              style={{
                textDecoration: task.completed ? "line-through" : "none",
                color: task.completed ? "gray" : "black",
              }}
            >
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => handleCheckboxChange(task.id)}
                style={{ marginRight: "10px" }}
              />
              {task.task}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskManager;
