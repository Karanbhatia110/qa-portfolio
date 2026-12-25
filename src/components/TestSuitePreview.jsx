import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

export default function TestSuitePreview() {
  const [activeId, setActiveId] = useState(PROJECTS[0].id);
  const current = PROJECTS.find((p) => p.id === activeId) ?? PROJECTS[0];

  return (
    <motion.div
      className="suite-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Interactive QA project coverage preview"
    >
      <div className="suite-topbar">
        <div className="suite-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="suite-label">qa-coverage / interactive</span>
      </div>

      <div className="suite-tabs" role="tablist" aria-label="Switch project checklist">
        {PROJECTS.map((project) => {
          const isActive = project.id === current.id;
          return (
            <button
              key={project.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`suite-tab ${isActive ? 'active' : ''}`}
              onClick={() => setActiveId(project.id)}
            >
              {isActive && (
                <motion.span
                  layoutId="suite-tab-bg"
                  className="suite-tab-bg"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
              <span className="suite-tab-label">{project.name}</span>
            </button>
          );
        })}
      </div>

      <div className="suite-body">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <div className="suite-project-head">
              <div>
                <div className="suite-project-name">{current.name}</div>
                <div className="suite-project-sub">{current.subtitle}</div>
              </div>
            </div>

            <ul className="suite-checklist">
              {current.checklist.map((item, index) => {
                const isAmber = item.area === 'Negative';
                return (
                  <motion.li
                    key={item.label}
                    className="suite-row"
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.22, delay: index * 0.05 }}
                  >
                    <span className="suite-row-left">
                      <CheckCircle2 size={16} className="suite-check-icon" />
                      {item.label}
                    </span>
                    <span className={`suite-area-tag ${isAmber ? 'amber' : ''}`}>
                      {item.area}
                    </span>
                  </motion.li>
                );
              })}
            </ul>

            <div className="suite-footer">
              <span>{current.modules.length} core modules documented</span>
              <a
                href={current.url}
                target="_blank"
                rel="noopener noreferrer"
                className="suite-live-link"
              >
                {current.displayUrl}
                <ArrowUpRight size={13} />
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
