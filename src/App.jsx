import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate,
  Navigate,
} from "react-router-dom";

import { useState } from "react";
import { Analytics } from "@vercel/analytics/react";

import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import ProjectPreview from "./pages/ProjectPreview";
import DayChallenge from "./pages/DayChallenge";
import Certificate from "./pages/Certificate";

/* =========================================================
   AUTH HELPERS
========================================================= */

function isLoggedIn() {
  return localStorage.getItem("abtalks_logged_in") === "true";
}

function getUser() {
  const savedUser = localStorage.getItem("abtalks_user");

  if (!savedUser) {
    return null;
  }

  try {
    return JSON.parse(savedUser);
  } catch {
    return null;
  }
}

function saveUser(user) {
  localStorage.setItem("abtalks_user", JSON.stringify(user));
}

function loginUser() {
  localStorage.setItem("abtalks_logged_in", "true");
}

function logoutUser() {
  localStorage.removeItem("abtalks_logged_in");
}

/* =========================================================
   PROTECTED ROUTE

   Any protected page will send an unauthenticated user
   to /login.

   Example:

   /day/1
      ↓
   /login
      ↓
   successful login
      ↓
   /day/1
========================================================= */

function ProtectedRoute({ children }) {
  const location = useLocation();

  if (!isLoggedIn()) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: {
            pathname: location.pathname,
            search: location.search,
            hash: location.hash,
          },
        }}
      />
    );
  }

  return children;
}

/* =========================================================
   NAVBAR
========================================================= */

function LoginNavbar() {
  const loggedIn = isLoggedIn();

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: "rgba(255,255,255,0.95)",
        backdropFilter: "blur(15px)",
        borderBottom: "1px solid #e2e8f0",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          minHeight: "70px",
          padding: "0 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "20px",
        }}
      >
        {/* LOGO */}

        <Link
          to="/"
          style={{
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <div
            style={{
              width: "42px",
              height: "42px",
              borderRadius: "12px",
              background: "#020617",
              color: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 900,
            }}
          >
            AB
          </div>

          <div>
            <div
              style={{
                color: "#020617",
                fontSize: "15px",
                fontWeight: 900,
              }}
            >
              ABTalks
            </div>

            <div
              style={{
                color: "#94a3b8",
                fontSize: "9px",
                fontWeight: 800,
              }}
            >
              60 DAY CHALLENGE
            </div>
          </div>
        </Link>

        {/* NAVIGATION */}

        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            flexWrap: "wrap",
            justifyContent: "flex-end",
          }}
        >
          <NavButton to="/" text="Home" />

          <NavButton to="/about" text="About" />

          {loggedIn && (
            <>
              <NavButton to="/dashboard" text="Dashboard" />

              <NavButton to="/settings" text="Settings" />

              <NavButton to="/certificate" text="Certificate" />
            </>
          )}

          {!loggedIn && <NavButton to="/login" text="Login" />}
        </nav>
      </div>
    </header>
  );
}

/* =========================================================
   NAV BUTTON
========================================================= */

function NavButton({ to, text }) {
  return (
    <Link
      to={to}
      style={{
        textDecoration: "none",
        color: "#475569",
        padding: "9px 12px",
        borderRadius: "10px",
        fontSize: "13px",
        fontWeight: 800,
      }}
    >
      {text}
    </Link>
  );
}

/* =========================================================
   LOGIN PAGE
========================================================= */

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  function handleLogin(event) {
    event.preventDefault();

    setError("");

    /* -----------------------------------------
       VALIDATION
    ----------------------------------------- */

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    /* -----------------------------------------
       GET SAVED USER
    ----------------------------------------- */

    const savedUser = getUser();

    if (!savedUser) {
      setError(
        "No account found. Please create an account first."
      );
      return;
    }

    /* -----------------------------------------
       CHECK LOGIN DETAILS
    ----------------------------------------- */

    if (
      savedUser.email !== email.trim() ||
      savedUser.password !== password
    ) {
      setError("Incorrect email or password.");
      return;
    }

    /* -----------------------------------------
       LOGIN SUCCESS
    ----------------------------------------- */

    loginUser();

    /* -----------------------------------------
       REDIRECT TO ORIGINAL PAGE

       Example:

       User clicks Start Challenge
              ↓
       /day/1
              ↓
       /login
              ↓
       login successful
              ↓
       /day/1
    ----------------------------------------- */

    const from = location.state?.from;

    const destination = from
      ? `${from.pathname || "/"}${from.search || ""}${from.hash || ""}`
      : "/dashboard";

    navigate(destination, {
      replace: true,
    });
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
        color: "#0f172a",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <LoginNavbar />

      <main
        style={{
          minHeight: "calc(100vh - 70px)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "40px 20px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "430px",
            background: "white",
            border: "1px solid #e2e8f0",
            borderRadius: "28px",
            padding: "35px",
            boxShadow:
              "0 20px 60px rgba(15,23,42,0.08)",
          }}
        >
          {/* HEADER */}

          <div
            style={{
              textAlign: "center",
              marginBottom: "30px",
            }}
          >
            <div
              style={{
                width: "55px",
                height: "55px",
                margin: "0 auto",
                borderRadius: "16px",
                background: "#020617",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 900,
                fontSize: "16px",
              }}
            >
              AB
            </div>

            <h1
              style={{
                margin: "20px 0 8px",
                fontSize: "30px",
              }}
            >
              Welcome Back
            </h1>

            <p
              style={{
                margin: 0,
                color: "#64748b",
                lineHeight: 1.6,
              }}
            >
              Login to continue your 60-day journey.
            </p>
          </div>

          {/* REDIRECT MESSAGE */}

          {location.state?.from && (
            <div
              style={{
                background: "#eef2ff",
                color: "#4338ca",
                padding: "12px",
                borderRadius: "12px",
                fontSize: "13px",
                marginBottom: "15px",
                fontWeight: 700,
              }}
            >
              🔐 Please login to continue.
            </div>
          )}

          {/* ERROR */}

          {error && (
            <div
              style={{
                background: "#fef2f2",
                border: "1px solid #fecaca",
                color: "#b91c1c",
                padding: "12px",
                borderRadius: "12px",
                fontSize: "13px",
                marginBottom: "15px",
              }}
            >
              {error}
            </div>
          )}

          {/* LOGIN FORM */}

          <form onSubmit={handleLogin}>
            <label style={labelStyle}>Email</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
              style={authInputStyle}
              autoComplete="email"
            />

            <label style={labelStyle}>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              style={authInputStyle}
              autoComplete="current-password"
            />

            <button
              type="submit"
              style={primaryButtonStyle}
            >
              Login
            </button>
          </form>

          {/* SIGNUP */}

          <div
            style={{
              textAlign: "center",
              marginTop: "22px",
              color: "#64748b",
              fontSize: "13px",
            }}
          >
            Don't have an account?
          </div>

          <button
            type="button"
            onClick={() => navigate("/signup")}
            style={secondaryButtonStyle}
          >
            Create Account
          </button>
        </div>
      </main>
    </div>
  );
}

/* =========================================================
   SIGNUP PAGE
========================================================= */

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [error, setError] = useState("");

  function handleSignup(event) {
    event.preventDefault();

    setError("");

    /* -----------------------------------------
       VALIDATION
    ----------------------------------------- */

    if (
      !name.trim() ||
      !email.trim() ||
      !password.trim() ||
      !confirmPassword.trim()
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (password.length < 6) {
      setError(
        "Password must contain at least 6 characters."
      );
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    /* -----------------------------------------
       CHECK EXISTING USER
    ----------------------------------------- */

    const existingUser = getUser();

    if (
      existingUser &&
      existingUser.email.toLowerCase() ===
        email.trim().toLowerCase()
    ) {
      setError(
        "An account with this email already exists. Please login."
      );
      return;
    }

    /* -----------------------------------------
       CREATE USER
    ----------------------------------------- */

    const user = {
      name: name.trim(),
      email: email.trim(),
      password,
    };

    saveUser(user);

    /* -----------------------------------------
       LOGIN USER AUTOMATICALLY
    ----------------------------------------- */

    loginUser();

    /* -----------------------------------------
       GO TO DASHBOARD
    ----------------------------------------- */

    navigate("/dashboard", {
      replace: true,
    });
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <LoginNavbar />

      <main
        style={{
          minHeight: "calc(100vh - 70px)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "40px 20px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "430px",
            background: "white",
            border: "1px solid #e2e8f0",
            borderRadius: "28px",
            padding: "35px",
            boxShadow:
              "0 20px 60px rgba(15,23,42,0.08)",
          }}
        >
          <h1
            style={{
              marginTop: 0,
              fontSize: "30px",
              color: "#020617",
            }}
          >
            Create Account
          </h1>

          <p
            style={{
              color: "#64748b",
              lineHeight: 1.6,
            }}
          >
            Start your ABTalks 60-day coding journey.
          </p>

          {/* ERROR */}

          {error && (
            <div
              style={{
                background: "#fef2f2",
                border: "1px solid #fecaca",
                color: "#b91c1c",
                padding: "12px",
                borderRadius: "12px",
                fontSize: "13px",
                marginBottom: "15px",
              }}
            >
              {error}
            </div>
          )}

          {/* SIGNUP FORM */}

          <form onSubmit={handleSignup}>
            <label style={labelStyle}>
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(event) =>
                setName(event.target.value)
              }
              style={authInputStyle}
              autoComplete="name"
            />

            <label style={labelStyle}>Email</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
              style={authInputStyle}
              autoComplete="email"
            />

            <label style={labelStyle}>Password</label>

            <input
              type="password"
              placeholder="Create password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              style={authInputStyle}
              autoComplete="new-password"
            />

            <label style={labelStyle}>
              Confirm Password
            </label>

            <input
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(event) =>
                setConfirmPassword(event.target.value)
              }
              style={authInputStyle}
              autoComplete="new-password"
            />

            <button
              type="submit"
              style={primaryButtonStyle}
            >
              Create Account
            </button>
          </form>

          {/* LOGIN */}

          <button
            type="button"
            onClick={() => navigate("/login")}
            style={secondaryButtonStyle}
          >
            Already have an account? Login
          </button>
        </div>
      </main>
    </div>
  );
}

/* =========================================================
   ABOUT
========================================================= */

function About() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <LoginNavbar />

      <main
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "70px 20px",
        }}
      >
        <div
          style={{
            background: "white",
            borderRadius: "28px",
            border: "1px solid #e2e8f0",
            padding: "40px",
          }}
        >
          <p
            style={{
              color: "#4f46e5",
              fontWeight: 900,
              fontSize: "12px",
              letterSpacing: "0.1em",
            }}
          >
            ABOUT ABTALKS
          </p>

          <h1
            style={{
              fontSize: "42px",
              margin: "15px 0",
              color: "#020617",
            }}
          >
            Build. Share. Grow.
          </h1>

          <p
            style={{
              color: "#64748b",
              lineHeight: 1.8,
              fontSize: "16px",
            }}
          >
            ABTalks 60 Day Challenge helps students
            build practical coding projects every day
            and turn their learning into visible proof
            of work.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(200px,1fr))",
              gap: "15px",
              marginTop: "30px",
            }}
          >
            <InfoCard
              title="60 Days"
              text="Build consistently every day."
            />

            <InfoCard
              title="Real Projects"
              text="Create projects for your portfolio."
            />

            <InfoCard
              title="Public Proof"
              text="Share your work and progress."
            />
          </div>
        </div>
      </main>
    </div>
  );
}

/* =========================================================
   SETTINGS
========================================================= */

function Settings() {
  const navigate = useNavigate();

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("abtalks_dark_mode") ===
      "true"
  );

  const user = getUser();

  function toggleDarkMode() {
    const newValue = !darkMode;

    setDarkMode(newValue);

    localStorage.setItem(
      "abtalks_dark_mode",
      String(newValue)
    );
  }

  function handleLogout() {
    logoutUser();

    navigate("/login", {
      replace: true,
    });
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: darkMode
          ? "#020617"
          : "#f8fafc",
        color: darkMode
          ? "white"
          : "#020617",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <LoginNavbar />

      <main
        style={{
          maxWidth: "750px",
          margin: "0 auto",
          padding: "60px 20px",
        }}
      >
        <div
          style={{
            background: darkMode
              ? "#0f172a"
              : "white",
            border: "1px solid #e2e8f0",
            borderRadius: "28px",
            padding: "30px",
          }}
        >
          <h1 style={{ marginTop: 0 }}>
            Settings
          </h1>

          <p
            style={{
              color: darkMode
                ? "#94a3b8"
                : "#64748b",
            }}
          >
            Manage your ABTalks account and
            preferences.
          </p>

          {/* ACCOUNT */}

          <div
            style={{
              marginTop: "30px",
              padding: "20px",
              borderRadius: "18px",
              background: darkMode
                ? "#1e293b"
                : "#f8fafc",
            }}
          >
            <h3 style={{ marginTop: 0 }}>
              Account
            </h3>

            <p
              style={{
                color: darkMode
                  ? "#cbd5e1"
                  : "#64748b",
              }}
            >
              Name: {user?.name || "User"}
            </p>

            <p
              style={{
                color: darkMode
                  ? "#cbd5e1"
                  : "#64748b",
              }}
            >
              Email:{" "}
              {user?.email || "Not available"}
            </p>
          </div>

          {/* DARK MODE */}

          <div
            style={{
              marginTop: "15px",
              padding: "20px",
              borderRadius: "18px",
              background: darkMode
                ? "#1e293b"
                : "#f8fafc",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "15px",
            }}
          >
            <div>
              <h3 style={{ margin: 0 }}>
                Dark Mode
              </h3>

              <p
                style={{
                  marginBottom: 0,
                  color: darkMode
                    ? "#94a3b8"
                    : "#64748b",
                  fontSize: "13px",
                }}
              >
                Change the appearance of the
                settings page.
              </p>
            </div>

            <button
              type="button"
              onClick={toggleDarkMode}
              style={{
                border: "none",
                padding: "10px 18px",
                borderRadius: "999px",
                background: darkMode
                  ? "#6366f1"
                  : "#0f172a",
                color: "white",
                cursor: "pointer",
                fontWeight: 800,
              }}
            >
              {darkMode ? "ON" : "OFF"}
            </button>
          </div>

          {/* LOGOUT */}

          <button
            type="button"
            onClick={handleLogout}
            style={{
              width: "100%",
              marginTop: "25px",
              padding: "15px",
              border: "none",
              borderRadius: "14px",
              background: "#dc2626",
              color: "white",
              fontWeight: 900,
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </div>
      </main>
    </div>
  );
}

/* =========================================================
   INFO CARD
========================================================= */

function InfoCard({ title, text }) {
  return (
    <div
      style={{
        background: "#f8fafc",
        border: "1px solid #e2e8f0",
        borderRadius: "18px",
        padding: "20px",
      }}
    >
      <h3
        style={{
          marginTop: 0,
        }}
      >
        {title}
      </h3>

      <p
        style={{
          color: "#64748b",
          lineHeight: 1.6,
          fontSize: "13px",
        }}
      >
        {text}
      </p>
    </div>
  );
}

/* =========================================================
   STYLES
========================================================= */

const labelStyle = {
  display: "block",
  marginTop: "15px",
  marginBottom: "7px",
  color: "#334155",
  fontSize: "13px",
  fontWeight: 800,
};

const authInputStyle = {
  width: "100%",
  boxSizing: "border-box",
  padding: "14px",
  borderRadius: "12px",
  border: "1px solid #cbd5e1",
  outline: "none",
  fontSize: "14px",
};

const primaryButtonStyle = {
  width: "100%",
  marginTop: "20px",
  padding: "16px",
  border: "none",
  borderRadius: "14px",
  background: "#0f172a",
  color: "white",
  fontWeight: "bold",
  fontSize: "15px",
  cursor: "pointer",
};

const secondaryButtonStyle = {
  width: "100%",
  marginTop: "15px",
  padding: "14px",
  border: "1px solid #cbd5e1",
  borderRadius: "14px",
  background: "white",
  color: "#0f172a",
  fontWeight: "bold",
  cursor: "pointer",
};

/* =========================================================
   APP
========================================================= */

function App() {
  return (
    <BrowserRouter>
      <Analytics />
      <Routes>

        {/* =========================================
            LANDING PAGE
        ========================================= */}

        <Route
          path="/"
          element={<Landing />}
        />

        {/* =========================================
            AUTH
        ========================================= */}

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />

        {/* =========================================
            ABOUT
        ========================================= */}

        <Route
          path="/about"
          element={<About />}
        />

        {/* =========================================
            SETTINGS - PROTECTED
        ========================================= */}

        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />

        {/* =========================================
            DASHBOARD - PROTECTED
        ========================================= */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* =========================================
            DAY CHALLENGE - PROTECTED
        ========================================= */}

        <Route
          path="/day/:day"
          element={
            <ProtectedRoute>
              <DayChallenge />
            </ProtectedRoute>
          }
        />

        {/* =========================================
            PROJECT PREVIEW - PROTECTED
        ========================================= */}

        <Route
          path="/project/:day"
          element={
            <ProtectedRoute>
              <ProjectPreview />
            </ProtectedRoute>
          }
        />

        {/* =========================================
            CERTIFICATE - PROTECTED
        ========================================= */}

        <Route
          path="/certificate"
          element={
            <ProtectedRoute>
              <Certificate />
            </ProtectedRoute>
          }
        />

        {/* =========================================
            UNKNOWN ROUTE
        ========================================= */}

        <Route
          path="*"
          element={
            <Navigate
              to="/"
              replace
            />
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
