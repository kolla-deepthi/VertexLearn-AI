
import { useState } from "react";
import { GraduationCap, Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import "./App.css";
import StudentDashboard from "./components/student/StudentDashboard";


function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("Student");
  if (isAuthenticated) {
  return (
    <StudentDashboard
      onLogout={() => setIsAuthenticated(false)}
    />
  );
  }

  return (
    <div className="auth-container">
      <div className="auth-left">
        <div className="brand">
          <GraduationCap size={34} />
          <span>LMS-AI</span>
        </div>

        <div className="hero-content">
          <span className="hero-tag">LEARN. GROW. ACHIEVE.</span>
          <h1>Your Learning Journey Starts Here.</h1>
          <p>
            Learn smarter with personalized courses, interactive assessments
            and your AI-powered learning assistant.
          </p>

          <div className="hero-features">
            <div>✓ Personalized learning paths</div>
            <div>✓ AI-powered learning assistant</div>
            <div>✓ Track your learning progress</div>
          </div>
        </div>

        <p className="copyright">
          © 2026 LMS-AI Learning Platform
        </p>
      </div>

      <div className="auth-right">
        <div className="auth-card">
          <div className="mobile-brand">
            <GraduationCap size={30} />
            <span>LMS-AI</span>
          </div>

          <h2>{isLogin ? "Welcome Back!" : "Create Your Account"}</h2>
          <p className="auth-subtitle">
            {isLogin
              ? "Enter your details to continue learning."
              : "Join LMS-AI and start your learning journey."}
          </p>

          <form
            onSubmit={(event) => {
            event.preventDefault();
            setIsAuthenticated(true);
          }}
          >
            {!isLogin && (
              <div className="form-group">
                <label>Full Name</label>
                <div className="input-wrapper">
                  <User size={19} />
                  <input type="text" placeholder="Enter your full name" required />
                </div>
              </div>
            )}

            <div className="form-group">
              <label>Email Address</label>
              <div className="input-wrapper">
                <Mail size={19} />
                <input type="email" placeholder="Enter your email" required />
              </div>
            </div>

            <div className="form-group">
              <label>Password</label>
              <div className="input-wrapper">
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
            </div>

            {!isLogin && (
              <div className="form-group">
                <label>Select Your Role</label>
                <select
                  value={role}
                  onChange={(event) => setRole(event.target.value)}
                >
                  <option>Student</option>
                  <option>Instructor</option>
                  <option>Admin</option>
                </select>
              </div>
            )}

            {isLogin && (
              <div className="forgot-password">
                <a href="#forgot">Forgot password?</a>
              </div>
            )}

            <button className="submit-button" type="submit">
              {isLogin ? "Sign In" : "Create Account"}
            </button>
          </form>

          <div className="auth-switch">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? " Sign Up" : " Sign In"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
