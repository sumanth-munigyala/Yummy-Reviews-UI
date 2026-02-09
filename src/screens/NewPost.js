import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { createPost } from "../api/posts";

const cloudName = process.env.REACT_APP_CLOUDINARY_CLOUD_NAME;
const uploadPreset = process.env.REACT_APP_CLOUDINARY_UPLOAD_PRESET;

export default function NewPost() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [hotel, setHotel] = useState("");
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  async function uploadImage() {
    if (!cloudName || !uploadPreset) {
      throw new Error("Cloudinary upload settings are missing.");
    }

    const formData = new FormData();
    formData.append("file", image);
    formData.append("upload_preset", uploadPreset);
    const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
      method: "POST",
      body: formData,
    });
    const data = await response.json();

    if (!response.ok || !data.secure_url) {
      throw new Error(data.error?.message || "Image upload failed.");
    }

    return data.secure_url;
  }

  async function submit(event) {
    event.preventDefault();
    if (!image) return setError("Choose a photo for your review.");
    setBusy(true);
    setError("");

    try {
      const url = await uploadImage();
      await createPost({ title, body, hotel, url });
      navigate("/profile");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  return <main className="page"><form className="auth-card" onSubmit={submit}><p className="eyebrow">Share a food find</p><h1>Write a review</h1>{error && <p className="notice error">{error}</p>}<label>Dish title<input required value={title} onChange={(event) => setTitle(event.target.value)} /></label><label>Restaurant<input required value={hotel} onChange={(event) => setHotel(event.target.value)} /></label><label>Your review<textarea required value={body} onChange={(event) => setBody(event.target.value)} /></label><label>Photo<input required type="file" accept="image/*" onChange={(event) => setImage(event.target.files?.[0])} /></label><button className="button" disabled={busy}>{busy ? "Publishing…" : "Publish review"}</button></form></main>;
}
