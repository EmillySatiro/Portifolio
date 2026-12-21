import Art from './Art'
import { categories, channels, nav, pieces, steps, tags } from './data'
import './LaVieVintage.css'

/*
  La Vie Vintage: site de brechó (projeto conceito da Vitrine).
  Referência de layout: portfólio de web designer com capa de pelúcia, letras em contas e cartaz destacável.
  Seções: capa · peças garimpadas · sobre · categorias · como comprar · contato · rodapé.
*/

const Star = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
    <path d="M50 0l9 37 37-14-28 27 32 20-38-4 4 34-16-30-16 30 4-34-38 4 32-20L4 23l37 14z" />
  </svg>
)

// Letras em contas (como pulseira de miçanga) ou em azulejos
const Beads = ({ word, variant = 'bead', className = '' }) => (
  <span className={`lvv-beads lvv-beads--${variant} ${className}`} aria-label={word}>
    {word.split('').map((letter, i) => (
      <span key={i} aria-hidden="true" style={{ '--i': i }}>
        {letter}
      </span>
    ))}
  </span>
)

// Estampa de zebra com pelúcia, gerada em SVG (capa)
const Fur = () => (
  <svg className="lvv-hero__fur" preserveAspectRatio="none" viewBox="0 0 800 400" aria-hidden="true">
    <filter id="lvv-zebra" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.004 0.03" numOctaves="3" seed="7" />
      <feColorMatrix
        type="matrix"
        values="0 0 0 0 0.93  0 0 0 0 0.91  0 0 0 0 0.88  -9 0 0 0 5.4"
      />
      <feGaussianBlur stdDeviation="1.4" />
    </filter>
    <filter id="lvv-hair">
      <feTurbulence type="fractalNoise" baseFrequency="0.9 0.08" numOctaves="2" seed="3" />
      <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.55 -0.2" />
    </filter>
    <rect width="800" height="400" fill="#2a2725" />
    <rect width="800" height="400" filter="url(#lvv-zebra)" transform="rotate(-18 400 200) scale(1.4)" />
    <rect width="800" height="400" filter="url(#lvv-hair)" opacity="0.5" />
  </svg>
)

export default function LaVieVintage() {
  const go = (id) => (e) => {
    e.preventDefault()
    document.getElementById(`lvv-${id}`)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="lvv">
      {/* Menu */}
      <header className="lvv-nav">
        <Star className="lvv-nav__star" />
        <nav aria-label="La Vie Vintage">
          {nav.map((item) => (
            <a key={item.id} href={`#lvv-${item.id}`} onClick={go(item.id)}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      {/* Capa */}
      <section className="lvv-hero">
        <Fur />
        <h1 className="lvv-hero__name">
          <span>La Vie</span>
          <span>Vintage</span>
        </h1>
        <p className="lvv-hero__kind">Um brechó</p>
        <p className="lvv-hero__list">Roupas · Acessórios · Bolsas · Calçados</p>
        <p className="lvv-hero__line">
          peças com história,
          <br />
          prontas para uma nova vida.
        </p>
      </section>

      {/* Peças garimpadas */}
      <section id="lvv-pecas" className="lvv-work">
        <h2 className="lvv-title">
          Peças <i /> garimpadas
        </h2>
        <Star className="lvv-work__star" />
        <ul className="lvv-work__list">
          {pieces.map((piece, i) => (
            <li key={piece.name} className={`lvv-piece lvv-piece--${i}`}>
              <p className="lvv-piece__meta">
                <span>{String(i + 1).padStart(2, '0')}</span>
                <strong>{piece.name}</strong>
                {piece.era} · Tam. {piece.size}
                <a href="#lvv-contato" onClick={go('contato')}>
                  [ {piece.price} ↗ ]
                </a>
              </p>
              <div className="lvv-piece__photo" style={{ background: piece.bg }}>
                <Art name={piece.art} />
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Sobre */}
      <section id="lvv-sobre" className="lvv-about">
        <h2 className="lvv-about__hi">
          Oi, somos a <Beads word="LAVIE" className="lvv-about__beads" />
        </h2>
        <div className="lvv-about__text">
          <p>
            Somos um brechó que garimpa peças com história: roupas, bolsas e acessórios que merecem uma segunda
            chance.
          </p>
          <p>
            Cada peça é escolhida a dedo, lavada, revisada e fotografada com carinho antes de chegar até você.
          </p>
          <ul className="lvv-pills">
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
        <figure className="lvv-polaroid">
          <div className="lvv-polaroid__img">
            <Art name="dress" className="lvv-polaroid__a" />
            <Art name="bag" className="lvv-polaroid__b" />
          </div>
          <figcaption>nossa arara ♡</figcaption>
        </figure>
      </section>

      {/* Categorias */}
      <section id="lvv-categorias" className="lvv-do">
        <h2 className="lvv-do__title">O que tem</h2>
        <div className="lvv-do__grid">
          {categories.map((cat) => (
            <div key={cat.title}>
              <h3>{cat.title}</h3>
              <ul>
                {cat.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Como comprar */}
      <section className="lvv-process">
        <Beads word="COMPRAR" variant="tile" className="lvv-process__tiles" />
        <ol className="lvv-process__steps">
          {steps.map((step) => (
            <li key={step.n}>
              <strong>
                <span>{step.n}</span> — {step.title}
              </strong>
              {step.text}
            </li>
          ))}
        </ol>
      </section>

      {/* Contato: cartaz com tirinhas para destacar */}
      <section id="lvv-contato" className="lvv-cta">
        <div className="lvv-flyer">
          <span className="lvv-flyer__pin" aria-hidden="true" />
          <h2>
            Achou a<br />
            sua peça?
          </h2>
          <p>Conta pra gente qual peça você quer.</p>
          <span className="lvv-flyer__go">Chamar no WhatsApp ↗</span>
          <ul className="lvv-flyer__tabs">
            {channels.map((channel) => (
              <li key={channel}>{channel}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Rodapé */}
      <footer className="lvv-foot">
        <p className="lvv-foot__brand">
          <Star className="lvv-foot__star" /> La Vie Vintage
        </p>
        <p className="lvv-foot__info">
          Roupas · Acessórios · Bolsas · Calçados
          <br />
          Instagram · WhatsApp · E-mail
          <br />© 2026 · Projeto conceito de Emílly Sátiro
        </p>
      </footer>
    </div>
  )
}
