import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

/**
 * ProtectedRoute Component
 * Redirects to /auth if user is not authenticated
 */
export default function ProtectedRoute({ children }) {
  const auth = useContext(AuthContext);

  // Still loading auth state
  if (auth.loading) {
    return (
      <div style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        color: "var(--muted)",
        fontSize: 16,
      }}>
        Loading...
      </div>
    );
  }

  // Not authenticated - redirect to auth page
  if (!auth.isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  // Authenticated - render children
  return children;
}
