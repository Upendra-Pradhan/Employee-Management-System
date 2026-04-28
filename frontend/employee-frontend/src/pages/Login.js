import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();

    if (!email || !password) {
      setError("Email and password are required");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:8080/api/auth/login",
        { email, password },
        { headers: { "Content-Type": "application/json" } }
      );

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role", response.data.role);

      navigate("/employees");
    } catch (err) {
      if (err.response) {
        setError(err.response.data || "Invalid email or password");
      } else {
        setError("Login failed");
      }
    }
  }

  return (
    <div className="container mt-5">
      <div className="row">
        {/* 🔥 CENTER + SMALL CARD */}
        <div className="card col-md-4 offset-md-4">

          <h3 className="text-center mt-3">Login</h3>

          <div className="card-body">

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleLogin}>

              <div className="form-group mb-3">
                <input
                  type="text"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-control"
                />
              </div>

              <div className="form-group mb-3">
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-control"
                />
              </div>

              {/* 🔥 GREEN BUTTON */}
              <button type="submit" className="btn btn-success w-100">
                Login
              </button>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;