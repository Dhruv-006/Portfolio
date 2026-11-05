import { profile } from "@/data/profile";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-[var(--color-bg)] border-t border-[var(--color-border)] py-12 md:py-16 print:hidden">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: branding */}
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="font-sans text-sm font-medium text-[var(--color-ink)]">
              Dhruv Tapaniya
            </span>
            <span className="font-sans text-xs text-[var(--color-ink-muted)]">
              Building Intelligent Solutions with AI &amp; ML.
            </span>
          </div>

          {/* Center: social links */}
          <div className="flex items-center gap-5">
            {profile.githubUrl && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors duration-300 p-1"
                aria-label="GitHub"
              >
                <FaGithub className="w-4 h-4" />
              </a>
            )}
            {profile.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors duration-300 p-1"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="w-4 h-4" />
              </a>
            )}
            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className="text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors duration-300 p-1"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            )}
          </div>

          {/* Right: copyright + optional Sanskrit */}
          <div className="flex items-center gap-3 text-xs text-[var(--color-ink-muted)]">
            <span>© {new Date().getFullYear()} Dhruv Tapaniya</span>
            <span
              className="font-devanagari text-[var(--color-ink-muted)] opacity-40"
              aria-hidden="true"
            >
              ॥
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
