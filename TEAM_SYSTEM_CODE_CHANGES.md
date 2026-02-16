# Team System - Code Changes Reference

## 📋 All Changes Made

### NEW FILES CREATED (3)

#### 1. `src/hooks/useTeams.js` - 30 lines
```javascript
import { useState, useEffect } from "react";
import { getTeams } from "../services/api";

export const useTeams = () => {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTeams = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getTeams();
      setTeams(data);
    } catch (err) {
      setError(err.message || "Failed to fetch teams");
      console.error("Error fetching teams:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  return { teams, loading, error, refetch: fetchTeams };
};

export default useTeams;
```

---

#### 2. `src/components/cards/TeamCard.jsx` - 180 lines
```javascript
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
    <div style={{ /* ... styling ... */ }}>
      {/* Team name, status, domains, members, roles, buttons */}
    </div>
  );
}
```
[Full component in TeamCard.jsx file]

---

#### 3. `src/pages/Teams.jsx` - 350 lines
```javascript
import { useState } from "react";
import { createTeam } from "../services/api";
import { useTeams } from "../hooks/useTeams";
import TeamCard from "../components/cards/TeamCard";

const DOMAINS = ["Web", "AI", "IoT", "Blockchain", "Mobile", "Cloud"];
const ROLES = ["Developer", "Designer", "Business Analyst", "AI Engineer", "IoT Developer"];

export default function Teams() {
  const { teams, loading, error, refetch } = useTeams();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    domains: [],
    requiredRoles: [],
  });
  // ... more state and handlers ...

  return (
    <div className="container" style={{ padding: 30 }}>
      {/* Header with Create button */}
      {/* Create form (conditional) */}
      {/* Teams grid with TeamCard components */}
    </div>
  );
}
```
[Full page in Teams.jsx file]

---

### MODIFIED FILES (3)

#### File 1: `src/services/api.js`

**ADDITION: New function after addMemberToTeam**
```diff
  /**
   * Add member to team
   */
  export const addMemberToTeam = async (teamId, memberId) => {
    // ... existing code ...
  };

+ /**
+  * Remove member from team
+  */
+ export const removeMemberFromTeam = async (teamId, memberId) => {
+   try {
+     const response = await fetch(`${API_BASE_URL}/teams/${teamId}/remove-member`, {
+       method: "POST",
+       headers: {
+         "Content-Type": "application/json",
+       },
+       body: JSON.stringify({ memberId }),
+     });
+
+     const data = await response.json();
+
+     if (!data.success) {
+       throw new Error(data.message || "Failed to remove member");
+     }
+
+     return data.data;
+   } catch (error) {
+     console.error("Error removing member:", error);
+     throw error;
+   }
+ };
```

**MODIFICATION: Export object**
```diff
  export default {
    // Profiles
    getProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile,
    searchProfiles,
    // Teams
    getTeams,
    getTeamById,
    createTeam,
    addMemberToTeam,
+   removeMemberFromTeam,
    // Matches
    getRecommendations,
    getMatchBetween,
    getAllMatches,
  };
```

---

#### File 2: `src/pages/Explore.jsx`

**ADDITION: New imports at top**
```diff
  import { useState, useEffect } from "react";
  import { useProfiles } from "../hooks/useProfiles";
+ import { useTeams } from "../hooks/useTeams";
  import { searchProfiles } from "../services/api";
+ import { addMemberToTeam } from "../services/api";
```

**ADDITION: New state variables**
```diff
  export default function Explore() {
    const [search, setSearch] = useState("");
    const [selectedDomain, setSelectedDomain] = useState("");
    const [selectedRole, setSelectedRole] = useState("");
    const [selectedExperience, setSelectedExperience] = useState("");
    
    const { profiles, loading, error } = useProfiles();
+   const { teams } = useTeams();
    const [filtered, setFiltered] = useState([]);
+   const [inviteModal, setInviteModal] = useState(null);
+   const [invitingTo, setInvitingTo] = useState(null);
+   const [inviteLoading, setInviteLoading] = useState(false);
```

**ADDITION: New handler functions**
```diff
+   const handleInviteClick = (profileId) => {
+     setInviteModal(profileId);
+     setInvitingTo(null);
+   };
+
+   const handleInviteToTeam = async (teamId, profileId) => {
+     setInviteLoading(true);
+     try {
+       await addMemberToTeam(teamId, profileId);
+       alert("✅ Member invited successfully!");
+       setInviteModal(null);
+       setInvitingTo(null);
+     } catch (err) {
+       alert("❌ Failed to invite member: " + err.message);
+     } finally {
+       setInviteLoading(false);
+     }
+   };
```

**ADDITION: Invite Modal JSX (end of component)**
```diff
      )}
+
+     {/* INVITE MODAL */}
+     {inviteModal && (
+       <div style={{
+         position: "fixed",
+         top: 0,
+         left: 0,
+         right: 0,
+         bottom: 0,
+         background: "rgba(0, 0, 0, 0.7)",
+         display: "flex",
+         alignItems: "center",
+         justifyContent: "center",
+         zIndex: 1000,
+         padding: 20,
+       }}>
+         <div style={{
+           background: "#0a2f1c",
+           borderRadius: 12,
+           border: "1px solid rgba(0, 255, 136, 0.3)",
+           padding: 24,
+           maxWidth: 400,
+           maxHeight: "80vh",
+           overflowY: "auto",
+         }}>
+           <h3 style={{ margin: "0 0 16px 0", fontWeight: 700 }}>
+             📍 Invite to Team
+           </h3>
+
+           {teams.length === 0 ? (
+             <p style={{ color: "var(--muted)", marginBottom: 16 }}>
+               You haven't created any teams yet. <a href="/teams">Create one</a>!
+             </p>
+           ) : (
+             <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
+               {teams.map((team) => (
+                 <button
+                   key={team._id}
+                   onClick={() => setInvitingTo(team._id)}
+                   style={{
+                     padding: 12,
+                     background: invitingTo === team._id ? "rgba(0, 255, 136, 0.2)" : "rgba(0, 255, 136, 0.05)",
+                     border: invitingTo === team._id ? "1px solid var(--accent)" : "1px solid rgba(0, 255, 136, 0.1)",
+                     borderRadius: 8,
+                     color: "#fff",
+                     cursor: "pointer",
+                     textAlign: "left",
+                     transition: "all 0.2s",
+                   }}
+                 >
+                   <div style={{ fontWeight: 600, marginBottom: 4 }}>{team.name}</div>
+                   <div style={{ fontSize: 12, color: "var(--muted)" }}>
+                     {(team.members || []).length} members · {(team.domains || []).join(", ")}
+                   </div>
+                 </button>
+               ))}
+             </div>
+           )}
+
+           <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
+             <button
+               onClick={() => setInviteModal(null)}
+               style={{
+                 flex: 1,
+                 padding: 10,
+                 background: "rgba(255, 255, 255, 0.1)",
+                 border: "1px solid rgba(255, 255, 255, 0.2)",
+                 color: "#fff",
+                 borderRadius: 6,
+                 cursor: "pointer",
+               }}
+             >
+               Cancel
+             </button>
+             <button
+               onClick={() => {
+                 if (invitingTo) {
+                   handleInviteToTeam(invitingTo, inviteModal);
+                 }
+               }}
+               disabled={!invitingTo || inviteLoading}
+               style={{
+                 flex: 1,
+                 padding: 10,
+                 background: invitingTo ? "linear-gradient(135deg, rgba(0, 255, 136, 0.3), rgba(0, 200, 100, 0.1))" : "rgba(0, 255, 136, 0.1)",
+                 border: "1px solid var(--accent)",
+                 color: "var(--accent)",
+                 borderRadius: 6,
+                 cursor: invitingTo ? "pointer" : "not-allowed",
+                 fontWeight: 600,
+                 opacity: invitingTo ? 1 : 0.5,
+               }}
+             >
+               {inviteLoading ? "Inviting..." : "Invite"}
+             </button>
+           </div>
+         </div>
+       </div>
+     )}
    </div>
  );
```

**MODIFICATION: ProfileCard component receives new prop**
```diff
- function ProfileCard({ profile }) {
+ function ProfileCard({ profile, onInvite }) {
```

**MODIFICATION: ProfileCard button section**
```diff
      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <button
          className="btn btn-primary"
-         style={{ marginTop: 12, width: "100%" }}
+         style={{ flex: 1 }}
        >
          View Profile
        </button>
+       <button
+         onClick={onInvite}
+         style={{
+           flex: 1,
+           padding: "8px 12px",
+           background: "rgba(0, 255, 136, 0.1)",
+           border: "1px solid var(--accent)",
+           color: "var(--accent)",
+           borderRadius: 6,
+           fontWeight: 600,
+           cursor: "pointer",
+         }}
+         onMouseEnter={(e) => {
+           e.target.style.background = "rgba(0, 255, 136, 0.2)";
+         }}
+         onMouseLeave={(e) => {
+           e.target.style.background = "rgba(0, 255, 136, 0.1)";
+         }}
+       >
+         📍 Invite
+       </button>
      </div>
```

**MODIFICATION: ProfileCard mapping in render**
```diff
            {filtered.map((p) => (
-             <ProfileCard key={p._id} profile={p} />
+             <ProfileCard 
+               key={p._id} 
+               profile={p} 
+               onInvite={() => handleInviteClick(p._id)}
+             />
            ))}
```

---

#### File 3: `src/App.jsx`

**ADDITION: New import**
```diff
  import { Routes, Route } from "react-router-dom";
  import Home from "./pages/Home";
  import Explore from "./pages/Explore";
  import Recommendations from "./pages/Recommendations";
  import Profile from "./pages/Profile";
+ import Teams from "./pages/Teams";
  import Auth from "./pages/Auth";
```

**ADDITION: New route**
```diff
  export default function App() {
    return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/recommendations" element={<Recommendations />} />
        <Route path="/profile" element={<Profile />} />
+       <Route path="/teams" element={<Teams />} />
        <Route path="/auth" element={<Auth />} />
      </Routes>
    );
  }
```

---

## 📊 Change Summary

| File | Type | Lines Added | Lines Modified | Status |
|------|------|-------------|----------------|--------|
| useTeams.js | Created | 30 | - | ✅ New |
| TeamCard.jsx | Created | 180 | - | ✅ New |
| Teams.jsx | Created | 350 | - | ✅ New |
| api.js | Modified | 25 | 1 | ✅ Updated |
| Explore.jsx | Modified | 150 | 10 | ✅ Updated |
| App.jsx | Modified | 2 | 1 | ✅ Updated |
| **TOTAL** | | **737** | **12** | **✅ Complete** |

---

## 🎯 Key Code Patterns Used

### Custom Hook Pattern (useTeams)
```javascript
const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
  fetchData();
}, []);

return { data, loading, error, refetch };
```

### Service Layer Pattern (api.js)
```javascript
export const functionName = async (params) => {
  try {
    const response = await fetch(url, options);
    const data = await response.json();
    if (!data.success) throw new Error(data.message);
    return data.data;
  } catch (error) {
    console.error("Error:", error);
    throw error;
  }
};
```

### Component Composition Pattern
```javascript
export default function ParentComponent() {
  // State and logic
  return (
    <div>
      {/* Parent JSX */}
      {childData.map(item => (
        <ChildComponent key={item.id} data={item} handler={handler} />
      ))}
    </div>
  );
}

function ChildComponent({ data, handler }) {
  // Child JSX
}
```

### Modal Pattern
```javascript
{isOpen && (
  <div style={{ position: "fixed", inset: 0 }}>
    {/* Modal content */}
    <button onClick={() => setIsOpen(false)}>Close</button>
  </div>
)}
```

### Conditional Rendering Pattern
```javascript
{loading ? (
  <LoadingMessage />
) : error ? (
  <ErrorMessage error={error} />
) : data.length === 0 ? (
  <EmptyMessage />
) : (
  <DataDisplay data={data} />
)}
```

---

**All code changes documented and ready for review! ✅**
