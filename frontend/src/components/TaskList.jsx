import TaskItem from "./TaskItem";

function TaskList({ tasks, refresh }) {
  return (
    <ul>
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          refresh={refresh}
        />
      ))}
    </ul>
  );
}

export default TaskList;
