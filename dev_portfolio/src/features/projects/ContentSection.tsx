import type { PortfolioSection } from '../../data/portfolio'

type Props = { section: PortfolioSection }
export default function ContentSection({ section }: Props) {
  return (
    <div className="detail-page">
      <div className="page-heading">
        <h2>{section.title}</h2>
        {section.description && <p>{section.description}</p>}
      </div>
      {section.items.length ? (
        <div className="entries">
          {section.items.map((item, index) => (
            <article className="entry" key={`${item.title}-${index}`}>
              <div className="entry-meta">{item.period}</div>
              <div className="entry-body">
                <h3>{item.title}</h3>
                {item.subtitle && (
                  <p className="entry-subtitle">{item.subtitle}</p>
                )}
                {item.description && <p>{item.description}</p>}
                {item.tags?.length ? (
                  <ul className="tags">
                    {item.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                ) : null}
                {item.url && (
                  <a
                    className="entry-link"
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    자세히 보기
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="detail-empty">
          <h3>아직 내용이 없습니다</h3>
          <p>이 화면에 {section.title} 내용을 추가할 수 있습니다.</p>
        </div>
      )}
      <a className="back-link" href="#/home">
        홈으로
      </a>
    </div>
  )
}
