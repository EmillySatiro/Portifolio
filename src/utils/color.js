// Ferramentas de cor para as páginas de projetos.

const toRgb = (hex) => {
  const n = parseInt(hex.slice(1), 16)
  return [n >> 16, (n >> 8) & 255, n & 255]
}

// Cor clara (fundo) ou escura? Pela luminância percebida.
export const isLight = (hex) => {
  const [r, g, b] = toRgb(hex)
  return 0.299 * r + 0.587 * g + 0.114 * b > 150
}

// Tom claro da cor do projeto: mistura com um branco quente. amount = quanto de branco (0 a 1).
export const tint = (hex, amount = 0.86) => {
  const white = [247, 245, 240]
  const mixed = toRgb(hex).map((c, i) => Math.round(c + (white[i] - c) * amount))
  return `#${mixed.map((c) => c.toString(16).padStart(2, '0')).join('')}`
}

// Tom pastel da cor do projeto (como pastas de papel): mantém o matiz, fixa saturação e claridade.
export const pastel = (hex, light = 0.8, sat = 0.42) => {
  const [r, g, b] = toRgb(hex).map((c) => c / 255)
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min
  let h = 0
  if (d) h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4
  return `hsl(${Math.round(h * 60 + 360) % 360} ${Math.round(sat * 100)}% ${Math.round(light * 100)}%)`
}
