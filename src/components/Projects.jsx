import { useState } from 'react';
import { motion } from 'framer-motion';
import { PROJECT_FILTERS, PROJECTS } from '../data/portfolioData';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.filters.includes(activeFilter));

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="projects-top">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
          >
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Tested Projects
            </span>
            <h2 className="section-title">Web applications I&apos;ve tested</h2>
            <p className="section-subtitle">
              Real projects from my QA resume. Open any card to inspect the testing scope
              and modules covered, or visit the live site directly.
            </p>
          </motion.div>

          <div className="filter-bar" role="tablist" aria-label="Filter projects by testing type">
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-btn ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="filter-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="filter-btn-label">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          key={activeFilter}
          className="projects-grid"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
        >
          {filtered.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onInspect={setSelectedProject}
            />
          ))}
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
