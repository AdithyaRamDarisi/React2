import { useParams, Link } from "react-router-dom";

function UserDetails() {

  const { id } = useParams();

  const users = [
    { id: 1, name: "Adithya", role: "Frontend Developer" },
    { id: 2, name: "Rahul", role: "Backend Developer" },
    { id: 3, name: "Priya", role: "UI/UX Designer" },
    { id: 4, name: "Kiran", role: "Full Stack Developer" },
  ];

  const user = users.find((item) => item.id === Number(id));

  if (!user) {
    return <h2 className="page">User Not Found</h2>;
  }

  return (
    <div className="page">

      <h1>User Details</h1>

      <div className="user-card">

        <h2>{user.name}</h2>

        <p>User ID: {user.id}</p>

        <p>Role: {user.role}</p>

        <Link to="/users">Back to Users</Link>

      </div>

    </div>
  );
}

export default UserDetails;