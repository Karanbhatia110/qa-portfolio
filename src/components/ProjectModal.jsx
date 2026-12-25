import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="qa-modal-title"
        >
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Close QA notes"
            >
              <X size={18} />
            </button>

            <h3 id="qa-modal-title" className="modal-title">
              {project.name}
            </h3>
            <div className="modal-sub">{project.subtitle}</div>

            <div className="modal-section">
              <div className="modal-section-label">Testing Focus</div>
              <ul className="project-tags">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className={`tag ${tag === 'Negative Testing' ? 'amber' : ''}`}
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            <div className="modal-section">
              <div className="modal-section-label">Modules Covered</div>
              <ul className="chip-list">
                {project.modules.map((mod) => (
                  <li key={mod} className="skill-chip">
                    {mod}
                  </li>
                ))}
              </ul>
            </div>

            <div className="modal-section">
              <div className="modal-section-label">QA Work Completed</div>
              <ul className="modal-bullets">
                {project.highlights.map((bullet) => (
                  <li key={bullet} className="modal-bullet">
                    <CheckCircle2 size={17} className="modal-bullet-icon" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="modal-actions">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Open Live Application
                <ArrowUpRight size={16} />
              </a>
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
