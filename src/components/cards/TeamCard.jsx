/**
 * TeamCard Component
 * Displays team information with member avatars and status
 */
import { Link } from "react-router-dom";

export default function TeamCard({ team, onInvite }) {
  const memberAvatars = (team.members || []).slice(0, 3);
  const moreMembers = Math.max(0, (team.members || []).length - 3);

  const statusColors = {
    forming: "#00ff88",
    active: "#00ff88",
    completed: "#888",
  };

  const statusBgColors = {
    forming: "rgba(0, 255, 136, 0.15)",
    active: "rgba(0, 255, 136, 0.15)",
    completed: "rgba(136, 136, 136, 0.15)",
  };

  return (
    <div
      style={{
        background: "rgba(10, 47, 28, 0.8)",
        border: "1px solid rgba(0, 255, 136, 0.2)",
        borderRadius: 12,
        padding: 20,
        display: "flex",
        flexDirection: "column",
        gap: 12,
        transition: "all 0.3s ease",
        cursor: "pointer",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(0, 255, 136, 0.5)";
        e.currentTarget.style.boxShadow = "0 8px 24px rgba(0, 255, 136, 0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(0, 255, 136, 0.2)";
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.3)";
      }}
    >
      {/* Header: Team Name & Status */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
        <div>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: "#fff", margin: 0 }}>
            {team.name}
          </h3>
          <p style={{
            fontSize: 13,
            color: "var(--muted)",
            margin: "4px 0 0 0",
            lineHeight: 1.4,
          }}>
            {team.description || "No description"}
          </p>
        </div>
        <div
          style={{
            background: statusBgColors[team.status] || statusBgColors.forming,
            color: statusColors[team.status] || statusColors.forming,
            padding: "6px 12px",
            borderRadius: 20,
            fontSize: 11,
            fontWeight: 600,
            textTransform: "capitalize",
            whiteSpace: "nowrap",
          }}
        >
          {team.status}
        </div>
      </div>

      {/* Domains */}
      {team.domains && team.domains.length > 0 && (
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {team.domains.map((domain) => (
            <span
              key={domain}
              style={{
                background: "rgba(0, 255, 136, 0.15)",
                color: "var(--accent)",
                padding: "4px 10px",
                borderRadius: 4,
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              #{domain}
            </span>
          ))}
        </div>
      )}

      {/* Members */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ display: "flex", marginLeft: -8 }}>
          {memberAvatars.map((member, idx) => (
            <div
              key={member._id}
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #00ff88, #00cc6a)",
                border: "2px solid #0a2f1c",
                marginLeft: idx > 0 ? -8 : 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 12,
                fontWeight: 700,
                color: "#000",
                overflow: "hidden",
              }}
            >
              {member.avatar ? (
                <img
                  src={member.avatar}
                  alt={member.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                member.name?.charAt(0).toUpperCase()
              )}
            </div>
          ))}
        </div>
        <span style={{ color: "var(--muted)", fontSize: 12, marginLeft: 8 }}>
          {(team.members || []).length} member{(team.members || []).length !== 1 ? "s" : ""}
          {moreMembers > 0 && ` +${moreMembers} more`}
        </span>
      </div>

      {/* Required Roles */}
      {team.requiredRoles && team.requiredRoles.length > 0 && (
        <div style={{ borderTop: "1px solid rgba(0, 255, 136, 0.1)", paddingTop: 10 }}>
          <p style={{ fontSize: 11, color: "var(--muted)", margin: "0 0 6px 0" }}>
            Looking for:
          </p>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {team.requiredRoles.map((role) => (
              <span
                key={role}
                style={{
                  background: "rgba(100, 150, 255, 0.15)",
                  color: "#6496ff",
                  padding: "4px 10px",
                  borderRadius: 4,
                  fontSize: 11,
                  fontWeight: 600,
                }}
              >
                {role}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Footer: Actions */}
      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        <Link
          to={`/teams/${team._id}/chat`}
          style={{
            flex: 1,
            padding: "8px 12px",
            background: "linear-gradient(135deg, var(--accent), rgba(0, 255, 136, 0.8))",
            border: "1px solid var(--accent)",
            color: "#000",
            borderRadius: 6,
            fontSize: 12,
            fontWeight: 600,
            cursor: "pointer",
            textAlign: "center",
            textDecoration: "none",
            transition: "all 0.3s ease",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
          }}
          onMouseEnter={(e) => {
            e.target.style.boxShadow = "0 0 12px rgba(0, 255, 136, 0.4)";
            e.target.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            e.target.style.boxShadow = "none";
            e.target.style.transform = "translateY(0)";
          }}
        >
          💬 Chat
        </Link>
        <button
          onClick={() => onInvite && onInvite(team._id)}
          style={{
            flex: 1,
            padding: "8px 12px",
            background: "linear-gradient(135deg, rgba(0, 255, 136, 0.2), rgba(0, 200, 100, 0.1))",
            border: "1px solid var(--accent)",
            color: "var(--accent)",
            borderRadius: 6,
            fontSize: 12,
            fontWeight: 600,
            cursor: "pointer",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.target.style.background = "rgba(0, 255, 136, 0.2)";
            e.target.style.boxShadow = "0 0 12px rgba(0, 255, 136, 0.3)";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "linear-gradient(135deg, rgba(0, 255, 136, 0.2), rgba(0, 200, 100, 0.1))";
            e.target.style.boxShadow = "none";
          }}
        >
          📍 Invite Member
        </button>
      </div>
    </div>
  );
}
