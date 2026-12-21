// Sites da Vitrine: cada um mora na própria pasta (src/vitrine/<slug>/) e é baixado só quando é aberto.
// Para adicionar um site novo: crie a pasta com o componente e registre aqui.
export const sites = [
  {
    slug: 'la-vie-vintage',
    name: 'La Vie Vintage',
    kind: 'Brechó',
    summary: 'Site de um brechó com peças garimpadas, categorias, como comprar e contato.',
    colors: { bg: '#f3efea', accent: '#f2b8c6', ink: '#161616' },
    load: () => import('./la-vie-vintage/LaVieVintage'),
  },
]

export const findSite = (slug) => sites.find((site) => site.slug === slug)
