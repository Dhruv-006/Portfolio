'use client';

import { motion } from 'framer-motion';
import { Github, ExternalLink, Code, Brain, Sparkles, Layers, ChevronRight } from 'lucide-react';
import type { Project } from '@/types';
import { categoryLabels } from '@/data/projects';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  project: Project;
  index: number;
  onViewDetails?: (project: Project) => void;
}

const categoryIcons = {
  ai: Brain,
  ml: BarChart2,
  genai: Sparkles,
  software: Layers,
};

function BarChart2({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v18h18" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 16l4-4 4 4 6-6" />
    </svg>
  );
}

export function ProjectCard({ project, index, onViewDetails }: ProjectCardProps) {
  const categoryInfo = categoryLabels[project.category];
  const CategoryIcon = categoryIcons[project.category] || Code;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card-elevated group overflow-hidden"
      tabIndex={0}
      role="button"
      onKeyDown={(e) => e.key === 'Enter' && onViewDetails?.(project)}
      onClick={() => onViewDetails?.(project)}
    >
      <div className="relative aspect-video overflow-hidden bg-background-secondary">
        {project.screenshots[0] ? (
          <motion.img
            src={project.screenshots[0]}
            alt={`${project.title} screenshot`}
            className="w-full h-full object-cover transition-transform duration-slow group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-background-secondary">
            <CategoryIcon className="w-12 h-12 text-border-medium" aria-hidden="true" />
          </div>
        )}
        <div className="absolute top-4 left-4 flex gap-2">
          <span className={cn('tag', categoryInfo.color)}>{categoryInfo.label}</span>
        </div>
        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-normal">
          <button
            className="p-2 rounded-radius-lg bg-background-primary/90 backdrop-blur-sm text-text-secondary hover:text-text-primary transition-colors"
            onClick={(e) => e.stopPropagation()}
            aria-label={`View ${project.title} details`}
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h3 className="text-heading-md text-text-primary group-hover:text-accent-primary transition-colors duration-fast">
              {project.title}
            </h3>
          </div>
        </div>

        <p className="text-body text-text-secondary line-clamp-3">
          {project.shortDescription}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.technologies.slice(0, 5).map((tech) => (
            <span key={tech} className="tag bg-background-tertiary text-text-secondary">
              {tech}
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span className="tag bg-background-tertiary text-text-tertiary">
              +{project.technologies.length - 5} more
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 pt-2 border-t border-border-light">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost btn-sm group"
              onClick={(e) => e.stopPropagation()}
              aria-label={`View ${project.title} on GitHub`}
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              <span>Code</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary btn-sm group"
              onClick={(e) => e.stopPropagation()}
              aria-label={`View ${project.title} live demo`}
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          )}
          {(!project.githubUrl && !project.liveUrl) && (
            <button
              className="btn-ghost btn-sm text-text-tertiary cursor-default"
              onClick={(e) => e.stopPropagation()}
              disabled
            >
              <Code className="w-4 h-4" aria-hidden="true" />
              <span>Private</span>
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}