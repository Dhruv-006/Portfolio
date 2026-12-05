'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin, Download, ArrowRight, Briefcase } from 'lucide-react';
import { SOCIAL_LINKS } from '@/lib/utils';
import { cn } from '@/lib/utils';

export function Hero() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-16 lg:pt-20 overflow-hidden" aria-labelledby="hero-heading">
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center lg:text-left"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-radius-lg bg-accent-primary-light text-accent-primary text-body-sm font-medium mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-primary"></span>
              </span>
              Open to AI/ML Internships & Entry-level Roles
            </motion.span>

            <h1 id="hero-heading" className="text-display-xl lg:text-display-lg font-semibold text-text-primary mb-5 text-balance">
              Dhruv Tapaniya
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-heading-md text-text-secondary mb-8 max-w-content-narrow"
            >
              Building Intelligent Solutions Through AI & Software
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="text-body-lg text-text-secondary mb-10 max-w-content-narrow"
            >
              Computer Engineering student focused on Artificial Intelligence, Machine Learning, and building practical software solutions that solve real-world problems.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="flex flex-col sm:flex-row items-center sm:items-center justify-center lg:justify-start gap-4 mb-12"
            >
              <button
                onClick={() => scrollToSection('#projects')}
                className="btn-primary group w-full sm:w-auto"
                aria-label="Explore Projects"
              >
                Explore Projects
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </button>
              <button
                onClick={() => scrollToSection('#contact')}
                className="btn-secondary w-full sm:w-auto"
                aria-label="Contact Me"
              >
                Contact Me
              </button>
              <a
                href="/resume.pdf"
                download
                className="btn-ghost w-full sm:w-auto group flex items-center justify-center gap-2"
                aria-label="Download Resume"
              >
                <Download className="w-5 h-5" aria-hidden="true" />
                Download Resume
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-body-sm text-text-tertiary"
            >
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-accent-primary" aria-hidden="true" />
                <span>Gujarat, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-accent-primary" aria-hidden="true" />
                <span>Available for opportunities</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="flex items-center justify-center lg:justify-start gap-4 mt-8"
            >
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-radius-lg bg-surface-secondary border border-border-light text-text-secondary hover:text-accent-primary hover:border-accent-primary/50 hover:bg-accent-primary/5 transition-all duration-fast"
                  aria-label={social.ariaLabel}
                >
                  {social.icon === 'Github' && <Github className="w-5 h-5" />}
                  {social.icon === 'Linkedin' && <Linkedin className="w-5 h-5" />}
                  {social.icon === 'Mail' && <Mail className="w-5 h-5" />}
                </a>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-conic from-accent-primary/10 via-transparent to-accent-primary/10 rounded-full blur-2xl animate-spin-slow" aria-hidden="true" />
              <div className="relative aspect-square rounded-radius-2xl bg-surface-primary border border-border-light overflow-hidden shadow-elevated">
                <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/5 via-transparent to-transparent" aria-hidden="true" />
                <div className="relative flex items-center justify-center h-full bg-background-secondary">
                  <div className="text-center p-8">
                    <div className="w-24 h-24 mx-auto mb-6 rounded-radius-xl bg-accent-primary-light flex items-center justify-center">
                      <svg className="w-12 h-12 text-accent-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className="text-body text-text-secondary">Profile Photo Placeholder</p>
                    <p className="text-caption text-text-tertiary mt-1">Add professional photograph</p>
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="absolute -bottom-6 -left-6 lg:-left-12 lg:-bottom-8 flex items-center gap-3 px-5 py-4 bg-surface-elevated border border-border-light rounded-radius-xl shadow-lg"
            >
              <div className="w-10 h-10 rounded-radius-lg bg-accent-primary-light flex items-center justify-center">
                <Brain className="w-5 h-5 text-accent-primary" aria-hidden="true" />
              </div>
              <div>
                <p className="text-body-sm font-medium text-text-primary">AI/ML Engineer</p>
                <p className="text-caption text-text-secondary">Aspiring • Computer Engineering</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.5 }}
              className="absolute -top-4 -right-4 lg:-top-6 lg:-right-8 flex items-center gap-3 px-5 py-4 bg-surface-elevated border border-border-light rounded-radius-xl shadow-lg"
            >
              <div className="w-10 h-10 rounded-radius-lg bg-category-software/10 flex items-center justify-center">
                <Code className="w-5 h-5 text-category-software" aria-hidden="true" />
              </div>
              <div className="text-right">
                <p className="text-body-sm font-medium text-text-primary">Software Developer</p>
                <p className="text-caption text-text-secondary">Full-Stack • Flutter & Web</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-subtle"
        aria-hidden="true"
      >
        <svg className="w-6 h-6 text-text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  );
}

function Brain({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9zm0 2c3.87 0 7 3.13 7 7s-3.13 7-7 7-7-3.13-7-7 3.13-7 7-7zm0 2c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6M9 15h4M9 9h6" />
    </svg>
  );
}

function Code({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  );
}