import { request } from "./client";

export const savePost = (foodId) => request("/savepost", { method: "PUT", body: JSON.stringify({ foodId }) });
export const unsavePost = (foodId) => request("/unsavepost", { method: "PUT", body: JSON.stringify({ foodId }) });
