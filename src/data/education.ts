import type { Education, Certification } from '@/types';

export const education: Education[] = [
  {
    id: 'btech',
    degree: 'B.Tech',
    field: 'Computer Engineering',
    institution: 'Gyanmanjari Innovative University',
    startYear: 2022,
    endYear: 2026,
    current: false,
    location: 'Bhavnagar, Gujarat, India',
    achievements: [
      'Relevant coursework: Data Structures, Algorithms, Machine Learning, Database Systems, Computer Networks',
      'Active participation in technical workshops and hackathons',
    ],
  },
];

export const certifications: Certification[] = [
  // Add verified certifications here when available
  // {
  //   id: 'cert-1',
  //   name: 'Certification Name',
  //   issuer: 'Issuing Organization',
  //   date: '2024-01',
  //   url: 'https://credential-url.com',
  //   verified: true,
  // },
];