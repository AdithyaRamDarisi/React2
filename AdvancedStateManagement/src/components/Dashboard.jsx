import { useReducer } from "react";
import { useSelector } from "react-redux";
import {
  initialTaskState,
  taskReducer,
} from "../reducers/taskReducer";

function Dashboard() {
  const [taskState] = useReducer(
    taskReducer,
    initialTaskState
  );

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const totalTasks = taskState.tasks.length;

  const completedTasks = taskState.tasks.filter(
    (task) => task.completed
  ).length;

  const totalCartItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const stats = [
    {
      title: "Total Tasks",
      value: totalTasks,
      icon: "▤",
      color: "purple",
      description: "Tasks in your workspace",
    },
    {
      title: "Completed Tasks",
      value: completedTasks,
      icon: "✓",
      color: "green",
      description: "Successfully completed",
    },
    {
      title: "Cart Items",
      value: totalCartItems,
      icon: "🛒",
      color: "orange",
      description: "Products in your cart",
    },
  ];

  return (
    <section className="dashboard-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">OVERVIEW</p>
          <h2>Dashboard Analytics</h2>
          <p className="muted">
            Monitor your application state in real time.
          </p>
        </div>

        <span className="live-badge">● Live Overview</span>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => (
          <div className="stat-card" key={stat.title}>
            <div className="stat-top">
              <span className={`stat-icon ${stat.color}`}>
                {stat.icon}
              </span>

              <span className="stat-label">ACTIVE</span>
            </div>

            <h3>{stat.value}</h3>
            <h4>{stat.title}</h4>
            <p>{stat.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Dashboard;