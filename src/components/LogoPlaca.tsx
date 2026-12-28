import { LOGO_RAIZ } from '@/lib/site'
import { cn } from '@/lib/utils'

type Props = {
  /** Largura do cartão preto (classes Tailwind). */
  className?: string
  /** Texto alternativo; vazio quando a marca já aparece ao lado como texto. */
  alt?: string
}

/**
 * Logo da Raiz em placa preta, com cantos suaves e borda sutil.
 * O logo atual tem fundo branco: invertido, o fundo vira preto e a figura fica branca,
 * assim o retângulo não aparece como bloco claro sobre o layout creme.
 */
export function LogoPlaca({
  className,
  alt = 'Logo da Raiz: tacho sobre chamas com a palavra RAIZ',
}: Props) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-md border border-black/70 bg-black shadow-sm ring-1 ring-black/10',
        className,
      )}
    >
      <img
        src={LOGO_RAIZ}
        alt={alt}
        width={1206}
        height={1309}
        className="block h-auto w-full select-none object-contain invert"
        loading="eager"
        decoding="async"
      />
    </div>
  )
}
