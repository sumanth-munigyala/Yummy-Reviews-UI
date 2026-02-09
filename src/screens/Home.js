import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getPosts } from "../api/posts";
import { getRecommendations } from "../api/recommendations";
import PostCard from "../components/PostCard";

export default function Home({ user, onUserChange }) {
  const [posts, setPosts] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [recommendationMessage, setRecommendationMessage] = useState("");
  const [recommendationsLoading, setRecommendationsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getPosts().then(({ posts: reviews }) => setPosts(reviews)).catch((requestError) => {
      setError(requestError.message);
    });
  }, []);

  useEffect(() => {
    if (!user) {
      setRecommendations([]);
      setRecommendationMessage("");
      setRecommendationsLoading(false);
      return;
    }

    setRecommendationsLoading(true);
    getRecommendations().then((data) => {
      setRecommendations(data.recommendations || []);
      setRecommendationMessage(data.message || "");
    }).catch(() => setRecommendationMessage("Recommendations are unavailable right now.")).finally(() => {
      setRecommendationsLoading(false);
    });
  }, [user]);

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
      {user && <section className="for-you"><div className="section-heading"><div><p className="eyebrow">Personalized picks</p><h2>For you</h2></div><Link to="/preferences">Edit preferences</Link></div>{recommendationMessage && <p className="notice">{recommendationMessage}</p>}<div className="for-you-grid">{recommendationsLoading && [1, 2, 3].map((item) => <div className="for-you-card loading-card" key={item} />)}{recommendations.map(({ post, reasons }) => <Link className="for-you-card" to={`/post/${post._id}`} key={post._id}><img src={post.photo} alt="" /><strong>{post.title}</strong><span>{reasons[0]}</span></Link>)}</div></section>}
      <section className="feed" aria-label="Recent reviews">
        {posts.map((post) => <PostCard key={post._id} post={post} user={user} onPostChange={updatePost} onUserChange={onUserChange} />)}
      </section>
    </main>
  );
}
