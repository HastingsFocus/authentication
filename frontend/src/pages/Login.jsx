import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../api/auth";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate(); // 🔥 for redirect

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔥 Basic validation
    if (!email || !password) {
      setMessage("Please fill in all fields");
      return;
    }

    try {
      // Call backend API
      const data = await login({ email, password });

      // Save JWT in localStorage
      localStorage.setItem("token", data.token);

      setMessage("Logged in successfully!");

      // 🔥 Redirect to Home page
      navigate("/home");
    } catch (error) {
      setMessage(error.response?.data?.message || "Invalid email or password");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto" }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button
          type="submit"
          style={{ padding: "10px", backgroundColor: "#2196F3", color: "#fff", border: "none" }}
        >
          Login
        </button>
      </form>

      {/* 🔥 Register link */}
      <p style={{ marginTop: "10px" }}>
        Don’t have an account?{" "}
        <Link to="/register" style={{ color: "#2196F3", textDecoration: "underline" }}>
          Register
        </Link>
      </p>

      {message && <p style={{ marginTop: "10px", color: "red" }}>{message}</p>}
    </div>
  );
};

export default Login;