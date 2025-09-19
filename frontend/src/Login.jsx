import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./SignUp.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // ✅ เช็คว่ามี user ใน localStorage ไหม ถ้ามีให้เด้งไปหน้า /app เลย
  useEffect(() => {
    const user = localStorage.getItem("foodlyUser");
    if (user) {
      navigate("/app");
    }
  }, [navigate]);

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("กรุณากรอกอีเมลและรหัสผ่าน");
      return;
    }

    // ✅ เก็บข้อมูลใน localStorage
    localStorage.setItem("foodlyUser", JSON.stringify({ email, password }));

    // ✅ เด้งไปหน้า app
    navigate("/app");
  };

  return (
    <div className="signup-full">
      <div className="signup-box">
        <div className="signup-icon">🔑</div>
        <h2 className="signup-title">Login</h2>

        <form className="signup-form" onSubmit={handleLogin}>
          <div className="form-group">
            <span className="form-icon">✉️</span>
            <input
              type="email"
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <span className="form-icon">🔒</span>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-signup">
            Login
          </button>
        </form>

        <p className="login-text">
          Don’t have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}
