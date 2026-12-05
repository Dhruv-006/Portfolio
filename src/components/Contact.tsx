'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { Mail, Linkedin, Github, Send, Loader2, CheckCircle, AlertCircle, MapPin } from 'lucide-react';
import { useState } from 'react';
import { contactFormSchema, type ContactFormInput, validateContactForm, sanitizeInput } from '@/lib/validation';
import { SOCIAL_LINKS } from '@/lib/utils';
import { cn } from '@/lib/utils';

export function Contact() {
  const [formData, setFormData] = useState<ContactFormInput>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactFormInput, boolean>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const sanitized = sanitizeInput(value);
    setFormData(prev => ({ ...prev, [name]: sanitized }));

    if (touched[name as keyof ContactFormInput]) {
      const fieldError = validateContactForm({ ...formData, [name]: sanitized }).error?.issues.find(
        issue => issue.path[0] === name
      );
      setErrors(prev => ({ ...prev, [name]: fieldError?.message }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));

    const fieldError = validateContactForm(formData).error?.issues.find(
      issue => issue.path[0] === name
    );
    setErrors(prev => ({ ...prev, [name]: fieldError?.message }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validation = validateContactForm(formData);
    if (!validation.success) {
      const fieldErrors: Partial<Record<keyof ContactFormInput, string>> = {};
      validation.error.issues.forEach(issue => {
        fieldErrors[issue.path[0] as keyof ContactFormInput] = issue.message;
      });
      setErrors(fieldErrors);
      setTouched({
        name: true,
        email: true,
        subject: true,
        message: true,
      });
      return;
    }

    setStatus('submitting');
    setStatusMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setStatusMessage('Thank you for your message! I\'ll get back to you soon.');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTouched({});
        setErrors({});
      } else {
        setStatus('error');
        setStatusMessage(data.message || 'Something went wrong. Please try again later.');
      }
    } catch {
      setStatus('error');
      setStatusMessage('Network error. Please check your connection and try again.');
    }
  };

  const { scrollY } = useScroll();
  const yTransform = useTransform(scrollY, [0, 500], [0, 50]);

  return (
    <section id="contact" className="section relative overflow-hidden" aria-labelledby="contact-heading">
      <motion.div
        style={{ y: yTransform }}
        className="absolute inset-0 bg-gradient-to-b from-accent-primary/5 via-transparent to-transparent"
        aria-hidden="true"
      />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-content-narrow mx-auto text-center mb-16"
        >
          <h2 id="contact-heading" className="section-heading">Let's Build Something Meaningful</h2>
          <p className="section-subheading">
            I'm interested in connecting with developers, engineers, and organizations working on innovative
            technology and AI-driven solutions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="space-y-8"
          >
            <div className="card-elevated p-6">
              <h3 className="text-heading-md text-text-primary mb-6">Get In Touch</h3>
              <div className="space-y-6">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    className="flex items-center gap-4 p-4 bg-surface-primary border border-border-light rounded-radius-lg hover:border-border-medium hover:shadow-md transition-all duration-normal group"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.ariaLabel}
                  >
                    <div className="w-11 h-11 rounded-radius-lg bg-accent-primary-light flex items-center justify-center flex-shrink-0 group-hover:bg-accent-primary group-hover:text-text-inverse transition-colors">
                      {social.icon === 'Github' && <Github className="w-5 h-5 text-accent-primary group-hover:text-text-inverse" aria-hidden="true" />}
                      {social.icon === 'Linkedin' && <Linkedin className="w-5 h-5 text-accent-primary group-hover:text-text-inverse" aria-hidden="true" />}
                      {social.icon === 'Mail' && <Mail className="w-5 h-5 text-accent-primary group-hover:text-text-inverse" aria-hidden="true" />}
                    </div>
                    <div>
                      <p className="text-caption text-text-tertiary">Connect via {social.label}</p>
                      <p className="text-body text-text-primary">{social.label === 'Email' ? 'dhruv.tapaniya@example.com' : social.url.replace('https://', '')}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="card-elevated p-6">
              <h3 className="text-heading-md text-text-primary mb-4">Location & Availability</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-radius-lg bg-accent-primary-light flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-accent-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-caption text-text-tertiary">Based in</p>
                    <p className="text-body text-text-primary">Gujarat, India</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-radius-lg bg-category-software/10 flex items-center justify-center flex-shrink-0">
                    <Send className="w-5 h-5 text-category-software" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-caption text-text-tertiary">Open to</p>
                    <p className="text-body text-text-primary">AI/ML Internships, Entry-level Roles, Remote Work</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-radius-lg bg-category-ml/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-category-ml" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-caption text-text-tertiary">Preferred start</p>
                    <p className="text-body text-text-primary">Immediate</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="card-elevated p-6 lg:p-8 space-y-6" noValidate>
              <div>
                <label htmlFor="name" className="label">
                  Name <span className="text-accent-primary" aria-hidden="true">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={cn('input', touched.name && errors.name && 'border-status-error focus:border-status-error focus:ring-status-error/20')}
                  placeholder="Your name"
                  aria-invalid={touched.name && !!errors.name}
                  aria-describedby={touched.name && errors.name ? 'name-error' : undefined}
                  disabled={status === 'submitting'}
                />
                {touched.name && errors.name && (
                  <p id="name-error" className="mt-1.5 text-body-sm text-status-error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="label">
                  Email <span className="text-accent-primary" aria-hidden="true">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={cn('input', touched.email && errors.email && 'border-status-error focus:border-status-error focus:ring-status-error/20')}
                  placeholder="your@email.com"
                  aria-invalid={touched.email && !!errors.email}
                  aria-describedby={touched.email && errors.email ? 'email-error' : undefined}
                  disabled={status === 'submitting'}
                />
                {touched.email && errors.email && (
                  <p id="email-error" className="mt-1.5 text-body-sm text-status-error" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="subject" className="label">
                  Subject <span className="text-accent-primary" aria-hidden="true">*</span>
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={cn('input', touched.subject && errors.subject && 'border-status-error focus:border-status-error focus:ring-status-error/20')}
                  placeholder="Project inquiry, collaboration, etc."
                  aria-invalid={touched.subject && !!errors.subject}
                  aria-describedby={touched.subject && errors.subject ? 'subject-error' : undefined}
                  disabled={status === 'submitting'}
                />
                {touched.subject && errors.subject && (
                  <p id="subject-error" className="mt-1.5 text-body-sm text-status-error" role="alert">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="label">
                  Message <span className="text-accent-primary" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  rows={5}
                  className={cn('input resize-y min-h-[140px]', touched.message && errors.message && 'border-status-error focus:border-status-error focus:ring-status-error/20')}
                  placeholder="Tell me about your project, opportunity, or just say hello..."
                  aria-invalid={touched.message && !!errors.message}
                  aria-describedby={touched.message && errors.message ? 'message-error' : undefined}
                  disabled={status === 'submitting'}
                />
                {touched.message && errors.message && (
                  <p id="message-error" className="mt-1.5 text-body-sm text-status-error" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="btn-primary w-full"
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-5 h-5" aria-hidden="true" />
                  </>
                )}
              </button>

              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-3 p-4 bg-status-successLight border border-status-success/20 rounded-radius-lg"
                  role="status"
                >
                  <CheckCircle className="w-5 h-5 text-status-success flex-shrink-0" aria-hidden="true" />
                  <p className="text-body-sm text-status-success">{statusMessage}</p>
                </motion.div>
              )}

              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-3 p-4 bg-status-errorLight border border-status-error/20 rounded-radius-lg"
                  role="alert"
                >
                  <AlertCircle className="w-5 h-5 text-status-error flex-shrink-0" aria-hidden="true" />
                  <p className="text-body-sm text-status-error">{statusMessage}</p>
                </motion.div>
              )}

              <p className="text-caption text-text-tertiary text-center">
                By submitting this form, you agree to your data being processed in accordance with our privacy practices.
                No spam, ever.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}