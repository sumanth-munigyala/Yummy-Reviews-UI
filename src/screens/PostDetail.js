import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { api } from "../api/client";

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.getPost(id).then(({ post: review }) => setPost(review)).catch((requestError) => setError(requestError.message));
  }, [id]);

  if (error) return <main className="page"><p className="notice error">{error}</p></main>;
  if (!post) return <main className="page"><p>Loading review…</p></main>;

  return <main className="page detail"><img src={post.photo} alt={post.title} /><p className="eyebrow">{post.postedBy?.name}</p><h1>{post.title}</h1><p className="restaurant">{post.hotel}</p><p>{post.body}</p></main>;
}
