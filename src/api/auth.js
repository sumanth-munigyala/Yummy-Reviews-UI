import { request } from "./client";

export function signup(payload) {
  return request("/signup", { method: "POST", body: JSON.stringify(payload) });
}

export function login(payload) {
  return request("/login", { method: "POST", body: JSON.stringify(payload) });
}
