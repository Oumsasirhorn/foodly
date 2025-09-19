import React from "react";
import { Link } from "react-router-dom"; // ✅ เพิ่ม import
import "./SignUp.css";

export default function SignUp() {
  return (
    <div className="signup-full">
      <div className="signup-box">
        <div className="signup-icon">👤</div>
        <h2 className="signup-title">Sign Up</h2>

        <form className="signup-form">
          <div className="form-group">
            <span className="form-icon">👤</span>
            <input type="text" placeholder="Username" />
          </div>

          <div className="form-group">
            <span className="form-icon">✉️</span>
            <input type="email" placeholder="E-mail" />
          </div>

          <div className="form-group">
            <span className="form-icon">🔒</span>
            <input type="password" placeholder="Password" />
          </div>

          <button type="submit" className="btn-signup">
            Sign Up
          </button>
        </form>

        <p className="login-text">
          Already have account?{" "}
          <Link to="/login">Login</Link> {/* ✅ ใช้ Link แทน a */}
        </p>
      </div>
    </div>
  );
}
