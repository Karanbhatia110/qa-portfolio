import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section">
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
            Education
          </span>
          <h2 className="section-title">Academic background</h2>
        </motion.div>

        <div className="edu-grid">
          {EDUCATION.map((item, idx) => (
            <motion.article
              key={item.id}
              className="edu-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: idx * 0.08 }}
            >
              <div className="edu-top">
                <span className="edu-period">{item.period}</span>
                <span className="edu-badge">{item.note}</span>
              </div>
              <h3 className="edu-degree">{item.degree}</h3>
              <p className="edu-school" style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <GraduationCap size={16} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                {item.institution}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
