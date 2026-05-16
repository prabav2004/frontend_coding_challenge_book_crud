import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const logout = () => {

    localStorage.removeItem("token");

    alert("👋 Logged Out Successfully");

    navigate("/login");
  };

  return (

    <nav className="navbar">

      <div className="logo-section">
        <h2>📚 BookHub</h2>
      </div>

      <div className="nav-links">

        <Link to="/">Home</Link>

        {
          !token && (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )
        }

        {
          token && (
            <button
              className="logout-btn"
              onClick={logout}
            >
              Logout
            </button>
          )
        }

      </div>

    </nav>
  );
}

export default Navbar;