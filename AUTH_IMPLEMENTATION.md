# Authentication Implementation - HackMate

## Overview
Complete JWT-based authentication system with login/register forms, protected routes, and auto-session initialization.

## Files Updated/Created

### 1. **src/services/api.js** - Auth Functions Added
- **registerUser(data)** - POST /auth/register
  - Accepts: `{ email, password, name }`
  - Returns: User object
  - Stores JWT token in localStorage

- **loginUser(data)** - POST /auth/login
  - Accepts: `{ email, password }`
  - Returns: User object
  - Stores JWT token in localStorage

- **getCurrentUser(token)** - GET /auth/me
  - Accepts: JWT token from localStorage
  - Returns: User object
  - Clears invalid tokens automatically

### 2. **src/context/AuthContext.jsx** - New
Global authentication state management with:
- **State**: user, token, loading, error, isAuthenticated
- **Functions**:
  - `login(userData)` - Sets user and token
  - `register(userData)` - Sets user and token
  - `logout()` - Clears user and token
- **Hook**: `useAuth()` - Custom hook to access context
- **Auto-Init**: Initializes from localStorage on app load, validates token with backend

### 3. **src/components/ProtectedRoute.jsx** - New
Route protection component:
- Checks if user is authenticated
- Shows "Initializing..." loading state while auth loads
- Redirects to /auth if not authenticated
- Renders children if authenticated

### 4. **src/App.jsx** - Updated
- Wraps entire app with `<AuthProvider>`
- Applies `<ProtectedRoute>` to protected pages:
  - /profile
  - /teams
- Public routes: /, /auth, /explore, /recommendations

### 5. **src/pages/Auth.jsx** - Completely Rewritten
Full login/register form with:
- Toggle between Login and Register modes
- Form fields:
  - Email (all)
  - Password (all)
  - Name (register only)
- Features:
  - Error message display
  - Success feedback
  - Loading state during submission
  - API integration with loginUser/registerUser
  - Post-login redirect to /profile

## Authentication Flow

### Registration
1. User clicks "Sign Up" on Auth page
2. User enters email, password, name
3. Form calls `registerUser()`
4. Backend stores user, returns JWT token
5. Token stored in localStorage
6. AuthContext.login() sets user and token
7. Redirect to /profile

### Login
1. User enters email and password
2. Form calls `loginUser()`
3. Backend validates credentials, returns JWT token
4. Token stored in localStorage
5. AuthContext.login() sets user and token
6. Redirect to /profile

### Session Persistence
1. App loads
2. AuthProvider checks localStorage for token
3. If token exists, calls `getCurrentUser(token)`
4. Backend validates token, returns user data
5. AuthContext sets user and token
6. App is ready to use protected routes

### Protected Routes
1. User navigates to /profile or /teams
2. ProtectedRoute checks auth.isAuthenticated
3. If not authenticated → redirect to /auth
4. If authenticating → show "Initializing..."
5. If authenticated → render component

## Token Management
- **Storage**: localStorage key = "token"
- **Header Format**: `Authorization: Bearer {token}`
- **Validation**: Backend validates on every /auth/me request
- **Cleanup**: Invalid tokens automatically cleared from localStorage

## Next Steps (Optional)
1. Add logout button to header/navigation
2. Display current user name in header
3. Check if user profile exists after login
4. Redirect to profile creation if no profile
5. Add "Remember me" functionality
6. Implement password reset flow

## Backend Requirements
Auth endpoints must return format:
```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "_id": "user_id",
    "email": "user@email.com",
    "name": "User Name"
  }
}
```

## Error Handling
- Invalid credentials → Show error message on form
- Network errors → Caught and displayed
- Invalid tokens → Automatically cleared and redirected to /auth
- Missing fields → Form validation before submission

## Testing Checklist
- [ ] Register new user
- [ ] Login with credentials
- [ ] Token stored in localStorage
- [ ] Session persists on page refresh
- [ ] Protected routes redirect to /auth if not logged in
- [ ] Logout clears token
- [ ] Invalid token triggers redirect to /auth
