import { Link } from "react-router-dom";

function Users() {

  const users = [
    { id: 1, name: "Adithya", role: "Frontend Developer" },
    { id: 2, name: "Rahul", role: "Backend Developer" },
    { id: 3, name: "Priya", role: "UI/UX Designer" },
    { id: 4, name: "Kiran", role: "Full Stack Developer" },
  ];

  return (
    <div className="page">

      <h1>Our Users</h1>

      <div className="user-grid">

        {users.map((user) => (

          <div className="user-card" key={user.id}>

            <h2>{user.name}</h2>

            <p>{user.role}</p>

            <Link to={`/users/${user.id}`}>
              View Details →
            </Link>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Users;