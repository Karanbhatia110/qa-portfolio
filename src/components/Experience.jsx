import { motion } from 'framer-motion';
import { ArrowUpRight, Briefcase, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCE_LIST, SHOW_EXPERIENCE } from '../data/portfolioData';

/**
 * Controlled by SHOW_EXPERIENCE in src/data/portfolioData.js
 */
export default function Experience() {
  if (!SHOW_EXPERIENCE || EXPERIENCE_LIST.length === 0) {
    return null;
  }

  return (
    <section id="experience" className="section">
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
            Work Experience
          </span>
          <h2 className="section-title">QA Experience</h2>
        </motion.div>

        <div className="experience-list">
          {EXPERIENCE_LIST.map((role, idx) => (
            <motion.article
              key={role.id}
              className="experience-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <div className="experience-head">
                <div className="experience-title-block">
                  <div className="experience-role">
                    <span className="experience-icon-box" aria-hidden="true">
                      <Briefcase size={17} />
                    </span>
                    <div>
                      <h3 className="experience-role-text">{role.role}</h3>
                      <div className="experience-meta-row">
                        {role.companyUrl ? (
                          <a
                            href={role.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="experience-company-link"
                          >
                            {role.company}
                            <ArrowUpRight size={14} />
                          </a>
                        ) : (
                          <span className="experience-company">{role.company}</span>
                        )}
                        {role.location && (
                          <span className="experience-location">
                            <MapPin size={13} />
                            {role.location}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="experience-period-wrap">
                  {role.isCurrent && (
                    <span className="experience-current-badge">
                      <span className="pulse-dot-sm" aria-hidden="true" />
                      Current Role
                    </span>
                  )}
                  <span className="experience-period">{role.period}</span>
                </div>
              </div>

              {role.summary && (
                <p className="experience-summary">{role.summary}</p>
              )}

              {role.highlights?.length > 0 && (
                <ul className="experience-bullets">
                  {role.highlights.map((item) => (
                    <li key={item} className="experience-bullet-row">
                      <CheckCircle2
                        size={16}
                        className="experience-check-icon"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {role.tools?.length > 0 && (
                <ul className="project-tags" style={{ marginTop: 18 }}>
                  {role.tools.map((tool) => (
                    <li key={tool} className="tag">
                      {tool}
                    </li>
                  ))}
                </ul>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
