import { useEffect, useState } from "react";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("taskflow-tasks");

    return savedTasks
      ? JSON.parse(savedTasks)
      : [];
  });

  // Save tasks whenever the task list changes
  useEffect(() => {
    localStorage.setItem(
      "taskflow-tasks",
      JSON.stringify(tasks)
    );
  }, [tasks]);

  const addTask = (taskText) => {
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
    };

    setTasks((previousTasks) => [
      ...previousTasks,
      newTask,
    ]);
  };

  const toggleTask = (taskId) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              completed: !task.completed,
            }
          : task
      )
    );
  };

  const deleteTask = (taskId) => {
    setTasks((previousTasks) =>
      previousTasks.filter(
        (task) => task.id !== taskId
      )
    );
  };

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingCount =
    tasks.length - completedCount;

  return (
    <div className="dashboard">

      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">✓</div>
          <span>TaskFlow</span>
        </div>

        <nav className="navigation">

          <div className="nav-title">
            WORKSPACE
          </div>

          <div className="nav-item active">
            <span>▣</span>
            All Tasks
            <strong>{tasks.length}</strong>
          </div>

          <div className="nav-item">
            <span>○</span>
            Pending
            <strong>{pendingCount}</strong>
          </div>

          <div className="nav-item">
            <span>✓</span>
            Completed
            <strong>{completedCount}</strong>
          </div>

        </nav>

        <div className="sidebar-bottom">
          <p>Stay organized.</p>
          <span>One task at a time.</span>
        </div>

      </aside>

      <main className="main-content">

        <header className="top-bar">

          <div>
            <span className="page-label">
              WORKSPACE
            </span>

            <h1>My Tasks</h1>
          </div>

          <div className="date-info">
            <span>Today</span>
            <strong>
              {tasks.length}{" "}
              {tasks.length === 1
                ? "task"
                : "tasks"}
            </strong>
          </div>

        </header>

        <section className="welcome-section">
          <h2>
            Good day! 👋
          </h2>

          <p>
            Keep track of your work and get things
            done.
          </p>
        </section>

        <section className="statistics">

          <div className="stat-card">
            <div className="stat-icon total-icon">
              #
            </div>

            <div>
              <span>Total Tasks</span>
              <strong>{tasks.length}</strong>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon pending-icon">
              ○
            </div>

            <div>
              <span>Pending</span>
              <strong>{pendingCount}</strong>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon completed-icon">
              ✓
            </div>

            <div>
              <span>Completed</span>
              <strong>{completedCount}</strong>
            </div>
          </div>

        </section>

        <section className="tasks-section">

          <div className="section-heading">

            <div>
              <h2>Task List</h2>

              <p>
                Manage your daily tasks
              </p>
            </div>

            <span className="task-count">
              {tasks.length} total
            </span>

          </div>

          <TaskList
            tasks={tasks}
            onToggleTask={toggleTask}
            onDeleteTask={deleteTask}
          />

        </section>

        <section className="add-task-section">

          <div className="add-task-heading">
            <div className="plus-icon">+</div>

            <div>
              <h2>Add New Task</h2>
              <p>
                What do you need to accomplish?
              </p>
            </div>
          </div>

          <TaskInput
            onAddTask={addTask}
          />

        </section>

      </main>
    </div>
  );
}

export default App;