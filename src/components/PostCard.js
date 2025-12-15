import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  const author = post.postedBy?.name || "YummyReviews member";

  return (
    <article className="post-card">
      <img src={post.photo} alt={post.title} />
      <div className="post-card-body">
        <p className="eyebrow">{author}</p>
        <h2><Link to={`/post/${post._id}`}>{post.title}</Link></h2>
        <p>{post.body}</p>
        <div className="post-meta">
          <span>{post.hotel}</span>
          <span>{post.likes?.length || 0} likes</span>
        </div>
      </div>
    </article>
  );
}
