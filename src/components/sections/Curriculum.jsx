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

// Conteúdo de um cartão (o que entra e o que sai deslizando usam o mesmo)
function CardBody({ item, index, total }) {
  return (
    <>
      <header className="cv-card__top">
        <Bat className="cv-card__seal" color="#414575" />
        <span className="cv-card__count">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </header>
      <p className="cv-card__period">{item.period}</p>
      <h3 className="cv-card__role">{item.title}</h3>
      <p className="cv-card__company">{item.company}</p>
      <p className="cv-card__desc">{item.description}</p>
    </>
  )
}

// Metade das tecnologias em cada faixa de ícones
const half = Math.ceil(technologies.length / 2)
const ROWS = [technologies.slice(0, half), technologies.slice(half)]

/*
  Trajetória + tecnologias (referência: página "Qualifications" de portfólio).
  - Título enorme no topo, com a folha do currículo sobreposta a ele no lugar da foto.
  - À esquerda, a experiência escolhida num cartão de papel com fita e selo.
  - O cartão fica sobre uma pilha de papéis e tem um segmento por experiência (como stories):
    o atual enche enquanto ela está na tela e passa sozinho para a próxima.
  - Embaixo, as tecnologias como ícones de app em duas faixas que deslizam.
*/
export default function Curriculum() {
  const [current, setCurrent] = useState(0)
  const [visible, setVisible] = useState(false)
  const [leaving, setLeaving] = useState(null) // cartão que está saindo deslizando
  const go = (i) => {
    if (i === current) return
    setLeaving(current)
    setCurrent(i)
  }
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

        {/* Experiência escolhida: cartão de papel sobre uma pilha de outros. Clicar passa para a próxima:
            o cartão atual desliza para fora e o próximo entra por baixo dele */}
        <div className="cv-pile">
          {leaving !== null && (
            <article
              key={`out-${leaving}`}
              className="cv-card is-leaving"
              aria-hidden="true"
              onAnimationEnd={(e) => e.target === e.currentTarget && setLeaving(null)}
            >
              <CardBody item={experiences[leaving]} index={leaving} total={total} />
            </article>
          )}
          <article
            key={current}
            className="cv-card"
            aria-live="polite"
            onClick={(e) => !e.target.closest('button') && go(next)}
          >
            <span className="cv-card__ribbon" aria-hidden="true" />

            {/* Um segmento por experiência, como stories: o atual enche e passa sozinho para o próximo */}
            <nav className="cv-steps" aria-label="Experiências">
              {experiences.map((exp, i) => (
                <button
                  key={`${exp.title}-${exp.company}`}
                  type="button"
                  className={`cv-step${i < current ? ' is-done' : ''}${i === current ? ' is-now' : ''}`}
                  aria-label={`${exp.title} · ${exp.company}`}
                  aria-current={i === current ? 'true' : undefined}
                  onClick={() => go(i)}
                >
                  {i === current && <span className="cv-step__fill" onAnimationEnd={() => go(next)} />}
                </button>
              ))}
            </nav>

            <CardBody item={item} index={current} total={total} />

            {/* Aviso de que o cartão é clicável (o botão é o mesmo atalho para teclado) */}
            <button type="button" className="cv-card__tap" onClick={() => go(next)}>
              <span className="cv-card__hand" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10m0-1.5a1.5 1.5 0 0 1 3 0V11m0-1a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1-6 6h-.6a6 6 0 0 1-4.9-2.6L4 14.6a1.5 1.5 0 0 1 2.4-1.8L9 15" />
                </svg>
              </span>
              Clique no cartão para passar
              <span className="cv-card__upnext">
                Próxima: <strong>{experiences[next].title}</strong>
              </span>
            </button>
          </article>
        </div>

        {/* Tecnologias como ícones de app, em duas faixas que deslizam em sentidos opostos */}
        <div className="cv-apps">
          <p className="cv-apps__label">Tecnologias que eu uso</p>
          {ROWS.map((row, r) => (
            <div key={r} className={`cv-apps__row cv-apps__row--${r}`} aria-hidden="true">
              <div className="cv-apps__track">
                {[...row, ...row].map((tech, k) => (
                  <span
                    key={`${tech.name}-${k}`}
                    className={`cv-app${k >= row.length ? ' is-copy' : ''}`}
                    title={tech.name}
                  >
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
