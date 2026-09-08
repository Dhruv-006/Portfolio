import { Project } from "@/types/content";

export const projects: Project[] = [
  {
    id: "ai-finance-coach",
    title: "AI Finance Coach",
    slug: "ai-finance-coach",
    category: "AI / Product",
    year: "2024",
    shortDescription:
      "An AI-powered personal finance coach that helps users understand spending, track finances, and make smarter decisions through conversational guidance.",
    description:
      "Built an AI-powered finance coaching application that combines personal finance management with an intelligent conversational assistant. The application focuses on helping users track and understand their financial activity, analyze spending patterns, and receive personalized guidance through an AI-driven experience.",
    role: "Product design, AI integration, data pipeline development, and full application implementation.",
    technologies: ["Python", "AI / LLM", "Streamlit", "Firebase", "Financial Data Analysis"],
    coverImage: "/images/projects/AI Finance Coach.png",
    gallery: ["/images/projects/AI Finance Coach.png"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
    order: 1,
    problem:
      "Most personal finance tools are either too complex for everyday users or too simple to provide actionable insights. Users need a way to understand their spending patterns and get personalized financial guidance without navigating complicated dashboards.",
    solution:
      "An AI-powered coaching experience that combines financial data analysis with conversational guidance, allowing users to ask questions about their finances and receive intelligent, context-aware recommendations.",
    challenges: [
      "Designing an AI prompt architecture that provides accurate, relevant financial advice without hallucinating or giving misleading guidance.",
      "Structuring financial data so the AI assistant could reason about spending patterns, trends, and anomalies effectively.",
      "Building a responsive interface that handles real-time AI responses while maintaining a smooth user experience.",
    ],
    learnings: [
      "How to design effective AI prompt chains for domain-specific applications.",
      "The importance of data preprocessing in making AI responses relevant and accurate.",
      "Balancing AI autonomy with user control in financial decision-making contexts.",
    ],
  },
  {
    id: "dukanwala",
    title: "DukanWala",
    slug: "dukanwala",
    category: "Mobile",
    year: "2024",
    shortDescription:
      "Hyperlocal commerce platform connecting customers with nearby local shops through a modern mobile experience.",
    description:
      "Built a hyperlocal shopping and delivery application using Flutter and Firebase, featuring Firebase authentication, AI-assisted product search, modern UI, and shop discovery.",
    role: "Product design, Flutter development, Firebase integration, and feature implementation.",
    technologies: ["Flutter", "Firebase", "Dart", "AI-assisted Search"],
    coverImage: "/images/projects/DukanWala.png",
    gallery: ["/images/projects/DukanWala.png"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
    order: 2,
    problem:
      "Local shops often have limited digital visibility. Customers struggle to quickly discover what is available nearby, and the trust inherent in neighborhood shopping is lost in generic e-commerce platforms.",
    solution:
      "A hyperlocal shopping experience focused on nearby inventory and intelligent product discovery, designed to preserve the neighborhood shop relationship while adding digital convenience.",
    challenges: [
      "Implementing real-time inventory synchronization between shop owners and the customer-facing application.",
      "Designing an AI-assisted search system that understands local product terminology and user intent.",
      "Building multi-user flows (customer, shop owner) with distinct interfaces sharing the same backend.",
    ],
    learnings: [
      "Designing for multiple user personas within a single application architecture.",
      "How to structure Firestore data for efficient geo-based queries at scale.",
      "The UX challenges of real-time commerce applications on mobile.",
    ],
  },
  {
    id: "moodify",
    title: "Moodify",
    slug: "moodify",
    category: "Mobile",
    year: "2024",
    shortDescription:
      "A mood tracking and self-reflection application that helps users understand emotional patterns through daily entries, journaling, and visual insights.",
    description:
      "Built a Flutter-based mood tracking application with automatic mood logging, personal journaling, mood history, monthly analytics, mood streaks, and interactive insights. Includes Firebase authentication, Firestore integration, and local data handling with Hive.",
    role: "UI/UX design, Flutter development, state management architecture, and Firebase integration.",
    technologies: [
      "Flutter",
      "Dart",
      "Firebase",
      "Hive",
      "Provider",
      "fl_chart",
    ],
    coverImage: "/images/projects/Moodify.png",
    gallery: ["/images/projects/Moodify.png"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
    order: 3,
    problem:
      "People often lack awareness of their emotional patterns. Existing mood tracking solutions are either too clinical or too simplistic to encourage consistent daily use.",
    solution:
      "A polished, encouraging mobile experience that makes mood tracking feel natural through simple daily entries, streak mechanics, and visual analytics that reveal patterns over time.",
    challenges: [
      "Keeping application state synchronized between local Hive storage and remote Firebase data for offline-first behavior.",
      "Designing a mood visualization system that is both informative and visually engaging using fl_chart.",
      "Implementing streak mechanics that encourage daily use without creating anxiety around breaking streaks.",
    ],
    learnings: [
      "How to architect offline-first Flutter applications with dual storage layers.",
      "The value of progressive disclosure in data-rich mobile interfaces.",
      "Designing habit-forming mechanics that respect user wellbeing.",
    ],
  },
  {
    id: "signspeak",
    title: "SignSpeak",
    slug: "signspeak",
    category: "AI / ML",
    year: "2024",
    shortDescription:
      "A machine learning-based sign language recognition system that detects and interprets hand gestures using computer vision.",
    description:
      "Built a sign language recognition system using MediaPipe for hand landmark detection and a machine learning model for gesture classification. Uses a Flask backend to serve recognition functionality.",
    role: "ML model development, computer vision pipeline, and Flask backend implementation.",
    technologies: [
      "Python",
      "MediaPipe",
      "Flask",
      "Machine Learning",
      "RandomForestClassifier",
      "Computer Vision",
    ],
    coverImage: "/images/projects/SignSpeak.png",
    gallery: ["/images/projects/SignSpeak.png"],
    liveUrl: null,
    githubUrl: null,
    featured: false,
    order: 4,
    problem:
      "Communication barriers exist for hearing-impaired individuals when interacting with people who don't understand sign language.",
    solution:
      "A real-time sign language recognition system that uses computer vision to detect hand gestures and translate them into text.",
    challenges: [
      "Achieving reliable hand landmark detection across different lighting conditions and hand sizes.",
      "Training a classifier that generalizes well across different users' signing styles.",
    ],
    learnings: [
      "How to build real-time computer vision pipelines with MediaPipe.",
      "The importance of diverse training data in gesture recognition systems.",
    ],
  },
  {
    id: "dhanrakshak",
    title: "DhanRakshak",
    slug: "dhanrakshak",
    category: "Mobile",
    year: "2023",
    shortDescription:
      "A personal finance management application for tracking expenses, managing transactions, and understanding spending through financial statistics.",
    description:
      "Developed an Android finance management application focused on expense tracking and financial statistics with categorized transaction management, analytics dashboards, and a clean Material Design 3 interface.",
    role: "Android development, UI implementation, and Firebase integration.",
    technologies: ["Java", "Firebase", "Android Studio", "Material Design 3"],
    coverImage: "/images/projects/DhanRakshak.png",
    gallery: ["/images/projects/DhanRakshak.png"],
    liveUrl: null,
    githubUrl: null,
    featured: false,
    order: 5,
    problem:
      "Many students and young professionals lack a simple way to track daily expenses and understand where their money goes.",
    solution:
      "A straightforward Android application with categorized expense tracking, daily/weekly/monthly filters, and visual statistics.",
    challenges: [
      "Designing a transaction management system with flexible filtering across multiple time periods.",
      "Building intuitive analytics dashboards that present financial data clearly on mobile screens.",
    ],
    learnings: [
      "Android application architecture patterns and lifecycle management.",
      "Practical Firebase integration for data persistence in native Android apps.",
    ],
  },
];
