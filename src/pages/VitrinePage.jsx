import { Link } from 'react-router-dom'
import PageHero from '../components/layout/PageHero'
import { usePageTheme } from '../hooks/usePageTheme'
import { navItems } from '../data/portfolio'
import { sites } from '../vitrine/sites'
import './VitrinePage.css'

// Vitrine: sites conceito que eu criei, como ideias e exemplos do que posso fazer para quem me contrata.
// Mesmo padrão das outras páginas (PageHero + conteúdo no container), com uma grade que cresce a cada site novo.
// Cada cartão mostra a capa do site e abre o site completo, que mora dentro do portfólio (src/vitrine/<slug>/).
const contact = navItems.find((item) => item.id === 'contact')
export default function VitrinePage() {
  usePageTheme('light')

  return (
    <main className="vitrine-page">
      <PageHero title="Vitrine" word="Vitrine">
        <p className="vt-lead">
          Ideias e exemplos do que eu posso fazer <strong>para você</strong>: sites conceito criados do zero, do
          design ao código. Abra e navegue como se fosse o site de verdade.
        </p>
      </PageHero>

      <section className="container vt-section">
        <ul className="vitrine__sites">
          {sites.map((site) => (
            <li key={site.slug}>
              <Link
                to={`/vitrine/${site.slug}`}
                className="vsite-card"
                style={{ '--c-bg': site.colors.bg, '--c-accent': site.colors.accent, '--c-ink': site.colors.ink }}
              >
                {/* Janelinha de navegador com o endereço do site */}
                <span className="vsite-card__bar" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <span className="vsite-card__url">/vitrine/{site.slug}</span>
                </span>

                {/* Prévia: a capa do próprio site, em miniatura */}
                {site.cover && (
                  <span
                    className={`vsite-card__cover${site.cover.layout ? ` vsite-card__cover--${site.cover.layout}` : ''}`}
                    style={{ '--cover': `url(${site.cover.image})`, '--cover-font': site.cover.font }}
                  >
                    {site.cover.fontHref && <link rel="stylesheet" href={site.cover.fontHref} precedence="default" />}
                    <span className="vsite-card__cover-title">
                      {site.cover.title.map((part) => (
                        <span key={part}>{part}</span>
                      ))}
                    </span>
                    {site.cover.kicker && <span className="vsite-card__cover-kicker">{site.cover.kicker}</span>}
                    <span className="vsite-card__cover-list">{site.cover.list}</span>
                    <span className="vsite-card__cover-line">
                      {site.cover.line[0]}
                      <br />
                      {site.cover.line[1]}
                    </span>
                    {site.isNew && <span className="vsite-card__badge">Novo</span>}
                  </span>
                )}

                <span className="vsite-card__body">
                  <span className="vsite-card__kind">{site.kind}</span>
                  <span className="vsite-card__name">{site.name}</span>
                  <span className="vsite-card__summary">{site.summary}</span>
                  <span className="vsite-card__go">
                    Abrir site <span aria-hidden="true">→</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}

          {/* Lugar do próximo site: mostra que a vitrine vai crescer */}
          <li className="vsite-soon" aria-label="Próximo site em construção">
            <span className="vsite-soon__plus" aria-hidden="true">+</span>
            <span className="vsite-soon__title">Próxima ideia</span>
            <span className="vsite-soon__text">Novo site conceito em construção.</span>
          </li>
        </ul>

        <div className="vt-cta">
          <div>
            <p className="eyebrow">Sob medida</p>
            <p className="vt-cta__title">Gostou de alguma ideia?</p>
            <p className="vt-cta__text">Eu crio um site assim para o seu negócio, com a sua cara.</p>
          </div>
          <Link to={contact.to} className="vt-cta__btn">
            Vamos criar o seu <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  )
}
