export const SITE_LINKS = {
  loja: 'https://loja.raizalimentos.com.br',
  instagram: 'https://www.instagram.com/raizprodutosalimenticios',
} as const

export const SITE_IMAGES = {
  hero: 'https://img.usecurling.com/p/1200/1400?q=rustic+food+table&color=black',
  torresmo: 'https://img.usecurling.com/p/960/720?q=pork+cracklings&color=black',
  cachaca: 'https://img.usecurling.com/p/960/720?q=cachaca+bottle&color=black',
  'kit-presente': 'https://img.usecurling.com/p/960/720?q=gourmet+gift+box&color=black',
  farinha: 'https://img.usecurling.com/p/960/720?q=cassava+flour&color=black',
  geleia: 'https://img.usecurling.com/p/960/720?q=artisan+jam&color=black',
  'molho-pimenta': 'https://img.usecurling.com/p/960/720?q=hot+sauce&color=black',
  bancada: 'https://img.usecurling.com/p/1200/900?q=rustic+wood+kitchen&color=black',
  ingredientes: 'https://img.usecurling.com/p/900/1100?q=artisan+food+ingredients&color=black',
} as const

export type ProductImageKey = keyof Pick<
  typeof SITE_IMAGES,
  'torresmo' | 'cachaca' | 'kit-presente' | 'farinha' | 'geleia' | 'molho-pimenta'
>

export function getProductImage(key: string) {
  if (key in SITE_IMAGES && !['hero', 'bancada', 'ingredientes'].includes(key)) {
    return SITE_IMAGES[key as ProductImageKey]
  }

  return SITE_IMAGES.torresmo
}
