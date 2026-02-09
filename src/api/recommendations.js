import { request } from "./client";

export const getPreferences = () => request("/preferences");
export const updatePreferences = (payload) => request("/preferences", { method: "PUT", body: JSON.stringify(payload) });
export const getRecommendations = () => request("/for-you");
export const getAssistantStatus = () => request("/assistant/status");
