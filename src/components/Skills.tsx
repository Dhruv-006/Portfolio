'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Sparkles, BarChart2, Code, Server, Smartphone, Database, GitBranch, ChevronDown, ChevronUp } from 'lucide-react';
import { skillCategories, focusAreas } from '@/data/skills';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const categoryIcons = {
  Code,
  Brain,
  Sparkles,
  Layers: Server,
  Smartphone,
  Database,
  GitBranch,
  BarChart2,
};

export function Skills() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const toggleCategory = (name: string) => {
    setExpandedCategory(expandedCategory === name ? null : name);
  };

  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-content-narrow mx-auto text-center mb-16"
        >
          <h2 id="skills-heading" className="section-heading">Technical Skills</h2>
          <p className="section-subheading">
            Technologies and frameworks I work with, organized by domain. Proficiency levels reflect
            hands-on project experience and continuous learning.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="space-y-8"
        >
          {skillCategories.map((category, catIndex) => {
            const CategoryIcon = categoryIcons[category.icon as keyof typeof categoryIcons];
            return (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              className="card-elevated overflow-hidden"
            >
              <button
                onClick={() => toggleCategory(category.name)}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-background-secondary transition-colors duration-fast"
                aria-expanded={expandedCategory === category.name}
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-radius-lg bg-accent-primary-light flex items-center justify-center flex-shrink-0">
                    {CategoryIcon && (
                      <CategoryIcon
                        className="w-5 h-5 text-accent-primary"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div>
                    <h3 className="text-heading-md text-text-primary font-semibold">{category.name}</h3>
                    <p className="text-caption text-text-tertiary mt-0.5">
                      {category.skills.filter(s => s.verified).length} verified skills
                    </p>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: expandedCategory === category.name ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-text-tertiary flex-shrink-0"
                >
                  <ChevronDown className="w-5 h-5" aria-hidden="true" />
                </motion.div>
              </button>

              <AnimatePresence>
                {expandedCategory === category.name && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="px-6 pb-6 border-t border-border-light"
                  >
                    <div className="flex flex-wrap gap-3 mt-5">
                      {category.skills.map((skill, skillIndex) => (
                        <motion.span
                          key={skill.name}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: skillIndex * 0.05 }}
                          className={cn(
                            'tag',
                            skill.proficiency === 'advanced' && 'bg-accent-primary-light text-accent-primary',
                            skill.proficiency === 'intermediate' && 'bg-category-ai/10 text-category-ai',
                            skill.proficiency === 'beginner' && 'bg-background-tertiary text-text-secondary'
                          )}
                        >
                          {skill.name}
                          {skill.proficiency && (
                            <span className="ml-1.5 text-[10px] opacity-70">
                              {skill.proficiency.charAt(0).toUpperCase() + skill.proficiency.slice(1)}
                            </span>
                          )}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
            );
          })}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="pt-8 border-t border-border-light"
          >
            <h3 className="text-heading-lg text-text-primary text-center mb-8">Focus Areas</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {focusAreas.map((area, index) => {
                const Icon = categoryIcons[area.icon as keyof typeof categoryIcons] || Code;
                return (
                  <motion.div
                    key={area.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="card p-6 text-center hover:border-border-medium hover:shadow-md transition-all duration-normal"
                  >
                    <div className="w-12 h-12 mx-auto mb-4 rounded-radius-lg bg-accent-primary-light flex items-center justify-center">
                      <Icon className="w-6 h-6 text-accent-primary" aria-hidden="true" />
                    </div>
                    <h4 className="text-heading-sm text-text-primary mb-2">{area.title}</h4>
                    <p className="text-body-sm text-text-secondary">{area.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}