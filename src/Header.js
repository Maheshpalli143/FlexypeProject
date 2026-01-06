import React, { useState } from "react";
import "./Header.css";


import brandLogo from "./assets/BrandLogo.jpg";
import cartIcon from "./assets/cartlogo.png";

function Header() {
 
  const [user, setUser] = useState(null);
  

  const handleLogin = () => {
    setUser({ name: "Mahesh" });
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <header className="header">
     
      <div className="brand">
        <img
          src={brandLogo}
          alt="Brand Logo"
          className="brand-logo"
        />
        <span className="brand-name">MOUNTEE</span>
      </div>


      <input
        type="text"
        className="search"
        placeholder="Search products..."
      />

      <div className="actions">
        <img
          src={cartIcon}
          alt="Cart"
          className="cart-icon"
        />

        {user ? (
          <div className="profile-avatar" onClick={handleLogout}>
            {user.name.charAt(0).toUpperCase()}
          </div>
        ) : (
          <button className="auth-btn" onClick={handleLogin}>
            Sign Up / Login
          </button>
        )}
      </div>
    </header>
  );
}

export default Header;

