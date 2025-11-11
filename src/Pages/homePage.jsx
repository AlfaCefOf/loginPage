import React from "react";
import { useNavigate } from "react-router-dom";
import "./HomePage.css";

export default function HomePage({ setIsAuthenticated }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.setItem("isAuthenticated", "false");
    setIsAuthenticated(false);
    navigate("/login");
  };

  return (
    <div className="home-container">
      <h1 className="home-title">Hi, {user?.name || "User"}</h1>
      <p className="home-text">Email: {user?.email}</p>
      <p className="home-text">Country: {user?.country}</p>
      <button className="logout-button" onClick={handleLogout}>Logout</button>
    </div>
  );
}
