import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createProfile } from "../services/api";

const avatars = [
  "https://api.dicebear.com/7.x/adventurer/svg?seed=Aneka",
  "https://api.dicebear.com/7.x/adventurer/svg?seed=Ravi",
  "https://api.dicebear.com/7.x/adventurer/svg?seed=Sara",
  "https://api.dicebear.com/7.x/adventurer/svg?seed=Leo",
  "https://api.dicebear.com/7.x/adventurer/svg?seed=Mia",
];

export default function Profile() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    location: "",
    role: "Developer",
    experience: "Beginner",
    availability: "Weekend",
    skills: "",
    avatar: avatars[0],
    bio: "",
    domains: [],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleDomainChange = (domain) => {
    const newDomains = form.domains.includes(domain)
      ? form.domains.filter(d => d !== domain)
      : [...form.domains, domain];
    setForm({ ...form, domains: newDomains });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const profileData = {
        ...form,
        skills: form.skills.split(",").map(s => s.trim()).filter(s => s),
      };

      await createProfile(profileData);
      setSuccess(true);

      // Redirect to explore page after 1.5 seconds
      setTimeout(() => {
        navigate("/explore");
      }, 1500);
    } catch (err) {
      setError(err.message || "Failed to create profile");
      console.error("Profile creation error:", err);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="container" style={{ padding: 30 }}>
      <h2 style={{ fontWeight: 900 }}>Create Your Profile</h2>
      <p style={{ color: "var(--muted)", marginTop: 6 }}>
        Tell teammates about your skills and availability.
      </p>

      {error && (
        <div style={{
          background: "rgba(255, 0, 0, 0.1)",
          border: "1px solid rgba(255, 0, 0, 0.3)",
          color: "#ff6b6b",
          padding: 12,
          borderRadius: 8,
          marginTop: 12,
          marginBottom: 12,
        }}>
          ❌ {error}
        </div>
      )}

      {success && (
        <div style={{
          background: "rgba(0, 255, 136, 0.1)",
          border: "1px solid var(--accent)",
          color: "var(--accent)",
          padding: 12,
          borderRadius: 8,
          marginTop: 12,
          marginBottom: 12,
        }}>
          ✅ Profile created successfully! Redirecting to explore...
        </div>
      )}

      <form onSubmit={handleSubmit} className="card" style={{ marginTop: 20, maxWidth: 700 }}>
        {/* NAME */}
        <label>Name</label>
        <input
          className="input"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your full name"
          required
          disabled={loading}
        />

        {/* LOCATION */}
        <label style={{ marginTop: 14, display: "block" }}>Location</label>
        <input
          className="input"
          name="location"
          value={form.location}
          onChange={handleChange}
          placeholder="City, Country"
          required
          disabled={loading}
        />

        {/* ROLE */}
        <label style={{ marginTop: 14, display: "block" }}>Role</label>
        <select 
          className="input" 
          name="role" 
          value={form.role} 
          onChange={handleChange}
          disabled={loading}
        >
          <option>Developer</option>
          <option>Designer</option>
          <option>Business Analyst</option>
          <option>AI Engineer</option>
          <option>IoT Developer</option>
        </select>

        {/* EXPERIENCE */}
        <label style={{ marginTop: 14, display: "block" }}>Experience Level</label>
        <select 
          className="input" 
          name="experience" 
          value={form.experience} 
          onChange={handleChange}
          disabled={loading}
        >
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
          <option>Expert</option>
        </select>

        {/* AVAILABILITY */}
        <label style={{ marginTop: 14, display: "block" }}>Availability</label>
        <select 
          className="input" 
          name="availability" 
          value={form.availability} 
          onChange={handleChange}
          disabled={loading}
        >
          <option>Weekend</option>
          <option>Evenings</option>
          <option>Full-time</option>
          <option>Nights</option>
        </select>

        {/* SKILLS */}
        <label style={{ marginTop: 14, display: "block" }}>Skills (comma separated)</label>
        <input
          className="input"
          name="skills"
          value={form.skills}
          onChange={handleChange}
          placeholder="React, Node.js, AI, Figma"
          required
          disabled={loading}
        />

        {/* BIO */}
        <label style={{ marginTop: 14, display: "block" }}>Bio (optional)</label>
        <textarea
          className="input"
          name="bio"
          value={form.bio}
          onChange={handleChange}
          placeholder="Tell us about yourself..."
          disabled={loading}
          style={{ minHeight: 80, fontFamily: "inherit" }}
        />

        {/* DOMAINS */}
        <label style={{ marginTop: 14, display: "block" }}>Interested Domains</label>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
          {["Web", "AI", "IoT", "Blockchain", "Mobile", "Cloud"].map(domain => (
            <button
              key={domain}
              type="button"
              onClick={() => handleDomainChange(domain)}
              disabled={loading}
              style={{
                padding: "8px 14px",
                borderRadius: 6,
                border: form.domains.includes(domain) ? "2px solid var(--accent)" : "1px solid rgba(0, 255, 136, 0.3)",
                background: form.domains.includes(domain) ? "rgba(0, 255, 136, 0.15)" : "transparent",
                color: form.domains.includes(domain) ? "var(--accent)" : "var(--muted)",
                cursor: "pointer",
                fontWeight: 600,
                fontSize: 12,
              }}
            >
              {domain}
            </button>
          ))}
        </div>

        {/* AVATAR */}
        <label style={{ marginTop: 14, display: "block" }}>Choose Avatar</label>
        <div style={{ display: "flex", gap: 12, marginTop: 8, flexWrap: "wrap" }}>
          {avatars.map((a) => (
            <img
              key={a}
              src={a}
              alt="avatar"
              onClick={() => !loading && setForm({ ...form, avatar: a })}
              style={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                cursor: loading ? "not-allowed" : "pointer",
                border: form.avatar === a ? "3px solid var(--accent)" : "2px solid transparent",
                background: "#0a2f1c",
                padding: 4,
                opacity: loading ? 0.6 : 1,
              }}
            />
          ))}
        </div>

        <button 
          type="submit" 
          className="btn btn-primary" 
          style={{ marginTop: 20, width: "100%", opacity: loading ? 0.7 : 1 }}
          disabled={loading}
        >
          {loading ? "Creating Profile..." : "Create Profile"}
        </button>
      </form>
    </div>
  );
}

