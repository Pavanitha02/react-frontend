import { useState, useEffect } from "react";
import axios from "axios";

const API = "http://localhost:5000"; // change after backend deploy

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const getTasks = async () => {
    const res = await axios.get(`${API}/tasks`);
    setTasks(res.data);
  };

  const addTask = async () => {
    if (!task) return;
    await axios.post(`${API}/tasks`, { task });
    setTask("");
    getTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API}/tasks/${id}`);
    getTasks();
  };

  useEffect(() => {
    getTasks();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Task Manager</h2>

      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={addTask}>Add</button>

      {tasks.map((t) => (
        <div key={t.id}>
          {t.task}
          <button onClick={() => deleteTask(t.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;
