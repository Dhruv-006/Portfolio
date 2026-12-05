import { type ClassValue, clsx } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatDate(dateString: string): string {
  const [year, month] = dateString.split('-').map(Number);
  const date = new Date(year, (month || 1) - 1);
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export function getExperienceDuration(startDate: string, endDate?: string, current = false): string {
  const start = formatDate(startDate);
  const end = current ? 'Present' : (endDate ? formatDate(endDate) : 'Present');
  return `${start} – ${end}`;
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}

export const SEO_DATA = {
  title: 'Dhruv Tapaniya | AI/ML Engineer & Software Developer',
  description: 'Explore Dhruv Tapaniya\'s portfolio, AI/ML projects, technical skills, software development work, and professional experience.',
  canonicalUrl: 'https://dhruvtapaniya.dev',
  ogImage: '/og-image.jpg',
  twitterCard: 'summary_large_image' as const,
};

export const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    url: 'https://github.com/dhruvtapaniya',
    icon: 'Github',
    ariaLabel: 'View GitHub profile',
  },
  {
    label: 'LinkedIn',
    url: 'https://linkedin.com/in/dhruvtapaniya',
    icon: 'Linkedin',
    ariaLabel: 'View LinkedIn profile',
  },
  {
    label: 'Email',
    url: 'mailto:dhruv.tapaniya@example.com',
    icon: 'Mail',
    ariaLabel: 'Send email',
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];