import React, { useState } from "react";
import TaskList from "./TaskList";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, name: "Buy groceries", completed: false },
    { id: 2, name: "Clean the house", completed: false },
    { id: 3, name: "Finish React project", completed: false },
  ]);

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div className="app-container">
      <h1>Task Manager</h1>
      <TaskList tasks={tasks} toggleTask={toggleTask} />
    </div>
  );
}

export default App;

