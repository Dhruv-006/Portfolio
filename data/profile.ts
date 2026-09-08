import { Profile } from "@/types/content";

export const profile: Profile = {
  name: "Dhruv Tapaniya",
  displayName: "Dhruv Tapaniya",
  role: "Computer Engineering Student",
  shortBio:
    "I build mobile & AI-powered products.",
  aboutBody:
    "I'm Dhruv, a Computer Engineering student focused on building mobile applications and AI-powered products.\n\nI enjoy taking an idea from interface design through development and turning it into working software.\n\nMy current interests sit around Flutter, AI, Firebase, product design, and practical software development.",
  portraitSrc: "/images/profile/portrait_image.png",
  cutoutSrc: null,
  resumeUrl: "/resume",
  githubUrl: "https://github.com/Dhruv-006",
  linkedinUrl: "https://linkedin.com/in/dhruv-tapaniya",
  email: "tapaniyadhruv007@gmail.com",
  selectedSkills: [
    "Flutter",
    "Dart",
    "Python",
    "Firebase",
    "AI / LLM APIs",
  ],
  skillCategories: [
    {
      label: "Mobile",
      skills: ["Flutter", "Dart", "Android"],
    },
    {
      label: "AI / Data",
      skills: ["Python", "AI / LLM APIs", "Machine Learning"],
    },
    {
      label: "Backend / Cloud",
      skills: ["Firebase", "Firestore", "REST APIs", "SQL"],
    },
    {
      label: "Tools",
      skills: ["Git", "GitHub", "Figma", "Android Studio"],
    },
  ],
  facts: [
    { label: "Education", value: "Computer Engineering" },
    { label: "Currently", value: "7th Semester" },
    { label: "Focus", value: "Mobile Development · AI Applications" },
    { label: "Core Stack", value: "Flutter · Firebase · Python · AI APIs" },
  ],
};
