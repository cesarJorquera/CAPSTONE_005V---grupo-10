// Permite que `node --test` cargue el código de src/ sin compilar:
//  - los .js de src/ son módulos ES (en el proyecto los transforma Vue CLI),
//  - '@/...' apunta a src/ (como en Vue CLI) y las rutas sin extensión agregan .js,
//  - supabaseClient se reemplaza por un cliente falso que cada prueba controla.
import { register } from 'node:module'

register('./ganchos-src.mjs', import.meta.url)
