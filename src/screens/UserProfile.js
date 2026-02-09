import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getUserProfile } from "../api/posts";
import PostCard from "../components/PostCard";

export default function UserProfile({ user, onUserChange }) {
  const { name } = useParams();
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getUserProfile(name).then(setProfile).catch((requestError) => setError(requestError.message));
  }, [name]);

  if (error) return <main className="page"><p className="notice error">{error}</p></main>;
  if (!profile) return <main className="page"><p>Loading profile…</p></main>;

  return <main className="page"><section className="profile-heading"><img src={profile.user.photo} alt="" /><div><p className="eyebrow">Reviewer</p><h1>{profile.user.name}</h1></div></section><section className="feed">{profile.posts.map((post) => <PostCard key={post._id} post={post} user={user} onUserChange={onUserChange} />)}</section></main>;
}
