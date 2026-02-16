import { Calendar, MapPin } from "lucide-react";

/**
 * EventCard Component
 * Displays hackathon event information
 */
export default function EventCard({ event, onViewDetails }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div
      className="card"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 12,
        transition: "all 0.3s ease",
        cursor: "pointer",
        overflow: "hidden",
        position: "relative",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(0, 255, 136, 0.5)";
        e.currentTarget.style.boxShadow = "0 8px 24px rgba(0, 255, 136, 0.2)";
        e.currentTarget.style.transform = "translateY(-4px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(0, 255, 136, 0.2)";
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.3)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {/* Event Header Image/Banner */}
      {event.image && (
        <div
          style={{
            width: "calc(100% + 32px)",
            marginLeft: "-16px",
            marginTop: "-16px",
            height: 160,
            background: `linear-gradient(135deg, rgba(0, 255, 136, 0.1), rgba(0, 200, 100, 0.05)), url(${event.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            borderRadius: "12px 12px 0 0",
          }}
        />
      )}

      {/* Status Badge */}
      {event.status && (
        <div
          style={{
            position: "absolute",
            top: 12,
            right: 12,
            background: event.status === "upcoming" ? "rgba(0, 255, 136, 0.15)" : "rgba(255, 150, 0, 0.15)",
            color: event.status === "upcoming" ? "var(--accent)" : "#ffaa00",
            padding: "6px 12px",
            borderRadius: 20,
            fontSize: 11,
            fontWeight: 600,
            textTransform: "capitalize",
          }}
        >
          {event.status}
        </div>
      )}

      {/* Event Name */}
      <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "var(--text)" }}>
        {event.name}
      </h3>

      {/* Description */}
      {event.description && (
        <p
          style={{
            margin: 0,
            color: "var(--muted)",
            fontSize: 13,
            lineHeight: 1.4,
          }}
        >
          {event.description}
        </p>
      )}

      {/* Date & Location */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--muted)" }}>
          <Calendar size={16} color="var(--accent)" />
          <span style={{ fontSize: 13 }}>
            {formatDate(event.startDate)}
            {event.endDate && ` - ${formatDate(event.endDate)}`}
          </span>
        </div>

        {event.location && (
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--muted)" }}>
            <MapPin size={16} color="var(--accent)" />
            <span style={{ fontSize: 13 }}>{event.location}</span>
          </div>
        )}
      </div>

      {/* Domains */}
      {event.domains && event.domains.length > 0 && (
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {event.domains.slice(0, 3).map((domain) => (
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
              {domain}
            </span>
          ))}
          {event.domains.length > 3 && (
            <span
              style={{
                background: "rgba(0, 255, 136, 0.1)",
                color: "var(--muted)",
                padding: "4px 10px",
                borderRadius: 4,
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              +{event.domains.length - 3} more
            </span>
          )}
        </div>
      )}

      {/* Prize Pool */}
      {event.prizePool && (
        <div
          style={{
            background: "rgba(0, 255, 136, 0.08)",
            border: "1px solid rgba(0, 255, 136, 0.2)",
            padding: 10,
            borderRadius: 8,
            fontSize: 12,
            fontWeight: 600,
            color: "var(--accent)",
          }}
        >
          🏆 Prize Pool: ${event.prizePool.toLocaleString()}
        </div>
      )}

      {/* View Details Button */}
      <button
        onClick={() => onViewDetails && onViewDetails(event._id)}
        style={{
          marginTop: 8,
          padding: "10px 16px",
          background: "linear-gradient(135deg, var(--accent), rgba(0, 255, 136, 0.8))",
          border: "none",
          color: "#000",
          borderRadius: 6,
          fontSize: 13,
          fontWeight: 600,
          cursor: "pointer",
          transition: "all 0.2s ease",
        }}
        onMouseEnter={(e) => {
          e.target.style.boxShadow = "0 0 16px rgba(0, 255, 136, 0.4)";
          e.target.style.transform = "translateY(-2px)";
        }}
        onMouseLeave={(e) => {
          e.target.style.boxShadow = "none";
          e.target.style.transform = "translateY(0)";
        }}
      >
        View Details →
      </button>
    </div>
  );
}
