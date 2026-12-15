// Ganchos de carga para Node: permiten importar el código de src/ tal como lo usa Vue CLI.
//  - '@/...' apunta a src/
//  - importaciones sin extensión se resuelven a .js
//  - los .js de src/ se cargan como módulos ES
import { readFile } from 'node:fs/promises'

const SRC = new URL('../../src/', import.meta.url)

export async function resolve(especificador, contexto, siguiente) {
  if (especificador.startsWith('@/')) especificador = new URL(especificador.slice(2), SRC).href
  try {
    return await siguiente(especificador, contexto)
  } catch (error) {
    const esArchivo = /^(\.|\/|file:)/.test(especificador)
    if (esArchivo && !/\.(m?js|json)$/.test(especificador)) {
      return siguiente(especificador + '.js', contexto)
    }
    throw error
  }
}

export async function load(url, contexto, siguiente) {
  if (url.startsWith(SRC.href) && url.endsWith('.js')) {
    return { format: 'module', source: await readFile(new URL(url), 'utf8'), shortCircuit: true }
  }
  return siguiente(url, contexto)
}
