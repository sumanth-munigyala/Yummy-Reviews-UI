import { Link } from "react-router-dom";

export default function Navbar({ user, onLogout }) {
  return (
    <header className="navbar">
      <Link className="brand" to="/">YummyReviews</Link>
      <nav>
        {user ? (
          <>
            <Link to="/newpost">Write a review</Link>
            <Link to="/preferences">Preferences</Link>
            <Link to="/profile">Profile</Link>
            <button className="link-button" onClick={onLogout}>Log out</button>
          </>
        ) : (
          <>
            <Link to="/login">Log in</Link>
            <Link className="button small" to="/signup">Sign up</Link>
          </>
        )}
      </nav>
    </header>
  );
}
