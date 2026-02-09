import { useEffect, useState } from "react";

import { getProfile } from "../api/posts";
import PostCard from "../components/PostCard";

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getProfile().then(setProfile).catch((requestError) => setError(requestError.message));
  }, []);

  if (error) return <main className="page"><p className="notice error">{error}</p></main>;
  if (!profile) return <main className="page"><p>Loading your reviews…</p></main>;

  return (
    <main className="page">
      <section className="profile-heading">
        <img src={profile.user.photo} alt="" />
        <div><p className="eyebrow">Your profile</p><h1>{profile.user.name}</h1></div>
      </section>
      <section className="feed">{profile.posts.map((post) => <PostCard key={post._id} post={post} />)}</section>
    </main>
  );
}
