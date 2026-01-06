import React, { useState } from "react";
import "./Header.css";
import brandLogo from "./assets/BrandLogo.jpg";
import cartIcon from "./assets/cartlogo.png";

function Header({ user, setUser, toggleProfile }) {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    avatar: "", // optional avatar URL
  });

  // Handle login or signup submission
  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      if (!formData.email || !formData.password) return;
      setUser({
        name: formData.email.split("@")[0],
        email: formData.email,
        avatar: "", // default avatar can be added here
      });
    } else {
      if (!formData.name || !formData.email || !formData.password) return;
      setUser({
        name: formData.name,
        email: formData.email,
        avatar: formData.avatar || "", // optional avatar URL
      });
    }
    setFormData({ name: "", email: "", password: "", avatar: "" });
    setShowAuthModal(false);
  };

  return (
    <header className="header">
      {/* Brand */}
      <div className="brand">
        <img src={brandLogo} alt="Brand Logo" className="brand-logo" />
        <span className="brand-name">MOUNTEE</span>
      </div>

      {/* Search */}
      <input type="text" className="search" placeholder="Search products..." />

      {/* Actions */}
      <div className="actions">
        <img src={cartIcon} alt="Cart" className="cart-icon" />

        {user ? (
          <div className="profile-avatar-container" onClick={toggleProfile} title={`Hello, ${user.name}`}>
            <img
              src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=60a5fa&color=fff`} // fallback avatar
              alt={user.name}
              className="profile-avatar-img"
            />
          </div>
        ) : (
          <button className="auth-btn" onClick={() => setShowAuthModal(true)}>
            Sign Up / Login
          </button>
        )}
      </div>

      {/* Auth Modal */}
      {showAuthModal && (
        <div className="auth-modal-overlay" onClick={() => setShowAuthModal(false)}>
          <form
            className="auth-modal"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleAuthSubmit}
          >
            <h3>{isLogin ? "Login" : "Sign Up"}</h3>

            {!isLogin && (
              <>
                <label>
                  Name
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    autoFocus
                  />
                </label>
                <label>
                  Avatar URL (optional)
                  <input
                    type="text"
                    placeholder="Enter avatar image URL"
                    value={formData.avatar}
                    onChange={(e) => setFormData({ ...formData, avatar: e.target.value })}
                  />
                </label>
              </>
            )}

            <label>
              Email
              <input
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                autoFocus={isLogin}
              />
            </label>

            <label>
              Password
              <input
                type="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </label>

            {isLogin && (
              <label className="remember-me">
                <input type="checkbox" /> Remember Me
              </label>
            )}

            <div className="auth-actions">
              <button type="button" className="btn ghost" onClick={() => setShowAuthModal(false)}>
                Cancel
              </button>
              <button type="submit" className="btn primary">{isLogin ? "Login" : "Sign Up"}</button>
            </div>

            <p className="toggle-auth">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
              <span onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? "Sign Up" : "Login"}
              </span>
            </p>
          </form>
        </div>
      )}
    </header>
  );
}

export default Header;


