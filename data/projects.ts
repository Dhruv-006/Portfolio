import { Project } from "@/types/content";

export const projects: Project[] = [
  {
    id: "arthrakshak",
    title: "ArthRakshak",
    slug: "arthrakshak",
    category: "AI / Product",
    year: "2026",
    shortDescription:
      "An AI-powered personal finance coach that helps users understand spending, analyze financial data, and make smarter financial decisions through intelligent conversational guidance.",
    description:
      "Developed an AI-powered financial coaching application that combines financial data analysis with an intelligent conversational assistant. It helps users understand their financial activity, analyze spending patterns, and receive personalized AI-driven financial guidance.",
    role: "AI integration, application development, financial data analysis, and product implementation.",
    technologies: [
      "Python",
      "Artificial Intelligence",
      "LLM Integration",
      "Streamlit",
      "Financial Data Analysis",
    ],
    coverImage: "/images/projects/ArthRakshak.png",
    gallery: ["/images/projects/ArthRakshak.png"],
    liveUrl: "https://arth-rakshak.onrender.com/",
    githubUrl: null,
    featured: true,
    order: 1,
    problem:
      "Many personal finance tools provide complex dashboards but lack personalized guidance. Users need an accessible way to understand their financial activity and make informed financial decisions.",
    solution:
      "An AI-powered financial coaching experience that combines financial analysis with conversational assistance to provide contextual financial insights and recommendations.",
    challenges: [
      "Integrating an AI assistant into a financial application.",
      "Structuring financial information for meaningful AI-powered analysis.",
      "Designing an intuitive interface for conversational financial guidance.",
    ],
    learnings: [
      "Integrating Large Language Models into practical applications.",
      "Building AI-powered conversational experiences.",
      "Connecting financial data analysis with intelligent application workflows.",
    ],
  },
  {
    id: "edupredict",
    title: "EduPredict",
    slug: "edupredict",
    category: "AI / ML",
    year: "2026",
    shortDescription:
      "A machine learning-based student performance prediction system that analyzes academic and demographic data to estimate student outcomes.",
    description:
      "Developed a machine learning project that uses student-related data to predict academic performance. The system focuses on data preprocessing, exploratory data analysis, model training, and evaluating prediction accuracy.",
    role: "Data preprocessing, exploratory data analysis, machine learning model development, and evaluation.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Machine Learning",
      "Linear Regression",
    ],
    coverImage: "/images/projects/EduPredict.png",
    gallery: ["/images/projects/EduPredict.png"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
    order: 2,
    problem:
      "Academic performance can be difficult to evaluate using traditional methods alone. Analyzing student-related data can help identify patterns and estimate potential academic outcomes.",
    solution:
      "A machine learning-based prediction system that processes academic data and uses trained models to estimate student performance.",
    challenges: [
      "Cleaning and preprocessing student datasets for machine learning.",
      "Identifying relevant features that influence academic performance.",
      "Training and evaluating models to achieve reliable predictions.",
    ],
    learnings: [
      "Practical data preprocessing using Pandas and NumPy.",
      "Understanding regression-based machine learning algorithms.",
      "Evaluating machine learning models using appropriate metrics.",
    ],
  },
  {
    id: "spamshield",
    title: "SpamShield",
    slug: "spamshield",
    category: "AI / ML",
    year: "2026",
    shortDescription:
      "An intelligent spam detection system that classifies messages as Spam or Ham using Natural Language Processing and machine learning.",
    description:
      "Developed a text classification system that processes email or SMS messages and identifies unwanted spam content using NLP techniques and machine learning algorithms.",
    role: "Text preprocessing, NLP implementation, machine learning model development, and classification.",
    technologies: [
      "Python",
      "Natural Language Processing",
      "TF-IDF",
      "Scikit-learn",
      "Naive Bayes",
      "Logistic Regression",
    ],
    coverImage: "/images/projects/SpamShield.png",
    gallery: ["/images/projects/SpamShield.png"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
    order: 3,
    problem:
      "Unwanted spam messages make communication less efficient and can expose users to misleading or potentially harmful content.",
    solution:
      "A machine learning-based text classification system that analyzes message content and predicts whether a message is Spam or Ham.",
    challenges: [
      "Cleaning and preprocessing raw text data.",
      "Converting text into numerical features using TF-IDF.",
      "Training and comparing classification algorithms.",
    ],
    learnings: [
      "Fundamentals of Natural Language Processing.",
      "Text vectorization and feature extraction.",
      "Training and evaluating supervised classification models.",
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
    id: "dukanwala",
    title: "DukanWala",
    slug: "dukanwala",
    category: "Mobile",
    year: "2024",
    shortDescription:
      "A hyperlocal commerce platform connecting customers with nearby local shops through a modern mobile experience.",
    description:
      "Built a hyperlocal shopping and delivery application using Flutter and Firebase, featuring Firebase authentication, AI-assisted product search, modern UI, and shop discovery.",
    role: "Product design, Flutter development, Firebase integration, and feature implementation.",
    technologies: [
      "Flutter",
      "Firebase",
      "Dart",
      "AI-assisted Search",
    ],
    coverImage: "/images/projects/DukanWala.png",
    gallery: ["/images/projects/DukanWala.png"],
    liveUrl: null,
    githubUrl: null,
    featured: false,
    order: 5,
    problem:
      "Local shops often have limited digital visibility. Customers struggle to quickly discover what is available nearby, and the trust inherent in neighborhood shopping is lost in generic e-commerce platforms.",
    solution:
      "A hyperlocal shopping experience focused on nearby inventory and intelligent product discovery, designed to preserve the neighborhood shop relationship while adding digital convenience.",
    challenges: [
      "Implementing real-time inventory synchronization between shop owners and customers.",
      "Designing an AI-assisted search system that understands local product terminology.",
      "Building multi-user flows for customers and shop owners.",
    ],
    learnings: [
      "Designing for multiple user personas within a single application architecture.",
      "Structuring Firestore data for efficient geo-based queries.",
      "Understanding real-time commerce application architecture.",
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
    featured: false,
    order: 6,
    problem:
      "People often lack awareness of their emotional patterns. Existing mood tracking solutions are either too clinical or too simplistic to encourage consistent daily use.",
    solution:
      "A polished mobile experience that makes mood tracking feel natural through simple daily entries, streak mechanics, and visual analytics.",
    challenges: [
      "Keeping application state synchronized between local Hive storage and remote Firebase data.",
      "Designing an informative mood visualization system using fl_chart.",
      "Implementing streak mechanics that encourage daily use.",
    ],
    learnings: [
      "Architecting offline-first Flutter applications.",
      "The value of progressive disclosure in data-rich mobile interfaces.",
      "Designing habit-forming mechanics that respect user wellbeing.",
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
    technologies: [
      "Java",
      "Firebase",
      "Android Studio",
      "Material Design 3",
    ],
    coverImage: "/images/projects/DhanRakshak.png",
    gallery: ["/images/projects/DhanRakshak.png"],
    liveUrl: null,
    githubUrl: null,
    featured: false,
    order: 7,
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
