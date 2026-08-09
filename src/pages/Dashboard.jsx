import {
  ArrowRight,
  Check,
  Flame,
  Trophy,
  Target,
  CalendarDays,
  X,
  Settings,
  ChevronRight,
  Home,
  Code2,
  LogOut,
  Award,
  Download,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

/* =========================================================
   CONSTANTS
========================================================= */

const TOTAL_DAYS = 60;

/* =========================================================
   GET COMPLETED DAYS
========================================================= */

function getCompletedDaysFromStorage() {
  const completed = [];

  for (let day = 1; day <= TOTAL_DAYS; day++) {
    const isCompleted =
      localStorage.getItem(`abtalksCompletedDay_${day}`) === "true";

    if (isCompleted) {
      completed.push(day);
    } else {
      // IMPORTANT:
      // Stop at the first incomplete day.
      // This prevents Day 5 from unlocking if Day 4 was not submitted.
      break;
    }
  }

  return completed.length;
}

/* =========================================================
   DASHBOARD
========================================================= */

function Dashboard() {
  const navigate = useNavigate();

  /* =====================================================
     STATES
  ===================================================== */

  const [completedDays, setCompletedDays] = useState(() =>
    getCompletedDaysFromStorage()
  );

  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem("abtalksSettings");

    return saved
      ? JSON.parse(saved)
      : {
          dailyReminders: true,
          publicProgress: true,
          streakNotifications: false,
        };
  });

  const [activePanel, setActivePanel] = useState(null);

  const [showCertificate, setShowCertificate] = useState(false);

  const [showSuccess, setShowSuccess] = useState(false);

  /* =====================================================
     LOGIN PROTECTION
  ===================================================== */

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("abtalks_logged_in");

    if (isLoggedIn !== "true") {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  /* =====================================================
     REFRESH PROGRESS
  ===================================================== */

  function refreshProgress() {
    const latest = getCompletedDaysFromStorage();

    setCompletedDays(latest);
  }

  useEffect(() => {
    function handleStorageChange(event) {
      if (
        event.key === "abtalksCompletedDays" ||
        event.key?.startsWith("abtalksCompletedDay_")
      ) {
        refreshProgress();
      }
    }

    function handleProgressUpdate() {
      refreshProgress();
    }

    function handleVisibilityChange() {
      if (document.visibilityState === "visible") {
        refreshProgress();
      }
    }

    function handleFocus() {
      refreshProgress();
    }

    window.addEventListener("storage", handleStorageChange);

    window.addEventListener(
      "abtalksProgressUpdated",
      handleProgressUpdate
    );

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    window.addEventListener("focus", handleFocus);

    return () => {
      window.removeEventListener(
        "storage",
        handleStorageChange
      );

      window.removeEventListener(
        "abtalksProgressUpdated",
        handleProgressUpdate
      );

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );

      window.removeEventListener("focus", handleFocus);
    };
  }, []);

  /* =====================================================
     SAVE COMPLETED DAYS COUNT
     
     This is only a summary value.
     Actual completion is stored as:
     
     abtalksCompletedDay_1
     abtalksCompletedDay_2
     ...
  ===================================================== */

  useEffect(() => {
    localStorage.setItem(
      "abtalksCompletedDays",
      String(completedDays)
    );
  }, [completedDays]);

  /* =====================================================
     SAVE SETTINGS
  ===================================================== */

  useEffect(() => {
    localStorage.setItem(
      "abtalksSettings",
      JSON.stringify(settings)
    );
  }, [settings]);

  /* =====================================================
     PRINT STYLES
  ===================================================== */

  useEffect(() => {
    if (
      typeof document !== "undefined" &&
      !document.getElementById("abtalks-print-styles")
    ) {
      const style = document.createElement("style");

      style.id = "abtalks-print-styles";

      style.innerHTML = `
        @page {
          size: A4 landscape;
          margin: 0;
        }

        @media print {
          body {
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
          }

          body * {
            visibility: hidden !important;
          }

          #abtalks-certificate,
          #abtalks-certificate * {
            visibility: visible !important;
          }

          #abtalks-certificate {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100vw !important;
            min-height: 100vh !important;
            margin: 0 !important;
            border-radius: 0 !important;
            box-shadow: none !important;
          }

          #certificate-actions,
          #certificate-header {
            display: none !important;
          }
        }
      `;

      document.head.appendChild(style);
    }
  }, []);

  /* =====================================================
     CALCULATED VALUES
  ===================================================== */

  const challengeCompleted =
    completedDays >= TOTAL_DAYS;

  /*
    VERY IMPORTANT:

    If 0 days are completed:
      currentDay = 1

    If Day 1 is completed:
      currentDay = 2

    If Day 2 is completed:
      currentDay = 3

    etc.
  */

  const currentDay = challengeCompleted
    ? TOTAL_DAYS
    : completedDays + 1;

  const progress = Math.round(
    (completedDays / TOTAL_DAYS) * 100
  );

  const currentStreak = completedDays;

  /* =====================================================
     RECENT BUILDS
  ===================================================== */

  const recentBuilds = [
    "JavaScript DOM Practice",
    "CSS Grid Challenge",
    "Responsive Navbar",
    "Flexbox Layout",
  ];

  /* =====================================================
     ACHIEVEMENTS
  ===================================================== */

  const achievements = [
    {
      icon: "🔥",
      title: "7 Day Streak",
      text:
        completedDays >= 7
          ? "Unlocked"
          : `${7 - completedDays} days left`,
      active: completedDays >= 7,
    },

    {
      icon: "🚀",
      title: "First Build",
      text:
        completedDays >= 1
          ? "Unlocked"
          : "Complete your first day",
      active: completedDays >= 1,
    },

    {
      icon: "⚡",
      title: "14 Day Streak",
      text:
        completedDays >= 14
          ? "Unlocked"
          : `${Math.max(
              14 - completedDays,
              0
            )} days left`,
      active: completedDays >= 14,
    },
  ];

  const unlockedAchievements =
    achievements.filter(
      (achievement) => achievement.active
    ).length;

  /* =====================================================
     PANEL FUNCTIONS
  ===================================================== */

  function openPanel(panel) {
    setActivePanel(panel);
  }

  function closePanel() {
    setActivePanel(null);
  }

  /* =====================================================
     SETTINGS
  ===================================================== */

  function updateSetting(settingName) {
    setSettings((previous) => ({
      ...previous,
      [settingName]: !previous[settingName],
    }));
  }

  function saveSettings() {
    localStorage.setItem(
      "abtalksSettings",
      JSON.stringify(settings)
    );

    setActivePanel(null);
    setShowSuccess(true);

    setTimeout(() => {
      setShowSuccess(false);
    }, 3000);
  }

  /* =====================================================
     OPEN DAY
     
     RULE:

     1. Completed day -> can view it.
     2. Current day -> can start it.
     3. Future day -> locked.
  ===================================================== */

  function openDay(day) {
    /* Completed days */
    if (day <= completedDays) {
      openPanel(`day-${day}`);
      return;
    }

    /* Only current day can be started */
    if (day === currentDay) {
      navigate(`/day/${day}`);
      return;
    }

    /* Future days are locked */
    openPanel("upcoming");
  }

  /* =====================================================
     START CURRENT TASK
  ===================================================== */

  function startCurrentTask() {
    if (challengeCompleted) {
      openCertificate();
      return;
    }

    /*
      IMPORTANT:
      Clicking this does NOT mark the day completed.

      It ONLY opens the task.
    */

    navigate(`/day/${currentDay}`);
  }

  /* =====================================================
     RESET PROGRESS
  ===================================================== */

  function resetProgress() {
    localStorage.setItem(
      "abtalksCompletedDays",
      "0"
    );

    for (
      let day = 1;
      day <= TOTAL_DAYS;
      day++
    ) {
      localStorage.removeItem(
        `abtalksCompletedDay_${day}`
      );
    }

    setCompletedDays(0);

    setActivePanel(null);

    window.dispatchEvent(
      new Event("abtalksProgressUpdated")
    );
  }

  /* =====================================================
     CERTIFICATE
  ===================================================== */

  function openCertificate() {
    if (!challengeCompleted) {
      return;
    }

    setShowCertificate(true);
  }

  /* =====================================================
     LOGOUT
  ===================================================== */

  function handleLogout() {
    localStorage.removeItem(
      "abtalks_logged_in"
    );

    navigate("/login", {
      replace: true,
    });
  }

  /* =====================================================
     RETURN
  ===================================================== */

  return (
    <div className="min-h-screen bg-slate-50">

      {/* =================================================
          HEADER
      ================================================= */}

      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-4 sm:px-6">

          {/* LOGO */}

          <Link
            to="/dashboard"
            className="flex shrink-0 items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-xs font-black text-white shadow-lg">
              AB
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-black tracking-tight text-slate-950">
                ABTalks
              </p>

              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400">
                60 Day Challenge
              </p>
            </div>
          </Link>

          {/* NAVIGATION */}

          <nav className="ml-auto flex items-center gap-1 sm:gap-2">

            {/* HOME */}

            <Link
              to="/dashboard"
              className="group flex items-center gap-2 rounded-xl bg-slate-950 px-3 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-slate-800 sm:px-4"
            >
              <Home size={16} />

              <span className="hidden sm:inline">
                Home
              </span>
            </Link>

            {/* SETTINGS */}

            <button
              type="button"
              onClick={() =>
                openPanel("settings")
              }
              className="group flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 sm:px-4"
            >
              <Settings size={16} />

              <span className="hidden sm:inline">
                Settings
              </span>
            </button>

            {/* PROFILE */}

            <button
              type="button"
              onClick={() =>
                openPanel("profile")
              }
              className="ml-1 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2 py-1.5 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50 sm:ml-2 sm:px-3"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 text-[10px] font-black text-white">
                S
              </div>

              <span className="hidden text-xs font-bold text-slate-700 md:block">
                Spoorti
              </span>
            </button>

            {/* LOGOUT */}

            <button
              type="button"
              onClick={handleLogout}
              className="group flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 px-3 py-2.5 text-xs font-bold text-red-600 transition hover:border-red-200 hover:bg-red-100 sm:px-4"
            >
              <LogOut size={16} />

              <span className="hidden sm:inline">
                Logout
              </span>
            </button>

          </nav>
        </div>
      </header>

      {/* =================================================
          MAIN
      ================================================= */}

      <main className="mx-auto max-w-6xl px-4 py-7 pb-16 sm:px-6 sm:py-10">

        {/* =================================================
            WELCOME
        ================================================= */}

        <section className="mb-7">

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

            <div>

              <div className="mb-2 flex items-center gap-2">

                <span className="h-2 w-2 rounded-full bg-emerald-500" />

                <p className="text-xs font-bold text-slate-500">
                  {challengeCompleted
                    ? "Challenge completed"
                    : `Day ${currentDay} of ${TOTAL_DAYS}`}
                </p>

              </div>

              <p className="text-sm font-semibold text-slate-500">
                Hello Spoorti, Have a nice day...! 👋
              </p>

              <h1 className="mt-1 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                {challengeCompleted
                  ? "You did it! 🎉"
                  : "Let's keep building."}
              </h1>

            </div>

            {challengeCompleted ? (
              <button
                type="button"
                onClick={openCertificate}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-xs font-black text-white shadow-lg transition hover:bg-indigo-600"
              >
                <Award size={16} />

                View Certificate

                <ArrowRight size={15} />
              </button>
            ) : (
              <button
                type="button"
                onClick={startCurrentTask}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-xs font-black text-white shadow-lg transition hover:bg-slate-800"
              >
                Start Day {currentDay}

                <ArrowRight size={15} />
              </button>
            )}

          </div>

        </section>

        {/* =================================================
            STATS
        ================================================= */}

        <section className="mb-7 grid grid-cols-2 gap-3 lg:grid-cols-4">

          <StatCard
            icon={<Flame size={18} />}
            label="Current streak"
            value={currentStreak}
            suffix="days"
            iconClass="bg-orange-50 text-orange-500"
          />

          <StatCard
            icon={<Target size={18} />}
            label="Current day"
            value={currentDay}
            suffix="/ 60"
            iconClass="bg-indigo-50 text-indigo-600"
          />

          <StatCard
            icon={<Trophy size={18} />}
            label="Achievements"
            value={unlockedAchievements}
            suffix="unlocked"
            iconClass="bg-amber-50 text-amber-600"
          />

          <StatCard
            icon={<Code2 size={18} />}
            label="Completed builds"
            value={completedDays}
            suffix="projects"
            iconClass="bg-emerald-50 text-emerald-600"
          />

        </section>

        {/* =================================================
            STREAK + TODAY
        ================================================= */}

        <section className="grid gap-5 lg:grid-cols-[1.05fr_1fr]">

          {/* STREAK */}

          <button
            type="button"
            onClick={() =>
              openPanel("streak")
            }
            className="group relative overflow-hidden rounded-[28px] bg-slate-950 p-6 text-left shadow-xl transition hover:-translate-y-1"
          >

            <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-indigo-500/20 blur-3xl" />

            <div className="relative">

              <div className="flex items-start justify-between">

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-orange-400">
                    <Flame size={22} />
                  </div>

                  <div>

                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                      Current streak
                    </p>

                    <p className="mt-1 text-3xl font-black text-white">
                      {currentStreak}

                      <span className="ml-1 text-sm font-semibold text-slate-400">
                        days
                      </span>
                    </p>

                  </div>

                </div>

                <span className="rounded-full border border-orange-400/20 bg-orange-400/10 px-3 py-1.5 text-[10px] font-black text-orange-300">
                  {challengeCompleted
                    ? "🏆 Completed"
                    : "🔥 On fire"}
                </span>

              </div>

              <div className="mt-7">

                <div className="flex items-center justify-between">

                  <span className="text-[11px] font-semibold text-slate-400">
                    Challenge progress
                  </span>

                  <span className="text-xs font-black text-white">
                    {progress}%
                  </span>

                </div>

                <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">

                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 transition-all duration-700"
                    style={{
                      width: `${progress}%`,
                    }}
                  />

                </div>

              </div>

              <div className="mt-6 flex items-center justify-between">

                <p className="text-xs text-slate-400">
                  {challengeCompleted
                    ? "You completed the entire challenge!"
                    : `${TOTAL_DAYS - completedDays} days remaining.`}
                </p>

                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white">
                  <ArrowRight size={15} />
                </div>

              </div>

            </div>

          </button>

          {/* TODAY */}

          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">

            <div className="flex items-end justify-between">

              <div>

                <p className="text-[10px] font-black uppercase tracking-[0.16em] text-indigo-600">
                  {challengeCompleted
                    ? "Challenge completed"
                    : "Today's challenge"}
                </p>

                <h2 className="mt-1 text-2xl font-black tracking-tight text-slate-950">
                  Day {currentDay}
                </h2>

              </div>

              <span className="rounded-full bg-slate-100 px-3 py-1.5 text-[10px] font-bold text-slate-500">
                {challengeCompleted
                  ? "Completed"
                  : "2–3 hours"}
              </span>

            </div>

            <button
              type="button"
              onClick={
                challengeCompleted
                  ? openCertificate
                  : startCurrentTask
              }
              className="group mt-5 block w-full rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-left transition hover:border-indigo-200 hover:bg-indigo-50/40"
            >

              <div className="flex items-start justify-between">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
                  {challengeCompleted
                    ? "🏆"
                    : "💻"}
                </div>

                <span className="rounded-full bg-indigo-100 px-3 py-1.5 text-[9px] font-black uppercase tracking-wide text-indigo-700">
                  {challengeCompleted
                    ? "Complete"
                    : "Medium"}
                </span>

              </div>

              <h3 className="mt-4 text-lg font-black text-slate-950">
                {challengeCompleted
                  ? "60-Day Challenge Completed"
                  : `Build Day ${currentDay} Project`}
              </h3>

              <p className="mt-2 text-xs leading-5 text-slate-500">
                {challengeCompleted
                  ? "Amazing work! Your certificate is now available."
                  : "Complete today's coding task and submit your GitHub and LinkedIn proof."}
              </p>

              <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4">

                <span className="text-[11px] font-semibold text-slate-500">
                  {completedDays} / {TOTAL_DAYS} completed
                </span>

                <span className="flex items-center gap-1 text-xs font-black text-slate-950">

                  {challengeCompleted
                    ? "Generate certificate"
                    : "Start task"}

                  <ArrowRight size={14} />

                </span>

              </div>

            </button>

          </div>

        </section>

        {/* =================================================
            JOURNEY
        ================================================= */}

        <section className="mt-8">

          <div className="flex items-end justify-between">

            <div>

              <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">
                Challenge progress
              </p>

              <h2 className="mt-1 text-xl font-black text-slate-950">
                Your journey
              </h2>

            </div>

            <button
              type="button"
              onClick={() =>
                openPanel("calendar")
              }
              className="flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-bold text-indigo-600 transition hover:bg-indigo-50"
            >
              View calendar

              <ChevronRight size={14} />

            </button>

          </div>

          <div className="mt-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">

            <div className="mb-4 flex items-center justify-between">

              <div>

                <p className="text-2xl font-black text-slate-950">
                  {completedDays}

                  <span className="text-sm font-bold text-slate-400">
                    {" "}
                    / {TOTAL_DAYS}
                  </span>
                </p>

                <p className="text-[10px] font-bold text-slate-400">
                  days completed
                </p>

              </div>

              <div className="text-right">

                <p className="text-sm font-black text-indigo-600">
                  {progress}%
                </p>

                <p className="text-[10px] font-bold text-slate-400">
                  overall progress
                </p>

              </div>

            </div>

            <div className="grid grid-cols-6 gap-2 sm:grid-cols-10 md:grid-cols-12">

              {Array.from({
                length: TOTAL_DAYS,
              }).map((_, index) => {

                const day = index + 1;

                const isCompleted =
                  day <= completedDays;

                const isCurrent =
                  day === currentDay &&
                  !challengeCompleted;

                const isLocked =
                  day > currentDay;

                return (
                  <button
                    type="button"
                    key={day}
                    onClick={() =>
                      openDay(day)
                    }
                    className={`relative flex aspect-square items-center justify-center rounded-xl text-[10px] font-black transition ${
                      isCompleted
                        ? "bg-slate-950 text-white shadow-sm hover:-translate-y-0.5 hover:bg-indigo-600"
                        : isCurrent
                        ? "border-2 border-indigo-500 bg-indigo-50 text-indigo-700 hover:-translate-y-0.5"
                        : "cursor-not-allowed border border-slate-200 bg-slate-50 text-slate-300"
                    }`}
                  >

                    {day}

                    {isCompleted && (
                      <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    )}

                    {isCurrent && (
                      <span className="absolute bottom-1 h-1 w-1 rounded-full bg-indigo-600" />
                    )}

                    {isLocked && (
                      <span className="absolute bottom-1 right-1 text-[7px]">
                        🔒
                      </span>
                    )}

                  </button>
                );
              })}

            </div>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-100 pt-4">

              <Legend
                className="bg-slate-950"
                label="Completed"
              />

              <Legend
                className="border-2 border-indigo-500 bg-indigo-50"
                label="Current"
              />

              <Legend
                className="border border-slate-200 bg-slate-50"
                label="Locked"
              />

            </div>

          </div>

        </section>

        {/* =================================================
            ACHIEVEMENTS
        ================================================= */}

        <section className="mt-8">

          <div className="flex items-end justify-between">

            <div>

              <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">
                Achievements
              </p>

              <h2 className="mt-1 text-xl font-black text-slate-950">
                Milestones
              </h2>

            </div>

            <button
              type="button"
              onClick={() =>
                openPanel("rewards")
              }
              className="flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-bold text-slate-600 transition hover:bg-slate-100"
            >
              View all

              <ChevronRight size={14} />

            </button>

          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">

            {achievements.map(
              (achievement) => (
                <button
                  type="button"
                  key={achievement.title}
                  onClick={() =>
                    openPanel(
                      achievement.active
                        ? "unlocked"
                        : "locked"
                    )
                  }
                  className="text-left"
                >

                  <Achievement
                    icon={achievement.icon}
                    title={achievement.title}
                    text={achievement.text}
                    active={achievement.active}
                  />

                </button>
              )
            )}

          </div>

        </section>

        {/* =================================================
            RECENT BUILDS
        ================================================= */}

        <section className="mt-8">

          <div className="flex items-end justify-between">

            <div>

              <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">
                Recent activity
              </p>

              <h2 className="mt-1 text-xl font-black text-slate-950">
                Your builds
              </h2>

            </div>

            <button
              type="button"
              onClick={() =>
                openPanel("calendar")
              }
              className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100"
            >
              <CalendarDays size={19} />
            </button>

          </div>

          <div className="mt-4 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

            {completedDays === 0 ? (
              <div className="p-6 text-center">

                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-xl">
                  💻
                </div>

                <p className="mt-3 text-sm font-black text-slate-950">
                  No completed builds yet
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Start Day 1 to begin your journey.
                </p>

              </div>
            ) : (
              recentBuilds
                .slice(
                  0,
                  Math.min(
                    completedDays,
                    recentBuilds.length
                  )
                )
                .map(
                  (title, index) => (
                    <button
                      type="button"
                      key={title}
                      onClick={() =>
                        openPanel(
                          `build-${index}`
                        )
                      }
                      className={`flex w-full items-center gap-3 p-4 text-left transition hover:bg-slate-50 ${
                        index !==
                        Math.min(
                          completedDays,
                          recentBuilds.length
                        ) -
                          1
                          ? "border-b border-slate-100"
                          : ""
                      }`}
                    >

                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                        <Check size={14} />
                      </div>

                      <div className="min-w-0 flex-1">

                        <p className="text-[10px] font-black uppercase text-slate-400">
                          Day{" "}
                          {Math.max(
                            completedDays -
                              index,
                            1
                          )}
                        </p>

                        <p className="truncate text-sm font-bold text-slate-800">
                          {title}
                        </p>

                      </div>

                      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[9px] font-black text-emerald-600">
                        Done
                      </span>

                      <ChevronRight
                        size={15}
                        className="text-slate-300"
                      />

                    </button>
                  )
                )
            )}

          </div>

        </section>

        {/* =================================================
            DEVELOPMENT TESTING
        ================================================= */}

        <section className="mt-8">

          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">

            <p className="text-xs font-black text-amber-800">
              Development testing
            </p>

            <p className="mt-1 text-xs leading-5 text-amber-700">
              This button is only for testing the
              60-day completion flow.
            </p>

            <button
              type="button"
              onClick={resetProgress}
              className="mt-3 rounded-xl bg-amber-600 px-4 py-2 text-xs font-black text-white transition hover:bg-amber-700"
            >
              Reset Challenge Progress
            </button>

          </div>

        </section>

      </main>

      {/* =================================================
          SUCCESS TOAST
      ================================================= */}

      {showSuccess && (
        <div className="fixed bottom-5 left-1/2 z-[100] w-[calc(100%-32px)] max-w-sm -translate-x-1/2">

          <div className="flex items-center gap-3 rounded-2xl bg-slate-950 px-5 py-4 text-white shadow-2xl">

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500">
              <Check size={18} />
            </div>

            <div>

              <p className="text-sm font-black">
                Settings updated!
              </p>

              <p className="mt-0.5 text-xs text-slate-400">
                Your preferences have been saved.
              </p>

            </div>

          </div>

        </div>
      )}

      {/* =================================================
          NORMAL MODAL
      ================================================= */}

      {activePanel && (
        <div
          className="fixed inset-0 z-[90] flex items-end justify-center bg-slate-950/50 p-0 backdrop-blur-sm sm:items-center sm:p-5"
          onMouseDown={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              closePanel();
            }
          }}
        >

          <div className="w-full max-w-lg rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl">

            <InteractivePanel
              panel={activePanel}
              onClose={closePanel}
              settings={settings}
              updateSetting={updateSetting}
              saveSettings={saveSettings}
              completedDays={completedDays}
              currentDay={currentDay}
              totalDays={TOTAL_DAYS}
              progress={progress}
              openDay={openDay}
            />

          </div>

        </div>
      )}

      {/* =================================================
          CERTIFICATE MODAL
      ================================================= */}

      {showCertificate && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/70 p-3 backdrop-blur-sm sm:p-6">

          <Certificate
            onClose={() =>
              setShowCertificate(false)
            }
          />

        </div>
      )}

    </div>
  );
}

/* =========================================================
   STAT CARD
========================================================= */

function StatCard({
  icon,
  label,
  value,
  suffix,
  iconClass,
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">

      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconClass}`}
      >
        {icon}
      </div>

      <div className="min-w-0">

        <p className="truncate text-[9px] font-black uppercase tracking-wide text-slate-400">
          {label}
        </p>

        <p className="mt-0.5 text-lg font-black text-slate-950">

          {value}

          <span className="ml-1 text-[10px] font-bold text-slate-400">
            {suffix}
          </span>

        </p>

      </div>

    </div>
  );
}

/* =========================================================
   LEGEND
========================================================= */

function Legend({
  className,
  label,
}) {
  return (
    <div className="flex items-center gap-2">

      <span
        className={`h-3 w-3 rounded-md ${className}`}
      />

      <span className="text-[10px] font-bold text-slate-500">
        {label}
      </span>

    </div>
  );
}

/* =========================================================
   INTERACTIVE PANEL
========================================================= */

function InteractivePanel({
  panel,
  onClose,
  settings,
  updateSetting,
  saveSettings,
  completedDays,
  currentDay,
  totalDays,
  progress,
  openDay,
}) {
  let title = "ABTalks";

  let icon = <Code2 size={20} />;

  let content = null;

  /* =====================================================
     PROFILE
  ===================================================== */

  if (panel === "profile") {
    title = "Your Profile";

    icon = <Award size={20} />;

    content = (
      <>
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-2xl font-black text-white shadow-lg">
          S
        </div>

        <h3 className="mt-4 text-center text-xl font-black text-slate-950">
          Spoorti
        </h3>

        <p className="text-center text-sm text-slate-500">
          Frontend Development
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3">

          <InfoBox
            number={completedDays}
            label="Day Streak"
          />

          <InfoBox
            number={`${progress}%`}
            label="Completed"
          />

        </div>

        <div className="mt-5 rounded-2xl bg-slate-50 p-4">

          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
            Current track
          </p>

          <p className="mt-1 text-sm font-black text-slate-950">
            Frontend Development
          </p>

        </div>
      </>
    );
  }

  /* =====================================================
     REWARDS
  ===================================================== */

  else if (panel === "rewards") {
    title = "Rewards";

    icon = <Trophy size={20} />;

    content = (
      <>
        <div className="rounded-2xl bg-gradient-to-br from-indigo-50 to-violet-50 p-5 text-center">

          <div className="text-4xl">
            🏆
          </div>

          <h3 className="mt-3 font-black text-slate-950">
            {completedDays >= totalDays
              ? "Challenge completed!"
              : "Achievements available"}
          </h3>

          <p className="mt-1 text-sm text-slate-600">
            Keep building to unlock more.
          </p>

        </div>

        <div className="mt-4 space-y-3">

          <RewardRow
            icon="🔥"
            title="7 Day Streak"
            unlocked={completedDays >= 7}
          />

          <RewardRow
            icon="🚀"
            title="First Build"
            unlocked={completedDays >= 1}
          />

          <RewardRow
            icon="⚡"
            title="14 Day Streak"
            unlocked={completedDays >= 14}
          />

          <RewardRow
            icon="🏆"
            title="60 Day Champion"
            unlocked={completedDays >= 60}
          />

        </div>
      </>
    );
  }

  /* =====================================================
     CALENDAR
  ===================================================== */

  else if (panel === "calendar") {
    title = "Challenge Calendar";

    icon = <CalendarDays size={20} />;

    content = (
      <>
        <div className="rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 p-5 text-white shadow-lg">

          <p className="text-[10px] font-black uppercase tracking-[0.18em] text-indigo-100">
            60 Day Challenge
          </p>

          <h3 className="mt-1 text-2xl font-black">
            Your Journey
          </h3>

          <div className="mt-5 flex items-end justify-between">

            <div>

              <p className="text-3xl font-black">
                {completedDays}

                <span className="ml-1 text-sm font-bold text-indigo-100">
                  / 60 days
                </span>
              </p>

              <p className="mt-1 text-xs text-indigo-100">
                {completedDays >= 60
                  ? "Challenge completed 🏆"
                  : "Keep your streak alive 🔥"}
              </p>

            </div>

            <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-black">
              {progress}%
            </span>

          </div>

          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/20">

            <div
              className="h-full rounded-full bg-white transition-all duration-700"
              style={{
                width: `${progress}%`,
              }}
            />

          </div>

        </div>

        <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-4">

          <p className="text-[10px] font-black uppercase tracking-widest text-indigo-600">
            Challenge progress
          </p>

          <h3 className="mt-1 text-lg font-black text-slate-950">
            60 Days
          </h3>

          <div className="mt-5 grid grid-cols-7 gap-2">

            {[
              "S",
              "M",
              "T",
              "W",
              "T",
              "F",
              "S",
            ].map((day, index) => (
              <div
                key={index}
                className="flex h-7 items-center justify-center text-[9px] font-black text-slate-400"
              >
                {day}
              </div>
            ))}

          </div>

          <div className="mt-1 grid grid-cols-7 gap-2">

            {Array.from({
              length: totalDays,
            }).map((_, index) => {

              const day = index + 1;

              const completed =
                day <= completedDays;

              const current =
                day === currentDay &&
                completedDays < totalDays;

              const locked =
                day > currentDay;

              return (
                <button
                  type="button"
                  key={day}
                  onClick={() => {
                    if (
                      completed ||
                      current
                    ) {
                      openDay(day);
                    }
                  }}
                  disabled={locked}
                  className={`relative flex aspect-square items-center justify-center rounded-xl text-[10px] font-black transition ${
                    completed
                      ? "bg-slate-950 text-white hover:bg-indigo-600"
                      : current
                      ? "border-2 border-indigo-500 bg-indigo-50 text-indigo-700"
                      : "cursor-not-allowed border border-slate-100 bg-slate-50 text-slate-300"
                  }`}
                >
                  {day}

                  {completed && (
                    <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  )}

                  {locked && (
                    <span className="absolute bottom-1 right-1 text-[7px]">
                      🔒
                    </span>
                  )}

                </button>
              );
            })}

          </div>

        </div>
      </>
    );
  }

  /* =====================================================
     STREAK
  ===================================================== */

  else if (panel === "streak") {
    title = "Your Streak";

    icon = <Flame size={20} />;

    content = (
      <>
        <div className="rounded-3xl bg-slate-950 p-7 text-center text-white">

          <div className="text-5xl">
            🔥
          </div>

          <p className="mt-3 text-4xl font-black">
            {completedDays}
          </p>

          <p className="text-sm text-slate-400">
            consecutive days
          </p>

        </div>

        <p className="mt-5 text-sm leading-6 text-slate-600">

          {completedDays >= 60
            ? "Amazing! You completed all 60 days of the challenge."
            : completedDays >= 14
            ? "You've passed the 14-day milestone. Keep your momentum going!"
            : `You're ${
                14 - completedDays
              } days away from your 14 Day Streak achievement.`}

        </p>
      </>
    );
  }

  /* =====================================================
     SETTINGS
  ===================================================== */

  else if (panel === "settings") {
    title = "Settings";

    icon = <Settings size={20} />;

    content = (
      <div className="space-y-3">

        <SettingRow
          title="Daily reminders"
          text="Get reminded about today's challenge."
          enabled={settings.dailyReminders}
          onToggle={() =>
            updateSetting(
              "dailyReminders"
            )
          }
        />

        <SettingRow
          title="Public progress"
          text="Show your challenge progress publicly."
          enabled={settings.publicProgress}
          onToggle={() =>
            updateSetting(
              "publicProgress"
            )
          }
        />

        <SettingRow
          title="Streak notifications"
          text="Receive streak milestone updates."
          enabled={settings.streakNotifications}
          onToggle={() =>
            updateSetting(
              "streakNotifications"
            )
          }
        />

      </div>
    );
  }

  /* =====================================================
     UPCOMING
  ===================================================== */

  else if (panel === "upcoming") {
    title = "Upcoming Day";

    icon = <Target size={20} />;

    content = (
      <div className="text-center">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-slate-100 text-4xl">
          🔒
        </div>

        <h3 className="mt-4 text-xl font-black text-slate-950">
          This day isn't unlocked yet.
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-600">
          Complete and submit Day{" "}
          {currentDay - 1 > 0
            ? currentDay - 1
            : 1}{" "}
          before continuing.
        </p>

        <div className="mt-5 rounded-2xl bg-indigo-50 p-4">

          <p className="text-xs font-black text-indigo-700">
            Your next available task
          </p>

          <p className="mt-1 text-lg font-black text-slate-950">
            Day {currentDay}
          </p>

        </div>

      </div>
    );
  }

  /* =====================================================
     UNLOCKED
  ===================================================== */

  else if (panel === "unlocked") {
    title = "Achievement Unlocked";

    icon = <Trophy size={20} />;

    content = (
      <div className="text-center">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-50 text-4xl">
          🏆
        </div>

        <h3 className="mt-4 text-xl font-black text-slate-950">
          Congratulations!
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-600">
          You've unlocked this achievement
          through consistent work.
        </p>

      </div>
    );
  }

  /* =====================================================
     LOCKED ACHIEVEMENT
  ===================================================== */

  else if (panel === "locked") {
    title = "Achievement Locked";

    icon = <Target size={20} />;

    const remaining = Math.max(
      14 - completedDays,
      0
    );

    content = (
      <div className="text-center">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-slate-100 text-4xl">
          🔒
        </div>

        <h3 className="mt-4 text-xl font-black text-slate-950">
          Keep going!
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-600">
          {remaining > 0
            ? `Complete ${remaining} more days to unlock the 14 Day Streak badge.`
            : "Keep building to unlock your next achievement."}
        </p>

      </div>
    );
  }

  /* =====================================================
     BUILD
  ===================================================== */

  else if (panel.startsWith("build-")) {
    const buildIndex = Number(
      panel.split("-")[1]
    );

    title = "Completed Build";

    icon = <Check size={20} />;

    content = (
      <div className="text-center">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <Check size={30} />
        </div>

        <h3 className="mt-4 text-xl font-black text-slate-950">
          {recentBuildName(buildIndex)}
        </h3>

        <p className="mt-2 text-sm text-slate-600">
          This build was completed successfully.
        </p>

      </div>
    );
  }

  /* =====================================================
     COMPLETED DAY
  ===================================================== */

  else if (panel.startsWith("day-")) {
    const day = panel.split("-")[1];

    title = `Day ${day}`;

    icon = <Check size={20} />;

    content = (
      <div className="text-center">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <Check size={30} />
        </div>

        <h3 className="mt-4 text-xl font-black text-slate-950">
          Day {day} Completed
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-600">
          This challenge has already been completed successfully.
        </p>

      </div>
    );
  }

  /* =====================================================
     RETURN PANEL
  ===================================================== */

  return (
    <>

      <div className="flex items-center justify-between gap-3">

        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-950">
            {icon}
          </div>

          <h2 className="text-lg font-black text-slate-950">
            {title}
          </h2>

        </div>

        <button
          type="button"
          onClick={onClose}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200"
        >
          <X size={18} />
        </button>

      </div>

      <div className="mt-6 max-h-[70vh] overflow-y-auto">
        {content}
      </div>

      <button
        type="button"
        onClick={
          panel === "settings"
            ? saveSettings
            : onClose
        }
        className="mt-6 w-full rounded-2xl bg-slate-950 px-5 py-4 text-sm font-bold text-white transition hover:bg-slate-800"
      >
        {panel === "settings"
          ? "Save & Done"
          : "Done"}
      </button>

    </>
  );
}

/* =========================================================
   INFO BOX
========================================================= */

function InfoBox({
  number,
  label,
}) {
  return (
    <div className="rounded-2xl bg-slate-50 p-4 text-center">

      <p className="text-2xl font-black text-slate-950">
        {number}
      </p>

      <p className="mt-1 text-[10px] font-bold uppercase tracking-wide text-slate-500">
        {label}
      </p>

    </div>
  );
}

/* =========================================================
   REWARD ROW
========================================================= */

function RewardRow({
  icon,
  title,
  unlocked,
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3">

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-xl">
        {icon}
      </div>

      <div className="flex-1">

        <p className="text-sm font-bold text-slate-950">
          {title}
        </p>

        <p className="text-xs text-slate-500">
          {unlocked
            ? "Unlocked"
            : "Keep going"}
        </p>

      </div>

      {unlocked && (
        <Check
          size={18}
          className="text-emerald-500"
        />
      )}

    </div>
  );
}

/* =========================================================
   SETTING ROW
========================================================= */

function SettingRow({
  title,
  text,
  enabled,
  onToggle,
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="flex w-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:bg-slate-50"
    >

      <div className="min-w-0 flex-1">

        <p className="text-sm font-bold text-slate-950">
          {title}
        </p>

        <p className="mt-1 text-xs leading-5 text-slate-500">
          {text}
        </p>

        <p
          className={`mt-2 text-[10px] font-black uppercase tracking-wider ${
            enabled
              ? "text-emerald-600"
              : "text-slate-400"
          }`}
        >
          {enabled
            ? "Enabled"
            : "Disabled"}
        </p>

      </div>

      <div
        className={`relative h-7 w-12 shrink-0 rounded-full transition ${
          enabled
            ? "bg-indigo-600"
            : "bg-slate-300"
        }`}
      >

        <div
          className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow-md transition-transform ${
            enabled
              ? "translate-x-6"
              : "translate-x-1"
          }`}
        />

      </div>

    </button>
  );
}

/* =========================================================
   ACHIEVEMENT
========================================================= */

function Achievement({
  icon,
  title,
  text,
  active,
}) {
  return (
    <div
      className={`rounded-3xl border p-5 transition hover:-translate-y-1 ${
        active
          ? "border-slate-200 bg-white shadow-sm hover:shadow-md"
          : "border-slate-200 bg-slate-100/70"
      }`}
    >

      <div className="flex items-start justify-between">

        <div className="text-3xl">
          {icon}
        </div>

        {active && (
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-950 text-white">
            <Check size={12} />
          </div>
        )}

      </div>

      <p className="mt-5 text-sm font-black text-slate-950">
        {title}
      </p>

      <p className="mt-1 text-[10px] font-bold text-slate-500">
        {text}
      </p>

    </div>
  );
}

/* =========================================================
   BUILD NAME
========================================================= */

function recentBuildName(index) {
  const builds = [
    "JavaScript DOM Practice",
    "CSS Grid Challenge",
    "Responsive Navbar",
    "Flexbox Layout",
  ];

  return (
    builds[index] ||
    "Completed Build"
  );
}

/* =========================================================
   CERTIFICATE
========================================================= */

function Certificate({
  onClose,
}) {
  function printCertificate() {
    window.print();
  }

  return (
    <div className="w-full max-w-5xl">

      {/* TOOLBAR */}

      <div
        id="certificate-header"
        className="mb-3 flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-lg sm:px-5"
      >

        <div>

          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-indigo-600">
            ABTalks
          </p>

          <h2 className="text-base font-black text-slate-950 sm:text-lg">
            Certificate of Achievement
          </h2>

        </div>

        <button
          type="button"
          onClick={onClose}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200"
        >
          <X size={18} />
        </button>

      </div>

      {/* CERTIFICATE */}

      <div
        id="abtalks-certificate"
        className="relative aspect-[1.414/1] w-full overflow-hidden bg-white shadow-2xl"
      >

        {/* BORDER */}

        <div className="absolute inset-2 border-[5px] border-slate-700 sm:inset-3 sm:border-[7px]" />

        <div className="absolute inset-4 border-2 border-slate-300 sm:inset-6" />

        {/* DECORATIONS */}

        <div className="absolute left-0 top-0 h-24 w-52 -translate-x-16 -translate-y-8 rotate-45 bg-sky-800 sm:h-36 sm:w-72" />

        <div className="absolute left-0 top-0 h-16 w-40 -translate-x-14 -translate-y-5 rotate-45 bg-sky-600 sm:h-24 sm:w-56" />

        <div className="absolute right-20 top-0 h-16 w-10 rotate-[20deg] bg-amber-400 sm:right-28 sm:h-24 sm:w-14" />

        <div className="absolute right-5 top-0 h-28 w-10 rotate-[20deg] bg-sky-900 sm:right-8 sm:h-40 sm:w-14" />

        <div className="absolute bottom-0 right-0 h-24 w-56 translate-x-14 translate-y-8 rotate-45 bg-sky-800 sm:h-36 sm:w-72" />

        <div className="absolute bottom-0 right-0 h-14 w-44 translate-x-12 translate-y-4 rotate-45 bg-amber-400 sm:h-24 sm:w-56" />

        <div className="absolute bottom-0 right-0 h-10 w-40 translate-x-14 translate-y-1 rotate-45 bg-sky-600 sm:h-16 sm:w-52" />

        {/* MAIN */}

        <div className="absolute inset-0 flex flex-col items-center justify-center px-10 text-center sm:px-20">

          {/* BRAND */}

          <div className="mb-2 flex items-center gap-2 sm:mb-3">

            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-900 text-[8px] font-black text-white sm:h-10 sm:w-10 sm:text-[10px]">
              AB
            </div>

            <p className="text-[9px] font-black uppercase tracking-[0.25em] text-sky-900 sm:text-xs">
              ABTalks
            </p>

          </div>

          {/* TITLE */}

          <p className="font-serif text-2xl tracking-[0.12em] text-slate-800 sm:text-5xl">
            CERTIFICATE
          </p>

          <p className="mt-1 font-serif text-xs tracking-[0.3em] text-slate-600 sm:text-lg">
            OF ACHIEVEMENT
          </p>

          {/* DECORATION */}

          <div className="my-3 flex items-center gap-2 sm:my-5">

            <span className="h-2 w-2 rotate-45 bg-sky-800 sm:h-3 sm:w-3" />

            <span className="h-2 w-2 rotate-45 bg-amber-400 sm:h-3 sm:w-3" />

            <span className="h-2 w-2 rotate-45 bg-sky-800 sm:h-3 sm:w-3" />

          </div>

          {/* PRESENTED */}

          <p className="text-[7px] text-slate-500 sm:text-xs">
            This certificate is proudly presented to
          </p>

          {/* NAME */}

          <h1 className="mt-1 font-serif text-2xl italic text-slate-900 sm:mt-2 sm:text-5xl">
            Spoorti
          </h1>

          <div className="mt-1 h-px w-40 bg-slate-400 sm:w-64" />

          {/* DESCRIPTION */}

          <p className="mt-3 max-w-2xl text-[7px] leading-3 text-slate-600 sm:mt-5 sm:text-xs sm:leading-5">

            For successfully completing the{" "}

            <span className="font-bold text-slate-800">
              ABTalks 60-Day Coding Challenge
            </span>{" "}

            with dedication, consistency,
            problem-solving ability, and
            commitment to continuous learning.

          </p>

          {/* STATS */}

          <div className="mt-3 flex gap-3 sm:mt-5 sm:gap-8">

            <div>
              <p className="text-sm font-black text-sky-900 sm:text-2xl">
                60
              </p>

              <p className="text-[6px] font-bold uppercase tracking-widest text-slate-400 sm:text-[8px]">
                Days
              </p>
            </div>

            <div>
              <p className="text-sm font-black text-sky-900 sm:text-2xl">
                60
              </p>

              <p className="text-[6px] font-bold uppercase tracking-widest text-slate-400 sm:text-[8px]">
                Builds
              </p>
            </div>

            <div>
              <p className="text-sm font-black text-emerald-600 sm:text-2xl">
                100%
              </p>

              <p className="text-[6px] font-bold uppercase tracking-widest text-slate-400 sm:text-[8px]">
                Complete
              </p>
            </div>

          </div>

          {/* BOTTOM */}

          <div className="mt-4 flex w-full max-w-2xl items-end justify-between sm:mt-7">

            <div className="w-24 sm:w-40">

              <div className="h-px bg-slate-500" />

              <p className="mt-1 text-[6px] font-bold uppercase tracking-wider text-slate-500 sm:text-[8px]">
                ABTalks
              </p>

            </div>

            <div className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-sky-800 bg-white shadow-md sm:h-20 sm:w-20 sm:border-4">

              <div className="absolute inset-1 rounded-full border border-amber-400 sm:inset-2" />

              <div className="text-center">

                <p className="text-[5px] font-black text-sky-900 sm:text-[8px]">
                  TOP
                </p>

                <p className="text-[6px] font-black text-sky-900 sm:text-[10px]">
                  ACHIEVER
                </p>

                <p className="text-[5px] text-amber-500 sm:text-[7px]">
                  ★ ★ ★
                </p>

              </div>

            </div>

            <div className="w-24 text-right sm:w-40">

              <p className="text-[6px] font-bold uppercase tracking-wider text-slate-400 sm:text-[8px]">
                Completion
              </p>

              <div className="mt-1 h-px bg-slate-500" />

              <p className="mt-1 text-[7px] font-black text-slate-700 sm:text-[9px]">
                60 / 60 Days
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* ACTION BUTTONS */}

      <div
        id="certificate-actions"
        className="mt-3 flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-lg sm:flex-row sm:justify-end"
      >

        <button
          type="button"
          onClick={onClose}
          className="rounded-xl border border-slate-200 px-5 py-3 text-xs font-black text-slate-600 transition hover:bg-slate-50"
        >
          Close
        </button>

        <button
          type="button"
          onClick={printCertificate}
          className="flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-xs font-black text-white transition hover:bg-indigo-600"
        >
          <Download size={15} />

          Download Certificate
        </button>

      </div>

    </div>
  );
}

/* =========================================================
   EXPORT
========================================================= */

export default Dashboard;