import { useState, useEffect } from "react";
import { createTeam, getMyProfile } from "../services/api";
import { useTeams } from "../hooks/useTeams";
import TeamCard from "../components/cards/TeamCard";

const DOMAINS = ["Web", "AI", "IoT", "Blockchain", "Mobile", "Cloud"];
const ROLES = ["Developer", "Designer", "Business Analyst", "AI Engineer", "IoT Developer"];

export default function Teams() {
  const { teams, loading, error, refetch } = useTeams();
  const [showForm, setShowForm] = useState(false);
  const [currentProfileId, setCurrentProfileId] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    domains: [],
    requiredRoles: [],
  });
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState(null);
  const [formSuccess, setFormSuccess] = useState(false);

  // Fetch current user's profile ID on component mount
  useEffect(() => {
    const fetchMyProfile = async () => {
      try {
        const profile = await getMyProfile();
        if (profile && profile._id) {
          setCurrentProfileId(profile._id);
        }
      } catch (err) {
        console.error("Error fetching profile:", err);
      } finally {
        setProfileLoading(false);
      }
    };

    fetchMyProfile();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDomainChange = (domain) => {
    setFormData((prev) => ({
      ...prev,
      domains: prev.domains.includes(domain)
        ? prev.domains.filter((d) => d !== domain)
        : [...prev.domains, domain],
    }));
  };

  const handleRoleChange = (role) => {
    setFormData((prev) => ({
      ...prev,
      requiredRoles: prev.requiredRoles.includes(role)
        ? prev.requiredRoles.filter((r) => r !== role)
        : [...prev.requiredRoles, role],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    setFormError(null);

    try {
      if (!formData.name.trim()) {
        throw new Error("Team name is required");
      }

      if (!currentProfileId) {
        throw new Error("Could not load your profile. Please refresh and try again.");
      }

      await createTeam({
        ...formData,
        leader: currentProfileId, // Use actual user's profile ID
      });

      setFormSuccess(true);
      setFormData({ name: "", description: "", domains: [], requiredRoles: [] });
      setTimeout(() => {
        setShowForm(false);
        setFormSuccess(false);
        refetch();
      }, 1500);
    } catch (err) {
      setFormError(err.message || "Failed to create team");
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="section" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2 style={{ fontWeight: 900, margin: 0 }}>Teams</h2>
          <p style={{ color: "var(--muted)", marginTop: 6 }}>
            Build or join a hackathon team
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{
            padding: "10px 20px",
            background: "linear-gradient(135deg, rgba(0, 255, 136, 0.3), rgba(0, 200, 100, 0.1))",
            border: "1px solid var(--accent)",
            color: "var(--accent)",
            borderRadius: 8,
            fontWeight: 600,
            cursor: "pointer",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.target.style.background = "rgba(0, 255, 136, 0.2)";
            e.target.style.boxShadow = "0 0 16px rgba(0, 255, 136, 0.3)";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "linear-gradient(135deg, rgba(0, 255, 136, 0.3), rgba(0, 200, 100, 0.1))";
            e.target.style.boxShadow = "none";
          }}
        >
          {showForm ? "❌ Cancel" : "✨ Create Team"}
        </button>
      </div>

      {/* CREATE TEAM FORM */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="card"
          style={{
            marginBottom: 30,
            maxWidth: 800,
            animation: "slideIn 0.3s ease",
          }}
        >
          <h3 style={{ marginTop: 0, fontWeight: 700 }}>Create New Team</h3>

          {formError && (
            <div style={{
              background: "rgba(255, 0, 0, 0.1)",
              border: "1px solid rgba(255, 0, 0, 0.3)",
              color: "#ff6b6b",
              padding: 12,
              borderRadius: 8,
              marginBottom: 16,
            }}>
              ❌ {formError}
            </div>
          )}

          {formSuccess && (
            <div style={{
              background: "rgba(0, 255, 136, 0.1)",
              border: "1px solid var(--accent)",
              color: "var(--accent)",
              padding: 12,
              borderRadius: 8,
              marginBottom: 16,
            }}>
              ✅ Team created successfully!
            </div>
          )}

          {/* TEAM NAME */}
          <label style={{ display: "block", marginBottom: 8 }}>Team Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="e.g., Code Warriors, AI Legends"
            className="input"
            disabled={formLoading}
            required
          />

          {/* DESCRIPTION */}
          <label style={{ display: "block", marginTop: 14, marginBottom: 8 }}>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="What's your team about? What are you building?"
            className="input"
            disabled={formLoading}
            style={{ minHeight: 80, fontFamily: "inherit" }}
          />

          {/* DOMAINS */}
          <label style={{ display: "block", marginTop: 14, marginBottom: 8 }}>Domains</label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {DOMAINS.map((domain) => (
              <button
                key={domain}
                type="button"
                onClick={() => handleDomainChange(domain)}
                disabled={formLoading}
                style={{
                  padding: "8px 14px",
                  borderRadius: 6,
                  border: formData.domains.includes(domain)
                    ? "2px solid var(--accent)"
                    : "1px solid rgba(0, 255, 136, 0.3)",
                  background: formData.domains.includes(domain)
                    ? "rgba(0, 255, 136, 0.15)"
                    : "transparent",
                  color: formData.domains.includes(domain) ? "var(--accent)" : "var(--muted)",
                  cursor: formLoading ? "not-allowed" : "pointer",
                  fontWeight: 600,
                  fontSize: 12,
                }}
              >
                {domain}
              </button>
            ))}
          </div>

          {/* REQUIRED ROLES */}
          <label style={{ display: "block", marginTop: 14, marginBottom: 8 }}>Required Roles</label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {ROLES.map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => handleRoleChange(role)}
                disabled={formLoading}
                style={{
                  padding: "8px 14px",
                  borderRadius: 6,
                  border: formData.requiredRoles.includes(role)
                    ? "2px solid #6496ff"
                    : "1px solid rgba(100, 150, 255, 0.3)",
                  background: formData.requiredRoles.includes(role)
                    ? "rgba(100, 150, 255, 0.15)"
                    : "transparent",
                  color: formData.requiredRoles.includes(role) ? "#6496ff" : "var(--muted)",
                  cursor: formLoading ? "not-allowed" : "pointer",
                  fontWeight: 600,
                  fontSize: 12,
                }}
              >
                {role}
              </button>
            ))}
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ marginTop: 20, width: "100%" }}
            disabled={formLoading}
          >
            {formLoading ? "Creating..." : "Create Team"}
          </button>
        </form>
      )}

      {/* TEAMS LIST */}
      {loading ? (
        <div style={{ textAlign: "center", padding: 40, color: "var(--muted)" }}>
          Loading teams...
        </div>
      ) : error ? (
        <div style={{
          background: "rgba(255, 0, 0, 0.1)",
          border: "1px solid rgba(255, 0, 0, 0.3)",
          color: "#ff6b6b",
          padding: 16,
          borderRadius: 8,
        }}>
          ❌ {error}
        </div>
      ) : teams.length === 0 ? (
        <div style={{
          textAlign: "center",
          padding: 40,
          background: "rgba(0, 255, 136, 0.05)",
          borderRadius: 12,
          border: "1px dashed rgba(0, 255, 136, 0.2)",
        }}>
          <p style={{ color: "var(--muted)", fontSize: 14 }}>
            No teams yet. Be the first to create one! 🚀
          </p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
          {teams.map((team) => (
            <TeamCard
              key={team._id}
              team={team}
              onInvite={() => {
                // In a real app, this would open an invite modal
                alert(`Invite member to ${team.name}`);
              }}
            />
          ))}
        </div>
      )}

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
