'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import { NAV_LINKS, SOCIAL_LINKS } from '@/lib/utils';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('#home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    const handleSectionChange = () => {
      const sections = NAV_LINKS.map(link => link.href);
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.querySelector(section);
        if (element instanceof HTMLElement) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('scroll', handleSectionChange, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scroll', handleSectionChange);
    };
  }, []);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-normal ease-out',
        isScrolled
          ? 'bg-background-primary/90 backdrop-blur-md border-b border-border-light shadow-sm'
          : 'bg-transparent'
      )}
      role="banner"
    >
      <nav className="container" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 lg:h-18">
          <Link
            href="#home"
            className="flex items-center gap-2 font-semibold text-heading-sm text-text-primary hover:opacity-80 transition-opacity"
            aria-label="Dhruv Tapaniya - Home"
          >
            <span className="text-accent-primary">DT</span>
            <span className="hidden sm:block">Dhruv Tapaniya</span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'relative text-body-sm font-medium transition-colors duration-fast',
                  'after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:bg-accent-primary after:scale-x-0 after:origin-bottom-right after:transition-transform after:duration-normal hover:after:scale-x-100 hover:after:origin-bottom-left',
                  activeSection === link.href
                    ? 'text-accent-primary after:scale-x-100'
                    : 'text-text-secondary hover:text-text-primary'
                )}
                onClick={closeMobileMenu}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            {SOCIAL_LINKS.slice(0, 2).map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-radius-md text-text-secondary hover:text-text-primary hover:bg-background-tertiary transition-all duration-fast"
                aria-label={social.ariaLabel}
              >
                {social.icon === 'Github' && <Github className="w-5 h-5" />}
                {social.icon === 'Linkedin' && <Linkedin className="w-5 h-5" />}
                {social.icon === 'Mail' && <Mail className="w-5 h-5" />}
              </a>
            ))}
          </div>

          <button
            className="lg:hidden p-2 rounded-radius-md text-text-secondary hover:text-text-primary hover:bg-background-tertiary transition-all duration-fast"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-menu"
              className="lg:hidden overflow-hidden border-t border-border-light bg-background-primary"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              <div className="py-6 space-y-4">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                        'block px-2 py-3 text-body font-medium rounded-radius-md transition-colors duration-fast',
                        activeSection === link.href
                          ? 'bg-accent-primary-light text-accent-primary'
                          : 'text-text-secondary hover:text-text-primary hover:bg-background-tertiary'
                      )}
                    onClick={closeMobileMenu}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-4 border-t border-border-light flex items-center gap-4">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-radius-md text-text-secondary hover:text-text-primary hover:bg-background-tertiary transition-all duration-fast"
                      aria-label={social.ariaLabel}
                    >
                      {social.icon === 'Github' && <Github className="w-5 h-5" />}
                      {social.icon === 'Linkedin' && <Linkedin className="w-5 h-5" />}
                      {social.icon === 'Mail' && <Mail className="w-5 h-5" />}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}