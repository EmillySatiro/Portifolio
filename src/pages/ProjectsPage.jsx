import { useState } from 'react'
import DesignSpread from '../components/design/DesignSpread'
import DesignViewer from '../components/design/DesignViewer'
import PageHero from '../components/layout/PageHero'
import { usePageTheme } from '../hooks/usePageTheme'
import { tint } from '../utils/color'
import ProjectFolders from '../components/projects/ProjectFolders'
import ProjectNotes from '../components/projects/ProjectNotes'
import Icon from '../components/ui/Icon'
import { archive, featuredProject, githubProfile, projectCategories, projects } from '../data/projects'
import './ProjectsPage.css'

const ALL = 'all'
const CATEGORY_NAMES = Object.fromEntries(projectCategories.map((cat) => [cat.id, cat.name]))
const LINK_LABELS = { github: 'Código', video: 'Vídeo', report: 'Relatório', research: 'Pesquisa' }

// O PREMAUT em destaque, com as duas telas do site
const featured = {
  id: 'premaut',
  title: featuredProject.name,
  type: `${featuredProject.role.split(',')[0]} · ${featuredProject.badges.join(' · ')}`,
  description: featuredProject.description,
  liveUrl: featuredProject.site,
  screens: featuredProject.images.map((img) => ({ src: img.src, label: img.label })),
  spread: { layout: 'collage', color: tint('#1f4f56') /* verde-azulado do site do PREMAUT */, images: [{ i: 0 }, { i: 1 }] },
  category: 'web',
}

const metaOf = (project) =>
  [CATEGORY_NAMES[project.category], project.year, project.owner ? `com @${project.owner}` : project.role]
    .filter(Boolean)
    .join(' · ')

// Projeto com imagem de destaque vira página de revista inteira (mesmo formato do Designer)
const toSpread = (project) => ({
  id: project.name.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-'),
  title: project.name,
  type: metaOf(project),
  description: project.description,
  screens: [{ src: project.image, label: project.name }],
  links: project.links.map((link) => ({ label: LINK_LABELS[link.type], url: link.url })),
  spread: { layout: 'stage', color: tint(project.color), images: [{ i: 0 }] },
  category: project.category,
})

// Abrem como página de revista só os projetos com imagens boas; os outros abrem como folha em texto
const WITH_SPREAD = ['Patocast']

// Cada projeto vira uma pasta: nome na aba, fotos recortadas (quem tem imagem) ou bilhete com o resumo
const premautFolder = {
  key: 'premaut',
  name: featuredProject.name,
  color: '#1f4f56',
  meta: `Web & Full Stack · 2026 · ${featuredProject.badges.join(' · ')}`,
  images: featuredProject.images.map((img) => img.src),
  spread: featured,
  category: 'web',
}

// Só quem abre como revista mostra imagem; os outros ficam sem imagem (bilhete fechado, folha em texto aberta)
const toFolder = (project) => {
  const spread = WITH_SPREAD.includes(project.name)
  return {
    key: project.name.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-'),
    name: project.name,
    color: project.color,
    meta: metaOf(project),
    images: spread ? [project.image] : [],
    pitch: spread ? null : project.pitch,
    spread: spread ? toSpread(project) : null,
    project: spread ? project : { ...project, image: null },
    category: project.category,
  }
}

export default function ProjectsPage() {
  usePageTheme('light')
  const [active, setActive] = useState(ALL)
  const [viewer, setViewer] = useState(null)
  const folders = [premautFolder, ...projects.map(toFolder)].filter((f) => active === ALL || f.category === active)
  const filters = [{ id: ALL, name: 'Todos' }, ...projectCategories]

  return (
    <main className="projects-page">
      <PageHero title="Projetos" word="Projetos">
        <p className="pj-lead">Sistemas web, sistemas distribuídos, mobile e inteligência artificial. Clique numa pasta para abrir.</p>
      </PageHero>

      <div className="pj-filters" role="group" aria-label="Filtrar projetos por área">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            className="pj-chip"
            aria-pressed={active === f.id}
            onClick={() => setActive(f.id)}
          >
            {f.name}
          </button>
        ))}
      </div>

      <ProjectFolders key={active} folders={folders} onOpen={setViewer} />

      {/* ---------- Arquivo: bloquinhos de nota ---------- */}
      <section className="section pj-archive">
        <div className="container">
          <header className="section-head pj-archive__head">
            <h2 className="section-title display">Mais projetos</h2>
            <a href={githubProfile} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
              <Icon name="github" /> Ver tudo no GitHub
            </a>
          </header>
          <ProjectNotes items={archive} />
        </div>
      </section>

      <DesignViewer project={viewer} onClose={() => setViewer(null)} />
    </main>
  )
}
