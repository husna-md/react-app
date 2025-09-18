

// src/Signup.jsx
import React, { useState } from "react";
import { FaFacebookF, FaGoogle } from "react-icons/fa";

function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // basic validation
    if (!form.name || !form.email || !form.password) {
      setError("⚠️ Please fill all fields");
      return;
    }
    if (!form.email.includes("@")) {
      setError("⚠️ Enter a valid email");
      return;
    }
    if (form.password.length < 6) {
      setError("⚠️ Password must be at least 6 characters");
      return;
    }

    setError("");
    localStorage.setItem("user", JSON.stringify(form));
    alert("🎉 Account created successfully!");
    // plain redirect (safe if you don't use react-router here)
    window.location.href = "/";
  };

  return (
    <>
      <div className="signup-page">
        {/* LEFT: big image + overlay text */}
        <div className="signup-left">
          <div className="signup-overlay">
            <h1>Welcome Back !</h1>
            <p>
              Indulge your taste buds at Foodie Delights, where every flavor
              tells a delicious story. Welcome to a culinary journey like no
              other!
            </p>
          </div>
        </div>

        {/* RIGHT: form card */}
        <div className="signup-right">
          <div className="signup-card-inner">
            <h2 className="brand">cravingsby App</h2>
            <h3 className="form-title">Create Account</h3>

            {error && <p className="signup-error">{error}</p>}

            <form onSubmit={handleSubmit} className="signup-form" noValidate>
              <input
                className="signup-input"
                type="text"
                name="name"
                placeholder="User name"
                value={form.name}
                onChange={handleChange}
              />
              <input
                className="signup-input"
                type="email"
                name="email"
                placeholder="email"
                value={form.email}
                onChange={handleChange}
              />
              <input
                className="signup-input"
                type="password"
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
              />

              <button className="signup-button" type="submit">
                Create Account
              </button>
            </form>

            <p className="signup-footer">
              Already have an account?{" "}
              <span
                className="signup-link"
                onClick={() => (window.location.href = "/login")}
              >
                login
              </span>
            </p>

            <div className="social-login">
              <button
                className="social-btn fb"
                onClick={() => alert("Facebook login not configured")}
                type="button"
              >
                <FaFacebookF />
              </button>
              <button
                className="social-btn google"
                onClick={() => alert("Google login not configured")}
                type="button"
              >
                <FaGoogle />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Styles */}
      <style>{`
        :root {
          --accent: #e5396e; /* dark pink red-ish, tweak if you want */
          --accent-dark: #c2185b;
        }

        * { box-sizing: border-box; }

        .signup-page {
          display: flex;
          min-height: 100vh;
          font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
        }

        /* LEFT */
        .signup-left {
          flex: 1;
          background-image: url('/images/signup image.jpg');
          background-size: cover;
          background-position: center;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* overlay box (left) */
        .signup-overlay {
          background: linear-gradient(180deg, rgba(0,0,0,0.55), rgba(0,0,0,0.45));
          color: #fff;
          padding: 40px;
          border-radius: 12px;
          max-width: 480px;
          margin: 20px;
          text-align: left;
        }

        .signup-overlay h1 {
          font-size: 34px;
          margin: 0 0 12px 0;
          line-height: 1.05;
          font-weight: 800;
        }

        .signup-overlay p {
          margin: 0;
          color: rgba(255,255,255,0.95);
          font-size: 15px;
          line-height: 1.5;
        }

        /* RIGHT */
        .signup-right {
          width: 460px;
          max-width: 46%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #fff;
        }

        .signup-card-inner {
          width: 320px;
          padding: 24px;
          text-align: center;
        }

        .brand {
          font-size: 20px;
          margin: 0 0 6px 0;
          font-weight: 700;
        }

        .form-title {
          color: var(--accent);
          font-size: 18px;
          margin: 0 0 18px 0;
          font-weight: 700;
        }

        .signup-error {
          color: #d32f2f;
          font-size: 13px;
          margin-bottom: 8px;
        }

        .signup-form {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 10px;
        }

        .signup-input {
          padding: 12px 14px;
          border-radius: 8px;
          border: 1px solid #ddd;
          font-size: 14px;
          outline: none;
          transition: box-shadow .15s, border-color .15s;
        }

        .signup-input:focus {
          border-color: var(--accent);
          box-shadow: 0 4px 14px rgba(229,57,110,0.12);
        }

        .signup-button {
          margin-top: 4px;
          width: 100%;
          background: var(--accent);
          color: white;
          padding: 12px;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          font-weight: 700;
          box-shadow: 0 6px 18px rgba(229,57,110,0.18);
          transition: transform .12s ease, box-shadow .12s ease;
        }

        .signup-button:hover { transform: translateY(-2px); box-shadow: 0 10px 26px rgba(198,24,91,0.18); }

        .signup-footer {
          margin-top: 12px;
          font-size: 13px;
          color: #444;
        }

        .signup-link {
          color: var(--accent);
          font-weight: 700;
          cursor: pointer;
        }

        .signup-link:hover { text-decoration: underline; }

        .social-login {
          margin-top: 18px;
          display: flex;
          gap: 10px;
          justify-content: center;
        }

        .social-btn {
          width: 56px;
          height: 56px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          border: none;
          cursor: pointer;
          font-size: 18px;
        }

        .social-btn.fb {
          background: #3b5998;
          color: #fff;
        }

        .social-btn.google {
          background: #fff;
          border: 1px solid #e0e0e0;
          color: #444;
        }

        /* Responsive: stack vertically on small screens */
        @media (max-width: 920px) {
          .signup-page {
            flex-direction: column;
          }
          .signup-left {
            width: 100%;
            height: 44vh;
            order: 1;
          }
          .signup-right {
            width: 100%;
            max-width: 100%;
            order: 2;
            padding: 30px 12px;
            background: #fff;
          }
          .signup-card-inner {
            width: 100%;
            max-width: 420px;
            margin: 0 auto;
          }
          .signup-overlay {
            max-width: calc(100% - 40px);
          }
        }
      `}</style>
    </>
  );
}

export default Signup;
