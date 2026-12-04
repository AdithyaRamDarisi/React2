import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="page hero">

      <h1>Welcome to ReactFlow</h1>

      <p>
        Learn React Routing and explore a complete React application.
      </p>

      <Link to="/users" className="primary-btn">
        Explore Users
      </Link>

    </div>
  );
}

export default Home;