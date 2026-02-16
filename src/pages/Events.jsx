import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Search, Calendar } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useEvents } from "../hooks/useEvents";
import EventCard from "../components/cards/EventCard";

export default function Events() {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();
  const { events, loading, error } = useEvents();
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Filter events based on search and status
  useEffect(() => {
    let filtered = events;

    // Filter by status
    if (statusFilter !== "all") {
      filtered = filtered.filter((e) => e.status === statusFilter);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter((e) =>
        e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (e.description && e.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (e.location && e.location.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    setFilteredEvents(filtered);
  }, [events, searchTerm, statusFilter]);

  const handleViewDetails = (eventId) => {
    // Navigate to event details page (can be created later)
    console.log("View details for event:", eventId);
  };

  return (
    <>
      {/* NAVBAR */}
      <div className="container" style={{ padding: "20px 0" }}>
        <div className="navbar">
          <Link to="/" className="navbar-logo">HackMate</Link>
          
          <div className="navbar-links">
            <Link to="/explore">Explore</Link>
            <Link to="/teams">Teams</Link>
            <Link to="/events" className="active">Events</Link>
          </div>
          
          <div className="navbar-right">
            <div style={{ position: "relative", width: 280 }}>
              <Search size={16} style={{ position: "absolute", top: 12, left: 10 }} />
              <input
                className="input"
                placeholder="Search events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ paddingLeft: 30 }}
              />
            </div>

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

      {/* PAGE HEADER */}
      <div className="container section">
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Calendar size={28} color="var(--accent)" />
          <div>
            <h1 style={{ margin: "0 0 4px 0", fontSize: 32 }}>Hackathon Events</h1>
            <p style={{ margin: 0, color: "var(--muted)" }}>
              Discover and join exciting hackathon events near you
            </p>
          </div>
        </div>
      </div>

      {/* FILTERS */}
      <div className="container section">
        <div className="card">
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button
              onClick={() => setStatusFilter("all")}
              style={{
                padding: "8px 16px",
                background: statusFilter === "all" ? "var(--accent)" : "rgba(0, 255, 136, 0.1)",
                color: statusFilter === "all" ? "#000" : "var(--accent)",
                border: "1px solid var(--accent)",
                borderRadius: 6,
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              All Events
            </button>
            <button
              onClick={() => setStatusFilter("upcoming")}
              style={{
                padding: "8px 16px",
                background: statusFilter === "upcoming" ? "var(--accent)" : "rgba(0, 255, 136, 0.1)",
                color: statusFilter === "upcoming" ? "#000" : "var(--accent)",
                border: "1px solid var(--accent)",
                borderRadius: 6,
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              Upcoming
            </button>
            <button
              onClick={() => setStatusFilter("ongoing")}
              style={{
                padding: "8px 16px",
                background: statusFilter === "ongoing" ? "var(--accent)" : "rgba(0, 255, 136, 0.1)",
                color: statusFilter === "ongoing" ? "#000" : "var(--accent)",
                border: "1px solid var(--accent)",
                borderRadius: 6,
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              Ongoing
            </button>
            <button
              onClick={() => setStatusFilter("completed")}
              style={{
                padding: "8px 16px",
                background: statusFilter === "completed" ? "var(--accent)" : "rgba(0, 255, 136, 0.1)",
                color: statusFilter === "completed" ? "#000" : "var(--accent)",
                border: "1px solid var(--accent)",
                borderRadius: 6,
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              Completed
            </button>
          </div>
        </div>
      </div>

      {/* EVENTS GRID */}
      <div className="container section">
        {loading ? (
          <div style={{ textAlign: "center", color: "var(--muted)", padding: 40 }}>
            Loading events...
          </div>
        ) : error ? (
          <div
            style={{
              background: "rgba(255, 0, 0, 0.1)",
              border: "1px solid rgba(255, 0, 0, 0.3)",
              color: "#ff6b6b",
              padding: 16,
              borderRadius: 8,
            }}
          >
            ❌ {error}
          </div>
        ) : filteredEvents.length === 0 ? (
          <div
            style={{
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(0, 255, 136, 0.2)",
              padding: 40,
              borderRadius: 8,
              textAlign: "center",
              color: "var(--muted)",
            }}
          >
            {searchTerm || statusFilter !== "all"
              ? "No events match your filters"
              : "No events available yet"}
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: 16,
            }}
          >
            {filteredEvents.map((event) => (
              <EventCard
                key={event._id}
                event={event}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>
        )}
      </div>

      {/* FOOTER */}
      <div
        className="container"
        style={{ textAlign: "center", color: "var(--muted)" }}
      >
        © 2026 HackMate • Find Your Hackathon Event
      </div>
    </>
  );
}
