import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ChatWindow from "../components/chat/ChatWindow";
import "./TeamChat.css";

export default function TeamChat() {
  const { teamId } = useParams();
  const navigate = useNavigate();

  // Dummy teams data
  const [teams] = useState([
    {
      _id: "team1",
      name: "Web Warriors",
      members: 4,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=WebWarriors",
    },
    {
      _id: "team2",
      name: "AI Masters",
      members: 3,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=AIMasters",
    },
    {
      _id: "team3",
      name: "Blockchain Buddies",
      members: 5,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=BlockchainBuddies",
    },
    {
      _id: "team4",
      name: "Mobile Mavericks",
      members: 3,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=MobileMavericks",
    },
  ]);

  const currentTeam = teams.find((t) => t._id === teamId) || teams[0];
  const activeTeamId = teamId || teams[0]._id;

  return (
    <div className="team-chat-container">
      {/* Left Sidebar - Team List */}
      <div className="chat-sidebar card">
        <div className="sidebar-header">
          <h2>Teams</h2>
        </div>

        <div className="teams-list">
          {teams.map((team) => (
            <div
              key={team._id}
              className={`team-item ${activeTeamId === team._id ? "active" : ""}`}
              onClick={() => navigate(`/teams/${team._id}/chat`)}
            >
              <img src={team.avatar} alt={team.name} className="team-avatar" />
              <div className="team-info">
                <p className="team-name">{team.name}</p>
                <span className="team-members">{team.members} members</span>
              </div>
              {activeTeamId === team._id && (
                <div className="active-indicator" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Right Side - Chat Window */}
      <div className="chat-main">
        <ChatWindow team={currentTeam} />
      </div>
    </div>
  );
}
