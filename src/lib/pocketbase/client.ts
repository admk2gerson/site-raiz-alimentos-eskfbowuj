import PocketBase from 'pocketbase'

/**
 * URL do backend PocketBase (Skip Cloud).
 *
 * O site é publicado também em hospedagem externa (cPanel/Apache), fora do
 * ambiente de preview da Skip. Nesses servidores não existe a variável de
 * ambiente do preview, então a URL absoluta abaixo entra como padrão —
 * garantindo que /produtos e /cadastrar continuem funcionando no ar.
 */
const URL_PADRAO_POCKETBASE = 'https://site-raiz-alimentos-221c7.shrd01.internal.goskip.dev'

const pb = new PocketBase(import.meta.env.VITE_POCKETBASE_URL || URL_PADRAO_POCKETBASE)
pb.autoCancellation(false)

export { pb }
export default pb
