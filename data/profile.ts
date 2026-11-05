import { Profile } from "@/types/content";

export const profile: Profile = {
  name: "Dhruv Tapaniya",
  displayName: "Dhruv Tapaniya",
  role: "Aspiring AI/ML Engineer",
  shortBio:
    "Building Intelligent Solutions with Artificial Intelligence, Machine Learning & Python.",
  aboutBody:
    "I'm Dhruv Tapaniya, a Computer Engineering student passionate about Artificial Intelligence, Machine Learning, and Software Development.\n\nI enjoy building intelligent applications, experimenting with machine learning algorithms, exploring data-driven solutions, and developing practical AI-powered systems.",
  portraitSrc: "/images/profile/portrait_image.png",
  cutoutSrc: null,
  resumeUrl: "/resume/Dhruv-Tapaniya-Resume.pdf",
  githubUrl: "https://github.com/Dhruv-006",
  linkedinUrl: "https://linkedin.com/in/dhruv-tapaniya",
  email: "tapaniyadhruv007@gmail.com",
  selectedSkills: [
    "Python",
    "Artificial Intelligence",
    "Machine Learning",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "Natural Language Processing",
    "Data Analysis",
    "SQL",
    "Git & GitHub",
  ],
  skillCategories: [
    {
      label: "AI & Machine Learning",
      skills: [
        "Python",
        "Artificial Intelligence",
        "Machine Learning",
        "Natural Language Processing",
        "Scikit-learn",
        "Pandas",
        "NumPy",
        "Data Analysis",
      ],
    },
    {
      label: "Data & Tools",
      skills: ["SQL", "Git", "GitHub"],
    },
    {
      label: "Software & Cloud",
      skills: ["Streamlit", "REST APIs", "Firebase"],
    },
    {
      label: "Secondary (Mobile)",
      skills: ["Flutter", "Dart", "Android Development"],
    },
  ],
  facts: [
    { label: "Role", value: "Aspiring AI/ML Engineer" },
    { label: "Education", value: "Computer Engineering" },
    { label: "Focus", value: "AI · Machine Learning · Python" },
    { label: "Core Stack", value: "Python · Scikit-learn · NLP · SQL" },
  ],
};
