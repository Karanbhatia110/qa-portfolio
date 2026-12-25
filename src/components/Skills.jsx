import { motion } from 'framer-motion';
import {
  Bug,
  ClipboardCheck,
  Database,
  FileSpreadsheet,
  Layers,
  TerminalSquare,
} from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';

const ICON_MAP = {
  testing: ClipboardCheck,
  types: Layers,
  automation: TerminalSquare,
  database: Database,
  tools: FileSpreadsheet,
  defect: Bug,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Skill Summary
          </span>
          <h2 className="section-title">QA fundamentals &amp; testing toolkit</h2>
          <p className="section-subtitle">
            Core manual testing practices, testing types, SQL validation, defect lifecycle
            management, and foundational Selenium automation.
          </p>
        </motion.div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = ICON_MAP[group.id] ?? ClipboardCheck;
            return (
              <motion.article
                key={group.id}
                className="skill-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: idx * 0.05 }}
              >
                <div className="skill-card-head">
                  <span className="skill-icon-box" aria-hidden="true">
                    <Icon size={18} strokeWidth={2} />
                  </span>
                  <h3 className="skill-category">{group.category}</h3>
                </div>
                <ul className="chip-list">
                  {group.items.map((item) => (
                    <li key={item} className="skill-chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
