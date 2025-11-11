import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify"; 
import "react-toastify/dist/ReactToastify.css"; 
import "./LoginPage.css";

export default function LoginPage({ setIsAuthenticated }) {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (!savedUser) {
      toast.error("No user found. Please sign up first.");
      return;
    }

    if (data.email === savedUser.email && data.password === savedUser.password) {
      localStorage.setItem("isAuthenticated", "true");
      setIsAuthenticated(true);
      toast.success("Login successful!");
      setTimeout(() => navigate("/home"), 1500);
    } else {
      toast.error("Wrong email or password!");
    }
  };

  return (
    <div className="login-container">
      <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Login</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="login-card">
        <input
          {...register("email", { required: true })}
          type="email"
          placeholder="Email"
          className="login-input"
        />
        <input
          {...register("password", { required: true })}
          type="password"
          placeholder="Password"
          className="login-input"
        />
        <button type="submit" className="login-button">
          Log in
        </button>
      </form>

      <p className="login-footer">
        {" "}
        <span onClick={() => navigate("/signup")}>Sign up</span>
      </p>

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}
