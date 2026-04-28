import React from "react";
import { useNavigate } from "react-router-dom";

const Header = () => {

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  function logout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  return (
    <header>
      <nav className="navbar navbar-dark bg-dark text-white d-flex justify-content-between px-3">
        <span className="navbar-brand">Employee Management System</span>

        {token && (
          <button className="btn btn-danger" onClick={logout}>
            Logout
          </button>
        )}
      </nav>
    </header>
  );
};

export default Header;