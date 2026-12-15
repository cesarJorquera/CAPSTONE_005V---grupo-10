import { existsSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'

const SRC = new URL('../src/', import.meta.url)
const STUB_SUPABASE = new URL('./stubs/supabaseClient.mjs', import.meta.url)

export async function resolve(especificador, contexto, siguiente) {
  if (especificador.endsWith('supabaseClient') || especificador.endsWith('supabaseClient.js')) {
    return { url: STUB_SUPABASE.href, shortCircuit: true }
  }
  if (especificador.startsWith('@/')) {
    especificador = new URL(especificador.slice(2), SRC).href
  }
  const esRelativo = especificador.startsWith('.') || especificador.startsWith('file:')
  if (esRelativo && contexto.parentURL && contexto.parentURL.startsWith(SRC.href)) {
    const url = new URL(especificador, contexto.parentURL)
    if (!/\.[a-z]+$/.test(url.pathname) && existsSync(fileURLToPath(url) + '.js')) {
      return { url: pathToFileURL(fileURLToPath(url) + '.js').href, shortCircuit: true }
    }
  }
  return siguiente(especificador, contexto)
}

export async function load(url, contexto, siguiente) {
  if (url.startsWith(SRC.href) && url.endsWith('.js')) {
    const resultado = await siguiente(url, { ...contexto, format: 'module' })
    return { ...resultado, format: 'module', shortCircuit: true }
  }
  return siguiente(url, contexto)
}
