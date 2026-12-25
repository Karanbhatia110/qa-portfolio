import { ArrowUpRight, CheckCircle2, Eye } from 'lucide-react';

function WireframePreview({ motif, displayUrl }) {
  return (
    <div className="project-preview" aria-hidden="true">
      <span className="preview-pass-stamp">
        <CheckCircle2 size={11} />
        Tested Live
      </span>

      <div className="preview-window">
        <div className="pw-bar">
          <div className="pw-dots">
            <i />
            <i />
            <i />
          </div>
          <span className="pw-url">{displayUrl}</span>
        </div>

        {motif === 'marketplace' && (
          <div className="pw-grid">
            <div className="pw-tile accent" />
            <div className="pw-tile" />
            <div className="pw-tile" />
            <div className="pw-tile" />
            <div className="pw-tile accent" />
            <div className="pw-tile" />
          </div>
        )}

        {motif === 'ticketing' && (
          <div className="pw-ticket">
            <div className="pw-ticket-stub">
              <div className="pw-line short" />
              <div className="pw-line soft" />
              <div className="pw-line soft" style={{ width: '75%' }} />
            </div>
            <div className="pw-ticket-side">
              <div className="pw-tile accent" style={{ flex: 1 }} />
              <div className="pw-line" />
            </div>
          </div>
        )}

        {motif === 'webapp' && (
          <div className="pw-app">
            <div className="pw-sidebar">
              <div className="pw-line short" style={{ width: '100%' }} />
              <div className="pw-line soft" />
              <div className="pw-line soft" />
            </div>
            <div className="pw-main">
              <div className="pw-line short" />
              <div className="pw-line soft" />
              <div className="pw-badge-row">
                <span className="pw-pill" />
                <span className="pw-pill muted" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProjectCard({ project, onInspect }) {
  return (
    <article className="project-card">
      <WireframePreview motif={project.motif} displayUrl={project.displayUrl} />

      <div className="project-body">
        <div>
          <h3 className="project-name">{project.name}</h3>
          <div className="project-subtitle">{project.subtitle}</div>
        </div>

        <p className="project-summary">{project.summary}</p>

        <ul className="project-tags" aria-label="Testing types used">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className={`tag ${tag === 'Negative Testing' ? 'amber' : ''}`}
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="project-footer">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onInspect(project)}
          >
            <Eye size={14} />
            QA Notes
          </button>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost btn-sm"
          >
            Live App
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </article>
  );
}
