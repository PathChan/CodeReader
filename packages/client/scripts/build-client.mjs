/**
 * 为 DSH Web 运行时构建浏览器端 bundle。
 */
import * as esbuild from 'esbuild'
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const PKG_ID = 'codereader'
const ROOT = dirname(fileURLToPath(import.meta.url))
const OUT_DIR = join(ROOT, '..', 'lib')

const EXTERNALS = [
  '@deepseek-ai/cordis',
  'react',
  'react/jsx-runtime',
  '@deepseek-ai/dsh-client-ui-slots',
]

const banner = `window.__ModuleLoader__.load({ id: ${JSON.stringify(PKG_ID)}, factory: (require) => {
var module = { exports: {} }; var exports = module.exports;
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });`

const footer = 'return module.exports; } });'

const result = await esbuild.build({
  absWorkingDir: join(ROOT, '..'),
  entryPoints: ['src/client/plugin.ts'],
  bundle: true,
  format: 'cjs',
  platform: 'browser',
  target: 'es2022',
  write: false,
  sourcemap: true,
  external: EXTERNALS,
  loader: {
    '.woff': 'dataurl',
    '.json': 'json',
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV ?? 'production'),
  },
  banner: { js: banner },
  footer: { js: footer },
})

const jsFile = result.outputFiles.find((f) => !f.path.endsWith('.map'))
const mapFile = result.outputFiles.find((f) => f.path.endsWith('.map'))
if (!jsFile) throw new Error('esbuild did not emit client.js')
writeFileSync(join(OUT_DIR, 'client.js'), jsFile.text + '\n//# sourceMappingURL=client.js.map\n')
if (mapFile) writeFileSync(join(OUT_DIR, 'client.js.map'), mapFile.text)
console.log('[build-client] wrote lib/client.js for', PKG_ID)
