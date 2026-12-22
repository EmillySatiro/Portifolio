import { useEffect, useRef, useState } from 'react'
import { images, method, nav, periods, sessions, spaces, sports } from './data'
import './Athlon.css'

/*
  Athlon: clube exclusivo de esportes (projeto conceito da Vitrine).
  Seções: capa · o clube · modalidades · espaços · método · agenda · convívio · visita · rodapé.
  As fotos ficam em public/images/vitrine/athlon/, com a cor suavizada para combinar com Onyx, Blue Slate e Alabaster Grey.
*/

// Símbolo do clube: uma pista vista de cima
const Mark = ({ className = '' }) => (
  <svg className={`ath-mark ${className}`} viewBox="0 0 60 60" fill="none" stroke="currentColor" aria-hidden="true">
    <rect x="4" y="4" width="52" height="52" rx="26" strokeWidth="8" />
    <rect x="17" y="17" width="26" height="26" rx="13" strokeWidth="3" />
  </svg>
)

const Arrow = () => (
  <svg className="ath-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M2 8h11M9 4l4 4-4 4" />
  </svg>
)

const Label = ({ children }) => <p className="ath-label">{children}</p>

export default function Athlon() {
  const root = useRef(null)
  const [sport, setSport] = useState(0)
  const [space, setSpace] = useState(0)
  const [session, setSession] = useState(0)
  const [visit, setVisit] = useState({ sport: 'Beach tennis', period: 'manhã' })
  const [sent, setSent] = useState(false)

  // Cada bloco com data-reveal ganha data-in quando aparece na tela
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.dataset.in = ''
          io.unobserve(entry.target)
        }),
      { threshold: 0.12 },
    )
    root.current.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const go = (id) => (e) => {
    e.preventDefault()
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById(`ath-${id}`)?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' })
  }

  const choose = (change) => {
    setVisit((v) => ({ ...v, ...change }))
    setSent(false)
  }

  const current = sessions[session]

  return (
    <div className="ath" ref={root}>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=Instrument+Serif:ital@1&display=swap"
        precedence="default"
      />

      {/* Capa */}
      <section className="ath-hero" id="ath-topo">
        <img className="ath-hero__img" src={images.hero} alt="Corredor saindo do bloco de largada numa pista azul" />
        <header className="ath-nav">
          <a href="#ath-topo" onClick={go('topo')} className="ath-nav__logo" aria-label="Athlon, início">
            <Mark />
          </a>
          <nav aria-label="Athlon">
            {nav.map((item) => (
              <a key={item.id} href={`#ath-${item.id}`} onClick={go(item.id)}>
                {item.label}
              </a>
            ))}
          </nav>
          <a href="#ath-visita" onClick={go('visita')} className="ath-nav__cta">
            Agendar visita
          </a>
        </header>
        <Mark className="ath-hero__mark" />
        <div className="ath-hero__base">
          <h1 aria-label="Athlon">
            {'Athlon'.split('').map((letter, i) => (
              <span key={i} aria-hidden="true" style={{ '--i': i }}>
                {letter}
              </span>
            ))}
          </h1>
          <p className="ath-hero__note">Clube de esportes para poucos sócios e muito treino</p>
          <div className="ath-card ath-hero__card">
            <Mark />
            <p>
              Um clube, <em>seis esportes</em>
            </p>
            <small>Uma só mensalidade para treinar em todos os espaços.</small>
            <strong>6</strong>
          </div>
        </div>
      </section>

      {/* O clube */}
      <section className="ath-about ath-wrap" id="ath-clube" data-reveal>
        <h2>
          Feito para quem <span>não fica parado.</span>
        </h2>
        <div>
          <Label>O clube</Label>
          <p className="ath-about__text">
            O Athlon reúne pista, quadras, areia e piscina num lugar só. O número de sócios é limitado para que sempre
            haja horário, treinador por perto e alguém do seu nível para dividir o treino.
          </p>
          <a className="ath-link" href="#ath-visita" onClick={go('visita')}>
            Conhecer o clube <Arrow />
          </a>
        </div>
      </section>

      {/* Modalidades: a faixa abre a imagem escolhida */}
      <section className="ath-sports" id="ath-modalidades" data-reveal>
        <div className="ath-wrap ath-sports__head">
          <h2>Modalidades</h2>
          <p aria-live="polite">{sports[sport].text}</p>
        </div>
        <div className="ath-sports__strip">
          {sports.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={i === sport}
              onClick={() => setSport(i)}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setSport(i)}
              onFocus={() => setSport(i)}
              style={{ '--i': i }}
            >
              <img src={item.img} alt="" style={{ objectPosition: item.pos }} />
              <span>{item.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Espaços: a lista troca o fundo */}
      <section className="ath-spaces" id="ath-espacos" data-reveal>
        {spaces.map((item, i) => (
          <img key={item.name} src={item.img} alt="" style={{ objectPosition: item.pos }} data-on={i === space || undefined} />
        ))}
        <div className="ath-spaces__in ath-wrap">
          <h2>Espaços do clube</h2>
          <p aria-live="polite">{spaces[space].text}</p>
          <ul>
            {spaces.map((item, i) => (
              <li key={item.name}>
                <button
                  type="button"
                  aria-pressed={i === space}
                  onClick={() => setSpace(i)}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setSpace(i)}
                  onFocus={() => setSpace(i)}
                >
                  {item.name} <Arrow />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Método */}
      <section className="ath-method ath-wrap" data-reveal>
        <figure className="ath-method__photo">
          <img src={images.coach} alt="Treinadora acompanha uma aluna no supino" />
          <figcaption className="ath-card">
            <Mark />
            <p>
              Turmas <em>pequenas</em>
            </p>
            <small>Limite de pessoas por treinador, em qualquer modalidade.</small>
            <strong>8</strong>
          </figcaption>
        </figure>
        <div className="ath-method__text">
          <h2>Onde a técnica encontra companhia</h2>
          <p>Seu plano começa numa avaliação e muda com você. E dá para dividir: todo sócio pode trazer alguém uma vez por mês.</p>
          <dl className="ath-method__list">
            {method.map(([name, text]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Agenda: cada treino redesenha o traçado */}
      <section className="ath-agenda" id="ath-agenda" data-reveal>
        <div className="ath-wrap ath-agenda__in">
          <div>
            <h2>A semana já começa marcada</h2>
            <div className="ath-agenda__now" aria-live="polite">
              <svg viewBox="0 0 200 200" key={session} aria-hidden="true">
                <path d={current.path} pathLength="1" />
              </svg>
              <dl>
                {current.stats.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <ul className="ath-agenda__list">
            {sessions.map((item, i) => (
              <li key={item.name}>
                <button
                  type="button"
                  aria-pressed={i === session}
                  onClick={() => setSession(i)}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setSession(i)}
                  onFocus={() => setSession(i)}
                >
                  <span>{item.name}</span>
                  <time>{item.when}</time>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Convívio, sobre o degradê da paleta */}
      <section className="ath-social">
        <div className="ath-wrap">
          <h2>Depois do treino, o clube continua</h2>
          <p className="ath-social__lead">Café, varanda e gente que também acordou cedo.</p>
          <div className="ath-social__grid" data-reveal>
            <article className="ath-tile ath-tile--type">
              <p>
                Jogue <img src={images.track} alt="" /> fique <span>volte amanhã</span>
              </p>
              <small>O café abre às 5h30, antes do primeiro treino.</small>
            </article>
            <article className="ath-tile ath-tile--photo">
              <img src={images.sand} alt="Jogadora de beach tennis esperando a bola na areia" />
              <p>Torneio interno de duplas, todo fim de mês</p>
            </article>
            <article className="ath-tile ath-tile--dark">
              <Mark />
              <p>Vagas abertas só duas vezes por ano</p>
              <small>Quem visita o clube entra primeiro na lista.</small>
              <a href="#ath-visita" onClick={go('visita')}>
                Entrar na lista <Arrow />
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* Visita: as escolhas montam a frase do pedido */}
      <section className="ath-visit ath-wrap" id="ath-visita" data-reveal>
        <h2>
          Comece com <em>uma visita</em>
        </h2>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            setSent(true)
          }}
        >
          <fieldset>
            <legend>O que você quer conhecer?</legend>
            {sports.map((item) => (
              <label key={item.id}>
                <input
                  type="radio"
                  name="ath-sport"
                  checked={visit.sport === item.name}
                  onChange={() => choose({ sport: item.name })}
                />
                <span>{item.name}</span>
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Melhor horário</legend>
            {periods.map((period) => (
              <label key={period}>
                <input
                  type="radio"
                  name="ath-period"
                  checked={visit.period === period}
                  onChange={() => choose({ period })}
                />
                <span>{period}</span>
              </label>
            ))}
          </fieldset>
          <p className="ath-visit__sum">
            Quero conhecer: <strong>{visit.sport.toLowerCase()}</strong>, de <strong>{visit.period}</strong>.
          </p>
          <button type="submit" className="ath-btn">
            Agendar visita <Arrow />
          </button>
          <p className="ath-visit__ok" role="status">
            {sent && 'Pedido montado. Este é um site conceito: no site real, ele chegaria no WhatsApp do clube.'}
          </p>
        </form>
      </section>

      {/* Rodapé */}
      <footer className="ath-foot ath-wrap">
        <div className="ath-foot__cols">
          <p>
            Clube de esportes para quem
            <br />
            leva o treino a sério.
          </p>
          <nav aria-label="Rodapé do Athlon">
            {nav.map((item) => (
              <a key={item.id} href={`#ath-${item.id}`} onClick={go(item.id)}>
                {item.label}
              </a>
            ))}
          </nav>
          <p>
            Segunda a sexta, das 5h30 às 22h
            <br />
            Sábado e domingo, das 5h às 18h
          </p>
        </div>
        <p className="ath-foot__word" role="img" aria-label="Athlon" data-reveal>
          <span>Athl</span>
          <Mark />
          <span>n</span>
        </p>
        <p className="ath-foot__legal">© 2026 Athlon. Projeto conceito de Emílly Sátiro</p>
      </footer>
    </div>
  )
}
