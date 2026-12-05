'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import { projects, featuredProjects, categoryLabels } from '@/data/projects';
import { ProjectCard } from './ProjectCard';
import type { Project } from '@/types';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filterCategory, setFilterCategory] = useState<'all' | Project['category']>('all');

  const filteredProjects = filterCategory === 'all'
    ? featuredProjects
    : featuredProjects.filter(p => p.category === filterCategory);

  const categories: { value: 'all' | Project['category']; label: string }[] = [
    { value: 'all', label: 'All Projects' },
    { value: 'genai', label: 'Generative AI' },
    { value: 'ai', label: 'AI / ML' },
    { value: 'ml', label: 'Machine Learning' },
    { value: 'software', label: 'Software' },
  ];

  const closeModal = () => setSelectedProject(null);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft' && selectedProject) navigateProject(-1);
    if (e.key === 'ArrowRight' && selectedProject) navigateProject(1);
  };

  const navigateProject = (direction: number) => {
    if (!selectedProject) return;
    const currentIndex = featuredProjects.findIndex(p => p.id === selectedProject.id);
    const nextIndex = (currentIndex + direction + featuredProjects.length) % featuredProjects.length;
    setSelectedProject(featuredProjects[nextIndex]);
  };

  return (
    <>
      <section id="projects" className="section bg-background-secondary" aria-labelledby="projects-heading">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-content-narrow mx-auto text-center mb-12"
          >
            <h2 id="projects-heading" className="section-heading">Featured Projects</h2>
            <p className="section-subheading">
              A selection of projects demonstrating applied AI/ML, Generative AI, and software development skills.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap justify-center gap-2 mb-12"
            role="group"
            aria-label="Filter projects by category"
          >
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setFilterCategory(cat.value)}
                className={cn(
                  'px-4 py-2 rounded-radius-md text-body-sm font-medium transition-all duration-fast',
                  filterCategory === cat.value
                    ? 'bg-accent-primary text-text-inverse shadow-sm'
                    : 'bg-surface-primary border border-border-light text-text-secondary hover:text-text-primary hover:border-border-medium'
                )}
                aria-pressed={filterCategory === cat.value}
              >
                {cat.label}
              </button>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onViewDetails={setSelectedProject}
              />
            ))}
            {filteredProjects.length === 0 && (
              <div className="col-span-full text-center py-12">
                <p className="text-text-secondary">No projects found for this category.</p>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onKeyDown={handleKeyDown}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-surface-primary border border-border-light rounded-radius-xl shadow-elevated"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-10 p-2 rounded-radius-lg bg-background-tertiary text-text-secondary hover:text-text-primary hover:bg-background-secondary transition-colors"
                aria-label="Close project details"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="p-6 lg:p-8">
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={cn('tag', categoryLabels[selectedProject.category].color)}>
                        {categoryLabels[selectedProject.category].label}
                      </span>
                    </div>
                    <h2 id="project-modal-title" className="text-display-md text-text-primary mb-2">
                      {selectedProject.title}
                    </h2>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary btn-sm"
                        aria-label={`View ${selectedProject.title} on GitHub`}
                      >
                        <Github className="w-4 h-4" aria-hidden="true" />
                        Code
                      </a>
                    )}
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary btn-sm"
                        aria-label={`View ${selectedProject.title} live demo`}
                      >
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>

                {selectedProject.screenshots.length > 0 && (
                  <div className="mb-6 rounded-radius-lg overflow-hidden border border-border-light">
                    <img
                      src={selectedProject.screenshots[0]}
                      alt={`${selectedProject.title} screenshot`}
                      className="w-full h-auto"
                    />
                  </div>
                )}

                <div className="space-y-6">
                  {selectedProject.fullDescription && (
                    <div>
                      <h3 className="text-heading-sm text-text-primary mb-3">Overview</h3>
                      <p className="text-body text-text-secondary leading-relaxed">{selectedProject.fullDescription}</p>
                    </div>
                  )}

                  {selectedProject.problemStatement && (
                    <div>
                      <h3 className="text-heading-sm text-text-primary mb-3">Problem Statement</h3>
                      <p className="text-body text-text-secondary leading-relaxed">{selectedProject.problemStatement}</p>
                    </div>
                  )}

                  {selectedProject.objective && (
                    <div>
                      <h3 className="text-heading-sm text-text-primary mb-3">Objective</h3>
                      <p className="text-body text-text-secondary leading-relaxed">{selectedProject.objective}</p>
                    </div>
                  )}

                  {selectedProject.features.length > 0 && (
                    <div>
                      <h3 className="text-heading-sm text-text-primary mb-3">Key Features</h3>
                      <ul className="space-y-2">
                        {selectedProject.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-3 text-body text-text-secondary">
                            <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-accent-primary mt-2" aria-hidden="true" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {selectedProject.technologies.length > 0 && (
                    <div>
                      <h3 className="text-heading-sm text-text-primary mb-3">Technologies</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.technologies.map((tech) => (
                          <span key={tech} className="tag bg-background-tertiary text-text-secondary">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedProject.implementationApproach && (
                    <div>
                      <h3 className="text-heading-sm text-text-primary mb-3">Implementation Approach</h3>
                      <p className="text-body text-text-secondary leading-relaxed">{selectedProject.implementationApproach}</p>
                    </div>
                  )}

                  {selectedProject.challenges && selectedProject.challenges.length > 0 && (
                    <div>
                      <h3 className="text-heading-sm text-text-primary mb-3">Challenges Encountered</h3>
                      <ul className="space-y-2">
                        {selectedProject.challenges.map((challenge, i) => (
                          <li key={i} className="flex items-start gap-3 text-body text-text-secondary">
                            <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-status-warning mt-2" aria-hidden="true" />
                            {challenge}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {selectedProject.resultsAndLearnings && selectedProject.resultsAndLearnings.length > 0 && (
                    <div>
                      <h3 className="text-heading-sm text-text-primary mb-3">Results & Learnings</h3>
                      <ul className="space-y-2">
                        {selectedProject.resultsAndLearnings.map((result, i) => (
                          <li key={i} className="flex items-start gap-3 text-body text-text-secondary">
                            <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-status-success mt-2" aria-hidden="true" />
                            {result}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-8 pt-6 border-t border-border-light flex items-center justify-between">
                  <button
                    onClick={() => navigateProject(-1)}
                    className="btn-ghost btn-sm group"
                    aria-label="Previous project"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Previous</span>
                  </button>
                  <button
                    onClick={() => navigateProject(1)}
                    className="btn-ghost btn-sm group"
                    aria-label="Next project"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}