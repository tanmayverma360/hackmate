import { useState, useRef, useEffect } from "react";
import { Send } from "lucide-react";
import "./ChatWindow.css";

export default function ChatWindow({ team }) {
  const [messages, setMessages] = useState([
    {
      _id: "msg1",
      sender: "John Doe",
      content: "Hey team! Great to work with you all 🚀",
      timestamp: new Date(Date.now() - 3600000),
      isOwn: false,
    },
    {
      _id: "msg2",
      sender: "You",
      content: "Thanks! Looking forward to building something amazing",
      timestamp: new Date(Date.now() - 3000000),
      isOwn: true,
    },
    {
      _id: "msg3",
      sender: "Jane Smith",
      content: "Let's brainstorm the project structure first",
      timestamp: new Date(Date.now() - 2400000),
      isOwn: false,
    },
    {
      _id: "msg4",
      sender: "You",
      content: "Good idea. I'll create a GitHub repo",
      timestamp: new Date(Date.now() - 1800000),
      isOwn: true,
    },
    {
      _id: "msg5",
      sender: "Alex Johnson",
      content: "I can set up the CI/CD pipeline",
      timestamp: new Date(Date.now() - 1200000),
      isOwn: false,
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    setLoading(true);

    // Simulate sending delay
    setTimeout(() => {
      const newMessage = {
        _id: `msg${messages.length + 1}`,
        sender: "You",
        content: input,
        timestamp: new Date(),
        isOwn: true,
      };

      setMessages([...messages, newMessage]);
      setInput("");
      setLoading(false);
    }, 300);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatTime = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;

    return timestamp.toLocaleDateString();
  };

  return (
    <div className="chat-window card">
      {/* Chat Header */}
      <div className="chat-header">
        <img src={team.avatar} alt={team.name} className="chat-team-avatar" />
        <div className="chat-header-info">
          <h2>{team.name}</h2>
          <p className="chat-members">{team.members} members</p>
        </div>
      </div>

      {/* Messages Container */}
      <div className="chat-messages">
        {messages.map((message) => (
          <div
            key={message._id}
            className={`message-wrapper ${message.isOwn ? "own" : "other"}`}
          >
            <div className={`message-bubble ${message.isOwn ? "own-bubble" : "other-bubble"}`}>
              {!message.isOwn && <p className="message-sender">{message.sender}</p>}
              <p className="message-content">{message.content}</p>
              <span className="message-time">{formatTime(message.timestamp)}</span>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="chat-input-area">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type a message... (Shift+Enter for new line)"
          className="chat-input"
          disabled={loading}
          rows={1}
        />
        <button
          onClick={handleSend}
          disabled={loading || !input.trim()}
          className="send-btn"
          title="Send message (Enter)"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}
