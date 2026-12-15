import { useState } from "react";

import Navbar from "./components/Navbar";

import UserList from "./components/UserList";

import PostList from "./components/PostList";

import "./App.css";

function App() {

  const [activeTab, setActiveTab] = useState("users");

  return (

    <div className="app-container">

      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <header className="hero">

        <span className="badge">
          REACT API INTEGRATION
        </span>

        <h1>
          API Explorer <span>Dashboard</span>
        </h1>

        <p>
          Fetch, manage, search and explore real-time API data
          using React.
        </p>

      </header>

      <main>

        {activeTab === "users" ? (
          <UserList />
        ) : (
          <PostList />
        )}

      </main>

      <footer>
        Built with React, Fetch API and Axios
      </footer>

    </div>

  );

}

export default App;