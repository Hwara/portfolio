import {useEffect, useRef, useState} from 'react'
import {cases,evidence,resources} from '../data/cases'
import {PROJECTS} from '../data'
import './ProjectDetail.css'

const number = n => String(n).padStart(2,'0')
const diagrams = {
  services:['서비스 호출과 데이터 저장', 'Client / k6 → API Gateway',[
    ['회원 인증','User','PostgreSQL'],
    ['상품 조회','Product','PostgreSQL · Redis'],
    ['주문 처리','Order','PostgreSQL']
  ],['Order → Product → 재고 차감 및 복구','Order → Payment → PostgreSQL','Order → NATS → Notification']],
  aws:['주요 요청 경로를 단순화한 구성도','사용자 · Route 53',[
    ['프런트엔드','CloudFront','Amazon S3'],
    ['백엔드','ALB','NGINX Ingress','Kubernetes','Main · Admin · Queue','RDS · ElastiCache']
  ]],
  otel:['로그·메트릭·트레이스 수집 경로','Microservices → OpenTelemetry Collector',[
    ['Logs','Loki'],['Metrics','Prometheus'],['Traces','Tempo']
  ],['Grafana · 통합 조회','Prometheus → Alertmanager → Slack']],
  terraform:['역할별 모듈 구성','Terraform · S3 Backend',[
    ['네트워크','VPC','Security Group'],['컴퓨팅 및 권한','EC2','IAM'],['데이터','Database','Secrets Manager']
  ]],
  tester:['제품 검사 프로그램 구성','산업용 제품 → RS485 / Modbus RTU → Python',[
    ['화면','PyQt5 GUI'],['기록','Logging'],['저장','Database']
  ]]
}
const measurements = [['Notification',420,301],['API Gateway',466,325],['Payment',525,357],['Order',527,358],['Product',536,362],['User',615,402]]
function Diagram({name}) {
  if(name==='chart') return <figure className="comparison">
    <figcaption>서비스별 로컬 이미지 크기 <small>변경 전 → 변경 후 · MB</small></figcaption>
    {measurements.map(([label,a,b])=><div key={label}>
      <div className="measure"><b>{label}</b><span>{a} → {b}</span><strong>−{((a-b)/a*100).toFixed(1)}%</strong></div>
      <div className="track" aria-hidden="true"><i style={{width:a/615*100+'%'}}/><i style={{width:b/615*100+'%'}}/></div>
    </div>)}
  </figure>
  const [caption,root,branches,extra=[]] = diagrams[name]
  return <figure className="map">
    <div className="map-root">{root}</div>
    <div className="branches">{branches.map(([heading,...parts])=><div key={heading}>
      <b>{heading}</b>{parts.map(part=><span key={part}>{part}</span>)}
    </div>)}</div>
    {extra.map(t=><div className="map-route" key={t}>{t}</div>)}
    <figcaption>{caption}</figcaption>
  </figure>
}

function External({href,children}) {
  return <a className="doc" href={href} target="_blank" rel="noopener noreferrer">{children} <span aria-hidden="true">↗</span></a>
}
function Matrix({rows,meta}) {
  const [keys,...data]=rows.map(row=>row.split('|'))
  if(meta) return <dl className="facts">{[keys,...data].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
  return <table className={keys.length>2?'wide':''}>
    <thead><tr>{keys.map(k=><th scope="col" key={k}>{k}</th>)}</tr></thead>
    <tbody>{data.map(([k,...cells])=><tr key={k}><th scope="row">{k}</th>
      {cells.map((v,i)=><td key={i} data-label={keys[i+1]}>{v}</td>)}</tr>)}</tbody>
  </table>
}

function Block({block, meta=false}) {
  const {type,values}=block
  const [text]=values
  switch(type) {
    case '|': return <Matrix rows={values} meta={meta}/>
    case '-': return <ul className="points">{values.map(v=><li key={v}>{v}</li>)}</ul>
    case '#': return <h3 id={text.startsWith('Case 02.')?'case-alb':undefined}>{text}</h3>
    case '+': return <h4>{text}</h4>
    case '!': return <p className="note">{text}</p>
    case '>': return <ol className="sequence">{text.split('|').map((v,i)=><li key={i}>{v}</li>)}</ol>
    case '@': return <Diagram name={text}/>
    case '&': return <External href={evidence[text][1]}>{evidence[text][0]}</External>
    default: return <p>{text}</p>
  }
}

function References({links}) {
  if(!links) return null
  return <details className="references">
    <summary>관련 기술 자료 <small>{links.length}</small></summary>
    <p>프로젝트 구현 코드와 작업 기록을 확인할 수 있습니다.</p>
    {links.map(([type,title,url])=><External key={url} href={url}><small>{type}</small><b>{title}</b></External>)}
  </details>
}
function Contents({slug,sections}) {
  const [active,setActive]=useState('')
  const mobile=useRef(null)
  useEffect(()=>{
    const nodes = sections.map(s=>document.getElementById('case-'+s.id))
    function update(){
      const found = nodes.filter(n=>n.getBoundingClientRect().top<=165).at(-1)
      setActive(found?.id || '')
    }
    update()
    window.addEventListener('scroll',update,{passive:true})
    return ()=>window.removeEventListener('scroll',update)
  },[sections])
  const list=sections.map(({id,title},i)=><a key={id} href={'#/projects/'+slug+'/'+id}
    aria-current={active==='case-'+id?'location':undefined}
    onClick={e=>{
      mobile.current.open=false
      if(e.currentTarget.hash===location.hash) document.getElementById('case-'+id).scrollIntoView()
    }}><span>{number(i+1)}</span>{title}</a>)
  return <><aside><h2>프로젝트 목차</h2><nav aria-label="프로젝트 목차">{list}</nav>
    <a className="doc" href="/documents/portfolio.pdf" download>포트폴리오 PDF ↓</a></aside>
    <details ref={mobile} className="mobile-index"><summary>프로젝트 목차 <small>{sections.length}</small></summary><nav aria-label="모바일 목차">{list}</nav></details></>
}
export default function ProjectDetail({project:p}) {
  const {subtitle,meta,sections}=cases[p.slug]
  const order=[1,0,2,3,4,5,6]
  const idx=order.indexOf(p.id)
  const next=PROJECTS.find(item=>item.id===order[(idx+1)%order.length])
  return <main id="main-content" className="page container detail">
    <header>
      <a className="doc" href="#/projects">← 전체 프로젝트</a>
      <div className="meta">PROJECT {number(idx+1)}　/　{p.category}</div>
      <h1>{p.title}</h1>
      <h2>{subtitle}</h2>
      {meta.filter(b=>b.type==='p').map((b,i)=><Block block={b} key={i}/>)}
      {p.github && <External href={p.github}>GitHub Repository</External>}
      <div className="brief" aria-label="프로젝트 정보 및 기술 스택">
        {meta.filter(b=>b.type==='|').map((b,i)=><div key={i}><h3>{i===0?'프로젝트 정보':'기술 스택'}</h3><Block block={b} meta/></div>)}
      </div>
    </header>
    <div className="reading">
      <Contents slug={p.slug} sections={sections}/>
      <article>
        {sections.map(({id,title,body},i)=><section id={'case-'+id} key={id}>
          <div className="meta">{number(i+1)} / {number(sections.length)}</div>
          <h2>{title}</h2>
          {body.map((b,j)=><Block block={b} key={j}/>)}
        </section>)}
        <References links={resources[p.slug]}/>
        <div className="ending"><a className="doc" href={'#/projects/'+next.slug}>다음 프로젝트　{next.title} →</a>
          <button className="doc" onClick={()=>window.scrollTo({top:0})}>맨 위로 ↑</button>
        </div>
      </article>
    </div>
  </main>
}
