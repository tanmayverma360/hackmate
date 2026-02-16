import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useProfiles } from "../hooks/useProfiles";
import { useTeams } from "../hooks/useTeams";
import { addMemberToTeam } from "../services/api";
import InviteToTeamModal from "../components/InviteToTeamModal";

const domains = ["AI", "Web", "IoT", "Blockchain", "Cloud", "Mobile", "DevOps"];

export default function Explore() {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();
  const [search, setSearch] = useState("");
  const [selectedDomain, setSelectedDomain] = useState("");
  const [selectedRole, setSelectedRole] = useState("");
  const [selectedExperience, setSelectedExperience] = useState("");
  
  const { profiles, loading, error } = useProfiles();
  const { teams } = useTeams();
  const [filtered, setFiltered] = useState([]);
  const [inviteProfileId, setInviteProfileId] = useState(null);

  useEffect(() => {
    const filterProfiles = () => {
      if (!profiles) return;

      const result = profiles.filter((p) => {
        const matchesSearch =
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          (p.skills && p.skills.join(" ").toLowerCase().includes(search.toLowerCase()));

        const matchesDomain = selectedDomain
          ? (p.domains && p.domains.includes(selectedDomain))
          : true;

        const matchesRole = selectedRole
          ? p.role === selectedRole
          : true;

        const matchesExperience = selectedExperience
          ? p.experience === selectedExperience
          : true;

        return matchesSearch && matchesDomain && matchesRole && matchesExperience;
      });

      setFiltered(result);
    };

    filterProfiles();
  }, [profiles, search, selectedDomain, selectedRole, selectedExperience]);

  const handleProfileClick = (profileId) => {
    navigate(`/profile/${profileId}`);
  };

  return (
    <>
      {/* NAVBAR */}
      <div className="container" style={{ padding: "20px 0" }}>
        <div className="navbar">
          <Link to="/" className="navbar-logo">HackMate</Link>
          
          <div className="navbar-links">
            <Link to="/explore" className="active">Explore</Link>
            <Link to="/teams">Teams</Link>
            <Link to="/events">Events</Link>
          </div>
          
          <div className="navbar-right">
            {isAuthenticated ? (
              <>
                <span className="navbar-user">Hi, {user?.name}</span>
                <button
                  className="btn"
                  onClick={() => {
                    logout();
                    navigate("/auth");
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <Link to="/auth" className="btn">Login</Link>
            )}
          </div>
        </div>
      </div>

      <div className="container">
        <h2 style={{ fontWeight: 900 }}>Explore Teammates</h2>
        <p style={{ color: "var(--muted)", marginTop: 6 }}>
          Filter by skills, domain, role, and experience to find perfect matches.
        </p>

        {/* FILTERS */}
        <div className="card section" style={{ marginTop: 20, padding: 16 }}>
        <input
          className="input"
          placeholder="Search by skill or name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Domain Filters */}
        <div style={{ marginTop: 14 }}>
          <p style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", margin: "0 0 8px 0" }}>
            Domains
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {domains.map((d) => (
              <button
                key={d}
                style={{
                  padding: "6px 12px",
                  borderRadius: 6,
                  border: selectedDomain === d ? "2px solid var(--accent)" : "1px solid rgba(0, 255, 136, 0.3)",
                  background: selectedDomain === d ? "rgba(0, 255, 136, 0.15)" : "transparent",
                  color: selectedDomain === d ? "var(--accent)" : "var(--muted)",
                  cursor: "pointer",
                  fontWeight: 600,
                  fontSize: 12,
                }}
                onClick={() => setSelectedDomain(selectedDomain === d ? "" : d)}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Role Filters */}
        <div style={{ marginTop: 12 }}>
          <p style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", margin: "0 0 8px 0" }}>
            Roles
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["Developer", "Designer", "AI Engineer", "IoT Developer", "Business Analyst"].map((role) => (
              <button
                key={role}
                style={{
                  padding: "6px 12px",
                  borderRadius: 6,
                  border: selectedRole === role ? "2px solid var(--accent)" : "1px solid rgba(0, 255, 136, 0.3)",
                  background: selectedRole === role ? "rgba(0, 255, 136, 0.15)" : "transparent",
                  color: selectedRole === role ? "var(--accent)" : "var(--muted)",
                  cursor: "pointer",
                  fontWeight: 600,
                  fontSize: 12,
                }}
                onClick={() => setSelectedRole(selectedRole === role ? "" : role)}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        {/* Experience Filters */}
        <div style={{ marginTop: 12 }}>
          <p style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", margin: "0 0 8px 0" }}>
            Experience
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["Beginner", "Intermediate", "Advanced", "Expert"].map((exp) => (
              <button
                key={exp}
                style={{
                  padding: "6px 12px",
                  borderRadius: 6,
                  border: selectedExperience === exp ? "2px solid var(--accent)" : "1px solid rgba(0, 255, 136, 0.3)",
                  background: selectedExperience === exp ? "rgba(0, 255, 136, 0.15)" : "transparent",
                  color: selectedExperience === exp ? "var(--accent)" : "var(--muted)",
                  cursor: "pointer",
                  fontWeight: 600,
                  fontSize: 12,
                }}
                onClick={() => setSelectedExperience(selectedExperience === exp ? "" : exp)}
              >
                {exp}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* RESULTS */}
      <div style={{ marginTop: 24 }}>
        <p style={{ fontSize: 14, color: "var(--muted)", marginBottom: 12 }}>
          {loading ? "Loading..." : `${filtered.length} teammate${filtered.length !== 1 ? "s" : ""} found`}
        </p>

        {loading ? (
          <div style={{ textAlign: "center", color: "var(--muted)", padding: 40 }}>
            Loading profiles...
          </div>
        ) : error ? (
          <div style={{
            background: "rgba(255, 0, 0, 0.1)",
            border: "1px solid rgba(255, 0, 0, 0.3)",
            color: "#ff6b6b",
            padding: 16,
            borderRadius: 8
          }}>
            ❌ {error}
          </div>
        ) : filtered.length === 0 ? (
          <div style={{
            background: "rgba(255, 255, 255, 0.05)",
            border: "1px solid rgba(0, 255, 136, 0.2)",
            padding: 40,
            borderRadius: 8,
            textAlign: "center",
            color: "var(--muted)"
          }}>
            No profiles match your filters. Try adjusting your search!
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
            gap: 16
          }}>
            {filtered.map((p) => (
              <ProfileCard 
                key={p._id} 
                profile={p} 
                onInvite={() => setInviteProfileId(p._id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* INVITE TO TEAM MODAL */}
      {inviteProfileId && (
        <InviteToTeamModal
          profileId={inviteProfileId}
          onClose={() => setInviteProfileId(null)}
        />
      )}
      </div>
    </>
  );
}

/**
 * Profile Card Component
 */
function ProfileCard({ profile, onInvite }) {
  return (
    <div
      className="card"
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        minHeight: 320,
        padding: 16,
      }}
    >
      {/* Avatar */}
      <img
        src={profile.avatar}
        alt={profile.name}
        style={{
          width: 100,
          height: 100,
          borderRadius: "50%",
          objectFit: "cover",
          border: "2px solid var(--accent)",
          marginBottom: 12,
        }}
      />

      <div style={{ flex: 1 }}>
        <h3 style={{ margin: "0 0 4px 0" }}>{profile.name}</h3>
        <p style={{ color: "var(--muted)", margin: "0 0 12px 0", fontSize: 13 }}>
          {profile.location}
        </p>

        <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
          <span style={{
            fontSize: 11,
            padding: "4px 8px",
            background: "rgba(0, 255, 136, 0.15)",
            borderRadius: 4,
            color: "var(--accent)",
            fontWeight: 600,
          }}>
            {profile.experience}
          </span>
          <span style={{
            fontSize: 11,
            padding: "4px 8px",
            background: "rgba(100, 200, 255, 0.15)",
            borderRadius: 4,
            color: "#64c8ff",
            fontWeight: 600,
          }}>
            {profile.role}
          </span>
          <span style={{
            fontSize: 11,
            padding: "4px 8px",
            background: "rgba(255, 193, 7, 0.15)",
            borderRadius: 4,
            color: "#ffc107",
            fontWeight: 600,
          }}>
            {profile.availability}
          </span>
        </div>

        {/* Skills */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
          {profile.skills && profile.skills.slice(0, 4).map(s => (
            <span
              key={s}
              style={{
                fontSize: 11,
                padding: "3px 8px",
                background: "rgba(255, 255, 255, 0.08)",
                borderRadius: 3,
                color: "var(--muted)",
              }}
            >
              {s}
            </span>
          ))}
          {profile.skills && profile.skills.length > 4 && (
            <span style={{ fontSize: 11, color: "var(--muted)" }}>
              +{profile.skills.length - 4} more
            </span>
          )}
        </div>

        {/* Domains */}
        {profile.domains && profile.domains.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 12 }}>
            {profile.domains.map(d => (
              <span
                key={d}
                style={{
                  fontSize: 10,
                  padding: "2px 6px",
                  background: "rgba(0, 255, 136, 0.1)",
                  borderRadius: 2,
                  color: "var(--accent)",
                  fontWeight: 500,
                }}
              >
                #{d}
              </span>
            ))}
          </div>
        )}

        {/* Bio */}
        {profile.bio && (
          <p style={{
            fontSize: 12,
            color: "var(--muted)",
            margin: 0,
            lineHeight: 1.4,
          }}>
            {profile.bio}
          </p>
        )}
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <button
          className="btn btn-primary"
          style={{ flex: 1 }}
        >
          View Profile
        </button>
        <button
          onClick={onInvite}
          style={{
            flex: 1,
            padding: "8px 12px",
            background: "rgba(0, 255, 136, 0.1)",
            border: "1px solid var(--accent)",
            color: "var(--accent)",
            borderRadius: 6,
            fontWeight: 600,
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            e.target.style.background = "rgba(0, 255, 136, 0.2)";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "rgba(0, 255, 136, 0.1)";
          }}
        >
           Invite
        </button>
      </div>
    </div>
  );
}
