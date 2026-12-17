import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@clerk/react";

function ProtectedRoute() {
  const { isLoaded, isSignedIn } = useAuth();

  // Wait until Clerk finishes checking authentication
  if (!isLoaded) {
    return <h2>Loading...</h2>;
  }

  // Redirect users who aren't logged in
  if (!isSignedIn) {
    return <Navigate to="/" replace />;
  }

  // Allow authenticated users to access the page
  return <Outlet />;
}

export default ProtectedRoute;