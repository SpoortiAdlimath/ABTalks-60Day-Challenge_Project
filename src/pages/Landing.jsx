import {
  ArrowRight,
  Check,
  Flame,
  Sparkles,
  Trophy,
  Target,
  Code2,
  Share2,
  Rocket,
  Users,
  Clock3,
  X,
  Mail,
  Lock,
  User,
  Settings,
  Home,
  Info,
  Eye,
  EyeOff,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Landing() {
  const navigate = useNavigate();

  // =====================================================
  // AUTH MODAL
  // =====================================================

  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState("login");

  // =====================================================
  // FORM DATA
  // =====================================================

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // =====================================================
  // AUTH PAGE
  // =====================================================

  const [authPage, setAuthPage] = useState("home");

  // =====================================================
  // SETTINGS
  // =====================================================

  const [showSettings, setShowSettings] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  // =====================================================
  // CHECK LOGIN STATUS
  // =====================================================

  const isUserLoggedIn = () => {
    try {
      const user = JSON.parse(
        localStorage.getItem("abtalksUser")
      );

      return user?.loggedIn === true;
    } catch {
      return false;
    }
  };

  // =====================================================
  // START CHALLENGE
  // =====================================================

  const handleStartChallenge = () => {
    if (isUserLoggedIn()) {
      navigate("/dashboard");
      return;
    }

    openAuthModal();
  };

  // =====================================================
  // OPEN AUTH MODAL
  // =====================================================

  const openAuthModal = () => {
    setShowAuthModal(true);
    setAuthMode("login");
    setAuthPage("home");

    setName("");
    setEmail("");
    setPassword("");
    setShowPassword(false);
    setShowSettings(false);
  };

  // =====================================================
  // CLOSE AUTH
  // =====================================================

  const closeAuthModal = () => {
    setShowAuthModal(false);
    setShowSettings(false);
    setShowPassword(false);
  };

  // =====================================================
  // AUTH HOME
  // =====================================================

  const handleAuthHome = () => {
    setAuthPage("home");
    setShowSettings(false);
    closeAuthModal();

    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }, 100);
  };

  // =====================================================
  // AUTH ABOUT
  // =====================================================

  const handleAuthAbout = () => {
    setAuthPage("about");
    setShowSettings(false);
    closeAuthModal();

    setTimeout(() => {
      document
        .getElementById("why-abtalks")
        ?.scrollIntoView({
          behavior: "smooth",
        });
    }, 100);
  };

  // =====================================================
  // SETTINGS
  // =====================================================

  const openSettings = () => {
    setShowSettings(true);
  };

  const closeSettings = () => {
    setShowSettings(false);
  };

  // =====================================================
  // HOW IT WORKS
  // =====================================================

  const scrollToHowItWorks = () => {
    document
      .getElementById("how-it-works")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  };

  // =====================================================
  // SWITCH AUTH MODE
  // =====================================================

  const switchAuthMode = (mode) => {
    setAuthMode(mode);
    setPassword("");
    setShowPassword(false);
  };

  // =====================================================
  // LOGIN / SIGNUP
  // =====================================================

  const handleAuth = (e) => {
    e.preventDefault();

    // ---------------------------------------------------
    // VALIDATION
    // ---------------------------------------------------

    if (authMode === "signup" && !name.trim()) {
      alert("Please enter your name.");
      return;
    }

    if (!email.trim()) {
      alert("Please enter your email.");
      return;
    }

    if (!password.trim()) {
      alert("Please enter your password.");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }

    const cleanEmail = email.trim().toLowerCase();

    // ===================================================
    // SIGN UP
    // ===================================================

    if (authMode === "signup") {
      const existingUsers =
        JSON.parse(
          localStorage.getItem("abtalksUsers")
        ) || [];

      const alreadyExists = existingUsers.some(
        (user) =>
          user.email?.toLowerCase() === cleanEmail
      );

      if (alreadyExists) {
        alert(
          "An account with this email already exists. Please login."
        );

        setAuthMode("login");
        setPassword("");
        return;
      }

      const newUser = {
        name: name.trim(),
        email: cleanEmail,
        password,
      };

      existingUsers.push(newUser);

      localStorage.setItem(
        "abtalksUsers",
        JSON.stringify(existingUsers)
      );

      // Save logged-in user
      const loggedInUser = {
        name: newUser.name,
        email: newUser.email,
        loggedIn: true,
        rememberMe: true,
      };

      localStorage.setItem(
        "abtalksUser",
        JSON.stringify(loggedInUser)
      );

      // Close auth
      setShowAuthModal(false);
      setShowSettings(false);

      // Go to dashboard
      navigate("/dashboard");

      return;
    }

    // ===================================================
    // LOGIN
    // ===================================================

    const existingUsers =
      JSON.parse(
        localStorage.getItem("abtalksUsers")
      ) || [];

    // Demo account
    const demoUser = {
      name: "ABTalks User",
      email: "user@abtalks.com",
      password: "123456",
    };

    const allUsers = [
      ...existingUsers,
      demoUser,
    ];

    // Find matching user
    const foundUser = allUsers.find(
      (user) =>
        user.email?.toLowerCase() === cleanEmail &&
        user.password === password
    );

    // Invalid login
    if (!foundUser) {
      alert(
        "Invalid email or password. Please check your credentials or sign up first."
      );
      return;
    }

    // ===================================================
    // SAVE LOGIN SESSION
    // ===================================================

    const loggedInUser = {
      name: foundUser.name,
      email: foundUser.email,
      loggedIn: true,
      rememberMe,
    };

    localStorage.setItem(
      "abtalksUser",
      JSON.stringify(loggedInUser)
    );

    // ===================================================
    // CLOSE AUTH
    // ===================================================

    setShowAuthModal(false);
    setShowSettings(false);

    // ===================================================
    // LOGIN → DASHBOARD
    // ===================================================

    navigate("/dashboard");
  };

  // =====================================================
  // RETURN
  // =====================================================

  return (
    <div
      className="min-h-screen"
      style={{
        background: "#f8fafc",
        color: "#0f172a",
        fontFamily:
          "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
      }}
    >
      {/* =================================================
          MAIN HEADER
      ================================================== */}

      <header
        className="sticky top-0 z-50 border-b"
        style={{
          background: "rgba(255,255,255,0.92)",
          borderColor: "#e2e8f0",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
        }}
      >
        <div
          className="mx-auto flex h-[70px] items-center justify-between px-5"
          style={{
            maxWidth: "1100px",
          }}
        >
          {/* LOGO */}

          <button
            type="button"
            onClick={() => {
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              border: "none",
              background: "transparent",
              cursor: "pointer",
              padding: 0,
            }}
          >
            <div
              className="flex h-11 w-11 items-center justify-center rounded-xl shadow-lg"
              style={{
                background: "#020617",
                color: "#ffffff",
                fontSize: "13px",
                fontWeight: 900,
              }}
            >
              AB
            </div>

            <div style={{ textAlign: "left" }}>
              <p
                style={{
                  margin: 0,
                  fontSize: "16px",
                  fontWeight: 900,
                  color: "#0f172a",
                  lineHeight: 1.2,
                }}
              >
                ABTalks
              </p>

              <p
                style={{
                  margin: "3px 0 0",
                  fontSize: "9px",
                  fontWeight: 800,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#94a3b8",
                }}
              >
                60 Day Challenge
              </p>
            </div>
          </button>

          {/* LOGIN BUTTON */}

          <button
            type="button"
            onClick={handleStartChallenge}
            className="rounded-xl px-4 py-3 shadow-lg"
            style={{
              background: "#020617",
              color: "#ffffff",
              fontSize: "12px",
              fontWeight: 800,
              border: "none",
              cursor: "pointer",
            }}
          >
            Login
          </button>
        </div>
      </header>

      {/* =================================================
          MAIN
      ================================================== */}

      <main>
        {/* =================================================
            HERO
        ================================================== */}

        <section
          className="relative overflow-hidden px-5"
          style={{
            paddingTop: "70px",
            paddingBottom: "55px",
          }}
        >
          <div
            className="pointer-events-none absolute rounded-full blur-3xl"
            style={{
              width: "350px",
              height: "350px",
              right: "-150px",
              top: "-120px",
              background: "rgba(99,102,241,0.16)",
            }}
          />

          <div
            className="pointer-events-none absolute rounded-full blur-3xl"
            style={{
              width: "300px",
              height: "300px",
              left: "-180px",
              top: "300px",
              background: "rgba(139,92,246,0.12)",
            }}
          />

          <div
            className="relative mx-auto"
            style={{
              maxWidth: "900px",
            }}
          >
            {/* BADGE */}

            <div
              className="inline-flex items-center gap-2 rounded-full border px-3 py-2 shadow-sm"
              style={{
                background: "#ffffff",
                borderColor: "#e2e8f0",
                color: "#475569",
                fontSize: "11px",
                fontWeight: 800,
              }}
            >
              <Sparkles size={14} color="#6366f1" />
              <span>Build. Share. Grow.</span>
            </div>

            {/* TITLE */}

            <h1
              className="mt-7"
              style={{
                maxWidth: "800px",
                marginBottom: 0,
                fontSize: "clamp(42px, 8vw, 78px)",
                lineHeight: "0.98",
                letterSpacing: "-0.055em",
                fontWeight: 950,
                color: "#020617",
              }}
            >
              60 days.
              <br />

              <span
                style={{
                  background:
                    "linear-gradient(90deg, #3730a3, #6366f1, #7c3aed)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  color: "#4f46e5",
                }}
              >
                60 chances to grow.
              </span>
            </h1>

            {/* DESCRIPTION */}

            <p
              className="mt-6"
              style={{
                maxWidth: "650px",
                fontSize: "17px",
                lineHeight: 1.75,
                color: "#64748b",
                fontWeight: 500,
              }}
            >
              Build something every day, share your progress
              publicly, and turn consistency into a portfolio
              recruiters can see.
            </p>

            {/* BUTTONS */}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleStartChallenge}
                className="flex min-h-[54px] items-center justify-center gap-2 rounded-2xl px-7 shadow-xl"
                style={{
                  background: "#020617",
                  color: "#ffffff",
                  fontSize: "14px",
                  fontWeight: 900,
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Start the challenge
                <ArrowRight size={18} />
              </button>

              <button
                type="button"
                onClick={scrollToHowItWorks}
                className="flex min-h-[54px] items-center justify-center rounded-2xl border px-7"
                style={{
                  background: "#ffffff",
                  borderColor: "#cbd5e1",
                  color: "#0f172a",
                  fontSize: "14px",
                  fontWeight: 900,
                  cursor: "pointer",
                }}
              >
                How it works
              </button>
            </div>

            {/* TRUST POINTS */}

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              <TrustItem text="Daily proof of work" />
              <TrustItem text="Public portfolio" />
              <TrustItem text="60-day consistency" />
            </div>
          </div>
        </section>

        {/* =================================================
            STATS
        ================================================== */}

        <section className="px-5">
          <div
            className="mx-auto grid grid-cols-3 overflow-hidden rounded-3xl border bg-white shadow-sm"
            style={{
              maxWidth: "900px",
              borderColor: "#e2e8f0",
            }}
          >
            <Stat number="60" label="Days" />
            <Stat number="1" label="Build / Day" />
            <Stat number="∞" label="Growth" last />
          </div>
        </section>

        {/* =================================================
            WHY ABTALKS
        ================================================== */}

        <section id="why-abtalks" className="px-5 py-20">
          <div
            className="mx-auto"
            style={{
              maxWidth: "900px",
            }}
          >
            <div className="grid gap-8 md:grid-cols-2 md:items-center">
              <div>
                <p
                  style={{
                    margin: 0,
                    color: "#4f46e5",
                    fontSize: "11px",
                    fontWeight: 900,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                  }}
                >
                  Why ABTalks?
                </p>

                <h2
                  className="mt-3"
                  style={{
                    marginBottom: 0,
                    fontSize: "clamp(30px, 5vw, 46px)",
                    lineHeight: 1.05,
                    letterSpacing: "-0.04em",
                    fontWeight: 950,
                    color: "#020617",
                  }}
                >
                  Don't just learn.
                  <br />

                  <span style={{ color: "#6366f1" }}>
                    Build proof.
                  </span>
                </h2>
              </div>

              <div>
                <p
                  style={{
                    margin: 0,
                    color: "#64748b",
                    fontSize: "15px",
                    lineHeight: 1.8,
                  }}
                >
                  ABTalks turns daily coding practice into visible
                  progress. Every challenge gives you something real
                  to build, submit and share.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  <SmallPill
                    icon={<Code2 size={14} />}
                    text="Build"
                  />

                  <SmallPill
                    icon={<Share2 size={14} />}
                    text="Share"
                  />

                  <SmallPill
                    icon={<Rocket size={14} />}
                    text="Grow"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================
            HOW IT WORKS
        ================================================== */}

        <section
          id="how-it-works"
          className="px-5 py-20"
          style={{
            background: "#ffffff",
          }}
        >
          <div
            className="mx-auto"
            style={{
              maxWidth: "900px",
            }}
          >
            <div className="max-w-xl">
              <p
                style={{
                  margin: 0,
                  color: "#4f46e5",
                  fontSize: "11px",
                  fontWeight: 900,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                }}
              >
                How it works
              </p>

              <h2
                className="mt-3"
                style={{
                  marginBottom: 0,
                  fontSize: "clamp(30px, 5vw, 44px)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.04em",
                  fontWeight: 950,
                  color: "#020617",
                }}
              >
                Small actions.
                <br />
                Visible progress.
              </h2>

              <p
                className="mt-4"
                style={{
                  color: "#64748b",
                  fontSize: "15px",
                  lineHeight: 1.7,
                }}
              >
                You don't need to become an expert in one day.
                You just need to show up and build.
              </p>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Step
                number="01"
                icon={<Target size={21} />}
                title="Build"
                text="Complete one practical coding task every day."
              />

              <Step
                number="02"
                icon={<Share2 size={21} />}
                title="Share"
                text="Post your work on GitHub and LinkedIn."
              />

              <Step
                number="03"
                icon={<Rocket size={21} />}
                title="Grow"
                text="Build a public record of your consistency."
              />
            </div>
          </div>
        </section>

        {/* =================================================
            60 DAY JOURNEY
        ================================================== */}

        <section className="px-5 py-20">
          <div
            className="mx-auto rounded-[32px] p-6 sm:p-10"
            style={{
              maxWidth: "900px",
              background:
                "linear-gradient(135deg, #020617 0%, #111827 55%, #312e81 100%)",
              color: "#ffffff",
              boxShadow:
                "0 25px 70px rgba(15,23,42,0.18)",
            }}
          >
            <div className="grid gap-8 md:grid-cols-2 md:items-center">
              <div>
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl"
                  style={{
                    background: "rgba(255,255,255,0.10)",
                    color: "#ffffff",
                  }}
                >
                  <Flame size={23} />
                </div>

                <h2
                  className="mt-6"
                  style={{
                    marginBottom: 0,
                    color: "#ffffff",
                    fontSize: "clamp(28px, 5vw, 42px)",
                    lineHeight: 1.08,
                    letterSpacing: "-0.04em",
                    fontWeight: 950,
                  }}
                >
                  Your consistency
                  <br />
                  becomes your advantage.
                </h2>

                <p
                  className="mt-4"
                  style={{
                    color: "#cbd5e1",
                    fontSize: "14px",
                    lineHeight: 1.75,
                  }}
                >
                  Most students wait until placement season to
                  build their portfolio. ABTalks helps you create
                  proof of your skills while you're learning.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <DarkFeature
                  icon={<Code2 size={18} />}
                  title="Build publicly"
                  text="Keep your projects visible."
                />

                <DarkFeature
                  icon={<Share2 size={18} />}
                  title="Share progress"
                  text="Show what you're learning."
                />

                <DarkFeature
                  icon={<Flame size={18} />}
                  title="Protect your streak"
                  text="Turn consistency into a habit."
                />

                <DarkFeature
                  icon={<Trophy size={18} />}
                  title="Earn milestones"
                  text="Unlock achievements."
                />
              </div>
            </div>
          </div>
        </section>

        {/* =================================================
            WHAT YOU GET
        ================================================== */}

        <section className="px-5 py-16">
          <div
            className="mx-auto"
            style={{
              maxWidth: "900px",
            }}
          >
            <div className="text-center">
              <p
                style={{
                  margin: 0,
                  color: "#4f46e5",
                  fontSize: "11px",
                  fontWeight: 900,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                }}
              >
                At the end of 60 days
              </p>

              <h2
                className="mt-3"
                style={{
                  marginBottom: 0,
                  color: "#020617",
                  fontSize: "clamp(28px, 5vw, 42px)",
                  fontWeight: 950,
                  letterSpacing: "-0.04em",
                }}
              >
                You'll have more than a certificate.
              </h2>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <Benefit
                icon={<Code2 size={20} />}
                title="Real projects"
                text="Practical work you can add to your portfolio."
              />

              <Benefit
                icon={<Users size={20} />}
                title="Public presence"
                text="A visible record of your learning journey."
              />

              <Benefit
                icon={<Clock3 size={20} />}
                title="Better consistency"
                text="A daily system that helps you keep showing up."
              />

              <Benefit
                icon={<Trophy size={20} />}
                title="Achievements"
                text="Milestones that celebrate your progress."
              />
            </div>
          </div>
        </section>

        {/* =================================================
            FINAL CTA
        ================================================== */}

        <section className="px-5 pb-24 pt-16 text-center">
          <div
            className="mx-auto"
            style={{
              maxWidth: "650px",
            }}
          >
            <p
              style={{
                margin: 0,
                color: "#94a3b8",
                fontSize: "13px",
                fontWeight: 800,
              }}
            >
              Your first day starts now.
            </p>

            <h2
              className="mt-3"
              style={{
                marginBottom: 0,
                color: "#020617",
                fontSize: "clamp(30px, 6vw, 48px)",
                lineHeight: 1.05,
                letterSpacing: "-0.04em",
                fontWeight: 950,
              }}
            >
              Ready to build
              <br />
              your streak?
            </h2>

            <button
              type="button"
              onClick={handleStartChallenge}
              className="mt-7 inline-flex items-center gap-2 rounded-2xl px-7 py-4 shadow-xl"
              style={{
                background: "#020617",
                color: "#ffffff",
                fontSize: "14px",
                fontWeight: 900,
                border: "none",
                cursor: "pointer",
              }}
            >
              Enter ABTalks
              <ArrowRight size={18} />
            </button>
          </div>
        </section>
      </main>

      {/* =================================================
          FOOTER
      ================================================== */}

      <footer
        className="border-t px-5 py-8"
        style={{
          borderColor: "#e2e8f0",
          background: "#ffffff",
        }}
      >
        <div
          className="mx-auto flex flex-col items-center justify-between gap-3 sm:flex-row"
          style={{
            maxWidth: "900px",
          }}
        >
          <div className="flex items-center gap-2">
            <div
              className="flex h-8 w-8 items-center justify-center rounded-lg"
              style={{
                background: "#020617",
                color: "#ffffff",
                fontSize: "10px",
                fontWeight: 900,
              }}
            >
              AB
            </div>

            <span
              style={{
                color: "#475569",
                fontSize: "12px",
                fontWeight: 800,
              }}
            >
              ABTalks 60 Day Challenge
            </span>
          </div>

          <p
            style={{
              margin: 0,
              color: "#94a3b8",
              fontSize: "11px",
            }}
          >
            Build. Share. Grow.
          </p>
        </div>
      </footer>

      {/* =================================================
          LOGIN / SIGNUP SCREEN
      ================================================== */}

      {showAuthModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            background: "#f8fafc",
            overflowY: "auto",
          }}
        >
          {/* LOGIN NAVBAR */}

          <header
            style={{
              position: "sticky",
              top: 0,
              zIndex: 20,
              height: "70px",
              background: "rgba(255,255,255,0.94)",
              borderBottom: "1px solid #e2e8f0",
              backdropFilter: "blur(18px)",
              WebkitBackdropFilter: "blur(18px)",
            }}
          >
            <div
              style={{
                maxWidth: "1100px",
                height: "100%",
                margin: "0 auto",
                padding: "0 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              {/* LOGO */}

              <button
                type="button"
                onClick={handleAuthHome}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  padding: 0,
                }}
              >
                <div
                  style={{
                    width: "42px",
                    height: "42px",
                    borderRadius: "12px",
                    background: "#020617",
                    color: "#ffffff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 900,
                    fontSize: "12px",
                  }}
                >
                  AB
                </div>

                <div style={{ textAlign: "left" }}>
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
                      letterSpacing: "0.08em",
                    }}
                  >
                    60 DAY CHALLENGE
                  </div>
                </div>
              </button>

              {/* NAVIGATION */}

              <nav
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <button
                  type="button"
                  onClick={handleAuthHome}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "9px 12px",
                    borderRadius: "10px",
                    border: "none",
                    background:
                      authPage === "home"
                        ? "#eef2ff"
                        : "transparent",
                    color:
                      authPage === "home"
                        ? "#4f46e5"
                        : "#475569",
                    fontWeight: 800,
                    fontSize: "12px",
                    cursor: "pointer",
                  }}
                >
                  <Home size={15} />
                  <span className="hidden sm:inline">
                    Home
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleAuthAbout}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "9px 12px",
                    borderRadius: "10px",
                    border: "none",
                    background: "transparent",
                    color: "#475569",
                    fontWeight: 800,
                    fontSize: "12px",
                    cursor: "pointer",
                  }}
                >
                  <Info size={15} />
                  <span className="hidden sm:inline">
                    About
                  </span>
                </button>

                <button
                  type="button"
                  onClick={openSettings}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "9px 12px",
                    borderRadius: "10px",
                    border: "none",
                    background:
                      showSettings
                        ? "#eef2ff"
                        : "transparent",
                    color:
                      showSettings
                        ? "#4f46e5"
                        : "#475569",
                    fontWeight: 800,
                    fontSize: "12px",
                    cursor: "pointer",
                  }}
                >
                  <Settings size={15} />
                  <span className="hidden sm:inline">
                    Settings
                  </span>
                </button>
              </nav>

              {/* CLOSE */}

              <button
                type="button"
                onClick={closeAuthModal}
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "50%",
                  border: "none",
                  background: "#f1f5f9",
                  color: "#475569",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <X size={18} />
              </button>
            </div>
          </header>

          {/* LOGIN CONTENT */}

          <div
            style={{
              minHeight: "calc(100vh - 70px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "40px 20px 70px",
            }}
          >
            <div
              style={{
                width: "100%",
                maxWidth: "430px",
              }}
            >
              {/* LOGIN CARD */}

              <div
                style={{
                  background: "#ffffff",
                  borderRadius: "28px",
                  padding: "28px",
                  border: "1px solid #e2e8f0",
                  boxShadow:
                    "0 25px 70px rgba(15,23,42,0.10)",
                }}
              >
                {/* ICON */}

                <div
                  style={{
                    width: "54px",
                    height: "54px",
                    borderRadius: "17px",
                    background: "#020617",
                    color: "#ffffff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 900,
                    fontSize: "14px",
                    marginBottom: "18px",
                  }}
                >
                  AB
                </div>

                {/* TITLE */}

                <h2
                  style={{
                    margin: 0,
                    color: "#020617",
                    fontSize: "28px",
                    fontWeight: 950,
                    letterSpacing: "-0.04em",
                  }}
                >
                  {authMode === "login"
                    ? "Welcome back"
                    : "Join ABTalks"}
                </h2>

                <p
                  style={{
                    margin: "8px 0 22px",
                    color: "#64748b",
                    fontSize: "14px",
                    lineHeight: 1.6,
                  }}
                >
                  {authMode === "login"
                    ? "Login to continue your 60-day coding journey."
                    : "Create your account and start your 60-day coding journey."}
                </p>

                {/* TABS */}

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    background: "#f1f5f9",
                    borderRadius: "14px",
                    padding: "4px",
                    marginBottom: "22px",
                  }}
                >
                  <button
                    type="button"
                    onClick={() =>
                      switchAuthMode("login")
                    }
                    style={{
                      border: "none",
                      borderRadius: "11px",
                      padding: "11px",
                      cursor: "pointer",
                      background:
                        authMode === "login"
                          ? "#ffffff"
                          : "transparent",
                      color:
                        authMode === "login"
                          ? "#020617"
                          : "#64748b",
                      fontWeight: 900,
                      boxShadow:
                        authMode === "login"
                          ? "0 2px 8px rgba(15,23,42,0.08)"
                          : "none",
                    }}
                  >
                    Login
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      switchAuthMode("signup")
                    }
                    style={{
                      border: "none",
                      borderRadius: "11px",
                      padding: "11px",
                      cursor: "pointer",
                      background:
                        authMode === "signup"
                          ? "#ffffff"
                          : "transparent",
                      color:
                        authMode === "signup"
                          ? "#020617"
                          : "#64748b",
                      fontWeight: 900,
                      boxShadow:
                        authMode === "signup"
                          ? "0 2px 8px rgba(15,23,42,0.08)"
                          : "none",
                    }}
                  >
                    Sign Up
                  </button>
                </div>

                {/* FORM */}

                <form onSubmit={handleAuth}>
                  {/* NAME */}

                  {authMode === "signup" && (
                    <div style={{ marginBottom: "14px" }}>
                      <label
                        style={{
                          display: "block",
                          marginBottom: "7px",
                          color: "#334155",
                          fontSize: "12px",
                          fontWeight: 800,
                        }}
                      >
                        Full Name
                      </label>

                      <div style={{ position: "relative" }}>
                        <User
                          size={18}
                          style={{
                            position: "absolute",
                            left: "14px",
                            top: "50%",
                            transform: "translateY(-50%)",
                            color: "#94a3b8",
                          }}
                        />

                        <input
                          type="text"
                          value={name}
                          onChange={(e) =>
                            setName(e.target.value)
                          }
                          placeholder="Enter your name"
                          style={authInputStyle}
                        />
                      </div>
                    </div>
                  )}

                  {/* EMAIL */}

                  <div style={{ marginBottom: "14px" }}>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "7px",
                        color: "#334155",
                        fontSize: "12px",
                        fontWeight: 800,
                      }}
                    >
                      Email Address
                    </label>

                    <div style={{ position: "relative" }}>
                      <Mail
                        size={18}
                        style={{
                          position: "absolute",
                          left: "14px",
                          top: "50%",
                          transform: "translateY(-50%)",
                          color: "#94a3b8",
                        }}
                      />

                      <input
                        type="email"
                        value={email}
                        onChange={(e) =>
                          setEmail(e.target.value)
                        }
                        placeholder="you@example.com"
                        style={authInputStyle}
                      />
                    </div>
                  </div>

                  {/* PASSWORD */}

                  <div style={{ marginBottom: "15px" }}>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "7px",
                        color: "#334155",
                        fontSize: "12px",
                        fontWeight: 800,
                      }}
                    >
                      Password
                    </label>

                    <div style={{ position: "relative" }}>
                      <Lock
                        size={18}
                        style={{
                          position: "absolute",
                          left: "14px",
                          top: "50%",
                          transform: "translateY(-50%)",
                          color: "#94a3b8",
                        }}
                      />

                      <input
                        type={
                          showPassword
                            ? "text"
                            : "password"
                        }
                        value={password}
                        onChange={(e) =>
                          setPassword(e.target.value)
                        }
                        placeholder="Minimum 6 characters"
                        style={{
                          ...authInputStyle,
                          paddingRight: "45px",
                        }}
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowPassword(!showPassword)
                        }
                        style={{
                          position: "absolute",
                          right: "12px",
                          top: "50%",
                          transform: "translateY(-50%)",
                          border: "none",
                          background: "transparent",
                          color: "#94a3b8",
                          cursor: "pointer",
                        }}
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* REMEMBER ME */}

                  {authMode === "login" && (
                    <label
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        marginBottom: "20px",
                        color: "#64748b",
                        fontSize: "12px",
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) =>
                          setRememberMe(e.target.checked)
                        }
                      />

                      Remember me
                    </label>
                  )}

                  {/* SUBMIT */}

                  <button
                    type="submit"
                    style={{
                      width: "100%",
                      padding: "15px",
                      border: "none",
                      borderRadius: "14px",
                      background: "#020617",
                      color: "#ffffff",
                      fontSize: "14px",
                      fontWeight: 900,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
                    }}
                  >
                    {authMode === "login"
                      ? "Login & Start Challenge"
                      : "Create Account & Start"}

                    <ArrowRight size={17} />
                  </button>
                </form>

                {/* DEMO ACCOUNT */}

                {authMode === "login" && (
                  <div
                    style={{
                      marginTop: "16px",
                      padding: "12px",
                      borderRadius: "12px",
                      background: "#f8fafc",
                      border: "1px solid #e2e8f0",
                    }}
                  >
                    <p
                      style={{
                        margin: 0,
                        color: "#64748b",
                        fontSize: "11px",
                        lineHeight: 1.6,
                      }}
                    >
                      <strong style={{ color: "#334155" }}>
                        Demo Login
                      </strong>
                      <br />
                      Email: user@abtalks.com
                      <br />
                      Password: 123456
                    </p>
                  </div>
                )}

                {/* BOTTOM TEXT */}

                <p
                  style={{
                    textAlign: "center",
                    color: "#94a3b8",
                    fontSize: "12px",
                    margin: "18px 0 0",
                  }}
                >
                  {authMode === "login"
                    ? "Don't have an account? "
                    : "Already have an account? "}

                  <button
                    type="button"
                    onClick={() =>
                      switchAuthMode(
                        authMode === "login"
                          ? "signup"
                          : "login"
                      )
                    }
                    style={{
                      border: "none",
                      background: "transparent",
                      color: "#4f46e5",
                      fontWeight: 900,
                      cursor: "pointer",
                      padding: 0,
                    }}
                  >
                    {authMode === "login"
                      ? "Sign Up"
                      : "Login"}
                  </button>
                </p>
              </div>
            </div>
          </div>

          {/* =================================================
              SETTINGS PANEL
          ================================================== */}

          {showSettings && (
            <div
              onClick={closeSettings}
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 100,
                background: "rgba(15,23,42,0.45)",
                backdropFilter: "blur(5px)",
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "flex-start",
                padding: "82px 20px 20px",
              }}
            >
              <div
                onClick={(e) => e.stopPropagation()}
                style={{
                  width: "100%",
                  maxWidth: "360px",
                  background: "#ffffff",
                  borderRadius: "22px",
                  border: "1px solid #e2e8f0",
                  boxShadow:
                    "0 25px 70px rgba(15,23,42,0.20)",
                  padding: "22px",
                }}
              >
                {/* SETTINGS HEADER */}

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "20px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <div
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "12px",
                        background: "#eef2ff",
                        color: "#4f46e5",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Settings size={19} />
                    </div>

                    <div>
                      <h3
                        style={{
                          margin: 0,
                          fontSize: "17px",
                          color: "#020617",
                          fontWeight: 900,
                        }}
                      >
                        Settings
                      </h3>

                      <p
                        style={{
                          margin: "3px 0 0",
                          color: "#94a3b8",
                          fontSize: "11px",
                        }}
                      >
                        Customize your experience
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={closeSettings}
                    style={{
                      width: "34px",
                      height: "34px",
                      borderRadius: "50%",
                      border: "none",
                      background: "#f1f5f9",
                      color: "#475569",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* REMEMBER LOGIN */}

                <div
                  style={{
                    padding: "15px",
                    borderRadius: "15px",
                    background: "#f8fafc",
                    border: "1px solid #e2e8f0",
                    marginBottom: "10px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "15px",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          color: "#020617",
                          fontSize: "13px",
                          fontWeight: 900,
                        }}
                      >
                        Remember me
                      </div>

                      <div
                        style={{
                          color: "#64748b",
                          fontSize: "11px",
                          marginTop: "4px",
                        }}
                      >
                        Keep your login preference
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setRememberMe(!rememberMe)
                      }
                      style={{
                        width: "48px",
                        height: "26px",
                        borderRadius: "999px",
                        border: "none",
                        background: rememberMe
                          ? "#4f46e5"
                          : "#cbd5e1",
                        padding: "3px",
                        cursor: "pointer",
                      }}
                    >
                      <span
                        style={{
                          display: "block",
                          width: "20px",
                          height: "20px",
                          borderRadius: "50%",
                          background: "#ffffff",
                          transform: rememberMe
                            ? "translateX(22px)"
                            : "translateX(0)",
                          transition: "0.2s",
                        }}
                      />
                    </button>
                  </div>
                </div>

                {/* INFO */}

                <div
                  style={{
                    padding: "15px",
                    borderRadius: "15px",
                    background: "#eef2ff",
                    color: "#4338ca",
                    fontSize: "12px",
                    lineHeight: 1.6,
                  }}
                >
                  <strong>ABTalks Settings</strong>
                  <br />
                  Your account preferences are stored locally
                  in your browser.
                </div>

                {/* CLOSE */}

                <button
                  type="button"
                  onClick={closeSettings}
                  style={{
                    width: "100%",
                    marginTop: "15px",
                    padding: "12px",
                    border: "none",
                    borderRadius: "12px",
                    background: "#020617",
                    color: "#ffffff",
                    fontWeight: 800,
                    cursor: "pointer",
                  }}
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// =========================================================
// AUTH INPUT STYLE
// =========================================================

const authInputStyle = {
  width: "100%",
  boxSizing: "border-box",
  padding: "14px 14px 14px 43px",
  borderRadius: "13px",
  border: "1px solid #cbd5e1",
  outline: "none",
  fontSize: "14px",
  background: "#ffffff",
  color: "#0f172a",
};

// =========================================================
// TRUST ITEM
// =========================================================

function TrustItem({ text }) {
  return (
    <div
      className="flex items-center gap-2"
      style={{
        color: "#64748b",
        fontSize: "12px",
        fontWeight: 700,
      }}
    >
      <span
        className="flex h-5 w-5 items-center justify-center rounded-full"
        style={{
          background: "#e0e7ff",
          color: "#4f46e5",
        }}
      >
        <Check size={12} strokeWidth={3} />
      </span>

      <span>{text}</span>
    </div>
  );
}

// =========================================================
// STAT
// =========================================================

function Stat({ number, label, last }) {
  return (
    <div
      className="p-5 text-center sm:p-7"
      style={{
        borderRight: last
          ? "none"
          : "1px solid #f1f5f9",
      }}
    >
      <p
        style={{
          margin: 0,
          color: "#020617",
          fontSize: "28px",
          fontWeight: 950,
        }}
      >
        {number}
      </p>

      <p
        style={{
          margin: "5px 0 0",
          color: "#94a3b8",
          fontSize: "10px",
          fontWeight: 900,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        {label}
      </p>
    </div>
  );
}

// =========================================================
// SMALL PILL
// =========================================================

function SmallPill({ icon, text }) {
  return (
    <div
      className="flex items-center gap-2 rounded-xl border px-3 py-2"
      style={{
        background: "#ffffff",
        borderColor: "#e2e8f0",
        color: "#475569",
        fontSize: "12px",
        fontWeight: 800,
      }}
    >
      <span style={{ color: "#6366f1" }}>
        {icon}
      </span>

      <span>{text}</span>
    </div>
  );
}

// =========================================================
// STEP
// =========================================================

function Step({
  number,
  icon,
  title,
  text,
}) {
  return (
    <div
      className="rounded-3xl border p-6"
      style={{
        background: "#f8fafc",
        borderColor: "#e2e8f0",
      }}
    >
      <div
        className="flex h-11 w-11 items-center justify-center rounded-xl"
        style={{
          background: "#e0e7ff",
          color: "#4f46e5",
        }}
      >
        {icon}
      </div>

      <div
        style={{
          marginTop: "12px",
          color: "#cbd5e1",
          fontSize: "12px",
          fontWeight: 900,
        }}
      >
        {number}
      </div>

      <h3
        className="mt-3"
        style={{
          marginBottom: 0,
          color: "#020617",
          fontSize: "19px",
          fontWeight: 900,
        }}
      >
        {title}
      </h3>

      <p
        className="mt-2"
        style={{
          marginBottom: 0,
          color: "#64748b",
          fontSize: "13px",
          lineHeight: 1.7,
        }}
      >
        {text}
      </p>
    </div>
  );
}

// =========================================================
// DARK FEATURE
// =========================================================

function DarkFeature({
  icon,
  title,
  text,
}) {
  return (
    <div
      className="rounded-2xl border p-4"
      style={{
        background: "rgba(255,255,255,0.06)",
        borderColor: "rgba(255,255,255,0.10)",
      }}
    >
      <div
        className="flex h-9 w-9 items-center justify-center rounded-xl"
        style={{
          background: "rgba(255,255,255,0.10)",
          color: "#ffffff",
        }}
      >
        {icon}
      </div>

      <h3
        className="mt-3"
        style={{
          marginBottom: 0,
          color: "#ffffff",
          fontSize: "14px",
          fontWeight: 800,
        }}
      >
        {title}
      </h3>

      <p
        className="mt-1"
        style={{
          marginBottom: 0,
          color: "#cbd5e1",
          fontSize: "12px",
          lineHeight: 1.6,
        }}
      >
        {text}
      </p>
    </div>
  );
}

// =========================================================
// BENEFIT
// =========================================================

function Benefit({
  icon,
  title,
  text,
}) {
  return (
    <div
      className="flex gap-4 rounded-2xl border bg-white p-5"
      style={{
        borderColor: "#e2e8f0",
        boxShadow:
          "0 5px 20px rgba(15,23,42,0.04)",
      }}
    >
      <div
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
        style={{
          background: "#eef2ff",
          color: "#4f46e5",
        }}
      >
        {icon}
      </div>

      <div>
        <h3
          style={{
            margin: 0,
            color: "#020617",
            fontSize: "14px",
            fontWeight: 900,
          }}
        >
          {title}
        </h3>

        <p
          style={{
            margin: "5px 0 0",
            color: "#64748b",
            fontSize: "12px",
            lineHeight: 1.6,
          }}
        >
          {text}
        </p>
      </div>
    </div>
  );
}

export default Landing;