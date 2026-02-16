# HackMate Navigation Guide - Team System

## 🗺️ Navigation Map

```
HackMate Application Routes
├── / (Home)
│   ├── Featured Teammates section
│   ├── View Recommendations button
│   └── Links to Explore
│
├── /profile (Create Profile)
│   ├── Build your profile form
│   ├── Select skills, roles, domains
│   └── Redirect to /explore on success
│
├── /explore (Browse Teammates) ← UPDATED
│   ├── Filter by domain, role, experience
│   ├── Search by skill/name
│   ├── View profile cards
│   ├── NEW: "📍 Invite" button on each card
│   └── NEW: Invite modal with team selection
│
├── /teams (Teams Management) ← NEW
│   ├── "✨ Create Team" button
│   ├── Team creation form
│   │   ├── Name input
│   │   ├── Description textarea
│   │   ├── Domain multi-select
│   │   └── Required roles multi-select
│   └── Teams grid display
│       └── TeamCard components
│
├── /recommendations (AI Matches)
│   ├── AI-generated teammate recommendations
│   ├── Match scores and reasons
│   └── Filter options
│
└── /auth (Authentication)
    └── User login/signup
```

---

## 🚀 User Journeys

### Journey 1: Create Profile & Build Team

**Step 1: Create Profile**
```
Home Page
  ↓
Click "Create Profile" (or navigate to /profile)
  ↓
Fill profile form
  - Name, location, skills, domains, etc.
  ↓
Click "Create Profile"
  ↓
Redirect to /explore
✓ Profile saved to MongoDB
```

**Step 2: Create Team**
```
/explore page
  ↓
Click link/navigate to /teams
  ↓
Click "✨ Create Team" button
  ↓
Form expands
  ↓
Fill team form
  - Team Name (required)
  - Description (optional)
  - Domains (multi-select)
  - Required Roles (multi-select)
  ↓
Click "Create Team"
  ↓
✓ Success message
  ↓
Form auto-closes
  ↓
✓ Team appears in grid below
✓ Team saved to MongoDB
```

**Step 3: Invite Members**
```
/explore page
  ↓
Browse profiles with filters
  ↓
Find someone to invite
  ↓
Click "📍 Invite" button on their card
  ↓
Modal opens showing your teams
  ↓
Click team name to select
  ↓
Click "Invite" button in modal
  ↓
✓ Success alert
  ↓
Modal auto-closes
  ↓
✓ Member added to team
✓ Team member count updates
```

---

### Journey 2: Browse & Invite

**Quick Invite Flow**
```
Start on /explore
  ↓
See filtered profile cards
  ↓
Each card has two buttons:
  - "View Profile" (blue)
  - "📍 Invite" (green)
  ↓
Click "Invite" on desired profile
  ↓
Modal displays your teams
  ↓
Select team
  ↓
Confirm invite
  ↓
✓ Done - member added
```

---

## 🎯 Button & Link Reference

### Navigation Buttons

| Button | Location | Action | Destination |
|--------|----------|--------|-------------|
| Explore | Home | View teammates | `/explore` |
| Create Profile | Home | Build your profile | `/profile` |
| View Recommendations | Home | See AI matches | `/explore` |
| Teams | Navigation | Go to teams | `/teams` |

### Action Buttons

| Button | Location | Action | Modal/Result |
|--------|----------|--------|-------------|
| ✨ Create Team | /teams header | Opens form | Team creation form |
| 📍 Invite | Profile cards | Opens modal | Team selection |
| Invite | Modal | Confirms selection | Add member to team |
| Cancel | Modal | Closes modal | Return to /explore |
| Create Team | Form | Submits form | Create team in DB |

---

## 📍 Team System Features Map

### On `/teams` Page

```
┌─────────────────────────────────────────┐
│ ✨ Create Team Button                  │
├─────────────────────────────────────────┤
│                                         │
│ [Form - Hidden Initially]               │
│ ├─ Team Name input                     │
│ ├─ Description textarea                │
│ ├─ Domains checkboxes                  │
│ ├─ Required Roles checkboxes           │
│ └─ Create Team button                  │
│                                         │
├─────────────────────────────────────────┤
│ Teams Grid (3 columns)                  │
│                                         │
│ ┌─────────────┐ ┌──────────┐ ┌─────┐  │
│ │ Team Card 1 │ │Team Card2│ │Team3│  │
│ │ - Name      │ │- Details │ │ ... │  │
│ │ - Members   │ │- Roles   │ │     │  │
│ │ - Invite btn│ │- Invite  │ │     │  │
│ └─────────────┘ └──────────┘ └─────┘  │
│                                         │
└─────────────────────────────────────────┘
```

### On `/explore` Page (Updated)

```
┌─────────────────────────────────────────┐
│ Filter Section                          │
│ ├─ Search input                        │
│ ├─ Domain filter buttons               │
│ ├─ Role filter buttons                 │
│ └─ Experience filter buttons           │
├─────────────────────────────────────────┤
│ Profile Grid                            │
│                                         │
│ ┌──────────────┐  ┌──────────────┐    │
│ │Profile Card 1│  │Profile Card 2│    │
│ │  - Avatar    │  │  - Avatar    │    │
│ │  - Name      │  │  - Name      │    │
│ │  - Role/Exp  │  │  - Role/Exp  │    │
│ │  - Skills    │  │  - Skills    │    │
│ │              │  │              │    │
│ │┌────────────┐│  │┌────────────┐│    │
│ ││View Profile││  ││View Profile││    │
│ └┴──────────┬─┘  └┴──────────┬─┘│    │
│ ┌──────────┴─────────────────┘  │    │
│ │📍 Invite button on each card    │    │
│ └─────────────────────────────────┘    │
│                                         │
│ ┌─────────────────────────────────┐   │
│ │ Invite Modal (when invited)     │   │
│ │ ├─ List of your teams           │   │
│ │ ├─ Select team to invite to     │   │
│ │ ├─ Cancel & Invite buttons      │   │
│ │ └─ Success/error alerts         │   │
│ └─────────────────────────────────┘   │
│                                         │
└─────────────────────────────────────────┘
```

---

## 🔄 How State Flows

### Creating a Team

```
User clicks "Create Team"
  ↓
showForm = true
  ↓
Form renders
  ↓
User fills form → formData updates
  ↓
User clicks "Create Team" button
  ↓
handleSubmit() runs
  ↓
formLoading = true (button disabled)
  ↓
API call: createTeam(formData)
  ↓
Response: new Team object
  ↓
formSuccess = true (show message)
  ↓
After 1.5s delay:
  - showForm = false (close form)
  - formData = {} (clear)
  - refetch() (update list)
  ↓
New team appears in grid
```

### Inviting a Member

```
User on /explore page
  ↓
Clicks "Invite" on profile card
  ↓
inviteModal = profileId (open modal)
  ↓
Modal displays teams from useTeams()
  ↓
User clicks team name
  ↓
invitingTo = teamId (highlight selection)
  ↓
User clicks "Invite" button
  ↓
inviteLoading = true (button disabled)
  ↓
API call: addMemberToTeam(teamId, profileId)
  ↓
Response: updated Team
  ↓
Success alert shown
  ↓
inviteModal = null (close modal)
  ↓
Back to /explore page
```

---

## 💾 Data Persistence

### What Gets Saved to MongoDB

**When creating profile** (`/profile` page):
```javascript
{
  name, location, role, experience,
  availability, skills[], domains[],
  avatar, bio
}
// Stored in: profiles collection
// Triggered by: "Create Profile" button
```

**When creating team** (`/teams` page):
```javascript
{
  name, description, domains[],
  requiredRoles[], leader,
  members: [], status: "forming"
}
// Stored in: teams collection
// Triggered by: "Create Team" button
```

**When inviting member** (`/explore` page → modal):
```javascript
// Updates existing team document:
{
  ...existing fields,
  members: [...existing, newMemberId]
}
// Stored in: teams collection
// Triggered by: "Invite" button in modal
```

---

## 🔍 Finding Your Data

### In MongoDB

**View your profile:**
```bash
mongosh
> use hackmate-db
> db.profiles.findOne({ name: "Your Name" })
```

**View your teams:**
```bash
> db.teams.find({ leader: ObjectId("...") })
```

**View team members:**
```bash
> db.teams.findOne({ _id: ObjectId("...") })
// Look at members array
```

---

## 🎨 Visual Design Constants

### Colors Used

```javascript
// Primary colors
Primary Green: #00ff88
Dark Green BG: #0a2f1c
Card BG: rgba(10, 47, 28, 0.8)

// Text colors
White: #fff
Muted: var(--muted)

// Accent colors
Role Blue: #6496ff
Success Green: var(--accent)
Error Red: #ff6b6b
Warning Yellow: #ffc107

// Backgrounds
Modal Overlay: rgba(0, 0, 0, 0.7)
Button Hover: rgba(0, 255, 136, 0.2)
Selected: rgba(0, 255, 136, 0.15)
Inactive: rgba(255, 255, 255, 0.05)
```

### Sizing

```javascript
// Card dimensions
Team Card: 280px min-width
Profile Card: 280px min-width
Modal: 400px max-width

// Spacing
Padding: 16-24px
Gap: 8-16px
Border Radius: 6-12px

// Typography
Heading: fontWeight 900 or 700
Body: fontWeight 600 (labels)
Caption: fontSize 11-12

// Transitions
All: 0.3s ease
Smooth animations on hover
```

---

## ✅ Checklist: Accessing Team Features

### Feature Access

- [ ] Can navigate to `/teams` from home
- [ ] Can see "✨ Create Team" button
- [ ] Can expand/collapse team form
- [ ] Can fill all form fields
- [ ] Can create team (shows success)
- [ ] Teams grid displays created team
- [ ] Can see team details in card
- [ ] Can navigate to `/explore`
- [ ] Can see "📍 Invite" on profile cards
- [ ] Can click invite (modal opens)
- [ ] Can select team in modal
- [ ] Can confirm invite (success alert)
- [ ] Modal closes after invite
- [ ] Team shows updated member count

---

## 🆘 Troubleshooting Navigation

### Can't see Teams link
- Check if browser has refreshed after adding Teams route
- Check App.jsx has `/teams` route

### Modal doesn't open
- Check browser console for errors
- Verify useTeams hook is working
- Check addMemberToTeam API is available

### Invite doesn't work
- Check both team and profile IDs exist
- Check backend is running
- Check browser console for API errors

### Teams don't show up
- Check MongoDB has data
- Check `getTeams()` API call succeeds
- Check useTeams hook is called

---

## 📱 Responsive Design

### Breakpoints (Implicit)

**Large Screen (1200px+)**
```
Teams Grid: 4 columns
Profile Grid: 4 columns
```

**Medium Screen (768px-1199px)**
```
Teams Grid: 3 columns
Profile Grid: 3 columns
```

**Small Screen (<768px)**
```
Teams Grid: 2 columns
Profile Grid: 2 columns
Modal: Full screen width (with padding)
```

---

**Navigation Guide Complete! Ready to explore the team system! 🎉**
