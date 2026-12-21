// Sites da Vitrine: cada um mora na própria pasta (src/vitrine/<slug>/) e é baixado só quando é aberto.
// Para adicionar um site novo: crie a pasta com o componente e registre aqui.
export const sites = [
  {
    slug: 'la-vie-vintage',
    name: 'La Vie Vintage',
    kind: 'Brechó',
    summary: 'Site de um brechó com peças garimpadas, categorias, como comprar e contato.',
    colors: { bg: '#f3efea', accent: '#6b1424', ink: '#161616' },
    // Capa do site, reproduzida no cartão da Vitrine (mesma imagem, letras e textos da capa de verdade)
    cover: {
      image: '/images/vitrine/la-vie-vintage/onca.jpg',
      title: ['La Vie', 'Vintage'],
      kicker: 'Um brechó',
      list: 'Roupas · Acessórios · Bolsas · Calçados',
      line: ['Peças com história,', 'prontas para uma nova vida.'],
      font: "'Pinyon Script', cursive",
      fontHref: 'https://fonts.googleapis.com/css2?family=Pinyon+Script&display=swap',
    },
    isNew: true,
    load: () => import('./la-vie-vintage/LaVieVintage'),
  },
]

export const findSite = (slug) => sites.find((site) => site.slug === slug)
