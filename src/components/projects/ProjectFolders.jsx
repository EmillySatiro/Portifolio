import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import DesignSpread from '../design/DesignSpread'
import Icon from '../ui/Icon'
import TechLogo from '../ui/TechLogo'
import { pastel } from '../../utils/color'
import './ProjectFolders.css'

const LINK_LABELS = { github: 'Código', video: 'Vídeo', report: 'Relatório', research: 'Pesquisa' }
const view = (src) => src.replace(/\.webp$/, '-view.webp')

// Foto "recortada" presa na pasta: moldura branca, fita adesiva e leve inclinação
function Polaroid({ src, className = '', style, eager, onClick, label }) {
  const Tag = onClick ? 'button' : 'span'
  return (
    <Tag
      type={onClick ? 'button' : undefined}
      className={`polaroid ${className}`}
      style={style}
      onClick={onClick}
      aria-label={onClick ? label : undefined}
      aria-hidden={onClick ? undefined : true}
    >
      <img src={src} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </Tag>
  )
}

// Clipe de papel (SVG simples, traço só)
const Clip = () => (
  <svg className="paperclip" viewBox="0 0 24 64" aria-hidden="true">
    <path d="M8 18v30a6 6 0 0 0 12 0V12a9 9 0 0 0-18 0v38a12 12 0 0 0 24 0V20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
)

// Prendedor de papel preto (binder clip)
const Binder = () => (
  <svg className="binder" viewBox="0 0 60 92" aria-hidden="true">
    <path d="M14 46 C 8 20, 22 6, 30 6 C 38 6, 52 20, 46 46" fill="none" stroke="#9a9aa3" strokeWidth="3.5" />
    <path d="M20 46 C 16 26, 24 14, 30 14 C 36 14, 44 26, 40 46" fill="none" stroke="#c4c4cc" strokeWidth="3" />
    <path d="M4 46 h52 l-6 40 h-40 z" fill="#17171c" />
    <path d="M10 50 h40" stroke="#3b3b45" strokeWidth="2" />
  </svg>
)

// Folha com o projeto em texto, organizada em blocos (para quem não tem página de revista)
function Sheet({ project, onOpenImage }) {
  const chars = Math.max(...project.name.split(/\s+/).map((w) => w.length))
  return (
    <div className="sheet" style={{ '--chars': chars }}>
      <div className="sheet__main">
        <h3 className="sheet__title">{project.name}</h3>
        <p className="sheet__pitch">{project.pitch}</p>
        {project.image ? (
          <Polaroid
            src={view(project.image)}
            className="sheet__photo"
            onClick={onOpenImage}
            label={`Ampliar a imagem de ${project.name}`}
          />
        ) : (
          project.stat && (
            <p className="sheet__stat">
              <strong>{project.stat.value}</strong>
              <span>{project.stat.label}</span>
            </p>
          )
        )}
      </div>

      <div className="sheet__side">
        {project.image && project.stat && (
          <p className="sheet__stat">
            <strong>{project.stat.value}</strong>
            <span>{project.stat.label}</span>
          </p>
        )}
        <section>
          <h4 className="sheet__label">O que eu fiz</h4>
          <ol className="sheet__did">
            {project.did.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </section>
        <section>
          <h4 className="sheet__label">Stack</h4>
          <ul className="sheet__stack">
            {project.logos.map((logo) => (
              <li key={logo}>
                <TechLogo name={logo} size={22} />
              </li>
            ))}
          </ul>
        </section>
        <p className="sheet__links">
          {project.links.map((link) =>
            link.url.startsWith('/') ? (
              <Link key={link.url} to={link.url} className="sheet__link">
                {LINK_LABELS[link.type]} <Icon name="arrowRight" size={14} />
              </Link>
            ) : (
              <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="sheet__link">
                {LINK_LABELS[link.type]} <Icon name="external" size={14} />
              </a>
            ),
          )}
        </p>
      </div>
    </div>
  )
}

/*
  Os projetos como pastas de arquivo empilhadas (referência: pastas com aba e fotos recortadas).
  Fechada, cada pasta mostra só a aba com o nome e o que está "preso" nela. Ao clicar, a pasta
  levanta e abre: dentro vai a página de revista (quem tem) ou a folha em texto.
*/
export default function ProjectFolders({ folders, onOpen }) {
  const [open, setOpen] = useState(null)
  const [closing, setClosing] = useState(null)
  const refs = useRef({})

  const toggle = (key) => {
    if (open === key) {
      setClosing(key)
      setOpen(null)
      return
    }
    setClosing(null)
    setOpen(key)
  }

  // Ao abrir, a pasta vem para o topo da tela
  useEffect(() => {
    if (!open) return
    const el = refs.current[open]
    requestAnimationFrame(() => el?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }, [open])

  useEffect(() => {
    if (!closing) return
    const id = setTimeout(() => setClosing(null), 700)
    return () => clearTimeout(id)
  }, [closing])

  return (
    <div className="folders">
      {folders.map((f, i) => {
        const isOpen = open === f.key
        const side = i % 2 === 0 ? 'left' : 'right'
        const images = f.images.slice(0, 2)
        return (
          <article
            key={f.key}
            ref={(el) => (refs.current[f.key] = el)}
            className={`folder folder--${side}${isOpen ? ' is-open' : ''}${closing === f.key ? ' is-closing' : ''}`}
            style={{ '--back': pastel(f.color, 0.79), '--front': pastel(f.color, 0.87), '--ink-accent': f.color, zIndex: i + 1 }}
          >
            <div className="folder__back" aria-hidden="true" />
            <button
              type="button"
              className="folder__tab"
              aria-expanded={isOpen}
              aria-controls={`pasta-${f.key}`}
              onClick={() => toggle(f.key)}
            >
              <span className="folder__num">{String(i + 1).padStart(2, '0')}</span>
              <span className="folder__name">{f.name}</span>
            </button>

            {/* O que fica preso na pasta fechada */}
            <div className="folder__peek" onClick={() => toggle(f.key)} aria-hidden="true">
              <span className="folder__info">
                <span className="folder__meta">{f.meta}</span>
                <span className="folder__hint">
                  <span className="folder__plus">+</span> {isOpen ? 'Fechar' : 'Abrir pasta'}
                </span>
              </span>
              {images.map((src, k) => (
                <Polaroid
                  key={src}
                  src={view(src)}
                  eager={i < 3}
                  className={`folder__photo folder__photo--${k}`}
                />
              ))}
              {side === 'left' && images.length < 2 && i % 4 === 2 && <Binder />}
              {f.pitch && (
                <span className="folder__note">
                  <Clip />
                  {f.pitch}
                </span>
              )}
            </div>

            <div className="folder__front">
              <div className="folder__body" id={`pasta-${f.key}`} role="region" aria-label={f.name}>
                <div className="folder__inner">
                  {(isOpen || closing === f.key) &&
                    (f.spread ? (
                      <DesignSpread project={f.spread} index={i} onOpen={(startAt) => onOpen({ ...f.spread, startAt })} />
                    ) : (
                      <Sheet
                        project={f.project}
                        onOpenImage={() =>
                          onOpen({ title: f.name, screens: [{ src: f.project.image, label: f.name }], startAt: 0 })
                        }
                      />
                    ))}
                </div>
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}
