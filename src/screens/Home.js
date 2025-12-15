import { useEffect, useState } from "react";

import { api } from "../api/client";
import PostCard from "../components/PostCard";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.getPosts().then(({ posts: reviews }) => setPosts(reviews)).catch((requestError) => {
      setError(requestError.message);
    });
  }, []);

  return (
    <main className="page">
      <section className="hero">
        <p className="eyebrow">Community food reviews</p>
        <h1>Find your next delicious stop.</h1>
        <p>Honest dishes, memorable restaurants, and local favourites.</p>
      </section>
      {error && <p className="notice error">{error}</p>}
      <section className="feed" aria-label="Recent reviews">
        {posts.map((post) => <PostCard key={post._id} post={post} />)}
      </section>
    </main>
  );
}
