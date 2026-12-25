import { motion } from 'framer-motion';
import { ArrowDown, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import TestSuitePreview from './TestSuitePreview';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.div
            className="status-pill"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="pulse-dot" aria-hidden="true" />
            {PROFILE.role} · Manual &amp; Web Testing
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            Testing software until every flow{' '}
            <span className="hero-title-accent">holds up.</span>
          </motion.h1>

          <motion.p
            className="hero-summary"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            Hi, I&apos;m <strong>{PROFILE.name}</strong>. {PROFILE.summary}
          </motion.p>

          <motion.div
            className="hero-cta-row"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <a href="#projects" className="btn btn-primary">
              View Tested Projects
              <ArrowDown size={16} />
            </a>
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFileName}
              className="btn btn-secondary"
            >
              <Download size={16} />
              Download Resume
            </a>
          </motion.div>

          <motion.div
            className="hero-links"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.28 }}
          >
            <a href={`mailto:${PROFILE.email}`} className="hero-link">
              <Mail size={15} />
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-link"
            >
              <Linkedin size={15} />
              LinkedIn
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-link"
            >
              <Github size={15} />
              GitHub
            </a>
            <span className="hero-link">
              <MapPin size={15} />
              {PROFILE.location}
            </span>
          </motion.div>
        </div>

        <TestSuitePreview />
      </div>
    </section>
  );
}
