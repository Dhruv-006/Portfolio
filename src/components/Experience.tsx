'use client';

import { motion } from 'framer-motion';
import { Building2, Calendar, MapPin, Code, Brain, Smartphone, Globe } from 'lucide-react';
import { experience } from '@/data/experience';
import { formatDate, getExperienceDuration } from '@/lib/utils';
import { cn } from '@/lib/utils';

export function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-content-narrow mx-auto text-center mb-16"
        >
          <h2 id="experience-heading" className="section-heading">Experience</h2>
          <p className="section-subheading">
            Professional experience through internships and hands-on project work.
          </p>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          <motion.div
            className="absolute left-8 top-0 bottom-0 w-0.5 bg-border-light"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'top' }}
            aria-hidden="true"
          />

          <div className="space-y-12">
            {experience.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.15 }}
                className="relative pl-20"
              >
                <div className="absolute left-8 top-1 w-3 h-3 rounded-full bg-accent-primary border-4 border-background-primary z-10" aria-hidden="true" />

                <div className="card-elevated p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-heading-md text-text-primary">{exp.role}</h3>
                      <p className="text-body text-accent-primary font-medium mt-1">{exp.company}</p>
                    </div>
                    <div className="flex items-center gap-3 text-body-sm text-text-tertiary flex-shrink-0">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" aria-hidden="true" />
                        {getExperienceDuration(exp.startDate, exp.endDate, exp.current)}
                      </span>
                      {exp.location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" aria-hidden="true" />
                          {exp.location}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {exp.type === 'internship' && (
                      <span className="tag bg-accent-primary-light text-accent-primary">Internship</span>
                    )}
                    {exp.type === 'full-time' && (
                      <span className="tag bg-category-software/10 text-category-software">Full-time</span>
                    )}
                    {exp.type === 'part-time' && (
                      <span className="tag bg-category-ml/10 text-category-ml">Part-time</span>
                    )}
                  </div>

                  <ul className="space-y-2">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-body text-text-secondary">
                        <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-accent-primary mt-2" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {exp.technologies && exp.technologies.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-border-light">
                      <p className="text-caption text-text-tertiary mb-2">Technologies</p>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span key={tech} className="tag bg-background-tertiary text-text-secondary">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}