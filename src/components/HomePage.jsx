import { PROFILE, FEATURED } from '../data/index.js'
import ProjectCard from './ProjectCard.jsx'
import './HomePage.css'

export default function HomePage({ setPage }) {
  const navigate = (p) => {
    setPage(p)
    window.scrollTo({ top: 0 })
  }

  return (
    <main className="page" id="main-content">
      {/* Hero */}
      <section className="home__hero" aria-labelledby="hero-title">
        <div className="container">
          <div className="home__hero-content">
            <span className="home__hero-eyebrow fade-in fade-in-1">{PROFILE.role}</span>
            <h1 id="hero-title" className="home__hero-title fade-in fade-in-2">
              안녕하세요,<br />
              <em>{PROFILE.name}</em>입니다.
            </h1>
            <p className="home__hero-desc fade-in fade-in-3">{PROFILE.bio}</p>
            <p className="summary">산업용 모니터링 장치를 개발한 경험을 바탕으로 AWS와 Kubernetes 환경에서 인프라 자동화와 장애 분석에 집중하고 있습니다.</p>
            <div className="home__hero-cta fade-in fade-in-4">
              <button className="btn btn--primary" onClick={() => navigate('Projects')}>
                프로젝트 보기 <span aria-hidden="true">→</span>
              </button>
              <button className="btn btn--ghost" onClick={() => navigate('About')}>
                소개 보기
              </button>
              <a className="doc" href="/documents/resume.pdf" download>이력서 PDF ↓</a>
              <a className="doc" href="/documents/portfolio.pdf" download>포트폴리오 PDF ↓</a>
            </div>
          </div>
        </div>
      </section>

      <section className="home__highlights" aria-label="주요 경험과 역량">
        <div className="container home__highlights-grid">
          {PROFILE.highlights.map(({ title, description }, i) => (
            <div key={title} className={`home__highlight fade-in fade-in-${i + 1}`}>
              <h2 lang="en">{title}</h2>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Latest Projects */}
      <section className="home__latest" aria-labelledby="latest-title">
        <div className="container">
          <div className="section__header">
            <h2 id="latest-title" className="section__title">대표 프로젝트</h2>
            <button className="section__link" onClick={() => navigate('Projects')}>
              전체 보기 <span aria-hidden="true">→</span>
            </button>
          </div>
          <div className="home__projects-grid">
            {FEATURED.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
