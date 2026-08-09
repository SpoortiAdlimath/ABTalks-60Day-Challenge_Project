import { Link, useParams } from "react-router-dom";

const projects = {
  1: {
    title: "My First HTML Page",
    description:
      "Create a simple webpage using headings, paragraphs, links and an image.",
    technologies: ["HTML"],
    steps: [
      "Create an index.html file",
      "Add a heading and paragraph",
      "Add an image",
      "Add a clickable link",
    ],
  },

  2: {
    title: "Personal Profile Card",
    description:
      "Build a beautiful personal profile card using HTML and CSS.",
    technologies: ["HTML", "CSS"],
    steps: [
      "Create the profile card",
      "Add profile image",
      "Add your name",
      "Add a short description",
      "Style the card with CSS",
    ],
  },

  3: {
    title: "CSS Button Collection",
    description:
      "Create attractive buttons with hover effects and smooth transitions.",
    technologies: ["HTML", "CSS"],
    steps: [
      "Create multiple buttons",
      "Add colors and spacing",
      "Add hover effects",
      "Add CSS transitions",
    ],
  },

  4: {
    title: "Responsive Navigation Bar",
    description:
      "Create a navigation bar that works perfectly on mobile and desktop.",
    technologies: ["HTML", "CSS"],
    steps: [
      "Create navigation links",
      "Style the navbar",
      "Add responsive CSS",
      "Test on mobile and desktop",
    ],
  },

  5: {
    title: "Flexbox Layout",
    description:
      "Practice CSS Flexbox by creating a responsive webpage layout.",
    technologies: ["HTML", "CSS"],
    steps: [
      "Create containers",
      "Use display flex",
      "Practice justify-content",
      "Practice align-items",
      "Make it responsive",
    ],
  },

  6: {
    title: "CSS Grid Gallery",
    description:
      "Build a responsive image/card gallery using CSS Grid.",
    technologies: ["HTML", "CSS"],
    steps: [
      "Create a grid container",
      "Add multiple cards",
      "Set grid columns",
      "Make the grid responsive",
    ],
  },

  7: {
    title: "JavaScript Variables",
    description:
      "Practice JavaScript variables, data types and basic operations.",
    technologies: ["HTML", "JavaScript"],
    steps: [
      "Create variables",
      "Use different data types",
      "Perform calculations",
      "Display the results",
    ],
  },

  8: {
    title: "DOM Interactive Page",
    description:
      "Use JavaScript DOM methods to make a webpage interactive.",
    technologies: ["HTML", "CSS", "JavaScript"],
    steps: [
      "Select HTML elements",
      "Change text",
      "Change styles",
      "Add button click events",
    ],
  },

  9: {
    title: "To-Do List",
    description:
      "Build a functional to-do list where users can add, complete and delete tasks.",
    technologies: ["HTML", "CSS", "JavaScript"],
    steps: [
      "Create the input field",
      "Add new tasks",
      "Mark tasks complete",
      "Delete tasks",
      "Save tasks using Local Storage",
    ],
  },

  10: {
    title: "JavaScript Quiz App",
    description:
      "Create an interactive multiple-choice quiz with score tracking.",
    technologies: ["HTML", "CSS", "JavaScript"],
    steps: [
      "Create questions",
      "Add multiple-choice answers",
      "Track the score",
      "Show the final result",
    ],
  },

  11: {
    title: "Responsive Portfolio",
    description:
      "Create a professional portfolio website to showcase your skills and projects.",
    technologies: ["HTML", "CSS", "JavaScript"],
    steps: [
      "Create hero section",
      "Add About section",
      "Add Skills section",
      "Add Projects section",
      "Make it responsive",
    ],
  },

  12: {
    title: "Landing Page",
    description:
      "Build a clean and responsive landing page.",
    technologies: ["HTML", "CSS", "JavaScript"],
    steps: [
      "Create hero section",
      "Add call-to-action",
      "Add feature cards",
      "Make the page responsive",
    ],
  },

  13: {
    title: "API Integration App",
    description:
      "Fetch data from a public API and display it in a clean interface.",
    technologies: ["HTML", "CSS", "JavaScript", "API"],
    steps: [
      "Choose a public API",
      "Fetch the data",
      "Display the response",
      "Handle loading",
      "Handle errors",
    ],
  },

  14: {
    title: "Weather App",
    description:
      "Create a weather application that displays weather information for a city.",
    technologies: ["HTML", "CSS", "JavaScript", "API"],
    steps: [
      "Create the weather UI",
      "Add city search",
      "Connect the API",
      "Display weather data",
      "Handle invalid cities",
    ],
  },

  15: {
    title: "Modern Calculator",
    description:
      "Build a modern calculator with a clean and responsive interface.",
    technologies: ["HTML", "CSS", "JavaScript"],
    steps: [
      "Create calculator buttons",
      "Add number inputs",
      "Add operators",
      "Perform calculations",
      "Make it responsive",
    ],
  },
};

function ProjectPreview() {
  const { day } = useParams();

  const project = projects[Number(day)];

  if (!project) {
    return (
      <div style={pageStyle}>
        <div style={cardStyle}>
          <div style={{ fontSize: "50px" }}>🔒</div>

          <h1>Project Not Available</h1>

          <p style={{ color: "#64748b" }}>
            The project for Day {day} has not been added yet.
          </p>

          <Link to="/dashboard" style={buttonStyle}>
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={pageStyle}>
      <div style={{ maxWidth: "750px", margin: "0 auto" }}>
        <Link
          to={`/day/${day}`}
          style={{
            textDecoration: "none",
            color: "#475569",
            fontWeight: "bold",
          }}
        >
          ← Back to Challenge
        </Link>

        <div
          style={{
            ...cardStyle,
            marginTop: "30px",
            textAlign: "left",
          }}
        >
          <span
            style={{
              display: "inline-block",
              padding: "8px 14px",
              borderRadius: "999px",
              background: "#eef2ff",
              color: "#4f46e5",
              fontSize: "13px",
              fontWeight: "bold",
            }}
          >
            DAY {day} PROJECT
          </span>

          <h1
            style={{
              fontSize: "34px",
              color: "#0f172a",
              marginTop: "20px",
            }}
          >
            {project.title}
          </h1>

          <p
            style={{
              color: "#64748b",
              fontSize: "17px",
              lineHeight: "1.7",
            }}
          >
            {project.description}
          </p>

          <h2 style={{ color: "#0f172a", marginTop: "30px" }}>
            Technologies
          </h2>

          <div
            style={{
              display: "flex",
              gap: "8px",
              flexWrap: "wrap",
            }}
          >
            {project.technologies.map((tech) => (
              <span
                key={tech}
                style={{
                  background: "#f1f5f9",
                  color: "#334155",
                  padding: "8px 12px",
                  borderRadius: "10px",
                  fontSize: "13px",
                  fontWeight: "bold",
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          <h2
            style={{
              color: "#0f172a",
              marginTop: "35px",
            }}
          >
            What you will build
          </h2>

          <div
            style={{
              background: "#f8fafc",
              padding: "20px",
              borderRadius: "18px",
            }}
          >
            {project.steps.map((step, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  gap: "12px",
                  alignItems: "center",
                  marginBottom:
                    index === project.steps.length - 1 ? 0 : "14px",
                  color: "#475569",
                }}
              >
                <span
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    background: "#0f172a",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "12px",
                    fontWeight: "bold",
                    flexShrink: 0,
                  }}
                >
                  {index + 1}
                </span>

                {step}
              </div>
            ))}
          </div>

          <Link
            to={`/day/${day}`}
            style={{
              ...buttonStyle,
              marginTop: "30px",
              display: "block",
              textAlign: "center",
            }}
          >
            Start Day {day} Challenge →
          </Link>
        </div>
      </div>
    </div>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background: "#f8fafc",
  padding: "30px 20px 100px",
  fontFamily: "Arial, sans-serif",
};

const cardStyle = {
  background: "white",
  borderRadius: "28px",
  padding: "35px",
  border: "1px solid #e2e8f0",
  boxShadow: "0 10px 30px rgba(15,23,42,0.05)",
  textAlign: "center",
};

const buttonStyle = {
  padding: "15px 20px",
  borderRadius: "14px",
  background: "#0f172a",
  color: "white",
  textDecoration: "none",
  fontWeight: "bold",
};

export default ProjectPreview;