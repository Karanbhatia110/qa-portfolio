import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="section" style={{ paddingBottom: 56 }}>
      <div className="container">
        <motion.div
          className="contact-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <div className="contact-eyebrow">Get In Touch</div>
            <h2 className="contact-title">Let&apos;s talk about Quality Assurance.</h2>
            <p className="contact-text">
              {PROFILE.focusLine} Reach out via email or LinkedIn, or grab a copy of my
              latest QA resume.
            </p>
            <div className="contact-meta">
              <MapPin size={15} />
              {PROFILE.location}
            </div>
          </div>

          <div className="contact-actions">
            <a href={`mailto:${PROFILE.email}`} className="btn contact-btn-light">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
                <Mail size={16} />
                {PROFILE.email}
              </span>
              <ArrowUpRight size={16} />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn contact-btn-outline"
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Email copied to clipboard' : 'Copy email address'}
              </span>
            </button>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn contact-btn-outline"
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
                <Linkedin size={16} />
                Connect on LinkedIn
              </span>
              <ArrowUpRight size={16} />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn contact-btn-outline"
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
                <Github size={16} />
                View GitHub Profile
              </span>
              <ArrowUpRight size={16} />
            </a>

            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFileName}
              className="btn contact-btn-outline"
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
                <Download size={16} />
                Download QA Resume (PDF)
              </span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
