import { useEffect, useState } from "react";

import { getPosts } from "../api/api";

import Loading from "./Loading";

import ErrorMessage from "./ErrorMessage";

function PostList() {

  const [posts, setPosts] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const fetchPosts = async () => {

    try {

      setLoading(true);

      setError("");

      const data = await getPosts(10);

      setPosts(data.posts);

    } catch (error) {

      setError(
        error.response?.data?.message || error.message
      );

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {

    fetchPosts();

  }, []);

  return (

    <div className="section">

      <div className="section-header">

        <div>
          <h2>Latest Posts</h2>

          <p>Explore posts fetched using Axios</p>
        </div>

        <span className="count">
          {posts.length} Posts
        </span>

      </div>

      {loading ? (

        <Loading />

      ) : error ? (

        <ErrorMessage
          message={error}
          onRetry={fetchPosts}
        />

      ) : (

        <div className="post-grid">

          {posts.map((post) => (

            <div className="post-card" key={post.id}>

              <span>POST #{post.id}</span>

              <h3>{post.title}</h3>

              <p>{post.body}</p>

              <div className="post-footer">

                <span>User ID: {post.userId}</span>

                <span>Likes: {post.reactions.likes}</span>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>

  );

}

export default PostList;