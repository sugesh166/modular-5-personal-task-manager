import { deleteTask, updateTask } from "../services/taskService";

function TaskItem({ task, refresh }) {
  return (
    <li>
      <span
        style={{
          textDecoration: task.completed ? "line-through" : ""
        }}
        onClick={() =>
          updateTask(task._id, {
            completed: !task.completed
          }).then(refresh)
        }
      >
        {task.title}
      </span>
      <button onClick={() => deleteTask(task._id).then(refresh)}>
        X
      </button>
    </li>
  );
}

export default TaskItem;
