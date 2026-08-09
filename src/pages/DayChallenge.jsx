import {
  ArrowLeft,
  Check,
  Clock,
  ChevronRight,
  Rocket,
  Award,
} from "lucide-react";

import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";

/* =========================================================
   CHALLENGE DATA
========================================================= */

const challenges = {
  1: {
    topic: "HTML Basics",
    description: "Build a simple personal profile page using HTML.",
    time: "45 min",
    difficulty: "Easy",
  },

  2: {
    topic: "CSS Fundamentals",
    description: "Create a styled profile card using CSS.",
    time: "45 min",
    difficulty: "Easy",
  },

  3: {
    topic: "Flexbox Layout",
    description: "Build a responsive layout using Flexbox.",
    time: "60 min",
    difficulty: "Easy",
  },

  4: {
    topic: "CSS Grid Challenge",
    description: "Create a responsive grid-based webpage.",
    time: "60 min",
    difficulty: "Easy",
  },

  5: {
    topic: "JavaScript Basics",
    description: "Build a small interactive JavaScript feature.",
    time: "60 min",
    difficulty: "Easy",
  },

  6: {
    topic: "DOM Manipulation",
    description:
      "Practice selecting and modifying HTML elements.",
    time: "60 min",
    difficulty: "Easy",
  },

  7: {
    topic: "JavaScript Events",
    description:
      "Create an interactive webpage using JavaScript events.",
    time: "60 min",
    difficulty: "Easy",
  },

  8: {
    topic: "Responsive Design",
    description:
      "Build a mobile-first responsive webpage.",
    time: "75 min",
    difficulty: "Medium",
  },

  9: {
    topic: "API Integration",
    description:
      "Fetch and display data from an API.",
    time: "90 min",
    difficulty: "Medium",
  },

  10: {
    topic: "Git & GitHub",
    description:
      "Create a repository and push your project.",
    time: "45 min",
    difficulty: "Easy",
  },

  11: {
    topic: "Portfolio Section",
    description:
      "Build a portfolio section for your website.",
    time: "60 min",
    difficulty: "Medium",
  },

  12: {
    topic: "Build a Responsive Landing Page",
    description:
      "Create a mobile-first landing page using HTML, CSS and JavaScript with a clean responsive layout.",
    time: "90 min",
    difficulty: "Medium",
  },

  13: {
    topic: "JavaScript To-Do App",
    description:
      "Build a functional to-do application using JavaScript.",
    time: "90 min",
    difficulty: "Medium",
  },

  14: {
    topic: "API Project",
    description:
      "Build a small project using a public API.",
    time: "90 min",
    difficulty: "Medium",
  },

  15: {
    topic: "Responsive Portfolio",
    description:
      "Create a responsive portfolio website.",
    time: "120 min",
    difficulty: "Medium",
  },

  16: {
    topic: "React Components",
    description:
      "Create reusable React components.",
    time: "75 min",
    difficulty: "Medium",
  },

  17: {
    topic: "React State",
    description:
      "Build an application using React state.",
    time: "75 min",
    difficulty: "Medium",
  },

  18: {
    topic: "React Events",
    description:
      "Create an interactive React application.",
    time: "75 min",
    difficulty: "Medium",
  },

  19: {
    topic: "React Forms",
    description:
      "Build and validate a React form.",
    time: "90 min",
    difficulty: "Medium",
  },

  20: {
    topic: "React Mini Project",
    description:
      "Build a small React application.",
    time: "120 min",
    difficulty: "Medium",
  },

  21: {
    topic: "React Hooks",
    description:
      "Practice using useState and useEffect in a React project.",
    time: "90 min",
    difficulty: "Medium",
  },

  22: {
    topic: "React API App",
    description:
      "Build a React application that fetches data from an API.",
    time: "120 min",
    difficulty: "Medium",
  },

  23: {
    topic: "React Router",
    description:
      "Create multiple pages using React Router.",
    time: "90 min",
    difficulty: "Medium",
  },

  24: {
    topic: "React Dashboard",
    description:
      "Build a responsive dashboard using React components.",
    time: "120 min",
    difficulty: "Hard",
  },

  25: {
    topic: "UI Component Design",
    description:
      "Create reusable and responsive UI components.",
    time: "90 min",
    difficulty: "Medium",
  },

  26: {
    topic: "Form Validation",
    description:
      "Build a form with client-side validation.",
    time: "75 min",
    difficulty: "Medium",
  },

  27: {
    topic: "Local Storage",
    description:
      "Build an application that stores user data using localStorage.",
    time: "75 min",
    difficulty: "Medium",
  },

  28: {
    topic: "Dark Mode",
    description:
      "Add a dark mode feature to a web application.",
    time: "60 min",
    difficulty: "Easy",
  },

  29: {
    topic: "Search Feature",
    description:
      "Build a search and filtering feature.",
    time: "75 min",
    difficulty: "Medium",
  },

  30: {
    topic: "Pagination",
    description:
      "Create pagination for a list of data.",
    time: "75 min",
    difficulty: "Medium",
  },

  31: {
    topic: "Node.js Basics",
    description:
      "Create a basic Node.js application.",
    time: "75 min",
    difficulty: "Medium",
  },

  32: {
    topic: "Express.js",
    description:
      "Create a simple Express.js server.",
    time: "75 min",
    difficulty: "Medium",
  },

  33: {
    topic: "REST API",
    description:
      "Build a REST API using Node.js and Express.",
    time: "120 min",
    difficulty: "Hard",
  },

  34: {
    topic: "MongoDB Basics",
    description:
      "Create and manage data using MongoDB.",
    time: "90 min",
    difficulty: "Medium",
  },

  35: {
    topic: "Mongoose",
    description:
      "Create MongoDB schemas using Mongoose.",
    time: "90 min",
    difficulty: "Medium",
  },

  36: {
    topic: "Authentication",
    description:
      "Build a basic user authentication system.",
    time: "120 min",
    difficulty: "Hard",
  },

  37: {
    topic: "JWT Authentication",
    description:
      "Implement JWT-based authentication.",
    time: "120 min",
    difficulty: "Hard",
  },

  38: {
    topic: "CRUD Application",
    description:
      "Build a complete CRUD application.",
    time: "150 min",
    difficulty: "Hard",
  },

  39: {
    topic: "File Upload",
    description:
      "Build a file upload feature using Node.js.",
    time: "90 min",
    difficulty: "Hard",
  },

  40: {
    topic: "Full Stack Project",
    description:
      "Connect a React frontend with a Node.js backend.",
    time: "180 min",
    difficulty: "Hard",
  },

  41: {
    topic: "Website Performance",
    description:
      "Improve the performance of a web application.",
    time: "90 min",
    difficulty: "Medium",
  },

  42: {
    topic: "Accessibility",
    description:
      "Improve accessibility using semantic HTML and ARIA.",
    time: "60 min",
    difficulty: "Medium",
  },

  43: {
    topic: "SEO Basics",
    description:
      "Optimize a webpage for search engines.",
    time: "60 min",
    difficulty: "Easy",
  },

  44: {
    topic: "Responsive Testing",
    description:
      "Test your website across mobile, tablet and desktop.",
    time: "60 min",
    difficulty: "Easy",
  },

  45: {
    topic: "UI/UX Improvement",
    description:
      "Improve the user experience of an existing project.",
    time: "90 min",
    difficulty: "Medium",
  },

  46: {
    topic: "Git Branching",
    description:
      "Practice Git branches and merge workflows.",
    time: "60 min",
    difficulty: "Medium",
  },

  47: {
    topic: "Open Source",
    description:
      "Explore an open-source project and make a contribution.",
    time: "120 min",
    difficulty: "Hard",
  },

  48: {
    topic: "Deployment",
    description:
      "Deploy a web application to a hosting platform.",
    time: "90 min",
    difficulty: "Medium",
  },

  49: {
    topic: "Environment Variables",
    description:
      "Use environment variables safely in your project.",
    time: "60 min",
    difficulty: "Medium",
  },

  50: {
    topic: "Project Documentation",
    description:
      "Create a professional README for your project.",
    time: "60 min",
    difficulty: "Easy",
  },

  51: {
    topic: "Portfolio Project",
    description:
      "Build an impressive portfolio project.",
    time: "180 min",
    difficulty: "Hard",
  },

  52: {
    topic: "Frontend Project",
    description:
      "Build a complete frontend application.",
    time: "180 min",
    difficulty: "Hard",
  },

  53: {
    topic: "Backend Project",
    description:
      "Build a backend API project.",
    time: "180 min",
    difficulty: "Hard",
  },

  54: {
    topic: "Full Stack Project",
    description:
      "Build a complete full-stack application.",
    time: "240 min",
    difficulty: "Hard",
  },

  55: {
    topic: "Project Polish",
    description:
      "Improve the UI, UX and responsiveness of your project.",
    time: "120 min",
    difficulty: "Medium",
  },

  56: {
    topic: "Testing",
    description:
      "Test your application and fix important bugs.",
    time: "120 min",
    difficulty: "Medium",
  },

  57: {
    topic: "Final Project",
    description:
      "Build a final project using the skills learned so far.",
    time: "240 min",
    difficulty: "Hard",
  },

  58: {
    topic: "Project Deployment",
    description:
      "Deploy your final project and make it publicly accessible.",
    time: "120 min",
    difficulty: "Medium",
  },

  59: {
    topic: "Final Presentation",
    description:
      "Prepare and present your final 60-day challenge project.",
    time: "120 min",
    difficulty: "Medium",
  },

  60: {
    topic: "60 Day Final Build",
    description:
      "Complete your final project, submit your proof and finish the ABTalks 60 Day Challenge.",
    time: "240 min",
    difficulty: "Hard",
  },
};

/* =========================================================
   DAY CHALLENGE
========================================================= */

function DayChallenge() {
  const { day } = useParams();
  const navigate = useNavigate();

  const dayNumber = Number(day);
  const challenge = challenges[dayNumber];

  /*
    IMPORTANT:
    All hooks are declared BEFORE any conditional return.
    This prevents React's "Rendered fewer hooks than expected"
    error.
  */

  const completedKey = `day-${dayNumber}-completed`;
  const githubKey = `day-${dayNumber}-github`;
  const linkedinKey = `day-${dayNumber}-linkedin`;

  const [completed, setCompleted] = useState(
    localStorage.getItem(completedKey) === "true"
  );

  const [githubUrl, setGithubUrl] = useState(
    localStorage.getItem(githubKey) || ""
  );

  const [linkedinUrl, setLinkedinUrl] = useState(
    localStorage.getItem(linkedinKey) || ""
  );

  const [error, setError] = useState("");

  /*
    Current progress
  */

  const completedDays = Number(
    localStorage.getItem("abtalksCompletedDays") || 0
  );

  const progress = Math.round(
    (completedDays / 60) * 100
  );

  /*
    Requirements
  */

  const requirements = getRequirements(dayNumber);

  /* =========================================================
     INVALID DAY
  ========================================================= */

  if (!challenge || dayNumber < 1 || dayNumber > 60) {
    return (
      <div className="min-h-screen bg-slate-50">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex h-16 max-w-lg items-center px-5">
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700"
            >
              <ArrowLeft size={18} />
            </button>

            <div className="ml-3">
              <p className="text-[10px] font-black uppercase tracking-widest text-indigo-600">
                ABTalks
              </p>

              <p className="text-sm font-black text-slate-950">
                60 Day Challenge
              </p>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-lg px-5 py-12">
          <div className="rounded-3xl border border-slate-200 bg-white p-7 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-600">
              🔒
            </div>

            <h1 className="mt-5 text-2xl font-black text-slate-950">
              Challenge unavailable
            </h1>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              This challenge has not been added yet.
            </p>

            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="mt-6 w-full rounded-2xl bg-slate-950 px-5 py-4 text-sm font-bold text-white transition hover:bg-slate-800"
            >
              Back to Dashboard
            </button>
          </div>
        </main>
      </div>
    );
  }

  /* =========================================================
     COMPLETE CHALLENGE
  ========================================================= */

  function completeChallenge(event) {
    event.preventDefault();

    setError("");

    if (!githubUrl.trim()) {
      setError("Please enter your GitHub proof link.");
      return;
    }

    if (!linkedinUrl.trim()) {
      setError("Please enter your LinkedIn proof link.");
      return;
    }

    /*
      Basic URL validation
    */

    try {
      new URL(githubUrl.trim());
    } catch {
      setError("Please enter a valid GitHub URL.");
      return;
    }

    try {
      new URL(linkedinUrl.trim());
    } catch {
      setError("Please enter a valid LinkedIn URL.");
      return;
    }

    /*
      Prevent skipping days
    */

    const currentCompletedDays = Number(
      localStorage.getItem("abtalksCompletedDays") || 0
    );

    if (dayNumber > currentCompletedDays + 1) {
      setError(
        `Please complete Day ${
          currentCompletedDays + 1
        } first. You cannot skip challenges.`
      );

      return;
    }

    /*
      Save completion
    */

    localStorage.setItem(
      completedKey,
      "true"
    );

    localStorage.setItem(
      githubKey,
      githubUrl.trim()
    );

    localStorage.setItem(
      linkedinKey,
      linkedinUrl.trim()
    );

    /*
      Update completed days
    */

    const nextCompletedDays = Math.min(
      Math.max(currentCompletedDays, dayNumber),
      60
    );

    localStorage.setItem(
      "abtalksCompletedDays",
      String(nextCompletedDays)
    );

    /*
      DAY 60 CERTIFICATE
    */

    if (dayNumber === 60) {
      const savedUser =
        localStorage.getItem("abtalks_user");

      let studentName = "ABTalks Student";

      if (savedUser) {
        try {
          const user = JSON.parse(savedUser);

          if (user?.name) {
            studentName = user.name;
          }
        } catch {
          studentName = "ABTalks Student";
        }
      }

      const certificateData = {
        studentName,
        challengeName:
          "ABTalks 60 Day Coding Challenge",
        completedDays: 60,
        completedAt: new Date().toISOString(),
        githubUrl: githubUrl.trim(),
        linkedinUrl: linkedinUrl.trim(),
      };

      localStorage.setItem(
        "abtalksChallengeCompleted",
        "true"
      );

      localStorage.setItem(
        "abtalksCertificateGenerated",
        "true"
      );

      localStorage.setItem(
        "abtalksCertificateData",
        JSON.stringify(certificateData)
      );
    }

    setCompleted(true);

    /*
      Tell dashboard to refresh
    */

    window.dispatchEvent(
      new Event("challengeCompleted")
    );
  }

  /* =========================================================
     CERTIFICATE
  ========================================================= */

  function generateCertificate() {
    const certificateData =
      localStorage.getItem(
        "abtalksCertificateData"
      );

    if (!certificateData) {
      setError(
        "Certificate data is not available yet."
      );

      return;
    }

    navigate("/certificate");
  }

  /* =========================================================
     COMPLETED SCREEN
  ========================================================= */

  if (completed) {
    const isFinalDay = dayNumber === 60;

    return (
      <div className="min-h-screen bg-slate-50">

        {/* HEADER */}

        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
          <div className="mx-auto flex h-16 max-w-lg items-center gap-3 px-5">

            <button
              type="button"
              onClick={() =>
                navigate("/dashboard")
              }
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200"
            >
              <ArrowLeft size={18} />
            </button>

            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-indigo-600">
                60 Day Challenge
              </p>

              <p className="text-sm font-black text-slate-950">
                Day {dayNumber}
              </p>
            </div>

          </div>
        </header>

        {/* SUCCESS */}

        <main className="mx-auto max-w-lg px-5 py-10">

          <div className="rounded-3xl border border-emerald-200 bg-white p-7 text-center shadow-sm">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <Check size={40} />
            </div>

            <p className="mt-6 text-[10px] font-black uppercase tracking-widest text-emerald-600">
              Challenge Status
            </p>

            <h1 className="mt-2 text-2xl font-black text-slate-950">
              Successfully Completed! 🎉
            </h1>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              You successfully completed Day{" "}
              {dayNumber}.
            </p>

            <div className="mt-6 rounded-2xl bg-emerald-50 p-4 text-left">

              <p className="text-[10px] font-black uppercase tracking-widest text-emerald-600">
                Progress
              </p>

              <p className="mt-1 text-sm font-black text-emerald-700">
                ✓ Day {dayNumber} Completed
              </p>

            </div>

            {/* FINAL DAY */}

            {isFinalDay && (
              <div className="mt-5 rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 p-5">

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-amber-500 shadow-sm">
                  <Award size={32} />
                </div>

                <h2 className="mt-4 text-lg font-black text-slate-950">
                  🎓 Challenge Completed!
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Congratulations! You have completed
                  all 60 days of the ABTalks Coding
                  Challenge.
                </p>

                <p className="mt-2 text-xs font-bold text-amber-700">
                  Your certificate is ready.
                </p>

                <button
                  type="button"
                  onClick={generateCertificate}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-500 px-5 py-4 text-sm font-black text-white transition hover:bg-amber-600"
                >
                  <Award size={18} />
                  Generate Certificate
                </button>

              </div>
            )}

            {/* NEXT DAY */}

            {!isFinalDay &&
              dayNumber < 60 && (
                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      `/day/${dayNumber + 1}`
                    )
                  }
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-5 py-4 text-sm font-black text-white transition hover:bg-indigo-700"
                >
                  Continue to Day{" "}
                  {dayNumber + 1}

                  <ChevronRight size={18} />
                </button>
              )}

            {/* DASHBOARD */}

            <button
              type="button"
              onClick={() =>
                navigate("/dashboard")
              }
              className="mt-3 w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm font-bold text-slate-900 transition hover:bg-slate-50"
            >
              Back to Dashboard
            </button>

          </div>

        </main>
      </div>
    );
  }

  /* =========================================================
     ACTIVE CHALLENGE
  ========================================================= */

  return (
    <div className="min-h-screen bg-slate-50">

      {/* HEADER */}

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-xl">

        <div className="mx-auto flex h-16 max-w-lg items-center gap-3 px-5">

          <button
            type="button"
            onClick={() =>
              navigate("/dashboard")
            }
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200"
          >
            <ArrowLeft size={18} />
          </button>

          <div>

            <p className="text-[10px] font-black uppercase tracking-widest text-indigo-600">
              60 Day Challenge
            </p>

            <p className="text-sm font-black text-slate-950">
              Day {dayNumber}
            </p>

          </div>

        </div>

      </header>

      {/* MAIN */}

      <main className="mx-auto max-w-lg px-5 py-7 pb-12">

        {/* DAY HEADER */}

        <section>

          <div className="flex items-center justify-between">

            <span className="rounded-full bg-slate-950 px-3 py-1.5 text-xs font-black text-white">
              DAY {dayNumber}
            </span>

            <span className="text-xs font-semibold text-slate-400">
              {dayNumber} / 60
            </span>

          </div>

          <h1 className="mt-5 text-3xl font-black leading-tight tracking-tight text-slate-950">
            {challenge.topic}
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            {challenge.description}
          </p>

          <div className="mt-4 flex items-center gap-4 text-xs font-semibold text-slate-500">

            <span className="flex items-center gap-1.5">
              <Clock size={15} />
              {challenge.time}
            </span>

            <span className="rounded-full bg-slate-200 px-2.5 py-1">
              {challenge.difficulty}
            </span>

          </div>

        </section>

        {/* PROGRESS */}

        <section className="mt-6">

          <div className="flex justify-between text-xs font-semibold">

            <span className="text-slate-400">
              Challenge progress
            </span>

            <span className="text-slate-700">
              {progress}%
            </span>

          </div>

          <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200">

            <div
              className="h-full rounded-full bg-slate-950 transition-all duration-500"
              style={{
                width: `${Math.min(
                  progress,
                  100
                )}%`,
              }}
            />

          </div>

          <p className="mt-2 text-[11px] font-semibold text-slate-400">
            {completedDays} of 60 days completed
          </p>

        </section>

        {/* WHAT TO BUILD */}

        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-5">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100">
              <Rocket size={20} />
            </div>

            <div>

              <h2 className="font-black text-slate-950">
                What you need to build
              </h2>

              <p className="text-xs text-slate-400">
                Complete these before submitting
              </p>

            </div>

          </div>

          <div className="mt-5 space-y-4">

            {requirements.map(
              (requirement, index) => (
                <Requirement
                  key={requirement.title}
                  number={String(
                    index + 1
                  ).padStart(2, "0")}
                  title={
                    requirement.title
                  }
                  description={
                    requirement.description
                  }
                />
              )
            )}

          </div>

        </section>

        {/* SUCCESS CRITERIA */}

        <section className="mt-5 rounded-3xl border border-slate-200 bg-white p-5">

          <h2 className="font-black text-slate-950">
            Success criteria
          </h2>

          <div className="mt-4 space-y-3">

            {[
              "Complete today's challenge",
              "Clean and readable code",
              "Push your work to GitHub",
              "Share your progress on LinkedIn",
            ].map((item) => (

              <div
                key={item}
                className="flex items-center gap-3 text-sm text-slate-600"
              >

                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100">
                  <Check size={14} />
                </div>

                {item}

              </div>

            ))}

          </div>

        </section>

        {/* SUBMISSION */}

        <section className="mt-8">

          <div className="mb-4">

            <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Proof of work
            </p>

            <h2 className="mt-1 text-2xl font-black text-slate-950">
              Submit today's work
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Share the two links that prove you completed today's challenge.
            </p>

          </div>

          <form
            onSubmit={completeChallenge}
            className="space-y-4"
          >

            {/* GITHUB */}

            <div className="rounded-3xl border border-slate-200 bg-white p-5">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100">
                  <span className="text-sm font-black">
                    &lt;/&gt;
                  </span>
                </div>

                <div>

                  <h3 className="font-bold text-slate-950">
                    GitHub repository
                  </h3>

                  <p className="text-xs text-slate-400">
                    Add your repository or commit URL
                  </p>

                </div>

              </div>

              <input
                type="url"
                value={githubUrl}
                onChange={(event) => {
                  setGithubUrl(
                    event.target.value
                  );
                  setError("");
                }}
                placeholder="https://github.com/username/project"
                className="mt-4 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-950 focus:bg-white"
                required
              />

            </div>

            {/* LINKEDIN */}

            <div className="rounded-3xl border border-slate-200 bg-white p-5">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100">
                  <span className="text-sm font-black">
                    in
                  </span>
                </div>

                <div>

                  <h3 className="font-bold text-slate-950">
                    LinkedIn post
                  </h3>

                  <p className="text-xs text-slate-400">
                    Add the post where you shared your progress
                  </p>

                </div>

              </div>

              <input
                type="url"
                value={linkedinUrl}
                onChange={(event) => {
                  setLinkedinUrl(
                    event.target.value
                  );
                  setError("");
                }}
                placeholder="https://www.linkedin.com/posts/..."
                className="mt-4 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-950 focus:bg-white"
                required
              />

            </div>

            {/* ERROR */}

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-3">

                <p className="text-xs font-bold text-red-600">
                  {error}
                </p>

              </div>
            )}

            {/* SUBMIT BUTTON */}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-emerald-700"
            >

              <Check size={18} />

              Mark Day {dayNumber} as Completed

              <ChevronRight size={18} />

            </button>

            <p className="text-center text-[10px] font-semibold leading-5 text-slate-400">
              Your challenge will be marked as successfully
              completed after submitting both proof links.
            </p>

          </form>

        </section>

        {/* REMINDER */}

        <section className="mt-8 rounded-3xl bg-slate-950 p-5 text-white">

          <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
            Daily reminder
          </p>

          <p className="mt-2 text-lg font-black">
            Don't break the streak.
          </p>

          <p className="mt-2 text-sm leading-6 text-slate-400">
            You don't need to build something huge.
            One small improvement every day is enough.
          </p>

        </section>

        <div className="h-10" />

      </main>

    </div>
  );
}

/* =========================================================
   REQUIREMENTS
========================================================= */

function getRequirements(dayNumber) {
  const requirementsByDay = {
    1: [
      {
        title: "Create the HTML structure",
        description:
          "Build a simple personal profile page using semantic HTML.",
      },
      {
        title: "Add profile information",
        description:
          "Include your name, introduction, skills and basic information.",
      },
      {
        title: "Use semantic elements",
        description:
          "Practice headings, sections, paragraphs, lists and links.",
      },
      {
        title: "Test your webpage",
        description:
          "Open the page in your browser and verify that everything works.",
      },
    ],

    2: [
      {
        title: "Create the profile card",
        description:
          "Build a clean profile card using HTML and CSS.",
      },
      {
        title: "Add styling",
        description:
          "Use colors, spacing, borders and typography.",
      },
      {
        title: "Improve the layout",
        description:
          "Keep the design clean and visually balanced.",
      },
      {
        title: "Test responsiveness",
        description:
          "Make sure the card looks good on smaller screens.",
      },
    ],

    12: [
      {
        title: "Create the landing page",
        description:
          "Build a responsive landing page using HTML, CSS and JavaScript.",
      },
      {
        title: "Make it mobile-first",
        description:
          "The page should work well on a 390px mobile viewport.",
      },
      {
        title: "Add responsive behavior",
        description:
          "Make sure the layout adapts to larger screen sizes.",
      },
      {
        title: "Deploy your project",
        description:
          "Publish the project and make sure the live URL works.",
      },
    ],

    60: [
      {
        title: "Complete your final project",
        description:
          "Finish your final ABTalks project using the skills you learned.",
      },
      {
        title: "Push the project to GitHub",
        description:
          "Make sure your final source code is publicly available.",
      },
      {
        title: "Share your achievement",
        description:
          "Publish your final challenge achievement on LinkedIn.",
      },
      {
        title: "Submit your final proof",
        description:
          "Submit both GitHub and LinkedIn links to complete Day 60.",
      },
    ],
  };

  if (requirementsByDay[dayNumber]) {
    return requirementsByDay[dayNumber];
  }

  return [
    {
      title: "Complete today's challenge",
      description:
        "Build the project described in today's challenge.",
    },
    {
      title: "Follow the requirements",
      description:
        "Make sure your project demonstrates the topic for this day.",
    },
    {
      title: "Test your project",
      description:
        "Check that your project works correctly before submission.",
    },
    {
      title: "Publish your work",
      description:
        "Push your project to GitHub and prepare your LinkedIn proof.",
    },
  ];
}

/* =========================================================
   REQUIREMENT COMPONENT
========================================================= */

function Requirement({
  number,
  title,
  description,
}) {
  return (
    <div className="flex gap-3">

      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-950 text-[10px] font-black text-white">
        {number}
      </div>

      <div>

        <h3 className="text-sm font-bold text-slate-950">
          {title}
        </h3>

        <p className="mt-1 text-xs leading-5 text-slate-500">
          {description}
        </p>

      </div>

    </div>
  );
}

export default DayChallenge;