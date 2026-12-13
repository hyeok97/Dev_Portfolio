import { Fragment, useEffect, useRef, useState } from 'react'
import { homeContent, type ProjectScreenshot } from '../../data/homeContent'
import mauiSignupCover from '../../assets/maui-signup-ui.png'
import './home.css'

export default function Home() {
  const { careers, projects, history } = homeContent
  const projectListRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false })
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

  function scrollProjects(direction: -1 | 1) {
    const list = projectListRef.current
    if (!list) return
    const [first, second] = list.querySelectorAll('.project-card')
    if (!first || !second) return
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    list.scrollBy({ left: direction * step, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <div className="home">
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
            const hasDetails =
              career.experience.length > 0 ||
              career.highlights.length > 0 ||
              career.tools.length > 0

            return (
              <article className="career-card" key={career.id}>
                <header className="career-card-heading">
                  <div className="career-title-row">
                    <div className="career-company-group">
                      <h4>{career.company}</h4>
                      <span className="career-period-badge">
                        {career.period} · {career.duration}
                      </span>
                    </div>
                    {(career.companyUrl || hasDetails) && (
                      <div className="career-card-actions">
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
                        {hasDetails && (
                          <button
                            type="button"
                            className="career-toggle-btn career-card-detail"
                            aria-haspopup="dialog"
                            onClick={() => setSelectedCareerId(career.id)}
                          >
                            경력 자세히 보기 ↗
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                  <p className="career-role">
                    {career.role} · 근무지역 {career.location}
                  </p>
                  <p className="career-overview">{career.overview}</p>
                </header>
                {career.highlights.length > 0 && (
                  <div className="career-card-highlights">
                    <h5>주요 담당 업무</h5>
                    <ul>
                      {career.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                )}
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
          <div className="project-scroll-controls">
            <button type="button" className="project-scroll-btn" aria-label="이전 프로젝트" onClick={() => scrollProjects(-1)}>‹</button>
            <button type="button" className="project-scroll-btn" aria-label="다음 프로젝트" onClick={() => scrollProjects(1)}>›</button>
          </div>
        </div>
        <div
          className="project-list"
          ref={projectListRef}
          onMouseDown={(event) => {
            if (event.button !== 0) return
            dragRef.current = { active: true, startX: event.clientX, scrollLeft: event.currentTarget.scrollLeft, moved: false }
          }}
          onMouseMove={(event) => {
            const drag = dragRef.current
            if (!drag.active) return
            const distance = event.clientX - drag.startX
            if (Math.abs(distance) > 5) drag.moved = true
            if (drag.moved) {
              event.preventDefault()
              event.currentTarget.scrollLeft = drag.scrollLeft - distance
            }
          }}
          onMouseUp={() => { dragRef.current.active = false }}
          onMouseLeave={() => { dragRef.current.active = false }}
          onClickCapture={(event) => {
            if (!dragRef.current.moved || event.detail === 0) return
            event.stopPropagation()
            dragRef.current.moved = false
          }}
          onDragStart={(event) => event.preventDefault()}
        >
          {projects.map((item) => (
            <button
              type="button"
              className="project-card"
              key={item.id}
              aria-haspopup="dialog"
              onClick={() => setSelectedProjectId(item.id)}
            >
              <div className="project-cover" data-project={item.id}>
                {item.renewalProjects?.[0] ? (
                  <img src={item.renewalProjects[0].image} alt="" loading="lazy" />
                ) : item.screenshots?.[0] ? (
                  <img
                    src={item.id === 'maui-webapi-portfolio' ? mauiSignupCover : item.screenshots[0].src}
                    alt=""
                    loading="lazy"
                  />
                ) : (
                  <div className="project-cover-flow" aria-hidden="true">
                    {item.id === 'shopmine-pc-mobile' ? (
                      <><span>PC</span><span>↔</span><span>API · SignalR</span><span>↔</span><span>Mobile</span></>
                    ) : (
                      <span>{item.title}</span>
                    )}
                  </div>
                )}
              </div>
              <div className="project-card-body">
                <span className="project-type">{item.type}</span>
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
              </div>
              <div className="project-card-footer">
                <ul className="project-stack-tags" aria-label="사용 기술">
                  {item.stack.split('·').map((tech) => (
                    <li key={tech.trim()}>{tech.trim()}</li>
                  ))}
                </ul>
                <span className="project-open-hint">자세히 보기 ↗</span>
              </div>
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
              {selectedCareer.highlights.length > 0 && (
                <section className="career-modal-highlights" aria-labelledby="career-highlights-title">
                  <h5 id="career-highlights-title">주요 담당 업무</h5>
                  <ul className="career-highlights">
                    {selectedCareer.highlights.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </section>
              )}
              {selectedCareer.tools.length > 0 && (
                <section className="career-tools" aria-labelledby="career-tools-title">
                  <h5 id="career-tools-title">사용 기술 · 도구</h5>
                  <dl>
                    {selectedCareer.tools.map((group) => (
                      <div className="career-tool-row" key={group.label}>
                        <dt>{group.label}</dt>
                        <dd>
                          {group.items.map((tool) => (
                            <span key={tool}>{tool}</span>
                          ))}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}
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
              <div className="project-modal-actions">
                {selectedProject.url && (
                  <a className="career-link" href={selectedProject.url} target="_blank" rel="noreferrer">프로젝트 사이트 ↗</a>
                )}
              <button
                type="button"
                className="career-modal-close"
                aria-label="프로젝트 상세 닫기"
                onClick={() => setSelectedProjectId(null)}
              >
                ✕
              </button>
              </div>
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

              {selectedProject.renewalProjects && selectedProject.renewalProjects.length > 0 && (
                <section className="project-modal-section">
                  <h5>새롭게 구성하거나 리뉴얼한 프로젝트</h5>
                  <div className="renewal-project-list">
                    {selectedProject.renewalProjects.map((project, index) => (
                      <article className="renewal-project-card" key={project.url}>
                        <a className="renewal-project-image" href={project.url} target="_blank" rel="noreferrer" aria-label={project.title + ' 보기'}>
                          <img src={project.image} alt={`${project.title} 대표 이미지`} loading="lazy" />
                        </a>
                        <div className="renewal-project-content">
                          <div className="renewal-project-meta"><span>PROJECT {String(index + 1).padStart(2, '0')}</span><span>{project.category}</span></div>
                          <div><h6>{project.title}</h6><p>{project.description}</p></div>
                          <div className="renewal-project-links"><a href={project.originalUrl} target="_blank" rel="noreferrer">{project.originalLabel ?? '원본 사이트 보기'}</a><a href={project.url} target="_blank" rel="noreferrer">프로젝트 보기 ↗</a></div>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              )}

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

              {selectedProject.features.length > 0 && (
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
              )}

              {selectedProject.screenshots &&
                selectedProject.screenshots.length > 0 && (
                  <section className="project-modal-section">
                    <h5>{selectedProject.id === 'shopmine-pc-mobile' ? '구현 화면 및 설계 자료' : '구현 화면'} ({selectedProject.screenshots.length})</h5>
                    {selectedProject.screenshotsNote && (
                      <p className="project-screenshot-note">
                        {selectedProject.screenshotsNote}
                      </p>
                    )}
                    <div className={`project-screenshot-list${selectedProject.id === 'shopmine-pc-mobile' ? ' shopmine-screenshot-list' : ''}`}>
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
