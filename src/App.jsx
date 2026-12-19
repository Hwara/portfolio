import { useEffect, useState } from 'react'
import Nav from './components/Nav'
import Footer from './components/Footer'
import HomePage from './components/HomePage'
import AboutPage from './components/AboutPage'
import ProjectsPage from './components/ProjectsPage'
import ProjectDetail from './components/ProjectDetail'
import { PROJECTS } from './data'
import './styles/case.css'

const current = () => location.hash.slice(1) || '/'
export default function App() {
  const [url, setUrl] = useState(current)
  useEffect(() => {
    function change() { setUrl(current()) }
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])
  const path = url.split('?')[0]
  const [, route, slug, section] = path.split('/')
  const project = PROJECTS.find(p => p.slug === slug)
  const page = route === 'projects' ? 'Projects' : route === 'about' ? 'About' : 'Home'
  const navigate = p => { location.hash = p === 'Home' ? '/' : '/' + p.toLowerCase() }

  useEffect(() => {
    document.title = (project?.title || (page === 'Home' ? 'Cloud Infrastructure Engineer' : page)) + ' | 박진영'
    const target = section && document.getElementById('case-' + section)
    if (target) target.scrollIntoView({behavior:'instant'})
    else window.scrollTo({top:0, behavior:'instant'})
  }, [path,project,page,section])

  return <div style={{ minHeight:'100dvh', display:'flex', flexDirection:'column' }}>
    <a href="#main-content" className="sr-only" onClick={e => {
      e.preventDefault()
      const main = document.querySelector('main')
      main.tabIndex = -1
      main.focus()
    }}>본문 바로가기</a>
    <Nav page={page} setPage={navigate} />
    {path === '/' ? <HomePage setPage={navigate} /> :
      path === '/about' ? <AboutPage /> :
      path === '/projects' ? <ProjectsPage /> :
      route === 'projects' && project ? <ProjectDetail key={slug} project={project}/> :
      <main id="main-content" className="page container"><h1>페이지를 찾을 수 없습니다.</h1><a href="#/projects">프로젝트 목록 →</a></main>}
    <Footer/>
  </div>
}
