# User Auth + Team Invite - Quick Reference

## What's New? 

### 1. **Logged-in User Display**
- Navbar now shows: "Hi, {user.name}"
- User name appears only when authenticated
- Logout button replaces "Create Profile" button when logged in

### 2. **Team Invite System**
- Every profile card now has an "📍 Invite" button
- Button is only visible to authenticated users
- Click to open modal and select which team to invite the profile to
- Success confirmation message after sending invite

---

## How to Use

### For Users

#### Logout
1. Click "Logout" button in navbar (top right)
2. You'll be redirected to /auth login page
3. Token is cleared from browser

#### Invite Profile to Team
1. Click "📍 Invite" button on any profile card
2. Modal opens showing your teams
3. Select a team
4. Click "Invite" button
5. See success message
6. Modal closes automatically

**Note:** You must be logged in to see the Invite button. Create teams first at `/teams` before inviting people.

---

## For Developers

### Component Files

**[src/components/InviteToTeamModal.jsx](src/components/InviteToTeamModal.jsx)**
- Reusable modal component
- Props: `profileId`, `onClose`
- Handles team selection and invitation
- Shows loading/error/success states

**[src/pages/Home.jsx](src/pages/Home.jsx)**
- Navbar with auth display
- Profile cards with invite buttons
- Renders InviteToTeamModal

**[src/pages/Explore.jsx](src/pages/Explore.jsx)**
- Profile cards with invite buttons
- Renders InviteToTeamModal
- Same as Home.jsx but for all profiles

### API Functions

**[inviteToTeam(teamId, profileId)](src/services/api.js#L348)**
```javascript
await inviteToTeam(teamId, profileId);
// POST /api/teams/{teamId}/add-member
// Body: { profileId }
// Returns: Success object with team data
```

**[getTeams()](src/services/api.js#L279)**
```javascript
const teams = await getTeams();
// GET /api/teams
// Returns: Array of user's teams
```

### Hooks

**[useAuth()](src/context/AuthContext.jsx#L104)**
```javascript
const { user, token, logout, isAuthenticated } = useAuth();
// user: { _id, email, name }
// token: JWT string
// logout(): Function to logout
// isAuthenticated: Boolean
```

---

## State Management

### AuthContext
- Stores: user, token, loading, error, isAuthenticated
- Provides: login(), register(), logout()
- Auto-initializes from localStorage on app load
- Clears invalid tokens automatically

### Local Component State
- Home.jsx: `inviteProfileId` state for modal
- Explore.jsx: `inviteProfileId` state for modal
- InviteToTeamModal: Team selection state internally

---

## Flow Diagram

```
User clicks "Logout"
    ↓
logout() called from AuthContext
    ↓
Token removed from localStorage
    ↓
User state cleared
    ↓
Navigate to "/auth"
    ↓
All protected routes show "Initializing..."
```

```
User clicks "📍 Invite" on profile card
    ↓
setInviteProfileId(profile._id)
    ↓
InviteToTeamModal renders
    ↓
Modal fetches getTeams()
    ↓
User selects team
    ↓
User clicks "Invite"
    ↓
inviteToTeam(teamId, profileId)
    ↓
Success message shown
    ↓
Modal closes (onClose callback)
    ↓
setInviteProfileId(null)
```

---

## Styling

All components use HackMate theme:
- Dark green background: `#0a2f1c`
- Neon green accent: `#00ff88`
- Gray muted text: `#888`
- Hover effects: Gradient transitions

---

## Common Issues & Fixes

### Issue: Invite button not visible
**Solution:** Make sure you're logged in. Log in at `/auth` first.

### Issue: Modal shows "No teams"
**Solution:** Create a team first at `/teams` before inviting people.

### Issue: Invite fails with error
**Solution:** Check backend logs. Ensure `/api/teams/{id}/add-member` endpoint exists.

### Issue: "Logout" button not showing
**Solution:** Make sure AuthContext is wrapped around your app in App.jsx. Check that localStorage has "token".

---

## Testing

### Test Logout Flow
1. Login at `/auth`
2. See "Hi, {name}" in navbar
3. Click Logout
4. Redirected to `/auth`
5. Go back to home - should ask to login again

### Test Invite Flow
1. Login and create a team at `/teams`
2. Go to Home or Explore
3. Click "📍 Invite" on a profile
4. Select your team
5. Click "Invite"
6. See success message
7. Go to `/teams` and verify member was added

---

## File Locations

| What | Where |
|------|-------|
| Auth Context | `src/context/AuthContext.jsx` |
| Home Page | `src/pages/Home.jsx` |
| Explore Page | `src/pages/Explore.jsx` |
| Invite Modal | `src/components/InviteToTeamModal.jsx` |
| API Service | `src/services/api.js` |
| Protected Route | `src/components/ProtectedRoute.jsx` |

---

## Backend Requirements

Your Node.js backend should have:

### Endpoints
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `GET /auth/me` - Get current user
- `GET /api/teams` - List user's teams
- `POST /api/teams/{id}/add-member` - Add member to team

### Request Format
```javascript
// Add member to team
POST /api/teams/:teamId/add-member
Authorization: Bearer {token}
Content-Type: application/json

{
  "profileId": "profile-id-here"
}
```

### Response Format
```javascript
{
  "success": true,
  "message": "Member added successfully",
  "data": { /* team object */ }
}
```

---

## Next Steps

1. ✅ User authentication display - DONE
2. ✅ Logout functionality - DONE
3. ✅ Team invitation system - DONE
4. 📋 Test all flows
5. 📋 Check backend endpoints work
6. 📋 Verify team members appear in team list

---

**Created:** January 24, 2026  
**Last Updated:** January 24, 2026  
**Status:** ✅ Complete and ready to test
