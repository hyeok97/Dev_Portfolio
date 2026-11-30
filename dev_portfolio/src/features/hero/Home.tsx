import { Fragment, useEffect, useRef, useState } from 'react'
import { homeContent, type ProjectScreenshot } from '../../data/homeContent'
import './home.css'

export default function Home() {
  const { careers, projects, history } = homeContent
  const projectListRef = useRef<HTMLDivElement>(null)
  const [selectedCareerId, setSelectedCareerId] = useState<string | null>(null)
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null,
  )
  const [previewScreenshot, setPreviewScreenshot] =
    useState<ProjectScreenshot | null>(null)

  const selectedCareer =
    careers.find((career) => career.id === selectedCareerId) ?? null
  const selectedProject =
    projects.find((project) => project.id === selectedProjectId) ?? null
  const isModalOpen = Boolean(
    selectedCareer || selectedProject || previewScreenshot,
  )

  useEffect(() => {
    if (!isModalOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (previewScreenshot) {
          setPreviewScreenshot(null)
          return
        }
        setSelectedCareerId(null)
        setSelectedProjectId(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isModalOpen, previewScreenshot])

  const timeline = [
    ...careers.map((career) => ({
      label: '경력',
      title: career.company,
      detail: `${career.role} (${career.duration})`,
      period: career.period,
    })),
    ...history,
  ]

  const scrollProjects = (direction: 'prev' | 'next') => {
    const container = projectListRef.current
    if (!container) return
    const offset = Math.max(container.clientWidth * 0.75, 280)
    container.scrollBy({
      left: direction === 'next' ? offset : -offset,
      behavior: 'smooth',
    })
  }

  return (
    <div className="home">
      <header className="home-heading">
        <p>{homeContent.summary}</p>
      </header>

      <section
        id="career-section"
        className="home-section"
        aria-labelledby="experience-heading"
      >
        <div className="home-section-heading">
          <div>
            <h3 id="experience-heading">경력</h3>
          </div>
        </div>

        <div className="career-list">
          {careers.map((career) => {
            const hasDetails = career.experience.length > 0

            return (
              <article className="career-card" key={career.id}>
                <header className="career-card-heading">
                  <div className="career-title-row">
                    <div className="career-company-group">
                      <h4>{career.company}</h4>
                      {career.companyUrl && (
                        <a
                          className="career-link"
                          href={career.companyUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          솔루션 소개 ↗
                        </a>
                      )}
                    </div>
                    <span className="career-period-badge">
                      {career.period} · {career.duration}
                    </span>
                  </div>
                  <p className="career-role">
                    {career.role} · 근무지역 {career.location}
                  </p>
                  <p className="career-overview">{career.overview}</p>

                  {(career.highlights.length > 0 || hasDetails) && (
                    <div className="career-highlights-box">
                      <div className="career-highlights-header">
                        <span className="career-highlights-label">
                          주요 담당 업무
                        </span>
                        {hasDetails && (
                          <button
                            type="button"
                            className="career-toggle-btn"
                            aria-haspopup="dialog"
                            onClick={() => setSelectedCareerId(career.id)}
                          >
                            자세히 보기 ({career.experience.length})
                          </button>
                        )}
                      </div>

                      {career.highlights.length > 0 && (
                        <ul
                          className="career-highlights"
                          aria-label="주요 담당 업무"
                        >
                          {career.highlights.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </header>
              </article>
            )
          })}
        </div>
      </section>

      <section
        id="projects-section"
        className="home-section"
        aria-labelledby="projects-heading"
      >
        <div className="home-section-heading">
          <div>
            <h3 id="projects-heading">프로젝트</h3>
          </div>
          {projects.length > 2 && (
            <div className="project-scroll-controls">
              <span className="project-count">총 {projects.length}건</span>
              <button
                type="button"
                className="project-scroll-btn"
                aria-label="이전 프로젝트 보기"
                onClick={() => scrollProjects('prev')}
              >
                ‹
              </button>
              <button
                type="button"
                className="project-scroll-btn"
                aria-label="다음 프로젝트 보기"
                onClick={() => scrollProjects('next')}
              >
                ›
              </button>
            </div>
          )}
        </div>
        <div className="project-list" ref={projectListRef}>
          {projects.map((item) => (
            <button
              type="button"
              className="project-card"
              key={item.id}
              aria-haspopup="dialog"
              onClick={() => setSelectedProjectId(item.id)}
            >
              <div className="project-card-body">
                <div className="project-card-top">
                  <span className="project-type">{item.type}</span>
                  <span className="project-open-hint">자세히 보기 ↗</span>
                </div>
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
              </div>
              <ul className="project-stack-tags" aria-label="사용 기술">
                {item.stack.split('·').map((tech) => (
                  <li key={tech.trim()}>{tech.trim()}</li>
                ))}
              </ul>
            </button>
          ))}
        </div>
      </section>

      <section
        id="skills-section"
        className="home-section home-skill-section"
        aria-labelledby="skills-heading"
      >
        <div className="home-section-heading">
          <div>
            <h3 id="skills-heading">기술 스택</h3>
          </div>
        </div>
        <div className="skill-board">
          {homeContent.skills.map((group) => (
            <div className="skill-row" key={group.label}>
              <h4 className="skill-row-label">{group.label}</h4>
              <ul className="skill-badges" aria-label={group.label}>
                {group.items.map((item) => (
                  <li
                    className={`skill-badge${item.primary ? ' is-primary' : ''}`}
                    key={item.name}
                  >
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section
        id="history-section"
        className="home-section"
        aria-labelledby="background-heading"
      >
        <div className="home-section-heading">
          <div>
            <h3 id="background-heading">이력</h3>
          </div>
        </div>
        <div className="background-list">
          {timeline.map((item) => (
            <article className="background-item" key={item.title}>
              <span className="item-label" data-kind={item.label}>
                {item.label}
              </span>
              <div className="item-content">
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
              </div>
              {item.period && (
                <span className="item-period">{item.period}</span>
              )}
            </article>
          ))}
        </div>
      </section>

      {selectedCareer && (
        <div
          className="career-modal-backdrop"
          role="presentation"
          onClick={() => setSelectedCareerId(null)}
        >
          <div
            className="career-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="career-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <header className="career-modal-header">
              <div className="career-modal-title-group">
                <div className="career-company-group">
                  <h4 id="career-modal-title">{selectedCareer.company}</h4>
                  {selectedCareer.companyUrl && (
                    <a
                      className="career-link"
                      href={selectedCareer.companyUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      솔루션 소개 ↗
                    </a>
                  )}
                  <span className="career-period-badge">
                    {selectedCareer.period} · {selectedCareer.duration}
                  </span>
                </div>
                <p className="career-role">
                  {selectedCareer.role} · 근무지역 {selectedCareer.location}
                </p>
              </div>
              <button
                type="button"
                className="career-modal-close"
                aria-label="상세 경력 닫기"
                onClick={() => setSelectedCareerId(null)}
              >
                ✕
              </button>
            </header>

            <div className="career-modal-body">
              <p className="career-modal-overview">{selectedCareer.overview}</p>
              <div className="experience-list">
                {selectedCareer.experience.map((item, index) => (
                  <article className="experience-item" key={item.title}>
                    <div className="experience-item-header">
                      <span className="experience-index">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h4>{item.title}</h4>
                    </div>
                    <ul className="experience-details">
                      {item.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                    {(item.result || (item.tags && item.tags.length > 0)) && (
                      <div className="experience-footer">
                        {item.result && (
                          <strong className="experience-result">
                            {item.result}
                          </strong>
                        )}
                        {item.tags && item.tags.length > 0 && (
                          <ul
                            className="experience-tags"
                            aria-label="사용 기술"
                          >
                            {item.tags.map((tag) => (
                              <li key={tag}>{tag}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedProject && (
        <div
          className="career-modal-backdrop"
          role="presentation"
          onClick={() => setSelectedProjectId(null)}
        >
          <div
            className="career-modal project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <header className="career-modal-header">
              <div className="career-modal-title-group">
                <span className="project-type">{selectedProject.type}</span>
                <h4 id="project-modal-title">{selectedProject.title}</h4>
                <p className="career-role">{selectedProject.stack}</p>
              </div>
              <button
                type="button"
                className="career-modal-close"
                aria-label="프로젝트 상세 닫기"
                onClick={() => setSelectedProjectId(null)}
              >
                ✕
              </button>
            </header>

            <div className="career-modal-body">
              <p className="career-modal-overview">{selectedProject.detail}</p>

              <section className="project-modal-section">
                <h5>기술 소개</h5>
                <div className="project-tech-grid">
                  {selectedProject.techStack.map((item) => (
                    <div className="project-tech-item" key={item.category}>
                      <div className="project-tech-head">
                        <span className="project-tech-category">
                          {item.category}
                        </span>
                        <strong className="project-tech-name">
                          {item.tech}
                        </strong>
                      </div>
                      <p>{item.description}</p>
                    </div>
                  ))}
                </div>
              </section>

              {selectedProject.architecture && (
                <section className="project-modal-section">
                  <h5>설계 방향 및 구성</h5>
                  <div
                    className="project-arch-flow"
                    aria-label="계층 구조 흐름"
                  >
                    {selectedProject.architecture.steps.map((step, index) => (
                      <Fragment key={step.layer}>
                        <div className="project-arch-node">
                          <strong>{step.layer}</strong>
                          <span>{step.role}</span>
                        </div>
                        {index <
                          selectedProject.architecture!.steps.length - 1 && (
                          <span
                            className="project-arch-arrow"
                            aria-hidden="true"
                          >
                            ↔
                          </span>
                        )}
                      </Fragment>
                    ))}
                  </div>
                  <p className="project-arch-desc">
                    {selectedProject.architecture.description}
                  </p>
                </section>
              )}

              <section className="project-modal-section">
                <h5>구현 기능 및 UI</h5>
                <div className="project-feature-list">
                  {selectedProject.features.map((feature) => (
                    <article
                      className="project-feature-item"
                      key={feature.title}
                    >
                      <div className="project-feature-head">
                        <div className="project-feature-title-group">
                          <span
                            className="project-feature-badge"
                            data-status={feature.status}
                          >
                            {feature.status}
                          </span>
                          <h6>{feature.title}</h6>
                        </div>
                        {feature.videoUrl && (
                          <a
                            className="project-feature-video"
                            href={feature.videoUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            시연 영상 ↗
                          </a>
                        )}
                      </div>
                      <p className="project-feature-summary">
                        {feature.summary}
                      </p>
                      <ul className="experience-details">
                        {feature.details.map((detail) => (
                          <li key={detail}>{detail}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </section>

              {selectedProject.screenshots &&
                selectedProject.screenshots.length > 0 && (
                  <section className="project-modal-section">
                    <h5>구현 화면 ({selectedProject.screenshots.length})</h5>
                    {selectedProject.screenshotsNote && (
                      <p className="project-screenshot-note">
                        {selectedProject.screenshotsNote}
                      </p>
                    )}
                    <div className="project-screenshot-list">
                      {selectedProject.screenshots.map((shot) => (
                        <button
                          type="button"
                          className="project-screenshot-card"
                          key={shot.caption}
                          onClick={() => setPreviewScreenshot(shot)}
                        >
                          <img src={shot.src} alt={shot.alt} loading="lazy" />
                          <span>{shot.caption}</span>
                        </button>
                      ))}
                    </div>
                  </section>
                )}
            </div>
          </div>
        </div>
      )}

      {previewScreenshot && (
        <div
          className="screenshot-lightbox-backdrop"
          role="presentation"
          onClick={() => setPreviewScreenshot(null)}
        >
          <div
            className="screenshot-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={previewScreenshot.alt}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="screenshot-lightbox-close"
              aria-label="이미지 확대 닫기"
              onClick={() => setPreviewScreenshot(null)}
            >
              ✕
            </button>
            <img src={previewScreenshot.src} alt={previewScreenshot.alt} />
            <p>{previewScreenshot.caption}</p>
          </div>
        </div>
      )}
    </div>
  )
}
