function TaskItem({
  task,
  onToggleTask,
  onDeleteTask,
}) {
  return (
    <article
      className={`task-item ${
        task.completed
          ? "completed"
          : ""
      }`}
    >

      <button
        className="complete-button"
        onClick={() =>
          onToggleTask(task.id)
        }
        aria-label={
          task.completed
            ? "Mark task as incomplete"
            : "Mark task as completed"
        }
      >
        {task.completed ? "✓" : ""}
      </button>

      <div className="task-details">

        <h3 className="task-text">
          {task.text}
        </h3>

        <span
          className={`task-status ${
            task.completed
              ? "status-completed"
              : "status-pending"
          }`}
        >
          {task.completed
            ? "Completed"
            : "Not completed"}
        </span>

      </div>

      <button
        className="delete-button"
        onClick={() =>
          onDeleteTask(task.id)
        }
        aria-label="Delete task"
      >
        Delete
      </button>

    </article>
  );
}

export default TaskItem;