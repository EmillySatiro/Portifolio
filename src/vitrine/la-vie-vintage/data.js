// Conteúdo do site do brechó La Vie Vintage (projeto conceito da Vitrine).

export const nav = [
  { id: 'pecas', label: 'Peças' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'categorias', label: 'Categorias' },
  { id: 'contato', label: 'Contato' },
]

// Garimpos em destaque: "img" é a foto em public/images/vitrine/la-vie-vintage/
export const pieces = [
  { name: 'Mix de Pulseiras', era: 'Anos 2000', size: 'Único', price: 'R$ 49', img: 'pulseiras.jpg' },
  { name: 'Saia Plissada com Pelo', era: 'Anos 2000', size: 'P', price: 'R$ 79', img: 'saia.jpg' },
  { name: 'Jaqueta de Couro', era: 'Anos 80', size: 'M', price: 'R$ 149', img: 'jaqueta.jpg' },
  { name: 'Bolsa Xadrez com Laço', era: 'Anos 90', size: 'Único', price: 'R$ 189', img: 'bolsa.jpg' },
]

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
