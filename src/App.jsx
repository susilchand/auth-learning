import {
  Show,
  SignInButton,
} from "@clerk/react";

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";
import Dashboard from "./pages/Dashboard";

function Home() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Authentication Learning Project</h1>

      <Show when="signed-out">
        <h2>Welcome!</h2>

        <SignInButton mode="modal">
          <button>Sign In</button>
        </SignInButton>
      </Show>

      <Show when="signed-in">
        <h2>You are logged in!</h2>

        <Link to="/dashboard">
          Go to Dashboard
        </Link>
      </Show>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public route */}
        <Route path="/" element={<Home />} />

        {/* Protected routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;