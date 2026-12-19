import { COMPETENCIES, PROFILE, EXPERIENCES, CERTIFICATE } from '../data/index.js'
import './AboutPage.css'

export default function AboutPage() {
  return (
    <main className="page" id="main-content">
      <div className="container">
        {/* Hero */}
        <section className="about__hero" aria-labelledby="about-title">
          <h1 id="about-title" className="about__hero-title fade-in fade-in-1">About Me</h1>
        </section>

        {/* Body */}
        <section className="about__body" aria-label="소개 상세">
          <div className="about__body-text fade-in fade-in-1">
            <h2 className="about__section-title">{PROFILE.bio}</h2>
            {PROFILE.about.map((paragraph) => (
              <p key={paragraph} className="about__section-body">{paragraph}</p>
            ))}
          </div>

          <aside className="about__sidebar fade-in fade-in-2" aria-label="연락처 및 정보">
            <div className="about__info-block">
              <h4>연락처</h4>
              <ul className="about__info-list" role="list">
                <li>
                  <span>이메일</span>
                  <a href={`mailto:${PROFILE.contact.email}`} className="about__info-link">
                    {PROFILE.contact.email}
                  </a>
                </li>
                <li>
                  <span>위치</span>
                  <span className="about__info-value">{PROFILE.contact.location}</span>
                </li>
              </ul>
            </div>

            <div className="about__info-block">
              <h4>소셜</h4>
              <ul className="about__info-list" role="list">
                {PROFILE.social.map((s) => (
                  <li key={s.label}>
                    <span>{s.label}</span>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="about__info-link">
                      바로가기 →
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </section>

        <section className="competencies">
          <h2 className="section__title">핵심 역량</h2>
          {COMPETENCIES.map(({ title, items }) => (
            <article key={title}>
              <h3>{title}</h3>
              <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </section>
        {/* Experience */}
        <section className="about__experience" aria-labelledby="exp-title">
          <div className="section__header" style={{ marginBottom: 0 }}>
            <h2 id="exp-title" className="section__title">경력</h2>
          </div>
          <div className="experience__list" role="list">
            {EXPERIENCES.map((e, i) => (
              <article key={i} className={`experience__item fade-in fade-in-${(i % 3) + 1}`} role="listitem">
                <div className="experience__meta">
                  <span className="experience__period">{e.period}</span>
                  <span className="experience__company">{e.company}</span>
                </div>
                <div className="experience__content">
                  <h3>{e.role}</h3>
                  <ul className="experience__desc-list">
                    {e.desc.map((d, i) => <li key={i}>{d}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Certificate */}
        <section className="about__certificate" aria-labelledby="cert-title">
          <div className="section__header" style={{ marginBottom: 0 }}>
            <h2 id="cert-title" className="section__title">학력 · 교육 · 자격증 및 수상</h2>
          </div>
          <div className="certificate__list" role="list">
            {[{date:'2026',organization:'독학학위제',name:'학사학위',state:'취득'}, ...CERTIFICATE].map((e, i) => (
              <article key={i} className={`certificate__item fade-in fade-in-${(i % 3) + 1}`} role="listitem">
                <div className="certificate__meta">
                  <span className="certificate__date">{e.date}</span>
                  <span className="certificate__organization">{e.organization}</span>
                </div>
                <div className="certificate__content">
                  <h3>{e.name}</h3>
                  <p>{e.state}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
