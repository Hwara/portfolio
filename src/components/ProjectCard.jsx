import './ProjectCard.css'

export function Artwork({project}) {
  const phase = project.id * 0.7
  const color = ['#165368','#00665e','#814127','#89353c','#225171','#45447b','#31504f'][project.id]
  return <svg className="art" viewBox="0 0 360 150" aria-hidden="true" style={{background:color}}>
    <g fill="none" stroke="white" strokeWidth="1.2">
      {Array.from({length:16},(_,i) => <path key={i} opacity={0.15+i/23}
        d={Array.from({length:121},(_,k)=>{
          const x=k*3, t=x/360, amp=42*Math.sin(Math.PI*t)**2
          const y=93+2*i+amp*Math.sin(t*(9+project.id)+phase+i/8)-amp*.36
          return (k?'L':'M')+x+' '+y.toFixed(2)
        }).join(' ')}/>)}
    </g>
    <text x="21" y="28" fill="white" fontFamily="monospace" fontSize="11" letterSpacing="2">{project.category.toUpperCase()} / 0{project.id+1}</text>
    <text x="338" y="28" textAnchor="end" fill="white" fontFamily="monospace" fontSize="12">{project.year}</text>
  </svg>
}
export default function ProjectCard({project:p}) {
  return <article className="project-card">
    <Artwork project={p}/>
    <div className="project-card__body">
      <h3 className="project-card__title"><a className="stretch" href={'#/projects/'+p.slug}>{p.title}</a></h3>
      <p className="project-card__desc">{p.desc}</p>
      <div className="project-card__tags">{p.tags.slice(0,5).map(t=><span key={t} className="project-card__tag">{t}</span>)}</div>
      <div className="project-card__footer">
        <span className="doc">상세 보기 →</span>
        {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="doc external" aria-label={p.title+' GitHub'}>GitHub ↗</a>}
      </div>
    </div>
  </article>
}
