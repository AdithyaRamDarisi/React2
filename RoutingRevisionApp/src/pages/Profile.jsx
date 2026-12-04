import { useAuth } from "../context/AuthContext";

function Profile() {

  const { user } = useAuth();

  return (
    <div className="page">

      <h1>My Profile</h1>

      <div className="user-card">

        <h2>{user.name}</h2>

        <p>Email: {user.email}</p>

        <p>Status: Authenticated</p>

      </div>

    </div>
  );
}

export default Profile;