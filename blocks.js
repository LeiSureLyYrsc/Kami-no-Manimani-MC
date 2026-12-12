import * as T from './vendor/three.module.min.js'
let seed = 401
export const rand = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
export const pick = (a) => a[Math.floor(rand() * a.length)]
export function group(parent, x = 0, y = 0, z = 0) {
  const g = new T.Group()
  parent.add(g)
  g.position.set(x, y, z)
  return g
}
// All tile art is drawn locally. The 16 x 16 cells are sampled without filtering.
export const tiles = {
  plain: 0,
  grass: 1,
  bark: 2,
  wood: 3,
  stone: 4,
  bloom: 5,
  leaf: 6,
  roof: 7,
  red: 8,
  dirt: 9,
  lit: 10,
}
function atlas() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 64
  const c = canvas.getContext('2d')
  for (const [name, n] of Object.entries(tiles)) {
    c.save()
    c.translate((n % 4) * 16, (n >> 2) * 16)
    c.beginPath()
    c.rect(0, 0, 16, 16)
    c.clip()
    c.fillStyle = '#ffffff'
    c.fillRect(0, 0, 16, 16)
    if (n)
      for (let i = 0; i < 114; i++) {
        const wood = ['wood', 'roof', 'red'].includes(name),
          tree = name === 'bark',
          leaf = name === 'bloom' || name === 'leaf'
        const gray = Math.floor(255 - rand() * (leaf ? 72 : n === 10 ? 12 : 42))
        c.fillStyle = 'rgb(' + gray + ',' + gray + ',' + gray + ')'
        c.fillRect(
          (rand() * 16) | 0,
          (rand() * 16) | 0,
          wood ? 1 + ((rand() * 6) | 0) : leaf && rand() < 0.25 ? 2 : 1,
          tree ? 2 + ((rand() * 7) | 0) : leaf && rand() < 0.25 ? 2 : 1,
        )
      }
    if (['roof', 'wood', 'stone'].includes(name)) {
      c.fillStyle = '#00000030'
      for (let i = 0; i < 16; i += name === 'wood' ? 8 : 4) {
        c.fillRect(0, i, 16, 1)
        if (name === 'stone') c.fillRect(i % 8 ? 11 : 3, i, 1, 4)
      }
    }
    c.restore()
  }
  const texture = new T.CanvasTexture(canvas)
  texture.magFilter = texture.minFilter = T.NearestFilter
  texture.generateMipmaps = false
  return texture
}
const map = atlas()
const solid = new T.MeshLambertMaterial({ map })
// Stretch a fraction of a tile on thin beams and repeat it along long faces.
solid.onBeforeCompile = (shader) => {
  shader.vertexShader =
    'attribute vec4 tileInfo; varying vec3 cell; varying float shade;\n' +
    shader.vertexShader.replace(
      '#include <uv_vertex>',
      `#include <uv_vertex>
 vec2 span=abs(normal.y)>.5?tileInfo.xz:(abs(normal.z)>.5?tileInfo.xy:tileInfo.zy);
 cell=vec3(uv*max(vec2(0.5),span),tileInfo.w);
 shade=(normal.y>.5?1.:.88+.11*position.y)*(normal.x>.5?.88:1.);
 `,
    )
  shader.fragmentShader =
    'varying vec3 cell; varying float shade;\n' +
    shader.fragmentShader.replace(
      '#include <map_fragment>',
      `
 vec2 origin=vec2(mod(cell.z,4.),3.-floor(cell.z/4.));
 vec2 st=(origin+clamp(fract(cell.xy),.001,.999))*.25;
 diffuseColor.rgb*=texture2D(map,st).rgb*shade;
 `,
    )
}
const unlit = new T.MeshBasicMaterial()
export class Blocks {
  constructor() {
    this.parts = []
  }
  box(x, y, z, w, h, d, col, mat = 'plain') {
    this.parts.push([x, y, z, w, h, d, col, tiles[mat]])
    return this
  }
  bake(parent, shine = false, shadow = true) {
    if (!this.parts.length) return
    const geom = new T.BoxGeometry(),
      data = []
    const mesh = new T.InstancedMesh(geom, shine ? unlit : solid, this.parts.length)
    const matrix = new T.Matrix4(),
      color = new T.Color()
    this.parts.forEach(([x, y, z, w, h, d, col, tile], i) => {
      matrix.makeScale(w, h, d)
      matrix.setPosition(x, y, z)
      mesh.setMatrixAt(i, matrix)
      mesh.setColorAt(i, color.set(col))
      data.push(w, h, d, tile)
    })
    geom.setAttribute('tileInfo', new T.InstancedBufferAttribute(new Float32Array(data), 4))
    mesh.receiveShadow = !shine
    mesh.castShadow = shadow && !shine
    parent.add(mesh)
    return mesh
  }
}
export async function logo(canvas) {
  await document.fonts.load('32px Hanami', '神のまにまに')
  const c = canvas.getContext('2d'),
    mask = document.createElement('canvas')
  mask.width = 312
  mask.height = 58
  const m = mask.getContext('2d')
  m.font = '32px Hanami'
  m.textAlign = 'center'
  Array.from('神のまにまに').forEach((ch, i) => {
    m.fillText(ch, 56 + i * 40, 34)
  })
  const data = m.getImageData(0, 0, 312, 58).data
  const pixels = []
  for (let i = 0; i < data.length; i += 4)
    if (data[i + 3] > 108) pixels.push([(i / 4) % 312, Math.floor(i / 1248)])
  const layer = (dy, r, col) => {
    c.fillStyle = col
    for (const [x, y] of pixels) c.fillRect(x - r, y - r + dy, 2 * r + 2, 2 * r + 2)
  }
  layer(6, 3, '#261d39')
  layer(3, 3, '#261d39')
  layer(0, 3, '#261d39')
  layer(5, 1, '#a54635')
  layer(3, 1, '#ef8332')
  layer(1, 1, '#ffb846')
  let g = c.createLinearGradient(0, 8, 0, 38)
  g.addColorStop(0, '#fffef6')
  g.addColorStop(0.52, '#fff9df')
  g.addColorStop(0.53, '#ffe690')
  g.addColorStop(1, '#ffcf66')
  layer(0, 0, g)
  const flower = [
    '  aa   aa  ',
    ' abba abba ',
    ' abbbbbba  ',
    '  bbbbbbb  ',
    'aabbccc bba'.replace(' ', 'b'),
    'abbbcccbbba',
    ' abbccc bba'.replace(' ', 'b'),
    '  abbbbba  ',
    '   abbba   ',
    '    aba    ',
  ]
  for (let x of [14, 298]) {
    for (let pass of [1, 0])
      flower.forEach((s, j) =>
        [...s].forEach((p, i) => {
          if (p === ' ') return
          c.fillStyle = pass ? '#462440' : { a: '#ed5683', b: '#ffafcb', c: '#ffde65' }[p]
          c.fillRect(x - 11 + i * 2 - pass, 16 + j * 2 - pass, 2 + 2 * pass, 2 + 2 * pass)
        }),
      )
  }
}
