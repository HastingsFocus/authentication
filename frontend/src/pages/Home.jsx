import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProfile } from "../api/auth";

const Home = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // show loading while fetching
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login"); // 🔥 redirect immediately if no token
        return;
      }

      try {
        const data = await getProfile(token);
        setUser(data);
      } catch (error) {
        console.error(error); // 🔥 log the real error
        localStorage.removeItem("token"); // remove invalid token
        navigate("/login"); // redirect to login
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login"); // redirect to login
  };

  if (loading) return <p style={{ textAlign: "center", marginTop: "50px" }}>Loading...</p>;

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto", textAlign: "center" }}>
      <h1>Welcome, {user?.email}!</h1>
      <p>Your user ID is: {user?._id}</p>
      <button
        onClick={handleLogout}
        style={{ marginTop: "20px", padding: "10px 20px", backgroundColor: "#f44336", color: "#fff", border: "none", cursor: "pointer" }}
      >
        Logout
      </button>
    </div>
  );
};

export default Home;