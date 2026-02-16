import { Award, Zap, Heart, MessageSquare } from "lucide-react";
import "./RecommendationCard.css";

/**
 * RecommendationCard Component
 * Displays a recommended teammate with match score, skill overlap, and reasons
 */
export default function RecommendationCard({
  teammate,
  compatibility,
  currentUserSkills = [],
  onInvite,
}) {
  if (!teammate || !compatibility) return null;

  const { score, reasons = [] } = compatibility;

  const getScoreColor = (s) => {
    if (s >= 90) return "#00ff88";
    if (s >= 70) return "#00cc6a";
    if (s >= 50) return "#ffcc00";
    return "#888888";
  };

  const getScoreBgColor = (s) => {
    if (s >= 90) return "rgba(0, 255, 136, 0.15)";
    if (s >= 70) return "rgba(0, 204, 106, 0.15)";
    if (s >= 50) return "rgba(255, 204, 0, 0.15)";
    return "rgba(136, 136, 136, 0.15)";
  };

  // Find common skills
  const commonSkills = (currentUserSkills || []).filter((skill) =>
    (teammate.skills || []).includes(skill)
  );

  const scoreColor = getScoreColor(score);
  const scoreBgColor = getScoreBgColor(score);

  return (
    <div
      className="recommendation-card"
      style={{
        borderColor: scoreColor,
      }}
    >
      {/* Header with Avatar and Circular Match Score */}
      <div className="rec-header">
        {/* Avatar with glow */}
        <img
          src={teammate.avatar}
          alt={teammate.name}
          className="rec-avatar"
          style={{
            borderColor: scoreColor,
            boxShadow: `0 0 18px ${scoreColor}40`,
          }}
        />

        {/* Info Section */}
        <div className="rec-info">
          <h3 className="rec-name">{teammate.name}</h3>
          <p className="rec-role">
            {teammate.role}
            {teammate.location && ` • ${teammate.location}`}
          </p>
          <span className="rec-experience-badge">
            {teammate.experience}
          </span>
        </div>

        {/* Circular Match Score */}
        <div className="match-score-circle">
          <svg className="match-score-svg" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="6"
            />
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke={scoreColor}
              strokeWidth="6"
              strokeDasharray={`${(score / 100) * 340} 340`}
              strokeLinecap="round"
              style={{
                filter: `drop-shadow(0 0 6px ${scoreColor})`,
              }}
            />
          </svg>
          <div className="match-score-text">
            <div className="match-score-value" style={{ color: scoreColor }}>
              {Math.round(score)}%
            </div>
            <div className="match-score-label">Match</div>
          </div>
        </div>
      </div>

      {/* Skill Overlap Section */}
      {commonSkills.length > 0 && (
        <div
          className="rec-skill-overlap"
          style={{
            background: scoreBgColor,
            border: `1px solid ${scoreColor}`,
          }}
        >
          <p className="rec-skill-overlap-label" style={{ color: scoreColor }}>
            💡 Skill Overlap ({commonSkills.length})
          </p>
          <div className="rec-skill-overlap-tags">
            {commonSkills.slice(0, 4).map((skill) => (
              <span
                key={skill}
                className="rec-skill-tag"
                style={{
                  background: scoreColor,
                  color: score >= 70 ? "#000" : "#fff",
                }}
              >
                {skill}
              </span>
            ))}
            {commonSkills.length > 4 && (
              <span style={{ fontSize: 10, padding: "4px 8px", color: scoreColor, fontWeight: 600 }}>
                +{commonSkills.length - 4} more
              </span>
            )}
          </div>
        </div>
      )}

      {/* All Skills */}
      {teammate.skills && teammate.skills.length > 0 && (
        <div className="rec-skills">
          <p className="rec-skills-label">Skills</p>
          <div className="rec-skills-tags">
            {teammate.skills.slice(0, 5).map((skill, idx) => (
              <span
                key={idx}
                style={{
                  borderColor: commonSkills.includes(skill) ? scoreColor : "transparent",
                  border: commonSkills.includes(skill)
                    ? `1px solid ${scoreColor}`
                    : "1px solid transparent",
                }}
              >
                {skill}
              </span>
            ))}
            {teammate.skills.length > 5 && (
              <span style={{ fontSize: 11, color: "var(--text-muted)", padding: "4px 8px" }}>
                +{teammate.skills.length - 5}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Why You Match Section */}
      {reasons && reasons.length > 0 && (
        <div className="rec-why-match">
          <hr className="rec-divider" />
          <div className="rec-why-header">
            <Zap size={14} color={scoreColor} />
            <span className="rec-why-title" style={{ color: scoreColor }}>
              Why You Match
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {reasons.slice(0, 3).map((reason, idx) => (
              <div
                key={idx}
                className="rec-reason"
                style={{ borderLeftColor: scoreColor }}
              >
                ✓ {reason}
              </div>
            ))}
            {reasons.length > 3 && (
              <div className="rec-reasons-more">
                +{reasons.length - 3} more reason{reasons.length - 3 > 1 ? "s" : ""}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Availability */}
      {teammate.availability && (
        <div className="rec-availability">
          <hr className="rec-divider" />
          <strong>⏱️ Available:</strong> {teammate.availability}
        </div>
      )}

      {/* Action Buttons */}
      <div className="rec-actions">
        <button
          onClick={() => onInvite && onInvite(teammate._id)}
          className="rec-invite-btn"
          style={{
            background: `linear-gradient(135deg, ${scoreColor}, ${scoreColor}dd)`,
            color: score >= 70 ? "#000" : "#fff",
            boxShadow: `0 0 12px ${scoreColor}30`,
          }}
        >
          <Heart size={14} /> Invite to Team
        </button>
        <button className="rec-msg-btn">
          <MessageSquare size={14} />
        </button>
      </div>
    </div>
  );
}
