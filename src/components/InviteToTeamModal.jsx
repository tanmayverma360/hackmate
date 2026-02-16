import { useState, useEffect } from "react";
import { inviteToTeam, getTeams } from "../services/api";

export default function InviteToTeamModal({ profileId, onClose }) {
  const [teams, setTeams] = useState([]);
  const [selectedTeamId, setSelectedTeamId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [inviting, setInviting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchTeams = async () => {
      try {
        setLoading(true);
        const userTeams = await getTeams();
        setTeams(userTeams);
        setError(null);
      } catch (err) {
        setError("Failed to load teams: " + err.message);
        console.error("Error fetching teams:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTeams();
  }, []);

  const handleInvite = async () => {
    if (!selectedTeamId) return;

    setInviting(true);
    setError(null);

    try {
      await inviteToTeam(selectedTeamId, profileId);
      setSuccess(true);
      setTimeout(() => {
        onClose();
      }, 1500);
    } catch (err) {
      setError("Failed to invite: " + err.message);
      console.error("Error inviting to team:", err);
    } finally {
      setInviting(false);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0, 0, 0, 0.7)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: 20,
      }}
      onClick={onClose}
    >
      <div
        className="card"
        style={{
          maxWidth: 400,
          padding: 24,
          maxHeight: "80vh",
          overflowY: "auto",
          background: "#0a2f1c",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h3 style={{ margin: "0 0 16px 0", fontWeight: 700 }}>
          📍 Invite to Team
        </h3>

        {success ? (
          <div
            style={{
              background: "rgba(0, 255, 136, 0.1)",
              border: "1px solid var(--accent)",
              color: "var(--accent)",
              padding: 16,
              borderRadius: 8,
              textAlign: "center",
              fontWeight: 600,
            }}
          >
            ✅ Invitation sent successfully!
          </div>
        ) : (
          <>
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

            {loading ? (
              <div style={{ color: "var(--muted)", textAlign: "center", padding: 20 }}>
                Loading your teams...
              </div>
            ) : teams.length === 0 ? (
              <p style={{ color: "var(--muted)", marginBottom: 16 }}>
                You haven't created any teams yet.{" "}
                <a href="/teams" style={{ color: "var(--accent)" }}>
                  Create one
                </a>{" "}
                to invite members!
              </p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
                {teams.map((team) => (
                  <button
                    key={team._id}
                    onClick={() => setSelectedTeamId(team._id)}
                    style={{
                      padding: 12,
                      background:
                        selectedTeamId === team._id
                          ? "rgba(0, 255, 136, 0.2)"
                          : "rgba(0, 255, 136, 0.05)",
                      border:
                        selectedTeamId === team._id
                          ? "1px solid var(--accent)"
                          : "1px solid rgba(0, 255, 136, 0.1)",
                      borderRadius: 8,
                      color: "#fff",
                      cursor: "pointer",
                      textAlign: "left",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      if (selectedTeamId !== team._id) {
                        e.target.style.background = "rgba(0, 255, 136, 0.1)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (selectedTeamId !== team._id) {
                        e.target.style.background = "rgba(0, 255, 136, 0.05)";
                      }
                    }}
                  >
                    <div style={{ fontWeight: 600, marginBottom: 4 }}>
                      {team.name}
                    </div>
                    <div style={{ fontSize: 12, color: "var(--muted)" }}>
                      {(team.members || []).length} members ·{" "}
                      {(team.domains || []).join(", ")}
                    </div>
                  </button>
                ))}
              </div>
            )}

            <div style={{ display: "flex", gap: 8 }}>
              <button
                onClick={onClose}
                disabled={inviting}
                style={{
                  flex: 1,
                  padding: 10,
                  background: "rgba(255, 255, 255, 0.1)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  color: "#fff",
                  borderRadius: 6,
                  cursor: "pointer",
                  fontWeight: 600,
                  opacity: inviting ? 0.5 : 1,
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleInvite}
                disabled={!selectedTeamId || inviting || teams.length === 0}
                style={{
                  flex: 1,
                  padding: 10,
                  background: selectedTeamId
                    ? "linear-gradient(135deg, rgba(0, 255, 136, 0.3), rgba(0, 200, 100, 0.1))"
                    : "rgba(0, 255, 136, 0.1)",
                  border: "1px solid var(--accent)",
                  color: "var(--accent)",
                  borderRadius: 6,
                  cursor: selectedTeamId ? "pointer" : "not-allowed",
                  fontWeight: 600,
                  opacity: selectedTeamId && !inviting ? 1 : 0.5,
                }}
              >
                {inviting ? "Inviting..." : "Invite"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
