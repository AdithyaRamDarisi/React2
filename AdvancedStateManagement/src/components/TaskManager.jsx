import { useReducer, useState } from "react";

import {
  initialTaskState,
  taskReducer,
} from "../reducers/taskReducer";

function TaskManager() {
  const [state, dispatch] = useReducer(
    taskReducer,
    initialTaskState
  );

  const [taskInput, setTaskInput] = useState("");

  const handleAddTask = (e) => {
    e.preventDefault();

    if (!taskInput.trim()) return;

    dispatch({
      type: "ADD_TASK",
      payload: taskInput.trim(),
    });

    setTaskInput("");
  };

  const completedCount = state.tasks.filter(
    (task) => task.completed
  ).length;

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">USE REDUCER</p>
          <h2>Task Manager</h2>
          <p className="muted">
            Organize and track your daily activities.
          </p>
        </div>

        <span className="count-badge">
          {state.tasks.length} Tasks
        </span>
      </div>

      <form className="task-form" onSubmit={handleAddTask}>
        <input
          type="text"
          placeholder="Enter a new task..."
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
        />

        <button type="submit">+ Add Task</button>
      </form>

      <div className="progress-info">
        <span>Task Completion</span>
        <span>
          {completedCount}/{state.tasks.length}
        </span>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{
            width: `${
              state.tasks.length
                ? (completedCount / state.tasks.length) * 100
                : 0
            }%`,
          }}
        ></div>
      </div>

      <div className="task-list">
        {state.tasks.length === 0 ? (
          <p className="empty-message">
            No tasks available. Add your first task!
          </p>
        ) : (
          state.tasks.map((task) => (
            <div className="task-item" key={task.id}>
              <label className="task-content">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() =>
                    dispatch({
                      type: "TOGGLE_TASK",
                      payload: task.id,
                    })
                  }
                />

                <span
                  className={
                    task.completed ? "completed" : ""
                  }
                >
                  {task.title}
                </span>
              </label>

              <button
                className="delete-btn"
                onClick={() =>
                  dispatch({
                    type: "DELETE_TASK",
                    payload: task.id,
                  })
                }
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>

      <button
        className="clear-btn"
        onClick={() => dispatch({ type: "CLEAR_TASKS" })}
      >
        Clear All Tasks
      </button>
    </section>
  );
}

export default TaskManager;