'use client';

import { motion } from 'framer-motion';
import { Brain, Sparkles, BarChart2, Code } from 'lucide-react';
import { focusAreas, iconComponents } from '@/data/skills';
import { cn } from '@/lib/utils';

export function About() {
  return (
    <section id="about" className="section bg-background-secondary" aria-labelledby="about-heading">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-content-narrow mx-auto text-center mb-16"
        >
          <h2 id="about-heading" className="section-heading">About Me</h2>
          <p className="section-subheading">
            Computer Engineering student passionate about building intelligent systems and practical software solutions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <h3 className="text-heading-lg text-text-primary">Background</h3>
              <p className="text-body text-text-secondary leading-relaxed">
                I'm a Computer Engineering student at Gyanmanjari Innovative University with a strong interest in
                Artificial Intelligence, Machine Learning, and Software Development. My academic journey has given me
                a solid foundation in computer science fundamentals, while my projects and internships have allowed
                me to apply these concepts to real-world problems.
              </p>
              <p className="text-body text-text-secondary leading-relaxed">
                I enjoy the challenge of turning complex technical concepts into practical applications. Whether it's
                building a machine learning model to predict educational outcomes, creating a sign language recognition
                system using computer vision, or developing a multi-vendor mobile application with Flutter, I approach
                each problem with curiosity and analytical thinking.
              </p>
              <p className="text-body text-text-secondary leading-relaxed">
                Currently, I'm focused on deepening my expertise in Generative AI, LLM applications, and scalable
                software architecture while seeking opportunities to contribute to meaningful projects as an AI/ML
                Engineer or Software Developer.
              </p>
            </div>

            <div className="pt-4 border-t border-border-light space-y-4">
              <h3 className="text-heading-lg text-text-primary">What I Focus On</h3>
              <div className="grid gap-4">
                {focusAreas.map((area, index) => {
                  const Icon = iconComponents[area.icon as keyof typeof iconComponents] || Code;
                  return (
                    <motion.div
                      key={area.id}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                      className="flex items-start gap-4 p-4 bg-surface-primary border border-border-light rounded-radius-lg hover:border-border-medium transition-colors"
                    >
                      <div className="flex-shrink-0 w-10 h-10 rounded-radius-md bg-accent-primary-light flex items-center justify-center">
                        <Icon className="w-5 h-5 text-accent-primary" aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="text-heading-sm text-text-primary mb-1">{area.title}</h4>
                        <p className="text-body-sm text-text-secondary">{area.description}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-conic from-accent-primary/10 via-transparent to-accent-primary/10 rounded-radius-2xl blur-xl animate-spin-slow" aria-hidden="true" />
              <div className="relative aspect-square rounded-radius-2xl bg-surface-primary border border-border-light overflow-hidden shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/5 via-transparent to-transparent" aria-hidden="true" />
                <div className="relative flex items-center justify-center h-full p-8">
                  <div className="text-center space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="p-4 bg-background-secondary rounded-radius-lg">
                        <div className="text-3xl font-bold text-accent-primary">5+</div>
                        <div className="text-caption text-text-secondary mt-1">Projects Built</div>
                      </div>
                      <div className="p-4 bg-background-secondary rounded-radius-lg">
                        <div className="text-3xl font-bold text-category-ai">3</div>
                        <div className="text-caption text-text-secondary mt-1">Internships</div>
                      </div>
                      <div className="p-4 bg-background-secondary rounded-radius-lg">
                        <div className="text-3xl font-bold text-category-ml">15+</div>
                        <div className="text-caption text-text-secondary mt-1">Technologies</div>
                      </div>
                      <div className="p-4 bg-background-secondary rounded-radius-lg">
                        <div className="text-3xl font-bold text-category-genai">4</div>
                        <div className="text-caption text-text-secondary mt-1">Focus Areas</div>
                      </div>
                    </div>
                    <div className="pt-4 border-t border-border-light">
                      <p className="text-body text-text-secondary">
                        Continuously learning and building with modern tools and frameworks
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}