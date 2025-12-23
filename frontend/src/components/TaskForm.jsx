import { useState } from "react";
import { createTask } from "../services/taskService";

function TaskForm({ refresh }) {
  const [title, setTitle] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();
    await createTask({ title });
    setTitle("");
    refresh();
  };

  return (
    <form onSubmit={submitHandler}>
      <input
        placeholder="New Task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button>Add</button>
    </form>
  );
}

export default TaskForm;
