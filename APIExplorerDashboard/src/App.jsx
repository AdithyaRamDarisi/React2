import { useEffect, useState } from "react";

import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import PostList from "./components/PostList";

import {
  getPostsAxios,
  getPostsFetch,
} from "./services/api";

import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [userId, setUserId] = useState("");

  const [client, setClient] = useState("axios");

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError("");

        let data;

        if (client === "axios") {
          data = await getPostsAxios(userId);
        } else {
          data = await getPostsFetch(userId);
        }

        setPosts(data);

      } catch (err) {
        setError(
          err.message || "Something went wrong!"
        );

      } finally {
        setLoading(false);
      }
    };

    fetchPosts();

  }, [client, userId]);

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-container">

      <Header />

      <main className="dashboard">

        <section className="welcome-section">
          <div>
            <p className="eyebrow">DEVELOPER WORKSPACE</p>
            <h1>API Integration Dashboard</h1>
            <p>
              Explore, filter and manage data from external APIs.
            </p>
          </div>

          <div className="api-indicator">
            <span></span>
            Live Data
          </div>
        </section>

        <section className="stats-section">

          <div className="stat-card">
            <span>Total Retrieved</span>
            <h2>{posts.length}</h2>
          </div>

          <div className="stat-card">
            <span>Filtered Results</span>
            <h2>{filteredPosts.length}</h2>
          </div>

          <div className="stat-card">
            <span>Request Method</span>
            <h2>{client.toUpperCase()}</h2>
          </div>

        </section>

        <section className="content-section">

          <div className="section-heading">
            <div>
              <h2>Explore API Data</h2>
              <p>Posts retrieved from JSONPlaceholder</p>
            </div>
          </div>

          <FilterBar
            search={search}
            setSearch={setSearch}
            userId={userId}
            setUserId={setUserId}
            client={client}
            setClient={setClient}
          />

          {loading ? (

            <div className="loading-state">
              <div className="spinner"></div>
              <h3>Fetching API Data...</h3>
              <p>Please wait while we retrieve the records.</p>
            </div>

          ) : error ? (

            <div className="error-state">
              <h3>Unable to load data</h3>
              <p>{error}</p>

              <button onClick={() => setClient(client)}>
                Try Again
              </button>
            </div>

          ) : (

            <PostList posts={filteredPosts} />

          )}

        </section>

      </main>

    </div>
  );
}

export default App;