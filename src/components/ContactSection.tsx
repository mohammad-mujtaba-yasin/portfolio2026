import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="ref-contact" aria-labelledby="contact-heading">
      <div className="ref-contact-bg" aria-hidden="true" />
      <div className="ref-contact-scrim" aria-hidden="true" />

      <div className="ref-contact-grid">
        <div className="ref-contact-left">
          <span className="ref-status-pill">
            <span className="ref-emerald-wrap" aria-hidden="true">
              <span className="ref-emerald-halo" />
              <span className="ref-emerald-dot" />
            </span>
            AVAILABLE FOR INTERNSHIPS
          </span>

          <h2 id="contact-heading" className="ref-contact-title metallic-text">
            Get in touch
          </h2>

          <p className="ref-contact-copy">
            Open for AI/ML, Python, data-pipeline, and full-stack web internship opportunities and
            collaborations — email or LinkedIn gets the fastest reply.
          </p>

          <div className="ref-project-btns">
            <a href={`mailto:${PROFILE.email}`} className="ref-pill-accent">
              <Mail size={16} aria-hidden="true" />
              Send an email
            </a>

            <button
              type="button"
              className={`ref-pill-outline ${copied ? 'is-copied' : ''}`}
              onClick={handleCopy}
            >
              {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
              {copied ? 'Email copied' : 'Copy email'}
            </button>
          </div>
        </div>

        <div className="ref-contact-card">
          <div className="ref-contact-row">
            <div>
              <span className="ref-contact-label">EMAIL</span>
              <a href={`mailto:${PROFILE.email}`} className="ref-contact-value hover-rule">
                {PROFILE.email}
              </a>
            </div>
          </div>

          <div className="ref-contact-row">
            <div>
              <span className="ref-contact-label">PHONE</span>
              <a href={PROFILE.phoneHref} className="ref-contact-value hover-rule">
                {PROFILE.phone}
              </a>
            </div>
          </div>

          <div className="ref-contact-row">
            <div>
              <span className="ref-contact-label">BASED IN</span>
              <span className="ref-contact-value">{PROFILE.location}</span>
            </div>
          </div>

          <div className="ref-contact-row">
            <div>
              <span className="ref-contact-label">ELSEWHERE</span>
              <div className="ref-icon-circles">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ref-icon-circle"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ref-icon-circle"
                  aria-label="GitHub"
                >
                  <Github size={18} aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="ref-icon-circle"
                  aria-label="Email"
                >
                  <Mail size={18} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="ref-footer">
        <span>&copy; 2026 {PROFILE.name}. All rights reserved.</span>

        <nav className="ref-footer-nav" aria-label="Footer">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#service">Skills</a>
          <a href="#project">Projects</a>
          <span className="ref-footer-sep" aria-hidden="true" />
          <a href="#credentials">Credentials</a>
          <a href="#contact">Contact</a>
        </nav>
      </footer>
    </section>
  );
}
