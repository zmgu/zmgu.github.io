import { Fragment, useState, type CSSProperties } from 'react';
import { ChevronRight } from 'lucide-react';
import { projects, skillColorMap, type Project } from '../../data/portfolio';

const renderPeriod = (period: string) => {
  const idx = period.indexOf(' - ');
  if (idx === -1) return <>{period}</>;
  return (
    <>
      {period.slice(0, idx)} -{' '}
      <br className="sm:hidden" />
      {period.slice(idx + 3)}
    </>
  );
};

function ProjectOutcomes({ project }: { project: Project }) {
  const [selected, setSelected] = useState(0);
  const { id, outcomes } = project;
  if (!outcomes?.length) return null;

  function selectOutcome(index: number, detailId: string) {
    if (selected === index) return;
    setSelected(index);
    requestAnimationFrame(async () => {
      const detail = document.getElementById(detailId);
      if (!detail) return;
      // 모바일에서 접힘과 펼침이 끝난 뒤 최종 위치를 기준으로 이동한다.
      await Promise.allSettled(detail.getAnimations().map((animation) => animation.finished));
      if (detail.getAttribute('aria-hidden') === 'false') {
        detail.scrollIntoView({ block: 'nearest' });
      }
    });
  }

  return (
    <div
      className="feature-panel"
      style={{ '--outcome-count': outcomes.length } as CSSProperties}
    >
      <h4 className="sr-only">주요 성과</h4>
      {outcomes.map((outcome, index) => {
        const active = selected === index;
        const titleId = `${id}-outcome-${index}`;
        const detailId = `${titleId}-detail`;
        const label = (
          <>
            <span className="project-bullet" aria-hidden="true">•</span>
            <span className="project-desc">
              {outcome.title}
              {outcome.result && <> · <span className="inline-block">{outcome.result}</span></>}
            </span>
            <ChevronRight size={20} className="feature-chevron" aria-hidden="true" />
          </>
        );

        return (
          <Fragment key={outcome.title}>
            <h5 id={titleId} className="feature-heading">
              {outcomes.length === 1 ? (
                <span className="feature-item feature-item--active">{label}</span>
              ) : (
                <button
                  type="button"
                  className={`feature-item${active ? ' feature-item--active' : ''}`}
                  aria-expanded={active}
                  aria-controls={detailId}
                  aria-disabled={active}
                  onClick={() => selectOutcome(index, detailId)}
                >
                  {label}
                </button>
              )}
            </h5>
            <div
              id={detailId}
              className="feature-detail-panel"
              role="region"
              aria-labelledby={titleId}
              aria-hidden={!active}
            >
              <div className="feature-detail-inner">
                <div className="feature-detail-content">
                  <div className="feature-detail-title">상세 내용</div>
                  <p className="feature-detail-body">{outcome.description}</p>
                </div>
              </div>
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="portfolio-section" aria-labelledby="projects-heading">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 id="projects-heading" className="section-title reveal">Project</h2>

        <div className="space-y-16 sm:space-y-24">
          {projects.map((project, index) => (
            <article
              key={project.id}
              id={project.id}
              className="project"
              aria-labelledby={`${project.id}-title`}
              tabIndex={-1}
            >
              <div className="reveal" data-delay={index * 100}>
                <header className="project-header">
                  <div className="project-title-row">
                    <h3 id={`${project.id}-title`} className="project-title">
                      {project.organization} {project.name}
                    </h3>
                    <span className="period-label project-period">{renderPeriod(project.period)}</span>
                  </div>
                  <p className="project-description">
                    {project.overview}<br />
                    {project.role} · {project.scope}
                  </p>
                </header>

                <ul className="flex flex-wrap gap-1.5 mt-4 mb-6" aria-label="기술 스택">
                  {project.stack.map((tech) => {
                    const color = skillColorMap[tech];
                    return (
                      <li
                        key={tech}
                        className="project-tech-badge"
                        style={color ? {
                          borderColor: color + '55',
                          color,
                          backgroundColor: color + '0D',
                        } : undefined}
                      >
                        {tech}
                      </li>
                    );
                  })}
                </ul>

                <ProjectOutcomes project={project} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
