import { Link, useNavigate } from "react-router-dom";
import { Search, Zap, User, Lightbulb } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useProfiles } from "../hooks/useProfiles";
import { getProfiles } from "../services/api";
import RecommendationCard from "../components/cards/RecommendationCard";
import InviteToTeamModal from "../components/InviteToTeamModal";
import NotificationBell from "../components/NotificationBell";

export default function Home() {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();
  const { profiles, loading, error } = useProfiles();
  const [topProfiles, setTopProfiles] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [selectedProfileId, setSelectedProfileId] = useState(null);
  const [inviteProfileId, setInviteProfileId] = useState(null);

  // Get top 3 profiles and find recommendations
  useEffect(() => {
    if (profiles && profiles.length > 0) {
      setTopProfiles(profiles.slice(0, 3));
      
      // Set the first profile as default for recommendations
      if (!selectedProfileId && profiles[0]) {
        setSelectedProfileId(profiles[0]._id);
      }
    }
  }, [profiles, selectedProfileId]);

  return (
    <>
      {/* NAVBAR */}
      <div className="container" style={{ padding: "20px 0" }}>
        <div className="navbar">
          <Link to="/" className="navbar-logo">HackMate</Link>
          
          <div className="navbar-links">
            <Link to="/explore">Explore</Link>
            <Link to="/teams">Teams</Link>
            <Link to="/events">Events</Link>
          </div>
          
          <div className="navbar-right">
            <div style={{ position: "relative", width: 280 }}>
              <Search size={16} style={{ position: "absolute", top: 12, left: 10 }} />
              <input className="input" placeholder="Search skills..." style={{ paddingLeft: 30 }} />
            </div>
            
            {isAuthenticated ? (
              <>
                <NotificationBell />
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
              <>
                <Link to="/auth" className="btn">Login</Link>
                <Link to="/auth" className="btn btn-primary">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* HERO */}
      <div className="container section">
        <div className="card" style={{ textAlign: "center", padding: 40 }}>
          <h1 style={{ fontSize: 40, margin: "0 0 10px 0" }}>Find Your Perfect Hackathon Team</h1>
          <p style={{ color: "var(--muted)", marginTop: 10, fontSize: 16 }}>
            AI-powered teammate matching based on skills, experience, and domains
          </p>
          <Link to="/explore" className="btn btn-primary" style={{ marginTop: 20, display: "inline-block" }}>
            Explore Profiles
          </Link>
        </div>
      </div>

      {/* TOP PROFILES */}
      <div className="container section">
        <h2 style={{ marginBottom: 16 }}>✨ Featured Teammates</h2>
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
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 16, marginTop: 12 }}>
            {topProfiles.map(p => (
              <div
                key={p._id}
                className="card"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  minHeight: 280,
                  padding: 16,
                }}
              >
                {/* Avatar */}
                <img
                  src={p.avatar}
                  alt={p.name}
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: "2px solid var(--accent)",
                    marginBottom: 12,
                  }}
                />

                <div>
                  <h3 style={{ margin: "0 0 4px 0" }}>{p.name}</h3>
                  <p style={{ color: "var(--muted)", margin: "0 0 12px 0", fontSize: 14 }}>
                    {p.location}
                  </p>

                  <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
                    <span style={{
                      fontSize: 11,
                      padding: "4px 8px",
                      background: "rgba(0, 255, 136, 0.15)",
                      borderRadius: 4,
                      color: "var(--accent)",
                      fontWeight: 600,
                    }}>
                      {p.experience}
                    </span>
                    <span style={{
                      fontSize: 11,
                      padding: "4px 8px",
                      background: "rgba(100, 200, 255, 0.15)",
                      borderRadius: 4,
                      color: "#64c8ff",
                      fontWeight: 600,
                    }}>
                      {p.role}
                    </span>
                  </div>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {p.skills.slice(0, 3).map(s => (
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
                  </div>
                </div>

                <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                  <button
                    className="btn"
                    style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}
                    onClick={() => navigate(`/profile/${p._id}`)}
                  >
                    <User size={16} />
                    View Profile
                  </button>
                  <button
                    className="btn btn-primary"
                    style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}
                    onClick={() => setSelectedProfileId(p._id)}
                  >
                    <Lightbulb size={16} />
                    View Recommendations
                  </button>
                  {isAuthenticated && (
                    <button
                      className="btn"
                      style={{ flex: 1 }}
                      onClick={() => setInviteProfileId(p._id)}
                    >
                      📍 Invite
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* RECOMMENDATIONS SECTION */}
      {selectedProfileId && (
        <RecommendationsSection profileId={selectedProfileId} />
      )}

      {/* INVITE TO TEAM MODAL */}
      {inviteProfileId && (
        <InviteToTeamModal
          profileId={inviteProfileId}
          onClose={() => setInviteProfileId(null)}
        />
      )}

      {/* FOOTER */}
      <div className="container" style={{ textAlign: "center", color: "var(--muted)" }}>
        © 2026 HackMate • Built for Hackathons 🚀
      </div>
    </>
  );
}

/**
 * Recommendations Section Component
 */
function RecommendationsSection({ profileId }) {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `http://localhost:5000/api/matches/profile/${profileId}/recommendations?limit=5`
        );
        const data = await response.json();
        if (data.success) {
          setRecommendations(data.data || []);
        }
      } catch (error) {
        console.error("Error fetching recommendations:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [profileId]);

  return (
    <div className="container section">
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
        <Zap color="var(--accent)" size={24} />
        <h2 style={{ margin: 0 }}>Recommended Teammates For You</h2>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", color: "var(--muted)", padding: 40 }}>
          Finding perfect matches...
        </div>
      ) : recommendations.length === 0 ? (
        <div style={{ 
          background: "rgba(255, 255, 255, 0.05)",
          border: "1px solid rgba(0, 255, 136, 0.2)",
          padding: 24,
          borderRadius: 8,
          textAlign: "center",
          color: "var(--muted)"
        }}>
          No recommendations found yet. More profiles = better matches!
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 16 }}>
          {recommendations.map((rec) => (
            <RecommendationCard
              key={rec.teammate._id}
              teammate={rec.teammate}
              compatibility={rec.compatibility}
            />
          ))}
        </div>
      )}
    </div>
  );
}
