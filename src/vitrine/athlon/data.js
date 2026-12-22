// Conteúdo do site do clube Athlon (projeto conceito da Vitrine).
const img = (name) => `/images/vitrine/athlon/${name}.webp`

export const images = { hero: img('capa'), coach: img('treino'), track: img('espaco-pista'), sand: img('beach-tennis') }

export const nav = [
  { id: 'clube', label: 'O clube' },
  { id: 'modalidades', label: 'Modalidades' },
  { id: 'espacos', label: 'Espaços' },
  { id: 'agenda', label: 'Agenda' },
]

export const sports = [
  { id: 'corrida', name: 'Corrida', img: img('corrida'), pos: '50% 52%', text: 'Grupos por ritmo, na pista e na rua, com treinador acompanhando do aquecimento à volta à calma.' },
  { id: 'beach', name: 'Beach tennis', img: img('beach-tennis'), pos: '55% 90%', text: 'Areia tratada, duplas montadas por nível e jogo solto no fim de tarde.' },
  { id: 'tenis', name: 'Tênis', img: img('tenis'), pos: '60% 70%', text: 'Aulas individuais ou em dupla, na grama, com foco em técnica e leitura de jogo.' },
  { id: 'padel', name: 'Padel', img: img('padel'), pos: '100% 17%', text: 'Quadras cobertas para jogar em qualquer clima, com parceiros sempre por perto.' },
  { id: 'natacao', name: 'Natação', img: img('natacao'), pos: '52% 54%', text: 'Raias reservadas por treino, para nadar no seu tempo e sem disputar espaço.' },
  { id: 'ciclismo', name: 'Ciclismo', img: img('ciclismo'), pos: '53% 58%', text: 'Velódromo durante a semana e pedal na estrada aos sábados, sempre em pelotão.' },
]

// Espaços do clube: passar o mouse ou tocar troca a imagem de fundo
export const spaces = [
  { name: 'Pista', img: img('espaco-pista'), pos: '50% 80%', text: 'Oito raias de piso macio, iluminadas para treinar antes do sol nascer ou depois do trabalho.' },
  { name: 'Quadra externa', img: img('espaco-quadra'), pos: '50% 75%', text: 'Quadra aberta no meio das árvores, com área de treino ao ar livre logo ao lado.' },
  { name: 'Arena de areia', img: img('espaco-areia'), pos: '50% 53%', text: 'Areia clara de frente para o mar, com deck e poltronas na beira da quadra.' },
  { name: 'Piscina', img: img('espaco-piscina'), pos: '50% 48%', text: 'Água aquecida, espreguiçadeiras e sombra em volta, para nadar ou descansar do treino.' },
  { name: 'Velódromo', img: img('espaco-velodromo'), pos: '50% 40%', text: 'Curvas inclinadas, bicicletas do clube e oficina para cuidar da sua.' },
]

// O que o plano de treino inclui
export const method = [
  ['Avaliação física', 'O ponto de partida, refeita a cada três meses.'],
  ['Técnica', 'Correção de movimento durante o treino.'],
  ['Força', 'Sala de musculação voltada para o seu esporte.'],
  ['Mobilidade', 'Para se mexer melhor e evitar lesão.'],
  ['Recuperação', 'Descanso e massagem entre os treinos.'],
  ['Nutrição', 'Alimentação ajustada à sua rotina.'],
]

// Agenda: cada treino tem o próprio traçado (viewBox 200 × 200) e os próprios números
export const sessions = [
  { name: 'Corrida na orla', when: 'Ter, 6h', path: 'M34 150C20 112 46 96 66 82S70 38 104 34s56 14 60 42-20 34-14 56-22 42-52 34-52 12-64-16z', stats: [['Distância', '10 km'], ['Ritmo', '5:40 /km'], ['Tempo', '56 min']] },
  { name: 'Beach tennis em duplas', when: 'Qua, 18h30', path: 'M50 20H150V180H50zM36 100H164', stats: [['Formato', 'Duplas'], ['Nível', 'Todos'], ['Tempo', '90 min']] },
  { name: 'Tênis: saque e devolução', when: 'Qui, 7h', path: 'M45 15H155V185H45zM61 15V185M139 15V185M61 58H139M61 142H139M100 58V142M34 100H166', stats: [['Turma', '4 pessoas'], ['Nível', 'Médio'], ['Tempo', '60 min']] },
  { name: 'Natação de fundo', when: 'Sex, 6h30', path: 'M30 40H158a15 15 0 0 1 0 30H42a15 15 0 0 0 0 30H158a15 15 0 0 1 0 30H42a15 15 0 0 0 0 30H170', stats: [['Distância', '2,4 km'], ['Ritmo', '2:05 /100 m'], ['Tempo', '50 min']] },
  { name: 'Pedal de sábado', when: 'Sáb, 5h30', path: 'M22 128C40 60 70 120 92 78s36-50 62-34 34 52 16 76-46 4-66 30-90 26-82-22z', stats: [['Distância', '60 km'], ['Ritmo', '30 km/h'], ['Tempo', '2 h']] },
]

export const periods = ['manhã', 'tarde', 'noite']
