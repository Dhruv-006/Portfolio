'use client';

import { useEffect } from 'react';

export function StructuredData() {
  useEffect(() => {
    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Dhruv Tapaniya',
      url: 'https://dhruvtapaniya.dev',
      sameAs: [
        'https://github.com/dhruvtapaniya',
        'https://linkedin.com/in/dhruvtapaniya',
      ],
      jobTitle: 'AI/ML Engineer & Software Developer',
      worksFor: {
        '@type': 'Organization',
        name: 'Gyanmanjari Innovative University',
      },
      alumniOf: {
        '@type': 'EducationalOrganization',
        name: 'Gyanmanjari Innovative University',
      },
      knowsAbout: [
        'Artificial Intelligence',
        'Machine Learning',
        'Deep Learning',
        'Generative AI',
        'Software Development',
        'Python',
        'Flutter',
        'Firebase',
        'Computer Vision',
        'Natural Language Processing',
      ],
      description: 'Computer Engineering student focused on Artificial Intelligence, Machine Learning, and building practical software solutions that solve real-world problems.',
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'person-schema';
    script.textContent = JSON.stringify(structuredData);
    document.head.appendChild(script);

    return () => {
      const existing = document.getElementById('person-schema');
      if (existing) existing.remove();
    };
  }, []);

  return null;
}