import { createServer } from 'node:http'
import { createReadStream, statSync } from 'node:fs'
import { execFile } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { staticFiles } from './site.mjs'

const files = Object.fromEntries(staticFiles.map(path => ['/' + path, path]))
files['/'] = 'index.html'
const mime = {
  html: 'text/html; charset=utf-8',
  css: 'text/css',
  js: 'text/javascript',
  json: 'application/json',
  mp3: 'audio/mpeg',
  otf: 'font/otf',
  txt: 'text/plain; charset=utf-8',
}
const server = createServer((req, res) => {
  const name = files[req.url.split('?')[0]]
  if (typeof name !== 'string' || !['GET', 'HEAD'].includes(req.method)) {
    res.writeHead(404).end()
    return
  }
  const file = fileURLToPath(new URL(name, import.meta.url))
  let size
  try {
    size = statSync(file).size
  } catch {
    res.writeHead(404).end()
    return
  }
  let start = 0,
    end = size - 1
  const range = req.headers.range?.match(/^bytes=(\d*)-(\d*)$/)
  const headers = {
    'Content-Type': mime[file.split('.').pop()] ?? 'text/plain; charset=utf-8',
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'no-cache',
    'Content-Security-Policy':
      "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; base-uri 'none'",
  }
  if (range) {
    start = range[1] ? Number(range[1]) : Math.max(size - Number(range[2]), 0)
    if (range[1] && range[2]) end = Math.min(end, Number(range[2]))
    if (start > end) {
      res.writeHead(416, { 'Content-Range': 'bytes */' + size }).end()
      return
    }
    headers['Content-Range'] = 'bytes ' + start + '-' + end + '/' + size
  }
  headers['Content-Length'] = end - start + 1
  res.writeHead(range ? 206 : 200, headers)
  if (req.method === 'HEAD') {
    res.end()
    return
  }
  const stream = createReadStream(file, { start, end })
  stream.on('error', () => res.destroy())
  res.on('close', () => stream.destroy())
  stream.pipe(res)
})
server.listen(0, '127.0.0.1', () => {
  const url = 'http://127.0.0.1:' + server.address().port + '/'
  console.log('Kami no Manimani MC  |  ' + url + '\nPress Ctrl+C to stop.')
  if (process.argv.includes('--no-open')) return
  const [cmd, ...args] =
    process.platform === 'win32'
      ? ['rundll32.exe', 'url.dll,FileProtocolHandler', url]
      : [process.platform === 'darwin' ? 'open' : 'xdg-open', url]
  execFile(cmd, args, (err) => {
    if (err) console.log('Open this URL in your browser: ' + url)
  })
})
