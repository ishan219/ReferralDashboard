import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

import { loginUser } from "../../services/api";

import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const token = Cookies.get("jwt_token");

    if (token) {
      navigate("/");
    }
  }, [navigate]);

  const handleSubmit = async () => {
    setError("");

    const result = await loginUser(email, password);

    if (result.ok) {
      Cookies.set("jwt_token", result.data.data.token);

      navigate("/");
    } else {
      setError(result.data.message);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <h1 className="login-logo">
          Go Business
        </h1>

        <p className="login-subtitle">
          Sign in to open your referral dashboard.
        </p>

        <div className="login-field">
          <label>Email</label>

          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="login-field">
          <label>Password</label>

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          className="login-button"
          onClick={handleSubmit}
        >
          Sign in
        </button>

        {error && (
          <p className="login-error">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

export default Login;