
import { useEffect, useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";

import { syncUserWithBackend } from "./services/authServices";
import "./App.css";

function App() {
  const {
    isLoading,
    isAuthenticated,
    user,
    logout
  } = useAuth0();

  const [backendUser, setBackendUser] = useState(null);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isAuthenticated || !user) return;

    let cancelled = false;

    const syncUser = async () => {
      try {
        setSyncing(true);
        setError("");

        const syncedUser = await syncUserWithBackend(user);

        if (!cancelled) {
          if (!syncedUser.isActive) {
            throw new Error("Your account is inactive. Contact the NSS administrator.");
          }

          setBackendUser(syncedUser);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setSyncing(false);
        }
      }
    };

    syncUser();

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, user]);

  if (isLoading || (isAuthenticated && syncing)) {
    return <div className="auth-loading">Loading NSS Portal...</div>;
  }

  if (!isAuthenticated) {
    return <Login />;
  }

  if (error) {
    return (
      <div className="auth-loading">
        <h2>Unable to access NSS Portal</h2>
        <p>{error}</p>
        <button
          className="primary-btn"
          onClick={() => logout({
            logoutParams: {
              returnTo: window.location.origin
            }
          })}
        >
          Sign Out
        </button>
      </div>
    );
  }

  if (!backendUser) {
    return <div className="auth-loading">Preparing your account...</div>;
  }

  return (
    <div className="app-container">
      <Sidebar />

      <main className="main-content">
        <Navbar />
        <Dashboard />
      </main>
    </div>
  );
}

export default App;
