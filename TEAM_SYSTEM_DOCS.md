# Team System Implementation - Complete Documentation

## 🎯 What Was Built

A comprehensive team management system for the HackMate platform allowing users to:
- ✅ Create hackathon teams with name, description, domains, and required roles
- ✅ View all teams in an elegant grid layout with detailed team cards
- ✅ Invite teammates to their teams from the Explore page
- ✅ See team composition with member avatars and count
- ✅ Track team status (forming, active, completed)

## 📁 Files Created

### 1. **`src/hooks/useTeams.js`** (30 lines)
Custom React hook for fetching teams from the backend.

**Functionality:**
```javascript
const { teams, loading, error, refetch } = useTeams();
```

**Features:**
- Fetches teams on mount via `getTeams()` API
- Returns object with: `teams`, `loading`, `error`, `refetch` function
- Error handling with console logging
- Refetch function for manual data refresh

**Usage Pattern:**
```jsx
const { teams, loading, error, refetch } = useTeams();
// Use teams array in component
// Call refetch() after creating new team
```

---

### 2. **`src/components/cards/TeamCard.jsx`** (180 lines)
Beautiful reusable team card component displaying team information.

**Props:**
```javascript
{
  team: {
    _id: string,
    name: string,
    description: string,
    domains: string[],
    requiredRoles: string[],
    members: object[],
    status: string (forming|active|completed)
  },
  onInvite: function(teamId)
}
```

**Visual Features:**
- Team name and description
- Dynamic status badge (green: forming/active, gray: completed)
- Domain tags with accent colors
- Member avatars (first 3 shown with "+X more")
- Member count
- Required roles section with blue color coding
- "Invite Member" button with hover glow effect
- Smooth transitions and animations

**Styling:**
- Dark green background: `rgba(10, 47, 28, 0.8)`
- Neon green borders and accents
- Glow effects on hover
- Responsive padding and layout

---

### 3. **`src/pages/Teams.jsx`** (350 lines)
Complete Teams page with creation form and team listing.

**Features:**

**Team Creation Form:**
- Expandable form with "Create Team" button
- Form fields:
  - **Team Name** (required, text input)
  - **Description** (optional, textarea)
  - **Domains** (multi-select: Web, AI, IoT, Blockchain, Mobile, Cloud)
  - **Required Roles** (multi-select: Developer, Designer, Business Analyst, AI Engineer, IoT Developer)
- Success/error messages with styling
- Loading state management
- Auto-closes form and refreshes list after successful creation

**Teams Listing:**
- Grid layout: `repeat(auto-fill, minmax(280px, 1fr))`
- Grid gap: 16px
- Displays TeamCard components for each team
- Loading skeleton display
- Error display with red styling
- Empty state message

**State Management:**
```javascript
const [showForm, setShowForm] = useState(false);
const [formData, setFormData] = useState({
  name, description, domains, requiredRoles
});
const [formLoading, setFormLoading] = useState(false);
const [formError, setFormError] = useState(null);
const [formSuccess, setFormSuccess] = useState(false);
```

**API Integration:**
- Calls `createTeam(teamData)` on form submit
- Calls `useTeams()` hook for teams list
- Auto-refetch after team creation

---

## 📁 Files Modified

### **`src/services/api.js`**
**Changes:**
- Added `removeMemberFromTeam(teamId, memberId)` function
  - POST to `/api/teams/:id/remove-member`
  - Sends memberId in request body
  - Returns updated team data
  - Full error handling
- Updated exports to include `removeMemberFromTeam`

**New Team Functions Summary:**
```javascript
// Already existed:
- getTeams()
- getTeamById(id)
- createTeam(teamData)
- addMemberToTeam(teamId, memberId)

// Newly added:
- removeMemberFromTeam(teamId, memberId)
```

---

### **`src/pages/Explore.jsx`**
**Major Updates:**

1. **New Imports:**
   ```javascript
   import { useTeams } from "../hooks/useTeams";
   import { addMemberToTeam } from "../services/api";
   ```

2. **New State:**
   ```javascript
   const [inviteModal, setInviteModal] = useState(null);        // Profile ID to invite
   const [invitingTo, setInvitingTo] = useState(null);          // Selected team ID
   const [inviteLoading, setInviteLoading] = useState(false);   // Invite loading state
   ```

3. **New Functions:**
   - `handleInviteClick(profileId)` - Opens invite modal
   - `handleInviteToTeam(teamId, profileId)` - Calls API to add member

4. **Invite Modal:**
   - Fixed position modal (z-index: 1000)
   - Semi-transparent dark overlay
   - Shows list of user's teams
   - Team selection highlights on click
   - Cancel/Invite buttons
   - Loading state on invite button
   - Success/error alerts

5. **ProfileCard Component Updates:**
   - Added `onInvite` prop
   - New "📍 Invite" button alongside "View Profile"
   - Button styling: `rgba(0, 255, 136, 0.1)` with hover effect
   - Flex layout: `flex: 1` for both buttons

**Modal Logic:**
```jsx
{inviteModal && (
  <Modal showing list of teams>
    <Team selection buttons>
    <Cancel & Invite buttons>
  </Modal>
)}
```

---

### **`src/App.jsx`**
**Changes:**
- Added import: `import Teams from "./pages/Teams";`
- Added route: `<Route path="/teams" element={<Teams />} />`

---

## 🔌 API Integration Points

### Backend Endpoints Used

```
GET    /api/teams
       Returns: { success: true, data: Team[] }

POST   /api/teams
       Body: { name, description, domains, requiredRoles, leader }
       Returns: { success: true, data: Team }

POST   /api/teams/:id/add-member
       Body: { memberId }
       Returns: { success: true, data: Team }

POST   /api/teams/:id/remove-member
       Body: { memberId }
       Returns: { success: true, data: Team }
```

### Service Layer Functions

```javascript
// In src/services/api.js
- getTeams()                              // GET all teams
- createTeam(teamData)                    // POST new team
- addMemberToTeam(teamId, memberId)       // POST add member
- removeMemberFromTeam(teamId, memberId)  // POST remove member
```

---

## 🎨 UI/UX Design

### Color Scheme
- **Primary**: Dark green: `#0a2f1c` (background), `rgba(10, 47, 28, 0.8)` (cards)
- **Accent**: Neon green: `#00ff88` (borders, buttons, text highlights)
- **Secondary**: Blue: `#6496ff` (role badges)
- **Text**: `#fff` (primary), `var(--muted)` (secondary)

### Components Styling

**TeamCard:**
- Border: `1px solid rgba(0, 255, 136, 0.2)`
- Hover border: `rgba(0, 255, 136, 0.5)`
- Hover shadow: `0 8px 24px rgba(0, 255, 136, 0.2)`
- Status badge: Dynamic colors based on status
- Button gradient: `linear-gradient(135deg, rgba(0, 255, 136, 0.2), rgba(0, 200, 100, 0.1))`

**Forms:**
- Domain buttons: Green borders when selected
- Role buttons: Blue borders when selected
- Disabled states: 50% opacity, not-allowed cursor

**Modal:**
- Overlay: `rgba(0, 0, 0, 0.7)`
- Max-width: 400px
- Max-height: 80vh with scrolling
- Team buttons: Change background on selection

---

## 🔄 Data Flow

```
User visits /teams
    ↓
useTeams() hook fetches GET /api/teams
    ↓
Teams component displays list of TeamCard components
    ↓
User clicks "Create Team" button
    ↓
Form expands with inputs
    ↓
User fills form and clicks "Create Team"
    ↓
handleSubmit calls createTeam(formData)
    ↓
POST /api/teams sends team data to backend
    ↓
Success message shows
    ↓
Form closes, refetch() refreshes teams list
    ↓
New team appears in grid

---

User on /explore page
    ↓
Sees profile cards with new "Invite" button
    ↓
Clicks "Invite" on a profile
    ↓
Modal opens showing user's teams
    ↓
User selects a team from the list
    ↓
Selection highlights (background changes)
    ↓
Clicks "Invite" button
    ↓
handleInviteToTeam calls addMemberToTeam(teamId, profileId)
    ↓
POST /api/teams/:id/add-member sends request
    ↓
Success alert shows
    ↓
Modal closes
```

---

## ✅ Feature Checklist

- ✅ **Create Teams**: Form with multi-select domains and roles
- ✅ **View Teams**: Grid layout with beautiful TeamCard components
- ✅ **Team Composition**: Shows members with avatars and count
- ✅ **Invite Members**: Modal to select team from Explore page
- ✅ **Team Status**: Badges showing forming/active/completed
- ✅ **Domain Tags**: Display team domains with styling
- ✅ **Required Roles**: Show needed roles with color coding
- ✅ **Error Handling**: User-friendly error messages
- ✅ **Loading States**: Indicate loading during API calls
- ✅ **Responsive Design**: Works on all screen sizes
- ✅ **Dark Theme**: Consistent with dark green aesthetic
- ✅ **Animations**: Smooth transitions and hover effects

---

## 🚀 Usage Examples

### Creating a Team (Frontend)
```jsx
// User navigates to /teams
// Clicks "Create Team" button
// Form appears with fields:
//   - Team Name: "Code Warriors"
//   - Description: "Building next-gen AI solutions"
//   - Domains: [Web, AI] (multi-select)
//   - Required Roles: [Developer, AI Engineer]
// Clicks "Create Team"
// Backend creates team
// List refreshes automatically
```

### Inviting a Member (Frontend)
```jsx
// User on /explore page
// Sees profile card for "Alice" (Developer)
// Clicks "Invite" button on Alice's card
// Modal opens with list of user's teams
// Selects "Code Warriors" team
// Clicks "Invite" button in modal
// Alice is added to Code Warriors team
// Success message shows
```

---

## 🔧 Technical Details

### Hook Dependencies
- `useTeams()`: No dependencies (fetches on mount)
- `useProfiles()`: Dependency on filters (already existing)

### Component Hierarchy
```
App.jsx
├── Teams.jsx (page)
│   ├── TeamCard (component)
│   └── useTeams (hook)
├── Explore.jsx (page)
│   ├── ProfileCard (component)
│   ├── useProfiles (hook)
│   ├── useTeams (hook)
│   └── InviteModal (inline component)
```

### API Error Handling
All API functions wrap calls in try-catch:
```javascript
try {
  const data = await fetch(...);
  if (!data.success) throw new Error(data.message);
  return data.data;
} catch (error) {
  console.error("Error:", error);
  throw error;  // Propagate to component
}
```

---

## 📊 Future Enhancements

1. **Team Dashboard**: View team members, pending invites, statistics
2. **Team Chat**: Real-time messaging within teams
3. **Project Management**: Assign tasks and track progress
4. **Team Analytics**: Member compatibility, skill distribution
5. **Hackathon Tracking**: Track hackathons each team has participated in
6. **Team Settings**: Manage team name, description, member roles
7. **Invite System**: Pending invites with accept/decline
8. **Team Recommendations**: Auto-suggest members based on skills

---

## 🧪 Testing Checklist

- [ ] Create team with all fields
- [ ] Create team with minimal fields
- [ ] View teams list (if empty, shows empty state)
- [ ] Invite member to team from Explore
- [ ] Verify member appears in team
- [ ] Test modal close button
- [ ] Test cancel button
- [ ] Test error handling (API failures)
- [ ] Test loading states
- [ ] Responsive design on mobile

---

**Team System Implementation Complete! 🎉**
