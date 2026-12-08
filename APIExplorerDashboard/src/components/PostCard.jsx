function PostCard({ post }) {
  return (
    <div className="post-card">

      <div className="post-top">
        <span>POST #{post.id}</span>
        <span className="user-badge">
          User {post.userId}
        </span>
      </div>

      <h3>{post.title}</h3>

      <p>{post.body}</p>

      <div className="post-footer">
        <span>JSONPlaceholder API</span>
        <span>→</span>
      </div>

    </div>
  );
}

export default PostCard;