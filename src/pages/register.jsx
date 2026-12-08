
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  UserRound,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Phone,
  GraduationCap,
  MapPin,
  BookOpen,
  IdCard,
} from "lucide-react";

const states = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi",
  "Bayelsa", "Benue", "Borno", "Cross River", "Delta",
  "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT Abuja",
  "Gombe", "Imo", "Jigawa", "Kaduna", "Kano",
  "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos",
  "Nasarawa", "Niger", "Ogun", "Ondo", "Osun",
  "Oyo", "Plateau", "Rivers", "Sokoto", "Taraba",
  "Yobe", "Zamfara"
];

function Register() {
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    const password = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    alert("Registration form completed! Account creation will be connected soon.");
  }

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-brand">
          <span className="brand-mark">R</span>
          <span>RESELLA<span className="brand-dot">.</span></span>
        </div>

        <div className="login-heading">
          <span className="login-eyebrow">JOIN THE COMMUNITY</span>
          <h1>Create your account</h1>
          <p>Join students across Nigeria. Buy, sell and swap on campus.</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>

          <label>Full Name</label>
          <div className="login-input">
            <UserRound size={19} />
            <input
              name="fullName"
              type="text"
              placeholder="Enter your full name"
              required
            />
          </div>

          <label>Phone Number</label>
          <div className="login-input">
            <Phone size={19} />
            <input
              name="phone"
              type="tel"
              placeholder="e.g. 08012345678"
              required
            />
          </div>

          <label>Email Address</label>
          <div className="login-input">
            <Mail size={19} />
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              required
            />
          </div>

          <label>State of University</label>
          <div className="login-input">
            <MapPin size={19} />
            <select name="state" required defaultValue="">
              <option value="" disabled>Select your state</option>
              {states.map((state) => (
                <option key={state} value={state}>{state}</option>
              ))}
            </select>
          </div>

          <label>University Name</label>
          <div className="login-input">
            <GraduationCap size={19} />
            <input
              name="university"
              type="text"
              placeholder="Enter your university"
              required
            />
          </div>

          <label>Department</label>
          <div className="login-input">
            <BookOpen size={19} />
            <input
              name="department"
              type="text"
              placeholder="Enter your department"
              required
            />
          </div>

          <label>Matriculation Number</label>
          <div className="login-input">
            <IdCard size={19} />
            <input
              name="matricNumber"
              type="text"
              placeholder="Enter your matric number"
              required
            />
          </div>

          <label>Password</label>
          <div className="login-input">
            <Lock size={19} />
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Create a password"
              minLength={6}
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

          <label>Confirm Password</label>
          <div className="login-input">
            <Lock size={19} />
            <input
              name="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              minLength={6}
              required
            />
          </div>

          <button type="submit" className="login-submit">
            Create Account
          </button>

        </form>

        <div className="login-footer">
          <p>
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>

        <div className="login-bottom">
          BUY <span>•</span> SELL <span>•</span> SWAP
        </div>

      </div>
    </div>
  );
}

export default Register;
