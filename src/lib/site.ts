export const SITE_LINKS = {
  loja: 'https://loja.raizalimentos.com.br',
  instagram: 'https://www.instagram.com/raizprodutosalimenticios',
} as const

/** Contatos oficiais da Raiz (pedidos pelo cliente). */
export const CONTATOS = {
  telefoneExibicao: '(11) 94361-0901',
  telefoneLink: 'tel:+5511943610901',
  whatsExibicao: '11 94361-0901',
  whatsLink:
    'https://wa.me/5511943610901?text=' +
    encodeURIComponent('Olá! Vim pelo site da Raiz Produtos Alimentícios.'),
  email: 'comercial@raizalimentos.com.br',
  endereco: 'Rua Sebastião Barrinuevo Vega, n.º 668 - Rio Acima - Vargem-SP',
} as const

import fotoTorresmo from '@/assets/torremopote-08ba4.jpeg'
import fotoCachaca from '@/assets/cachaca-f801a.jpeg'
import fotoKitPresente from '@/assets/kit-52bd7.jpeg'
import fotoCozinha from '@/assets/fogaodelenhacomtacho-19daa.png'
import fotoTachoVazio from '@/assets/tacho-026fa.png'

/** Logo original enviado pelo cliente (tacho com chamas, fundo branco — lê bem sobre superfícies claras). */
export const LOGO_RAIZ =
  'https://dagtlwojkqyivnjgveda.supabase.co/storage/v1/object/public/message-attachments/47c6ea27-b9e5-426d-aefa-cd319f77dd14/logoraizalimentos-063cc.jpg'

const img = (w: number, h: number, q: string) =>
  `https://img.usecurling.com/p/${w}/${h}?q=${encodeURIComponent(q)}`

export const SITE_IMAGES = {
  hero: fotoTachoVazio,
  bancada: fotoCozinha,
  ingredientes: img(900, 1100, 'farm fresh ingredients wooden crate'),
  // Fotos reais enviadas pelo cliente (dez/2026)
  torresmo: fotoTorresmo,
  cachaca: fotoCachaca,
  'kit-presente': fotoKitPresente,
  farinha: img(1000, 750, 'cassava flour rustic bowl'),
  geleia: img(1000, 750, 'homemade jam jar linen'),
  'molho-pimenta': img(1000, 750, 'chili peppers sauce jar rustic'),
} as const

export type ProductImageKey = keyof typeof SITE_IMAGES

/** Foto do produto: a coleção usa um campo select (chave) mapeado para imagens locais. */
export function getProductImage(produto: { foto: string }): string {
  return SITE_IMAGES[produto.foto as ProductImageKey] ?? SITE_IMAGES.ingredientes
}

/** Aviso obrigatório para bebidas alcoólicas (cachaça). */
export const AVISO_18 = 'Venda proibida para menores de 18 anos.'
