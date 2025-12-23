import { useEffect, useState } from "react";
import { getTasks } from "../services/taskService";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

function Home() {
  const [tasks, setTasks] = useState([]);

  const loadTasks = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div>
      <h2>Personal Task Manager</h2>
      <TaskForm refresh={loadTasks} />
      <TaskList tasks={tasks} refresh={loadTasks} />
    </div>
  );
}

export default Home;
