import { useEffect, useRef, useState } from 'react'
import { cvFiles, experiences, technologies } from '../../data/portfolio'
import Icon from '../ui/Icon'
import PastelBackdrop from '../ui/PastelBackdrop'
import TechLogo from '../ui/TechLogo'
import './Curriculum.css'

// Morcego em pixel (o mesmo da marca), usado como selo e no cabeçalho da folha
const BAT =
  'M5 0h1v1H5zM9 0h1v1H9zM0 1h1v1H0zM5 1h5v1H5zM14 1h1v1H14zM0 2h2v1H0zM4 2h7v1H4zM13 2h2v1H13zM0 3h6v1H0zM7 3h1v1H7zM9 3h6v1H9zM0 4h15v1H0zM1 5h3v1H1zM5 5h5v1H5zM11 5h3v1H11zM2 6h1v1H2zM6 6h3v1H6zM12 6h1v1H12zM7 7h1v1H7z'
const Bat = ({ className, color = 'currentColor' }) => (
  <svg className={className} viewBox="0 0 15 8" shapeRendering="crispEdges" aria-hidden="true">
    <path fill={color} d={BAT} />
    <path fill="#8ad7eb" d="M6 3h1v1H6zM8 3h1v1H8z" />
  </svg>
)

// Metade das tecnologias em cada faixa de ícones
const half = Math.ceil(technologies.length / 2)
const ROWS = [technologies.slice(0, half), technologies.slice(half)]

/*
  Trajetória + tecnologias (referência: página "Qualifications" de portfólio).
  - Título enorme no topo, com a folha do currículo sobreposta a ele no lugar da foto.
  - À esquerda, a experiência escolhida num cartão de papel com fita e selo.
  - À direita, todas as experiências em caixas com contorno, desencontradas; a escolhida fica escura
    e uma linha enche enquanto ela está na tela, passando sozinha para a próxima.
  - Embaixo, as tecnologias como ícones de app em duas faixas que deslizam.
*/
export default function Curriculum() {
  const [current, setCurrent] = useState(0)
  const [visible, setVisible] = useState(false)
  const sectionRef = useRef(null)
  const total = experiences.length
  const item = experiences[current]
  const next = (current + 1) % total

  // A troca automática só corre com a seção na tela
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 })
    io.observe(sectionRef.current)
    return () => io.disconnect()
  }, [])

  return (
    <section id="curriculum" className={`curriculum${visible ? '' : ' is-paused'}`} ref={sectionRef}>
      <PastelBackdrop />

      <div className="cv-stage">
        <h2 className="cv-big" aria-label="Minha trajetória">
          <span>Trajetó</span>
          <span>ria</span>
        </h2>

        {/* No lugar da foto: a própria folha do currículo, inclinada sobre o título */}
        <figure className="cv-paper">
          <div className="cv-paper__sheet" aria-hidden="true">
            <div className="cv-paper__head">
              <Bat className="cv-paper__bat" color="#15162e" />
              <span>
                <strong>Emílly Sátiro</strong>
                <em>Desenvolvedora Full Stack & UI/UX</em>
              </span>
            </div>
            {['Experiência', 'Formação', 'Tecnologias'].map((title, s) => (
              <div key={title} className="cv-paper__block">
                <b>{title}</b>
                {Array.from({ length: s === 0 ? 4 : 2 }, (_, k) => (
                  <i key={k} style={{ '--w': `${92 - ((k * 23 + s * 11) % 38)}%` }} />
                ))}
              </div>
            ))}
            <span className="cv-paper__stamp">PDF</span>
          </div>
          <figcaption className="cv-paper__actions">
            {cvFiles.map((file, i) => (
              <a
                key={file.href}
                href={file.href}
                download={file.download}
                className={`pbtn ${i === 0 ? 'pbtn--main' : 'pbtn--glass'}`}
              >
                <Icon name="download" size={16} /> Currículo · {file.label}
              </a>
            ))}
          </figcaption>
        </figure>

        {/* Experiência escolhida: cartão de papel (a key nova faz a entrada animar a cada troca) */}
        <article key={current} className="cv-card" aria-live="polite">
          <span className="cv-card__ribbon" aria-hidden="true" />
          <header className="cv-card__top">
            <Bat className="cv-card__seal" color="#414575" />
            <span className="cv-card__count">
              {String(current + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </header>
          <p className="cv-card__period">{item.period}</p>
          <h3 className="cv-card__role">{item.title}</h3>
          <p className="cv-card__company">{item.company}</p>
          <p className="cv-card__desc">{item.description}</p>
          <footer className="cv-card__foot">
            <button type="button" className="cv-card__nav" onClick={() => setCurrent((current - 1 + total) % total)} aria-label="Experiência anterior">
              <Icon name="arrowLeft" size={16} />
            </button>
            <button type="button" className="cv-card__next" onClick={() => setCurrent(next)}>
              Próxima: <strong>{experiences[next].title}</strong> <Icon name="arrowRight" size={16} />
            </button>
          </footer>
        </article>

        {/* Todas as experiências em caixas com contorno */}
        <ol className="cv-list" aria-label="Experiências">
          {experiences.map((exp, i) => (
            <li key={`${exp.title}-${exp.company}`} style={{ '--shift': [0, 34, 12, 46, 4, 28, 40, 16][i % 8] + 'px' }}>
              <button
                type="button"
                className={`cv-box${i === current ? ' is-active' : ''}`}
                aria-current={i === current ? 'true' : undefined}
                onClick={() => setCurrent(i)}
              >
                <span className="cv-box__role">{exp.title}</span>
                <span className="cv-box__company">{exp.company}</span>
                {i === current && (
                  <span key={current} className="cv-box__bar" aria-hidden="true" onAnimationEnd={() => setCurrent(next)} />
                )}
              </button>
            </li>
          ))}
        </ol>

        {/* Tecnologias como ícones de app, em duas faixas que deslizam em sentidos opostos */}
        <div className="cv-apps">
          <p className="cv-apps__label">Tecnologias que eu uso</p>
          {ROWS.map((row, r) => (
            <div key={r} className={`cv-apps__row cv-apps__row--${r}`} aria-hidden="true">
              <div className="cv-apps__track">
                {[...row, ...row].map((tech, k) => (
                  <span key={`${tech.name}-${k}`} className={`cv-app${k >= row.length ? ' is-copy' : ''}`} title={tech.name}>
                    {tech.logos.slice(0, 2).map((logo) => (
                      <TechLogo key={logo} name={logo} size={tech.logos.length > 1 ? 20 : 28} />
                    ))}
                  </span>
                ))}
              </div>
            </div>
          ))}
          <p className="sr-only">Tecnologias: {technologies.map((tech) => tech.name).join(', ')}</p>
        </div>
      </div>
    </section>
  )
}
