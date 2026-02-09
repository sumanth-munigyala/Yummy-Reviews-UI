import { Link, useNavigate } from "react-router-dom";

import { deletePost, likePost, unlikePost } from "../api/posts";
import { savePost, unsavePost } from "../api/users";

export default function PostCard({ post, user, onPostChange, onUserChange }) {
  const author = post.postedBy?.name || "YummyReviews member";
  const navigate = useNavigate();
  const postId = post._id;
  const hasLiked = Boolean(user && post.likes?.some((id) => id.toString() === user._id));
  const isSaved = Boolean(user && user.savedPosts?.some((id) => id.toString() === postId));
  const isOwner = Boolean(user && post.postedBy?._id === user._id);

  async function requireUser(action) {
    if (!user) {
      navigate("/login");
      return;
    }

    await action();
  }

  async function toggleLike() {
    await requireUser(async () => {
      const { post: updatedPost } = hasLiked ? await unlikePost(postId) : await likePost(postId);
      onPostChange?.(updatedPost);
    });
  }

  async function toggleSave() {
    await requireUser(async () => {
      const { user: updatedUser } = isSaved ? await unsavePost(postId) : await savePost(postId);
      onUserChange?.(updatedUser);
    });
  }

  async function removePost() {
    if (!window.confirm("Delete this review? This cannot be undone.")) return;
    await deletePost(postId);
    onPostChange?.({ _id: postId, deleted: true });
  }

  return (
    <article className="post-card">
      <img src={post.photo} alt={post.title} />
      <div className="post-card-body">
        <p className="eyebrow"><Link to={`/profile/${author}`}>{author}</Link></p>
        <h2><Link to={`/post/${post._id}`}>{post.title}</Link></h2>
        <p>{post.body}</p>
        <div className="post-meta">
          <span>{post.hotel}</span>
          <span>{post.likes?.length || 0} likes</span>
        </div>
        <div className="post-actions">
          <button onClick={toggleLike}>{hasLiked ? "Unlike" : "Like"}</button>
          <button onClick={toggleSave}>{isSaved ? "Saved" : "Save"}</button>
          {isOwner && <button className="danger" onClick={removePost}>Delete</button>}
        </div>
      </div>
    </article>
  );
}
