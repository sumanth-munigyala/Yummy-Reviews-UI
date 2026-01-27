import { useEffect, useState } from "react";

import { api } from "../api/client";
import PostCard from "../components/PostCard";

export default function Home({ user, onUserChange }) {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.getPosts().then(({ posts: reviews }) => setPosts(reviews)).catch((requestError) => {
      setError(requestError.message);
    });
  }, []);

  function updatePost(updatedPost) {
    setPosts((current) => updatedPost.deleted
      ? current.filter((post) => post._id !== updatedPost._id)
      : current.map((post) => post._id === updatedPost._id ? updatedPost : post));
  }

  return (
    <main className="page">
      <section className="hero">
        <p className="eyebrow">Community food reviews</p>
        <h1>Find your next delicious stop.</h1>
        <p>Honest dishes, memorable restaurants, and local favourites.</p>
      </section>
      {error && <p className="notice error">{error}</p>}
      <section className="feed" aria-label="Recent reviews">
        {posts.map((post) => <PostCard key={post._id} post={post} user={user} onPostChange={updatePost} onUserChange={onUserChange} />)}
      </section>
    </main>
  );
}
