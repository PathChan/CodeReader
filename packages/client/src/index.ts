import type { Context } from '@deepseek-ai/cordis'

export const name = 'workspace-files-client'
export const inject = ['webServer'] as const

export function apply(ctx: Context) {
  console.log('[workspace-files-client] Node plugin registered')
  const href = new URL('../../host/lib/index.js', import.meta.url).href
  import(href).then((mod: { apply?: (c: Context) => void }) => {
    mod.apply?.(ctx)
  }).catch((error) => {
    console.warn('[workspace-files-client] failed to load host routes', error)
  })
}

export default { name, inject, apply }
