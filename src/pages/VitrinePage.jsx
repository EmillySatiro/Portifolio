import { Link } from 'react-router-dom'
import PastelBackdrop from '../components/ui/PastelBackdrop'
import PixelShooter from '../components/ui/PixelShooter'
import { sites } from '../vitrine/sites'
import './VitrinePage.css'

// Vitrine: o joguinho de pixel é o fundo da tela inteira e, por cima, os sites que eu criei.
// Cada cartão abre um site completo, que mora dentro do portfólio (src/vitrine/<slug>/).
export default function VitrinePage() {
  return (
    <main className="vitrine">
      <PastelBackdrop />
      <PixelShooter />

      <div className="vitrine__card">
        <h1 className="vitrine__title">Vitrine</h1>
        <p className="vitrine__lead">Sites que eu criei. Clique para abrir e navegar.</p>

        <ul className="vitrine__sites">
          {sites.map((site) => (
            <li key={site.slug}>
              <Link
                to={`/vitrine/${site.slug}`}
                className="vsite-card"
                style={{ '--c-bg': site.colors.bg, '--c-accent': site.colors.accent, '--c-ink': site.colors.ink }}
              >
                {/* Janelinha de navegador com o nome do site */}
                <span className="vsite-card__bar" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="vsite-card__kind">{site.kind}</span>
                <span className="vsite-card__name">{site.name}</span>
                <span className="vsite-card__summary">{site.summary}</span>
                <span className="vsite-card__go">Abrir site ↗</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
