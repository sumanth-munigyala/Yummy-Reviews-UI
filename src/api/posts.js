import { request } from "./client";

export const getPosts = () => request("/allposts");
export const getProfile = () => request("/profile");
export const getPost = (id) => request(`/post/${id}`);
export const getUserProfile = (name) => request(`/usr/${encodeURIComponent(name)}`);
export const createPost = (payload) => request("/newpost", { method: "POST", body: JSON.stringify(payload) });
export const likePost = (foodId) => request("/like", { method: "PUT", body: JSON.stringify({ foodId }) });
export const unlikePost = (foodId) => request("/unlike", { method: "PUT", body: JSON.stringify({ foodId }) });
export const deletePost = (postId) => request(`/delPost/${postId}`, { method: "DELETE" });
