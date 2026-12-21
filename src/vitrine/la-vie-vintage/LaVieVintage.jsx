import { useEffect, useRef } from 'react'
import { categories, channels, nav, pieces, steps } from './data'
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
export default function LaVieVintage() {
  // Animações ao rolar: cada seção com data-reveal ganha "is-in" quando aparece na tela
  const root = useRef(null)
  useEffect(() => {
    const els = root.current?.querySelectorAll('[data-reveal]') ?? []
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-in')
          io.unobserve(entry.target)
        }),
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const go = (id) => (e) => {
    e.preventDefault()
    document.getElementById(`lvv-${id}`)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="lvv" ref={root}>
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
        <h1 className="lvv-hero__name">
          <span data-text="La Vie">La Vie</span>
          <span data-text="Vintage">Vintage</span>
        </h1>
        <p className="lvv-hero__kind">Um brechó</p>
        <p className="lvv-hero__list">Roupas · Acessórios · Bolsas · Calçados</p>
        <p className="lvv-hero__line">
          Peças com história,
          <br />
          prontas para uma nova vida.
        </p>
      </section>

      {/* Peças garimpadas */}
      <section id="lvv-pecas" className="lvv-work" data-reveal>
        <h2 className="lvv-title">
          Garimpos
        </h2>
        <ul className="lvv-work__list">
          {pieces.map((piece, i) => (
            <li key={piece.name} className={`lvv-piece lvv-piece--${i}`} style={{ '--i': i }}>
              <p className="lvv-piece__meta">
                <span>{String(i + 1).padStart(2, '0')}</span>
                <strong>{piece.name}</strong>
                {piece.era} · Tam. {piece.size}
              </p>
              <div className="lvv-piece__photo">
                <img
                  src={`/images/vitrine/la-vie-vintage/${piece.img}`}
                  alt={piece.name}
                  loading="lazy"
                  decoding="async"
                />
                {/* Etiqueta de preço pendurada na foto */}
                <a className="lvv-price" href="#lvv-contato" onClick={go('contato')} aria-label={`${piece.price}, quero esta peça`}>
                  <small>por</small>
                  {piece.price}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Sobre */}
      <section id="lvv-sobre" className="lvv-about" data-reveal>
        <h2 className="lvv-about__hi">
          Oi, somos a <span className="lvv-about__name">La Vie</span>
        </h2>
        <div className="lvv-about__text">
          <p>
            Somos um brechó que acredita que a moda está sempre se reinventando e que toda peça merece uma nova
            oportunidade de fazer parte de uma história. Nosso trabalho começa no garimpo de roupas, bolsas e
            acessórios únicos, escolhidos cuidadosamente por seu estilo, qualidade e personalidade.
          </p>
          <p>
            Cada item passa por um processo de curadoria, higienização e revisão, garantindo que chegue até você em
            boas condições e pronto para ganhar uma nova vida.
          </p>
          <p>
            Mais do que vender roupas, queremos proporcionar uma experiência de compra especial, incentivando o
            consumo consciente, valorizando a moda circular e mostrando que é possível encontrar peças incríveis sem
            abrir mão da autenticidade, da economia e do estilo.
          </p>
          <p>
            Afinal, algumas peças são especiais demais para ficarem esquecidas no guarda-roupa: elas só precisam de
            uma nova história para contar.
          </p>
        </div>
        <figure className="lvv-polaroid">
          <img
            className="lvv-polaroid__img"
            src="/images/vitrine/la-vie-vintage/dona.jpg"
            alt="A dona do La Vie Vintage"
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            a dona do garimpo ♡<small>quem escolhe cada peça</small>
          </figcaption>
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
      <section className="lvv-process" data-reveal>
        <h2 className="lvv-process__title">
          Como comprar
          <small>em 4 passos</small>
        </h2>
        {/* Passos como etiquetas de roupa presas numa linha de costura */}
        <ol className="lvv-process__steps">
          {steps.map((step, i) => (
            <li key={step.n} style={{ '--i': i }}>
              <span className="lvv-step__n">{step.n}</span>
              <strong>{step.title}</strong>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Contato: chamada + cartaz com tirinhas para destacar */}
      <section id="lvv-contato" className="lvv-cta" data-reveal>
        <div className="lvv-cta__text">
          <p className="lvv-cta__eyebrow">Contato</p>
          <h2 className="lvv-cta__title">Achou a sua peça?</h2>
          <p className="lvv-cta__lead">
            Conta pra gente qual peça você quer: a gente separa e guarda por 24 horas enquanto você decide.
          </p>
          <span className="lvv-cta__btn">
            Chamar no WhatsApp <span aria-hidden="true">↗</span>
          </span>
        </div>
        <div className="lvv-flyer">
          <span className="lvv-flyer__pin" aria-hidden="true" />
          <p className="lvv-flyer__brand">La Vie Vintage</p>
          <h3>
            Peças únicas,
            <br />
            uma de cada.
          </h3>
          <p>Destaque uma tirinha e fale com a gente.</p>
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
