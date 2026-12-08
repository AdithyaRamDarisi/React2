import PostCard from "./PostCard";

function PostList({ posts }) {
  if (posts.length === 0) {
    return (
      <div className="empty-state">
        <h3>No posts found</h3>
        <p>Try changing your search or filter.</p>
      </div>
    );
  }

  return (
    <div className="post-grid">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}

export default PostList;