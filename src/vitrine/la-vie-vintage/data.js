// Conteúdo do site do brechó La Vie Vintage (projeto conceito da Vitrine).

export const nav = [
  { id: 'pecas', label: 'Peças' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'categorias', label: 'Categorias' },
  { id: 'contato', label: 'Contato' },
]

// Peças em destaque: "art" escolhe a ilustração e "bg" a cor do fundo da foto
export const pieces = [
  { name: 'Vestido Floral', era: 'Anos 70', size: 'M', price: 'R$ 89', art: 'dress', bg: '#efd9c4' },
  { name: 'Jaqueta de Couro', era: 'Anos 80', size: 'G', price: 'R$ 149', art: 'jacket', bg: '#d9d4cc' },
  { name: 'Bolsa de Palha', era: 'Anos 60', size: 'Único', price: 'R$ 59', art: 'bag', bg: '#f3d7de' },
  { name: 'Bota Western', era: 'Anos 90', size: '37', price: 'R$ 129', art: 'boot', bg: '#d6dde3' },
]

export const tags = ['Curadoria', 'Peças únicas', 'Moda circular', 'Garimpo']

export const categories = [
  { title: 'Roupas', items: ['Vestidos e saias', 'Camisas e blusas', 'Jaquetas e casacos'] },
  { title: 'Acessórios', items: ['Lenços e cintos', 'Bijuterias', 'Óculos de sol'] },
  { title: 'Bolsas', items: ['Couro', 'Palha', 'De festa'] },
  { title: 'Calçados', items: ['Botas', 'Sapatilhas', 'Saltos'] },
  { title: 'Sob encomenda', items: ['Garimpo personalizado', 'Peças por época', 'Ajustes e consertos'] },
]

export const steps = [
  { n: '01', title: 'Escolha', text: 'Navegue pelas peças e escolha a que tem a sua cara.' },
  { n: '02', title: 'Reserve', text: 'Mande uma mensagem: a peça fica guardada por 24 horas.' },
  { n: '03', title: 'Pague', text: 'Pix ou cartão, do jeito que for melhor para você.' },
  { n: '04', title: 'Receba', text: 'A peça vai embalada com carinho, pronta para uma nova história.' },
]

export const channels = ['Instagram', 'WhatsApp', 'E-mail', '@lavievintage']
