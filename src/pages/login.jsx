
import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    alert("Sign-in authentication will be connected soon!");
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand">
          <span className="brand-mark">R</span>
          <span>RESELLA<span className="brand-dot">.</span></span>
        </div>

        <div className="login-heading">
          <span className="login-eyebrow">WELCOME BACK</span>
          <h1>Sign in to RESELLA</h1>
          <p>Your campus marketplace is waiting for you.</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label>Email Address</label>
          <div className="login-input">
            <Mail size={19} />
            <input
              type="email"
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="password-label">
            <label>Password</label>
            <a href="#forgot-password">Forgot password?</a>
          </div>

          <div className="login-input">
            <Lock size={19} />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              required
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label="Toggle password visibility"
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>

          <button type="submit" className="login-submit">
            Sign In <ArrowRight size={18} />
          </button>
        </form>

        <div className="login-footer">
          <p>New to RESELLA? <Link to="/register">Create an account</Link></p>
        </div>

        <div className="login-bottom">
          BUY <span>•</span> SELL <span>•</span> SWAP
        </div>
      </div>
    </div>
  );
}

export default Login;
