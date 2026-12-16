import { useReducer, useState } from "react";

import {
  taskReducer,
  initialTaskState
} from "../reducers/taskReducer";

function TaskManager() {
  const [state, dispatch] = useReducer(
    taskReducer,
    initialTaskState
  );

  const [taskInput, setTaskInput] = useState("");

  const addTask = (e) => {
    e.preventDefault();

    if (!taskInput.trim()) return;

    dispatch({
      type: "ADD_TASK",
      payload: taskInput.trim()
    });

    setTaskInput("");
  };

  const completedTasks = state.tasks.filter(
    (task) => task.completed
  ).length;

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <span className="eyebrow">USE REDUCER</span>
          <h2>Task Manager</h2>
          <p>Manage your daily activities.</p>
        </div>

        <span className="count-badge">
          {state.tasks.length} Tasks
        </span>
      </div>

      <div className="task-progress">
        <span>Completed Tasks</span>
        <strong>
          {completedTasks}/{state.tasks.length}
        </strong>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{
            width: `${
              state.tasks.length
                ? (completedTasks / state.tasks.length) * 100
                : 0
            }%`
          }}
        ></div>
      </div>

      <form className="task-form" onSubmit={addTask}>
        <input
          type="text"
          placeholder="Enter a new task..."
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
        />

        <button className="primary-btn" type="submit">
          + Add Task
        </button>
      </form>

      <div className="task-list">
        {state.tasks.length === 0 ? (
          <p className="empty-state">No tasks available.</p>
        ) : (
          state.tasks.map((task) => (
            <div className="task-item" key={task.id}>
              <label className="task-label">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() =>
                    dispatch({
                      type: "TOGGLE_TASK",
                      payload: task.id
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
                    payload: task.id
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