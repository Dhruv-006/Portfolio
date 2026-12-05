import type { Skill, SkillCategory } from '@/types';
import { Code, Brain, Sparkles, Layers, Server, Smartphone, Database, GitBranch } from 'lucide-react';

export const skillCategories: SkillCategory[] = [
  {
    name: 'Programming',
    icon: 'Code',
    skills: [
      { name: 'Python', category: 'Programming', proficiency: 'intermediate', verified: true },
      { name: 'Java', category: 'Programming', proficiency: 'beginner', verified: true },
      { name: 'SQL', category: 'Programming', proficiency: 'intermediate', verified: true },
      { name: 'Dart', category: 'Programming', proficiency: 'intermediate', verified: true },
    ],
  },
  {
    name: 'AI / Machine Learning',
    icon: 'Brain',
    skills: [
      { name: 'Machine Learning Fundamentals', category: 'AI / Machine Learning', proficiency: 'intermediate', verified: true },
      { name: 'Data Preprocessing', category: 'AI / Machine Learning', proficiency: 'intermediate', verified: true },
      { name: 'NumPy', category: 'AI / Machine Learning', proficiency: 'intermediate', verified: true },
      { name: 'Pandas', category: 'AI / Machine Learning', proficiency: 'intermediate', verified: true },
      { name: 'Scikit-learn', category: 'AI / Machine Learning', proficiency: 'intermediate', verified: true },
      { name: 'Model Evaluation', category: 'AI / Machine Learning', proficiency: 'intermediate', verified: true },
      { name: 'Classification and Regression', category: 'AI / Machine Learning', proficiency: 'intermediate', verified: true },
    ],
  },
  {
    name: 'Deep Learning / Generative AI',
    icon: 'Sparkles',
    skills: [
      { name: 'Neural Networks', category: 'Deep Learning / Generative AI', proficiency: 'beginner', verified: true },
      { name: 'CNN Fundamentals', category: 'Deep Learning / Generative AI', proficiency: 'beginner', verified: true },
      { name: 'LLM Fundamentals', category: 'Deep Learning / Generative AI', proficiency: 'beginner', verified: true },
      { name: 'Prompt Engineering', category: 'Deep Learning / Generative AI', proficiency: 'intermediate', verified: true },
      { name: 'Embeddings', category: 'Deep Learning / Generative AI', proficiency: 'beginner', verified: true },
      { name: 'Retrieval-Augmented Generation (RAG)', category: 'Deep Learning / Generative AI', proficiency: 'beginner', verified: true },
    ],
  },
  {
    name: 'Development',
    icon: 'Layers',
    skills: [
      { name: 'Flutter', category: 'Development', proficiency: 'intermediate', verified: true },
      { name: 'Firebase', category: 'Development', proficiency: 'intermediate', verified: true },
      { name: 'REST APIs', category: 'Development', proficiency: 'intermediate', verified: true },
      { name: 'FastAPI', category: 'Development', proficiency: 'beginner', verified: true },
      { name: 'Git', category: 'Development', proficiency: 'intermediate', verified: true },
      { name: 'GitHub', category: 'Development', proficiency: 'intermediate', verified: true },
    ],
  },
];

export const focusAreas = [
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    description: 'Exploring intelligent systems, knowledge representation, and reasoning techniques.',
    icon: 'Brain',
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    description: 'Building predictive models, data analysis, and pattern recognition systems.',
    icon: 'BarChart',
  },
  {
    id: 'genai',
    title: 'Generative AI',
    description: 'Working with LLMs, prompt engineering, RAG systems, and AI-powered applications.',
    icon: 'Sparkles',
  },
  {
    id: 'software',
    title: 'Software Development',
    description: 'Full-stack development, mobile applications, APIs, and scalable architectures.',
    icon: 'Code',
  },
];

export const iconComponents = {
  Code,
  Brain,
  Sparkles,
  Layers,
  Server,
  Smartphone,
  Database,
  GitBranch,
  BarChart: Brain,
};