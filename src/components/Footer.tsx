import Link from 'next/link';
import { Github, Linkedin, Mail, ArrowUpRight, MapPin } from 'lucide-react';
import { NAV_LINKS, SOCIAL_LINKS } from '@/lib/utils';
import { cn } from '@/lib/utils';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background-secondary border-t border-border-light" role="contentinfo">
      <div className="container py-12 lg:py-16">
        <div className="grid lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          <div className="lg:col-span-2">
            <Link
              href="#home"
              className="flex items-center gap-2 font-semibold text-heading-sm text-text-primary hover:opacity-80 transition-opacity mb-4 inline-block"
              aria-label="Dhruv Tapaniya - Home"
            >
              <span className="text-accent-primary">DT</span>
              <span>Dhruv Tapaniya</span>
            </Link>
            <p className="text-body text-text-secondary max-w-xs mb-6">
              Aspiring AI/ML Engineer & Software Developer building intelligent solutions
              through artificial intelligence and practical software engineering.
            </p>
            <div className="flex items-center gap-4">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-radius-md bg-surface-primary border border-border-light text-text-secondary hover:text-accent-primary hover:border-accent-primary/50 hover:bg-accent-primary/5 transition-all duration-fast"
                  aria-label={social.ariaLabel}
                >
                  {social.icon === 'Github' && <Github className="w-5 h-5" />}
                  {social.icon === 'Linkedin' && <Linkedin className="w-5 h-5" />}
                  {social.icon === 'Mail' && <Mail className="w-5 h-5" />}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-heading-sm text-text-primary mb-4">Quick Links</h4>
            <nav aria-label="Footer navigation">
              <ul className="space-y-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-body text-text-secondary hover:text-accent-primary transition-colors duration-fast"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h4 className="text-heading-sm text-text-primary mb-4">Connect</h4>
            <address className="not-italic space-y-3">
              <a
                href="mailto:dhruv.tapaniya@example.com"
                className="flex items-center gap-3 text-body text-text-secondary hover:text-accent-primary transition-colors duration-fast group"
              >
                <Mail className="w-5 h-5 flex-shrink-0 group-hover:text-accent-primary" aria-hidden="true" />
                <span>dhruv.tapaniya@example.com</span>
              </a>
              <div className="flex items-center gap-3 text-body text-text-secondary">
                <MapPin className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                <span>Gujarat, India</span>
              </div>
              <div className="flex items-center gap-3 text-body text-text-secondary">
                <ArrowUpRight className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                <span>Open to opportunities</span>
              </div>
            </address>
          </div>
        </div>

        <div className="pt-8 border-t border-border-light flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-body-sm text-text-tertiary">
            &copy; {currentYear} Dhruv Tapaniya. All rights reserved.
          </p>
          <p className="text-body-sm text-text-tertiary">
            Built with Next.js, TypeScript, Tailwind CSS & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}