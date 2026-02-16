import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser, registerUser, getMyProfile } from "../services/api";
import { AuthContext } from "../context/AuthContext";

export default function Auth() {
  const navigate = useNavigate();
  const { login, register } = useContext(AuthContext);

  // State for toggling login/register
  const [isLogin, setIsLogin] = useState(true);

  // Form state
  const [form, setForm] = useState({
    email: "",
    password: "",
    name: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      let userData;

      if (isLogin) {
        // Login
        if (!form.email || !form.password) {
          throw new Error("Email and password are required");
        }

        userData = await loginUser({
          email: form.email,
          password: form.password,
        });

        await login(userData);
      } else {
        // Register
        if (!form.email || !form.password || !form.name) {
          throw new Error("All fields are required");
        }

        userData = await registerUser({
          email: form.email,
          password: form.password,
          name: form.name,
        });

        await register(userData);
      }

      setSuccess(true);

      // Check if user has a profile
      setTimeout(async () => {
        try {
          const profile = await getMyProfile();
          if (profile) {
            // Profile exists → go to home
            navigate("/");
          } else {
            // No profile → force creation
            navigate("/profile");
          }
        } catch (err) {
          console.error("Error checking profile:", err);
          // Fallback to profile creation
          navigate("/profile");
        }
      }, 500);
    } catch (err) {
      setError(err.message || "Authentication failed");
      console.error("Auth error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        padding: 20,
        background: "linear-gradient(135deg, rgba(10, 47, 28, 0.5), rgba(0, 50, 30, 0.5))",
      }}
    >
      <div
        className="card"
        style={{
          maxWidth: 400,
          padding: 32,
          width: "100%",
        }}
      >
        {/* Header */}
        <h2 style={{ margin: "0 0 8px 0", fontWeight: 900, textAlign: "center" }}>
          HackMate
        </h2>
        <p style={{ textAlign: "center", color: "var(--muted)", marginBottom: 24 }}>
          {isLogin ? "Welcome Back" : "Join the Community"}
        </p>

        {/* Error Message */}
        {error && (
          <div
            style={{
              background: "rgba(255, 0, 0, 0.1)",
              border: "1px solid rgba(255, 0, 0, 0.3)",
              color: "#ff6b6b",
              padding: 12,
              borderRadius: 8,
              marginBottom: 16,
              fontSize: 13,
            }}
          >
            ❌ {error}
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div
            style={{
              background: "rgba(0, 255, 136, 0.1)",
              border: "1px solid var(--accent)",
              color: "var(--accent)",
              padding: 12,
              borderRadius: 8,
              marginBottom: 16,
              fontSize: 13,
            }}
          >
            ✅ {isLogin ? "Login successful!" : "Registration successful!"}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Name Field (Register Only) */}
          {!isLogin && (
            <>
              <label style={{ fontSize: 13, fontWeight: 600, color: "var(--muted)" }}>
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="John Developer"
                className="input"
                disabled={loading}
                required={!isLogin}
              />
            </>
          )}

          {/* Email Field */}
          <label style={{ fontSize: 13, fontWeight: 600, color: "var(--muted)" }}>
            Email
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="input"
            disabled={loading}
            required
          />

          {/* Password Field */}
          <label style={{ fontSize: 13, fontWeight: 600, color: "var(--muted)" }}>
            Password
          </label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="••••••••"
            className="input"
            disabled={loading}
            required
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="btn btn-primary"
            style={{
              marginTop: 8,
              opacity: loading ? 0.7 : 1,
              cursor: loading ? "not-allowed" : "pointer",
            }}
            disabled={loading}
          >
            {loading ? (isLogin ? "Logging in..." : "Registering...") : isLogin ? "Login" : "Register"}
          </button>
        </form>

        {/* Toggle Login/Register */}
        <div style={{ textAlign: "center", marginTop: 20, paddingTop: 20, borderTop: "1px solid rgba(0, 255, 136, 0.1)" }}>
          <p style={{ color: "var(--muted)", margin: "0 0 8px 0", fontSize: 13 }}>
            {isLogin ? "Don't have an account?" : "Already have an account?"}
          </p>
          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin);
              setForm({ email: "", password: "", name: "" });
              setError(null);
              setSuccess(false);
            }}
            style={{
              background: "transparent",
              border: "1px solid var(--accent)",
              color: "var(--accent)",
              padding: "8px 16px",
              borderRadius: 6,
              cursor: "pointer",
              fontWeight: 600,
              fontSize: 13,
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "rgba(0, 255, 136, 0.1)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "transparent";
            }}
            disabled={loading}
          >
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </div>
      </div>
    </div>
  );
}
