import TaskItem from "./TaskItem";

function TaskList({
  tasks,
  onToggleTask,
  onDeleteTask,
}) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">

        <div className="empty-icon">
          ✓
        </div>

        <h3>Your task list is empty</h3>

        <p>
          Add a task below to start organizing
          your day.
        </p>

      </div>
    );
  }

  return (
    <div className="task-list">

      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleTask={onToggleTask}
          onDeleteTask={onDeleteTask}
        />
      ))}

    </div>
  );
}

export default TaskList;