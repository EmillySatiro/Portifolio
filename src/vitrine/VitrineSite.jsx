import { lazy, Suspense, useMemo } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { findSite } from './sites'
import './VitrineSite.css'

// Abre um site da Vitrine em tela cheia, sem o menu e o rodapé do portfólio.
// Um botão fixo leva de volta para a Vitrine.
export default function VitrineSite() {
  const { slug } = useParams()
  const site = findSite(slug)
  const Site = useMemo(() => (site ? lazy(site.load) : null), [site])

  if (!site) return <Navigate to="/vitrine" replace />

  return (
    <div className="vsite">
      <Suspense fallback={<div className="vsite__loading" style={{ background: site.colors.bg }} />}>
        <Site />
      </Suspense>
      <Link to="/vitrine" className="vsite__back">
        <span aria-hidden="true">←</span> Vitrine
      </Link>
    </div>
  )
}
