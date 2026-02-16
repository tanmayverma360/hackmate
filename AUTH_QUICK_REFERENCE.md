# HackMate Authentication - Quick Reference

## How to Use Authentication

### For Components Using Auth

**Access auth context:**
```jsx
import { useAuth } from "../context/AuthContext";

function MyComponent() {
  const { user, token, logout, isAuthenticated } = useAuth();
  
  return (
    <div>
      {isAuthenticated && <p>Welcome {user.name}!</p>}
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

### API Functions

**Register:**
```javascript
import { registerUser } from "../services/api";

const user = await registerUser({
  email: "user@example.com",
  password: "password123",
  name: "John Doe"
});
```

**Login:**
```javascript
import { loginUser } from "../services/api";

const user = await loginUser({
  email: "user@example.com",
  password: "password123"
});
```

**Get current user:**
```javascript
import { getCurrentUser } from "../services/api";

const token = localStorage.getItem("token");
const user = await getCurrentUser(token);
```

## Protected Routes

Pages that require authentication:
- `/profile` - User profile creation/editing
- `/teams` - Team management

These are wrapped with `<ProtectedRoute>` in App.jsx and will:
1. Redirect to `/auth` if not logged in
2. Show "Initializing..." while loading auth state
3. Render the page if authenticated

## Token Management

**JWT Token Flow:**
1. Backend returns token in login/register response
2. Frontend stores token in `localStorage` with key `"token"`
3. Backend validates token on every `/auth/me` request
4. Invalid tokens are automatically removed from localStorage
5. Protected routes check token presence for access control

**Header Format:**
```
Authorization: Bearer {token}
```

## Auth State Context

Available via `useAuth()` hook:

| Property | Type | Description |
|----------|------|-------------|
| `user` | Object | Current user: `{ _id, email, name }` |
| `token` | String | JWT token from localStorage |
| `loading` | Boolean | True while initializing auth |
| `error` | String | Error message if auth failed |
| `isAuthenticated` | Boolean | True if user is logged in |
| `login(userData)` | Function | Set user and token |
| `register(userData)` | Function | Set user and token |
| `logout()` | Function | Clear user and token |

## Auto-Initialization

When app loads:
1. AuthContext checks localStorage for token
2. If token exists, calls `getCurrentUser(token)`
3. Backend validates and returns user data
4. Sets user and token in context
5. If token is invalid, clears it and redirects to auth
6. Sets `loading = false` when complete

## Common Tasks

### Check if user is logged in
```jsx
const { isAuthenticated } = useAuth();
if (isAuthenticated) {
  // User is logged in
}
```

### Get current user data
```jsx
const { user } = useAuth();
console.log(user.name, user.email);
```

### Logout user
```jsx
const { logout } = useAuth();
const handleLogout = () => {
  logout();
  navigate("/auth");
};
```

### Wait for auth to initialize
```jsx
const { loading } = useAuth();
if (loading) return <div>Loading...</div>;
// Now safe to use user data
```

### Show different UI based on auth status
```jsx
const { isAuthenticated, user } = useAuth();

return (
  <>
    {isAuthenticated ? (
      <div>Welcome {user.name}!</div>
    ) : (
      <div>Please log in</div>
    )}
  </>
);
```

## Backend Integration

Make sure your Node.js backend has these endpoints:

### POST /auth/register
- Request: `{ email, password, name }`
- Response: `{ success: true, token: "...", user: { _id, email, name } }`

### POST /auth/login
- Request: `{ email, password }`
- Response: `{ success: true, token: "...", user: { _id, email, name } }`

### GET /auth/me
- Header: `Authorization: Bearer {token}`
- Response: `{ success: true, user: { _id, email, name } }`
- On error: `{ success: false, message: "Invalid token" }`

## Troubleshooting

**Issue: Token not persisting after refresh**
- Check localStorage shows "token" key
- Verify backend /auth/me endpoint works
- Check browser console for errors

**Issue: Protected routes always redirect to /auth**
- Check token is in localStorage
- Verify backend validates token correctly
- Check API_BASE_URL in config/env.js

**Issue: "useAuth must be used within AuthProvider"**
- Verify App.jsx wraps Routes with `<AuthProvider>`
- Make sure you're in client code, not server code

**Issue: Logout doesn't work**
- Check `logout()` is called from `useAuth()`
- Verify token is cleared from localStorage
- Manually clear localStorage: `localStorage.removeItem("token")`
