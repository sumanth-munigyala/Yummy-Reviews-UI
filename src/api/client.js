const server = process.env.REACT_APP_BACKEND_URI || "http://localhost:5000";

export async function request(path, options = {}) {
  const token = localStorage.getItem("jwt");
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${server}${path}`, { ...options, headers });
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || "Something went wrong. Please try again.");
  }

  return data;
}

export const api = {
  signup: (payload) => request("/signup", { method: "POST", body: JSON.stringify(payload) }),
  login: (payload) => request("/login", { method: "POST", body: JSON.stringify(payload) }),
  getPosts: () => request("/allposts"),
  getProfile: () => request("/profile"),
  getPost: (id) => request(`/post/${id}`),
  getUserProfile: (name) => request(`/usr/${encodeURIComponent(name)}`),
  createPost: (payload) => request("/newpost", { method: "POST", body: JSON.stringify(payload) }),
  likePost: (foodId) => request("/like", { method: "PUT", body: JSON.stringify({ foodId }) }),
  unlikePost: (foodId) => request("/unlike", { method: "PUT", body: JSON.stringify({ foodId }) }),
  savePost: (foodId) => request("/savepost", { method: "PUT", body: JSON.stringify({ foodId }) }),
  unsavePost: (foodId) => request("/unsavepost", { method: "PUT", body: JSON.stringify({ foodId }) }),
  deletePost: (postId) => request(`/delPost/${postId}`, { method: "DELETE" }),
  getPreferences: () => request("/preferences"),
  updatePreferences: (payload) => request("/preferences", { method: "PUT", body: JSON.stringify(payload) }),
  getRecommendations: () => request("/for-you"),
  getAssistantStatus: () => request("/assistant/status"),
};
