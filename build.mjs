import { copyFile, mkdir, readFile, stat } from 'node:fs/promises'
import { staticFiles } from './site.mjs'

const root = new URL('.', import.meta.url)
const output = new URL('dist/', root)
const files = [...staticFiles, '_headers']

// Fail the build if a required file, the audio, or one subtitle track is missing.
for (const path of files) {
  const info = await stat(new URL(path, root))
  if (!info.isFile() || !info.size) throw new Error('Empty or missing file: ' + path)
}
const lines = JSON.parse(await readFile(new URL('assets/lines.json', root), 'utf8'))
if (!lines.length || lines.some(([t, ja, zh], i) =>
  !Number.isFinite(t) || (i && t <= lines[i - 1][0]) ||
  typeof ja !== 'string' || typeof zh !== 'string' || Boolean(ja) !== Boolean(zh)
)) throw new Error('Invalid bilingual lyrics timeline')

for (const path of files) {
  const destination = new URL(path, output)
  await mkdir(new URL('.', destination), { recursive: true })
  await copyFile(new URL(path, root), destination)
}
console.log('Built dist/ with ' + files.length + ' files and ' + lines.length + ' subtitle cues.')
