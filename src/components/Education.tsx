'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Award, MapPin, Calendar, BookOpen } from 'lucide-react';
import { education, certifications } from '@/data/education';
import { cn } from '@/lib/utils';

export function Education() {
  const hasCertifications = certifications.length > 0;

  return (
    <section id="education" className="section bg-background-secondary" aria-labelledby="education-heading">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-content-narrow mx-auto text-center mb-16"
        >
          <h2 id="education-heading" className="section-heading">Education</h2>
          <p className="section-subheading">
            Academic background and continuous learning achievements.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto space-y-8">
          {education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="card-elevated p-6 lg:p-8"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-radius-lg bg-accent-primary-light flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-7 h-7 text-accent-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-heading-lg text-text-primary">{edu.degree} in {edu.field}</h3>
                    <p className="text-body text-accent-primary font-medium mt-1">{edu.institution}</p>
                    <div className="flex flex-wrap items-center gap-4 mt-3 text-body-sm text-text-tertiary">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" aria-hidden="true" />
                        {edu.startYear} – {edu.current ? 'Present' : edu.endYear}
                      </span>
                      {edu.location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" aria-hidden="true" />
                          {edu.location}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end lg:items-end gap-3 flex-shrink-0">
                  {edu.cgpa && (
                    <div className="text-right">
                      <p className="text-caption text-text-tertiary">CGPA</p>
                      <p className="text-heading-md font-bold text-text-primary">{edu.cgpa.toFixed(2)}</p>
                    </div>
                  )}
                </div>
              </div>

              {edu.achievements && edu.achievements.length > 0 && (
                <div className="mt-6 pt-6 border-t border-border-light">
                  <p className="text-caption text-text-tertiary mb-3">Highlights</p>
                  <ul className="space-y-2">
                    {edu.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start gap-3 text-body text-text-secondary">
                        <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-accent-primary mt-2" aria-hidden="true" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {hasCertifications && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="mt-16 pt-16 border-t border-border-light"
          >
            <h3 className="text-heading-lg text-text-primary text-center mb-10 flex items-center justify-center gap-2">
              <Award className="w-6 h-6 text-accent-primary" aria-hidden="true" />
              Certifications & Achievements
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card p-6 hover:border-border-medium hover:shadow-md transition-all duration-normal"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-radius-lg bg-accent-primary-light flex items-center justify-center flex-shrink-0">
                      <Award className="w-5 h-5 text-accent-primary" aria-hidden="true" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-heading-sm text-text-primary mb-1">{cert.name}</h4>
                      <p className="text-body-sm text-text-secondary mb-2">{cert.issuer}</p>
                      <div className="flex items-center gap-3 text-caption text-text-tertiary">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" aria-hidden="true" />
                          {cert.date}
                        </span>
                        {cert.url && (
                          <a
                            href={cert.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link text-caption"
                          >
                            View Credential
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}