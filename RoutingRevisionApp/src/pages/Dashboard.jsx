import { useAuth } from "../context/AuthContext";

function Dashboard() {

  const { user } = useAuth();

  return (
    <div className="page">

      <h1>Dashboard</h1>

      <div className="dashboard-card">

        <h2>Welcome, {user.name}!</h2>

        <p>You have successfully accessed the protected dashboard.</p>

        <div className="stats">

          <div>
            <h2>12</h2>
            <p>Projects</p>
          </div>

          <div>
            <h2>8</h2>
            <p>Completed</p>
          </div>

          <div>
            <h2>4</h2>
            <p>Pending</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;