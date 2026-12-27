export const SITE_LINKS = {
  loja: 'https://loja.raizalimentos.com.br',
  instagram: 'https://www.instagram.com/raizprodutosalimenticios',
} as const

const img = (w: number, h: number, q: string) =>
  `https://img.usecurling.com/p/${w}/${h}?q=${encodeURIComponent(q)}&color=black`

export const SITE_IMAGES = {
  hero: img(1200, 1400, 'cast iron pan fire flames'),
  bancada: img(900, 1100, 'rustic kitchen wooden counter'),
  ingredientes: img(900, 1100, 'farm table ingredients wooden'),
  torresmo: img(1000, 750, 'pork cracklings rustic'),
  cachaca: img(1000, 750, 'cachaca bottle distillery'),
  'kit-presente': img(1000, 750, 'gift box artisan food'),
  farinha: img(1000, 750, 'cassava flour bowl wooden'),
  geleia: img(1000, 750, 'jam jar homemade'),
  molho: img(1000, 750, 'hot sauce bottle chili'),
} as const

export type ProductImageKey = keyof typeof SITE_IMAGES

/** Foto do produto: a coleção usa um campo select (chave) mapeado para imagens locais. */
export function getProductImage(produto: { foto: string }): string {
  return SITE_IMAGES[produto.foto as ProductImageKey] ?? SITE_IMAGES.ingredientes
}
