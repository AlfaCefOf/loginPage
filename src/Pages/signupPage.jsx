import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify"; 
import "react-toastify/dist/ReactToastify.css";
import "./signupPage.css";

export default function SignUpPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    localStorage.setItem("user", JSON.stringify(data));
    toast.success("Registration successful!");
    reset();
    setTimeout(() => navigate("/login"), 1500); 
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h2 className="signup-title">Sign Up</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <input
            {...register("name", { required: "Full Name is required" })}
            placeholder="Full Name"
            className="signup-input"
          />
          {errors.name && <p style={{ color: "red" }}>{errors.name.message}</p>}

          <input
            {...register("username", { required: "Username is required" })}
            placeholder="Username"
            className="signup-input"
          />
          {errors.username && (
            <p style={{ color: "red" }}>{errors.username.message}</p>
          )}

          <input
            {...register("age", { required: "Age is required", valueAsNumber: true })}
            type="number"
            placeholder="Age"
            className="signup-input"
          />
          {errors.age && <p style={{ color: "red" }}>{errors.age.message}</p>}

          <input
            {...register("country", { required: "Country is required" })}
            placeholder="Country"
            className="signup-input"
          />
          {errors.country && (
            <p style={{ color: "red" }}>{errors.country.message}</p>
          )}

          <input
            {...register("email", { required: "Email is required" })}
            type="email"
            placeholder="Email"
            className="signup-input"
          />
          {errors.email && (
            <p style={{ color: "red" }}>{errors.email.message}</p>
          )}

          <input
            {...register("password", { required: "Password is required" })}
            type="password"
            placeholder="Password"
            className="signup-input"
          />
          {errors.password && (
            <p style={{ color: "red" }}>{errors.password.message}</p>
          )}

          <button type="submit" className="signup-button">
            Register
          </button>
        </form>

        <p className="signup-footer">
          {" "}
          <span onClick={() => navigate("/login")}>Log In</span>
        </p>
      </div>

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}
