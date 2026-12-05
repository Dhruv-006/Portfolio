import type { Experience } from '@/types';

export const experience: Experience[] = [
  {
    id: 'excelsior',
    company: 'Excelsior Technologies',
    role: 'AI/ML Intern',
    type: 'internship',
    startDate: '2024-07',
    current: false,
    description: [
      'Contributed to AI/ML model development and experimentation',
      'Assisted with data preprocessing and feature engineering pipelines',
      'Collaborated with senior engineers on model evaluation and optimization',
    ],
    technologies: ['Python', 'Machine Learning', 'Data Analysis', 'Scikit-learn'],
    location: 'Remote',
  },
  {
    id: 'kryosync',
    company: 'Kryosync Technologies',
    role: 'Android Development Intern',
    type: 'internship',
    startDate: '2023-12',
    endDate: '2023-12',
    current: false,
    description: [
      'Developed Android application features using Kotlin',
      'Implemented UI components following Material Design guidelines',
      'Worked with REST APIs for data integration',
    ],
    technologies: ['Kotlin', 'Android SDK', 'REST APIs', 'Material Design'],
    location: 'Remote',
  },
  {
    id: 'digiq',
    company: 'DigiQ Technology',
    role: 'Web Development Intern',
    type: 'internship',
    startDate: '2023-06',
    endDate: '2023-07',
    current: false,
    description: [
      'Built responsive web pages using HTML and CSS',
      'Implemented modern CSS layouts with Flexbox and Grid',
      'Practiced version control with Git and GitHub',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Git', 'GitHub'],
    location: 'Remote',
  },
];