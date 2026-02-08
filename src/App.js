import { useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar";
import Auth from "./screens/Auth";
import Home from "./screens/Home";
import NewPost from "./screens/NewPost";
import PostDetail from "./screens/PostDetail";
import Preferences from "./screens/Preferences";
import Profile from "./screens/Profile";
import UserProfile from "./screens/UserProfile";

function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch (error) {
    return null;
  }
}

function App() {
  const [user, setUser] = useState(getStoredUser);

  function handleLogin({ token, user: nextUser }) {
    localStorage.setItem("jwt", token);
    localStorage.setItem("user", JSON.stringify(nextUser));
    setUser(nextUser);
  }

  function handleLogout() {
    localStorage.removeItem("jwt");
    localStorage.removeItem("user");
    setUser(null);
  }

  function updateUser(nextUser) {
    localStorage.setItem("user", JSON.stringify(nextUser));
    setUser(nextUser);
  }

  return (
    <BrowserRouter>
      <Navbar user={user} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Home user={user} onUserChange={updateUser} />} />
        <Route path="/login" element={<Auth mode="login" onLogin={handleLogin} />} />
        <Route path="/signup" element={<Auth mode="signup" onLogin={handleLogin} />} />
        <Route path="/profile" element={user ? <Profile /> : <Navigate to="/login" replace />} />
        <Route path="/profile/:name" element={<UserProfile user={user} onUserChange={updateUser} />} />
        <Route path="/newpost" element={user ? <NewPost /> : <Navigate to="/login" replace />} />
        <Route path="/preferences" element={user ? <Preferences /> : <Navigate to="/login" replace />} />
        <Route path="/post/:id" element={user ? <PostDetail /> : <Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
