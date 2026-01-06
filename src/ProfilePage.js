import React from "react";
import "./ProfilePage.css";

function ProfilePage({ user, onLogout }) {
  if (!user) return <p>Please login to view your profile</p>;

  // Example user data (replace with backend/API later)
  const stats = {
    totalOrders: 14,
    totalSpent: 1250,
    wishlistCount: 8,
    topCategory: "Electronics",
  };

  const recentOrders = [
    { id: 1, product: "Wireless Headphones", status: "Delivered" },
    { id: 2, product: "Smartwatch", status: "Shipped" },
  ];

  const recommendations = [
    "Bluetooth Speaker",
    "Portable Charger",
    "Laptop Sleeve",
  ];

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div
          className="profile-avatar"
          style={{ backgroundColor: "#60a5fa" }}
        >
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div className="profile-info">
          <h2>{user.name}</h2>
          <p>{user.email}</p>
          <button onClick={onLogout} className="btn logout-btn">
            Logout
          </button>
        </div>
      </div>

      <div className="profile-stats">
        <div className="stat-card">
          <h3>{stats.totalOrders}</h3>
          <p>Total Orders</p>
        </div>
        <div className="stat-card">
          <h3>${stats.totalSpent}</h3>
          <p>Total Spent</p>
        </div>
        <div className="stat-card">
          <h3>{stats.wishlistCount}</h3>
          <p>Wishlist Items</p>
        </div>
        <div className="stat-card">
          <h3>{stats.topCategory}</h3>
          <p>Top Category</p>
        </div>
      </div>

      <div className="profile-section">
        <h3>Recent Orders</h3>
        <ul>
          {recentOrders.map((order) => (
            <li key={order.id}>
              {order.product} - <span>{order.status}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="profile-section">
        <h3>Recommended for You</h3>
        <div className="recommendations">
          {recommendations.map((item, index) => (
            <div key={index} className="recommendation-card">
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
