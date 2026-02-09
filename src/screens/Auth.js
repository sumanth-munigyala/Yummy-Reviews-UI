import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { login, signup } from "../api/auth";

export default function Auth({ mode, onLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const isSignup = mode === "signup";

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");

    try {
      if (isSignup) {
        await signup({ name, email, password });
        navigate("/login", { state: { message: "Account created. You can log in now." } });
      } else {
        const data = await login({ email, password });
        onLogin(data);
        navigate("/");
      }
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="page auth-page">
      <form className="auth-card" onSubmit={submit}>
        <p className="eyebrow">YummyReviews account</p>
        <h1>{isSignup ? "Join the table" : "Welcome back"}</h1>
        {location.state?.message && <p className="notice">{location.state.message}</p>}
        {error && <p className="notice error">{error}</p>}
        {isSignup && <label>Name<input required value={name} onChange={(event) => setName(event.target.value)} /></label>}
        <label>Email<input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} /></label>
        <label>Password<input required type="password" minLength="6" value={password} onChange={(event) => setPassword(event.target.value)} /></label>
        <button className="button" disabled={busy}>{busy ? "Please wait…" : isSignup ? "Create account" : "Log in"}</button>
        <p>{isSignup ? "Already a member?" : "New here?"} <Link to={isSignup ? "/login" : "/signup"}>{isSignup ? "Log in" : "Create an account"}</Link></p>
      </form>
    </main>
  );
}
