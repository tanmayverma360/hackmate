# Team System - Quick Reference

## 🚀 Quick Start

### Create a Team
```
1. Navigate to /teams
2. Click "✨ Create Team" button
3. Fill form:
   - Name: "Code Warriors"
   - Description: "AI-powered hackathon team"
   - Domains: Select Web, AI
   - Required Roles: Select Developer, AI Engineer
4. Click "Create Team"
5. Team appears in grid below
```

### Invite Members to Team
```
1. Navigate to /explore
2. Find profile you want to invite
3. Click "📍 Invite" button on profile card
4. Modal opens showing your teams
5. Click team name to select
6. Click "Invite" button
7. Success message confirms
8. Member is now in team
```

---

## 📁 Files Structure

```
src/
├── pages/
│   ├── Teams.jsx                    ← NEW (Team management page)
│   └── Explore.jsx                  ← MODIFIED (+ Invite modal)
├── hooks/
│   └── useTeams.js                  ← NEW (Fetch teams hook)
├── components/cards/
│   └── TeamCard.jsx                 ← NEW (Team display card)
└── services/
    └── api.js                        ← MODIFIED (+ removeMemberFromTeam)
```

---

## 🎯 Key Components

### **1. useTeams Hook**
```javascript
import { useTeams } from "../hooks/useTeams";

const { teams, loading, error, refetch } = useTeams();
// teams: Team[]
// loading: boolean
// error: string | null
// refetch: () => void
```

### **2. TeamCard Component**
```javascript
import TeamCard from "../components/cards/TeamCard";

<TeamCard 
  team={teamObject}
  onInvite={(teamId) => { /* handle invite */ }}
/>
```

### **3. Teams Page**
```javascript
// /teams route
// Features:
// - Create team form
// - Teams grid display
// - Loading/error states
```

### **4. Explore Page Updates**
```javascript
// Now includes:
// - useTeams hook
// - Invite modal
// - onInvite handler on ProfileCard
```

---

## 🔌 API Endpoints

```javascript
// Get all teams
GET /api/teams
// Returns: { success: true, data: Team[] }

// Create new team
POST /api/teams
// Body: { name, description, domains[], requiredRoles[], leader }
// Returns: { success: true, data: Team }

// Add member to team
POST /api/teams/:id/add-member
// Body: { memberId }
// Returns: { success: true, data: Team }

// Remove member from team
POST /api/teams/:id/remove-member
// Body: { memberId }
// Returns: { success: true, data: Team }
```

---

## 📊 Team Object Structure

```javascript
{
  _id: string,                      // MongoDB ID
  name: string,                     // "Code Warriors"
  description: string,              // Team description
  leader: string,                   // Leader profile ID
  members: [                        // Array of member objects
    { _id, name, avatar, role, ... }
  ],
  domains: string[],                // ["Web", "AI"]
  requiredRoles: string[],          // ["Developer", "AI Engineer"]
  missingSkills: string[],          // Skills team is looking for
  status: string,                   // "forming" | "active" | "completed"
  createdFor: string,               // Hackathon name
  createdAt: timestamp,
  updatedAt: timestamp
}
```

---

## 🎨 Styling

### Theme Colors
- **Primary BG**: `#0a2f1c` (dark green)
- **Card BG**: `rgba(10, 47, 28, 0.8)`
- **Accent**: `#00ff88` (neon green)
- **Secondary**: `#6496ff` (blue for roles)
- **Text**: `#fff` (white)
- **Muted**: `var(--muted)` (grayed out)

### Component Styles
- **TeamCard**: Rounded 12px, subtle glow on hover
- **Buttons**: Gradient background, smooth transitions
- **Modal**: Dark overlay, centered, scrollable content
- **Forms**: Inline inputs with multi-select buttons

---

## 🧪 Test Scenarios

### Scenario 1: Create & View Team
```
1. Go to /teams
2. Click "Create Team"
3. Enter "Test Team"
4. Select Web domain
5. Select Developer role
6. Click Create
✓ Team appears in grid
✓ Shows correct name, domain, role
✓ Shows 0 members initially
```

### Scenario 2: Invite Member to Team
```
1. Go to /explore (after creating profile)
2. Find any profile
3. Click "Invite" button
4. Select team from modal
5. Click "Invite" in modal
✓ Success message shows
✓ Modal closes
✓ Team now shows member count
```

### Scenario 3: Error Handling
```
1. Try creating team without name
✓ Shows "Team name is required" error
✓ Form remains open

2. Backend is down
✓ Shows appropriate error message
✓ User can retry
```

---

## 🔄 Data Flow Diagram

```
Teams Page Flow:
┌─────────────┐
│  Teams.jsx  │
└──────┬──────┘
       │ uses useTeams()
       ↓
┌─────────────────────┐
│ useTeams Hook       │
├─────────────────────┤
│ - Fetches teams     │
│ - Manages state     │
│ - Refetch function  │
└──────┬──────────────┘
       │ calls getTeams()
       ↓
┌─────────────────────┐
│ API Service Layer   │
│ (api.js)            │
└──────┬──────────────┘
       │ HTTP GET
       ↓
┌─────────────────────┐
│ Express Backend     │
│ /api/teams route    │
└────────────────────┘

Invite Flow:
┌──────────────┐
│ Explore.jsx  │ Click "Invite"
└──────┬───────┘
       ↓
┌──────────────────────┐
│ InviteModal Opens    │ Show teams list
└──────┬───────────────┘
       ↓
User selects team & clicks Invite
       ↓
┌──────────────────────┐
│ handleInviteToTeam   │
└──────┬───────────────┘
       │ calls addMemberToTeam()
       ↓
┌──────────────────────┐
│ API Service Layer    │
│ (api.js)             │
└──────┬───────────────┘
       │ HTTP POST /api/teams/:id/add-member
       ↓
┌──────────────────────┐
│ Express Backend      │
└──────────────────────┘
```

---

## 🐛 Troubleshooting

### Teams not loading
- Check backend is running on :5000
- Check MongoDB is running
- Check browser console for errors

### Invite modal doesn't open
- Ensure useTeams hook is imported
- Check addMemberToTeam is imported
- Verify ProfileCard receives onInvite prop

### Team not created
- Check all required fields filled
- Check backend logs for errors
- Verify API_BASE_URL in .env

### Member not added to team
- Check team ID is correct
- Check profile ID is correct
- Check backend has /add-member endpoint

---

## 📝 Code Examples

### Using useTeams in Component
```jsx
import { useTeams } from "../hooks/useTeams";

function MyComponent() {
  const { teams, loading, error, refetch } = useTeams();
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  
  return (
    <div>
      {teams.map(team => (
        <TeamCard key={team._id} team={team} />
      ))}
      <button onClick={refetch}>Refresh</button>
    </div>
  );
}
```

### Inviting a Member
```jsx
const handleInvite = async (teamId, profileId) => {
  try {
    await addMemberToTeam(teamId, profileId);
    alert("✅ Member invited!");
    refetch(); // Refresh teams list
  } catch (err) {
    alert("❌ Error: " + err.message);
  }
};
```

### Creating a Team Form
```jsx
const handleCreateTeam = async (e) => {
  e.preventDefault();
  
  const teamData = {
    name: form.name,
    description: form.description,
    domains: form.domains,
    requiredRoles: form.requiredRoles,
    leader: currentUserId
  };
  
  await createTeam(teamData);
  refetch(); // Refresh list
};
```

---

## 🚀 Next Steps

1. **Test the system** - Create teams, invite members
2. **Check backend logs** - Verify requests are reaching server
3. **View MongoDB** - Check teams are saved correctly
4. **UI polish** - Adjust colors/spacing if needed
5. **Add auth** - Implement user authentication (optional)

---

**Team System Ready to Use! 🎉**
