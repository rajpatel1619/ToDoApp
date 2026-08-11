import { useState } from "react";

function TaskInput({ onAddTask }) {
  const [taskText, setTaskText] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedTask = taskText.trim();

    if (!trimmedTask) {
      setError("Please enter a task before adding it.");
      return;
    }

    onAddTask(trimmedTask);

    setTaskText("");
    setError("");
  };

  const handleChange = (event) => {
    setTaskText(event.target.value);

    if (error) {
      setError("");
    }
  };

  return (
    <div className="input-section">

      <form
        className="task-form"
        onSubmit={handleSubmit}
      >

        <input
          type="text"
          value={taskText}
          onChange={handleChange}
          placeholder="Enter a task..."
          className="task-input"
        />

        <button
          type="submit"
          className="add-button"
        >
          Add Task
        </button>

      </form>

      {error && (
        <p className="input-error">
          {error}
        </p>
      )}

    </div>
  );
}

export default TaskInput;