import * as T from './vendor/three.module.min.js'
import { Blocks, group, rand, pick } from './blocks.js'
const { PI, sin, cos } = Math
const red = 0xf44229,
  vermilion = 0xce2e23,
  roof = 0x293048,
  wood = 0x64352e,
  ink = 0x291e32,
  gold = 0xffbd44
const grass = [0x9bd749, 0x9cce42, 0x83c640, 0xb2dd54],
  leaf = [0x40803c, 0x68ae38, 0x98cc43]
const pink = [0xff82ae, 0xff95bc, 0xffb7d0, 0xffd0dd, 0xee6599]
const stone = [0x8e978f, 0x8a8e92, 0xb1ae99]
function build(scene) {
  const land = new Blocks(),
    glow = new Blocks(),
    far = new Blocks(),
    clouds = new Blocks()
  const b = land.box.bind(land),
    lit = glow.box.bind(glow)
  function lamp(x, y, z, s = 1) {
    for (let j of [-1, 1]) b(x, y + j * 0.47 * s, z, 0.76 * s, 0.14 * s, 0.76 * s, roof, 'roof')
    lit(x, y, z, 0.61 * s, 0.8 * s, 0.61 * s, 0xffb637)
    lit(x, y, z, 0.64 * s, 0.47 * s, 0.64 * s, 0xffeb8b)
    for (let i of [-1, 1])
      for (let j of [-1, 1]) b(x + 0.31 * i * s, y, z + 0.31 * j * s, 0.072 * s, 0.85 * s, 0.072 * s, wood)
  }
  function cherry(x, y, z, s = 1, green = false) {
    const put = (a, h, d, w, v, l, col, m) =>
      b(x + a * s * (Math.abs(x) < 7 && z > -3 ? 0.77 : 1), y + h * s, z + d * s, w * s, v * s, l * s, col, m)
    put(0, 1.9, 0, 0.87, 4, 0.87, 0x462333, 'bark')
    for (let i of [-1, 1]) {
      put(i * 0.74, 2.8 + i * 0.39, 0, 1.8, 0.56, 0.63, 0x522731, 'bark')
      put(i * 1.54, 3.42 + i * 0.39, 0, 0.52, 1.45, 0.56, 0x602f37, 'bark')
      put(i * 0.51, 0.32, 0, 0.5, 0.67, 0.64, 0x462333, 'bark')
    }
    for (let i = -3; i <= 3; i++)
      for (let k = -2; k <= 2; k++) {
        if (i * i * 0.65 + k * k > 7.5) continue
        const low = 3.48 + rand() * 0.86 + 0.28 * i,
          top = 6.4 - 0.15 * i * i - 0.28 * k * k + rand() * 0.5
        const col = green ? pick(leaf) : pink[rand() < 0.45 ? 1 : 2]
        put(i, (top + low) / 2, k, 1.02, Math.max(0.66, top - low), 1.01, col, green ? 'leaf' : 'bloom')
        put(i, top, k, 1.01, 0.55, 1.01, green ? leaf[2] : pick(pink.slice(2, 4)), green ? 'leaf' : 'bloom')
        if (rand() < 0.67)
          put(i, low - 0.08, k, 0.8, 0.33 + rand() * 0.8, 0.84, green ? leaf[0] : pick(pink), 'bloom')
      }
    if (!green)
      for (let i = 0; i < 38; i++) {
        const a = rand() * PI * 2
        put(
          cos(a) * 3.13,
          4.28 + rand() * 1.14 + cos(a) * 0.66,
          sin(a) * 2.52,
          0.32 + rand() * 0.42,
          0.4 + rand() * 0.47,
          0.58,
          pick(pink),
          'bloom',
        )
      }
  }
  function flower(x, y, z, s = 1) {
    const col = pick([0xff6785, 0xff4f6c, 0xfffbdb, 0xffb712, 0xff93ca])
    b(x, y + 0.19 * s, z, 0.06 * s, 0.43 * s, 0.06 * s, 0x487622)
    b(x + 0.06 * s, y + 0.18 * s, z, 0.18 * s, 0.085 * s, 0.09 * s, 0x70ad28)
    b(x, y + 0.45 * s, z, 0.26 * s, 0.12 * s, 0.12 * s, col)
    b(x, y + 0.45 * s, z, 0.12 * s, 0.26 * s, 0.12 * s, col)
    b(x, y + 0.45 * s, z, 0.104 * s, 0.104 * s, 0.138 * s, 0xffd84c)
  }
  function gate(x, y, z, s) {
    const part = (a, h, w, v, l, c) =>
      b(x + a * s, y + h * s, z, w * s, v * s, l * s, c, c === roof ? 'roof' : 'red')
    for (let i of [-1, 1]) {
      part(i * 3.05, 3.42, 0.72, 7.36, 0.72, red)
      part(i * 3.05, 0.6, 0.96, 1.58, 0.96, roof)
      part(i * 3.05, 1.48, 0.86, 0.16, 0.86, gold)
      part(i * 3.05, 6.7, 1.02, 0.32, 1.05, roof)
      part(i * 4.76, 7.28, 1.55, 0.4, 1.07, red)
      part(i * 5.02, 7.69, 1.85, 0.48, 1.24, roof)
      part(i * 5.9, 7.98, 0.6, 0.41, 1.24, roof)
      lamp(x + i * 2.19 * s, y + 4.52 * s, z, s * 0.73)
    }
    part(0, 5.15, 9.37, 0.47, 0.63, red)
    part(0, 6.06, 1.03, 1.62, 0.78, gold)
    part(0, 6.06, 0.84, 1.43, 0.83, ink)
    for (let i = 0; i < 3; i++) part(0, 5.7 + 0.37 * i, 0.25, 0.18, 0.87, gold)
    part(0, 7.02, 8.93, 0.5, 1.06, red)
    part(0, 7.29, 8.87, 0.14, 1.23, gold)
    part(0, 7.52, 8.97, 0.39, 1.27, roof)
    for (let i = -6; i <= 6; i++) {
      const h = 4.37 + 0.014 * i * i
      part(0.36 * i, h, 0.37, 0.086, 0.15, 0xffd67a)
      if (i % 2 === 0) part(0.36 * i, h - 0.26, 0.16, 0.42, 0.11, 0xfffee5)
    }
  }
  function shrine(x, y, z, tiers) {
    for (let i = 0; i < tiers; i++) {
      let w = 7.9 - i * 0.94,
        h = y + i * 3.1
      b(x, h + 1.39, z, w - 2.6, 2.78, w - 2.6, 0xffdc9c, 'wood')
      for (let a of [-1, 1]) {
        b(x, h + 1.34, z + a * (w / 2 - 1.25), w - 2.55, 1.77, 0.18, wood, 'wood')
        for (let k = -2; k <= 2; k++) {
          lit(x + (k * (w - 2.75)) / 5, h + 1.47, z + a * (w / 2 - 1.18), (w - 2.8) / 6, 1.19, 0.1, 0xffc568)
          b(x + (k * (w - 2.75)) / 5, h + 1.47, z + a * (w / 2 - 1.1), 0.08, 1.33, 0.11, wood)
        }
        for (let k of [-1, 1])
          b(x + a * (w / 2 - 1.3), h + 1.3, z + k * (w / 2 - 1.3), 0.37, 2.72, 0.37, red, 'red')
      }
      b(x, h + 0.21, z, w - 1.33, 0.39, w - 1.33, vermilion, 'red')
      b(x, h + 2.52, z, w - 0.46, 0.39, w - 0.46, red, 'wood')
      for (let j = 0; j < 4; j++) b(x, h + 2.88 + 0.31 * j, z, w - j * 0.95, 0.33, w - j * 0.95, roof, 'roof')
      for (let a of [-1, 1])
        for (let k of [-1, 1])
          b(x + a * (w / 2 - 0.29), h + 3.19, z + k * (w / 2 - 0.29), 0.78, 0.35, 0.78, roof)
    }
    b(x, y + tiers * 3.1 + 1.1, z, 0.21, 3.15, 0.21, ink)
    for (let j = 0; j < 4; j++)
      b(x, y + tiers * 3.1 + 1.26 + j * 0.33, z, 0.66 - j * 0.1, 0.15, 0.66 - j * 0.1, gold)
  }
  // The clearing, bridge and festival square share one coordinate system.
  for (let x = -14; x <= 14; x++)
    for (let z = -3; z <= 9; z++) {
      const edge = z === -3 && Math.abs(x) > 2
      const h = edge ? -0.34 * (rand() < 0.57) : 0
      b(x, h - 0.68, z, 0.999, 1, 0.999, 0x926048, 'dirt')
      b(x, h - 0.1, z, 1, 0.2, 1, pick(grass), 'grass')
      if ((Math.abs(x) > 1.5 || z < -1) && rand() < 0.42 && z !== 4)
        flower(x + rand() - 0.5, h, z + rand() - 0.5, 0.62 + rand() * 0.87)
      if (Math.abs(x) > 2 && rand() < 0.59 && z !== 4)
        for (let j = -1; j <= 1; j++)
          b(x + j * 0.17, h + 0.12, z + 0.22, 0.09, 0.12 + rand() * 0.36, 0.11, pick(grass))
    }
  for (let i of [-1, 1]) {
    cherry(i * 6.48, 0, -0.86, 1.35)
    cherry(i * 9.5, 0, -2.1, 1.02)
    for (let j = 0; j < 5; j++) flower(i * (2.1 + j * 0.38), 0, 0.77 + rand(), 1 + j * 0.05)
    b(i * 4.35, 4.03, 0.65, 0.075, 2.79, 0.075, ink)
    lamp(i * 4.35, 2.65, 0.65, 0.87)
    for (let j = 0; j < 5; j++) {
      const x = i * (13 + rand() * 2),
        z = -5 - j * 2.46
      b(x, -0.6, z, 5.1, 1.12, 3.2, pick(grass), 'grass')
      if (j % 2 === 0) cherry(x, 0.02, z, 0.78 + rand() * 0.32, j === 2)
    }
  }
  for (let i = 0; i < 27; i++) {
    const z = -3.75 - i * 0.5
    b(0, -0.13, z, 4, 0.26, 0.493, i % 2 ? 0xc47d42 : 0xd69053, 'wood')
    for (let a of [-1, 1]) {
      if (i % 3 === 0) {
        b(a * 1.88, 0.09, z, 0.23, 2.01, 0.23, vermilion, 'red')
        b(a * 1.88, 1.14, z, 0.34, 0.17, 0.34, roof)
        if (i % 6 === 0) lamp(a * 1.88, 1.54, z, 0.64)
      }
      if (!i) for (let h of [0.31, 0.87]) b(a * 1.88, h, -10.25, 0.14, 0.15, 13.5, red, 'red')
    }
  }
  for (let x = -25; x <= 25; x++)
    for (let z = -35; z <= -17; z += 2) {
      const path = Math.abs(x) < 3 || Math.abs(z + 25) < 3
      b(x, -0.31, z - 0.5, 1, 0.62, 2, path ? pick(stone) : pick(grass), path ? 'stone' : 'grass')
      if (!path && rand() < 0.1) flower(x, 0, z)
    }
  gate(0, 0, -17.9, 0.94)
  gate(-13, 0, -21, 0.75)
  shrine(0, 0, -32, 2)
  shrine(13, 0, -21, 4)
  shrine(-10, 0, -32, 2)
  for (let i of [-1, 1]) {
    for (let j = 0; j < 5; j++)
      cherry(i * (7.7 + j * 4.5), 0, -24 - rand() * 5, 0.82 + rand() * 0.25, j === 3)
    cherry(i * 7.15, 0, -18.5, 0.78)
    for (let j = 0; j < 7; j++) {
      b(i * 3.1, 1, -18 - j * 2, 0.16, 2, 0.16, wood, 'bark')
      lamp(i * 3.1, 2, -18 - j * 2, 0.81)
    }
  }
  // Stone route across the pond.
  for (let i = 0; i <= 7; i++) {
    const x = -6 + sin(i * 1.54) * 1.1,
      z = -3.2 - i * 1.92
    b(x, -0.53, z, 1.51, 1.06, 1.44, pick(stone), 'stone')
    b(x, -0.015, z, 1.4, 0.07, 1.37, 0x9ba56d, 'grass')
  }
  for (let i = 0; i < 69; i++) {
    const x = pick([-1, 1]) * (2.5 + rand() * 8),
      z = -4 - rand() * 12
    b(x, -0.718, z, 0.52, 0.055, 0.44, 0x568a3f, 'leaf')
    if (i % 3 === 0) b(x, -0.62, z, 0.19, 0.17, 0.19, 0xff9fbb)
  }
  for (let i = 0; i < 94; i++) {
    const a = i * 2.4,
      r = 35 + rand() * 39,
      x = r * cos(a),
      z = r * sin(a) - 12
    const h = 4 + rand() * 6
    if (z < -35 || Math.abs(x) > 26 || z > 15) {
      far.box(x, h / 2 - 2, z, 9, h + 3, 9, 0x498274, 'leaf')
      for (let k = 0; k < 6; k++)
        far.box(
          x + rand() * 8 - 4,
          h + rand() * 2,
          z + rand() * 7 - 3,
          2,
          4,
          2,
          pick([0x48856b, 0x497d58, 0x509469]),
          'leaf',
        )
    }
  }
  for (let [x, z, h] of [
    [-36, -67, 25],
    [27, -88, 20],
    [58, -49, 19],
    [-65, 4, 25],
    [0, 73, 25],
  ]) {
    for (let i = 0; i < h; i += 1.15) {
      const w = (h - i) * 1.56 + 4
      far.box(x + 0.72 * sin(i * 0.7), i, z, w, 1.21, w * 0.85, i > h * 0.74 ? 0xfff8fd : 0x577699, 'stone')
    }
  }
  for (let i = 0; i < 50; i++) {
    let x = rand() * 150 - 75,
      y = 12 + rand() * 16,
      z = rand() * 132 - 79
    if (Math.abs(x) < 25 && Math.abs(z) < 33) continue
    clouds.box(x, y, z, rand() * 13 + 6, 0.7, 5, 0xfffbf6)
    clouds.box(x + 1, y + 0.7, z, rand() * 6 + 4, 0.7, 4, 0xfffbf6)
  }
  land.bake(scene)
  glow.bake(scene, true)
  far.bake(scene, false, false)
  return clouds.bake(scene, false, false)
}

// Articulated, fox-shaped festival spirit. Feet stay on the path at rest.
function fox(scene, fur, scarf) {
  const root = group(scene),
    body = group(root, 0, 0.64, 0),
    face = group(body, 0, 0.59, 0.16),
    tail = group(body, -0.22, -0.16, -0.31)
  const shell = new Blocks(),
    head = new Blocks(),
    plume = new Blocks(),
    eyes = new Blocks()
  shell.box(0, 0.07, 0, 1.02, 0.75, 0.86, fur)
  shell.box(0, 0.05, 0.415, 0.59, 0.59, 0.06, 0xfff4dd)
  shell.box(0, 0.23, 0.02, 1.23, 0.28, 1.04, scarf)
  shell.box(-0.41, -0.01, 0.51, 0.28, 0.54, 0.09, scarf)
  shell.box(-0.41, -0.22, 0.52, 0.29, 0.08, 0.1, 0xffc964)
  shell.box(0, 0.12, 0.58, 0.22, 0.21, 0.16, gold)
  shell.box(0, 0.09, 0.67, 0.05, 0.07, 0.02, wood)
  shell.bake(body)
  head.box(0, 0.12, 0, 1.61, 0.91, 1.05, fur)
  head.box(0, -0.19, 0.035, 1.36, 0.38, 1.04, 0xfff3dc)
  head.box(0, -0.132, 0.55, 0.52, 0.26, 0.24, 0xfff3dc)
  head.box(0, -0.027, 0.693, 0.18, 0.123, 0.12, ink)
  head.box(0, -0.133, 0.675, 0.033, 0.094, 0.035, wood)
  const legs = [],
    ears = []
  for (let i of [-1, 1]) {
    head.box(0.82 * i, -0.105, 0, 0.18, 0.21, 0.93, fur)
    head.box(0.57 * i, -0.094, 0.544, 0.223, 0.091, 0.04, 0xff8c88)
    head.box(0.448 * i, 0.3, 0.54, 0.169, 0.053, 0.039, 0xe76a4f)
    head.box(0.081 * i, -0.174, 0.679, 0.145, 0.037, 0.031, wood)
    eyes.box(i * 0.389, 0.1, 0.551, 0.159, 0.242, 0.075, 0x2c1a2d)
    eyes.box(i * 0.389 - 0.021, 0.157, 0.599, 0.062, 0.067, 0.025, 0xfffcf9)
    const ear = group(face, i * 0.565, 0.49, -0.05),
      m = new Blocks()
    m.box(0, 0.19, 0, 0.45, 0.49, 0.46, fur)
    m.box(i * 0.08, 0.48, 0, 0.28, 0.18, 0.41, fur)
    m.box(0.025 * i, 0.247, 0.234, 0.24, 0.29, 0.04, 0xff8496)
    m.box(0.08 * i, 0.409, 0.23, 0.13, 0.12, 0.04, 0xff8496)
    m.bake(ear)
    ears.push(ear)
    for (let j of [-1, 1]) {
      const limb = group(body, 0.34 * i, -0.19, 0.27 * j)
      const l = new Blocks()
      l.box(0, -0.19, 0, 0.31, 0.44, 0.31, fur)
      l.box(0, -0.385, 0.035, 0.324, 0.13, 0.369, 0x573037)
      l.bake(limb)
      legs.push(limb)
    }
  }
  head.box(0, 0.36, 0.547, 0.128, 0.151, 0.045, scarf)
  head.box(0, 0.46, 0.547, 0.226, 0.066, 0.045, scarf)
  head.box(0, 0.255, 0.547, 0.052, 0.071, 0.045, scarf)
  head.box(0, 0.37, 0.58, 0.071, 0.07, 0.024, gold)
  head.bake(face)
  const gaze = eyes.bake(face)
  plume.box(-0.48, 0.09, -0.27, 0.79, 0.43, 0.53, fur)
  plume.box(-0.99, 0.36, -0.34, 0.66, 0.61, 0.59, fur)
  plume.box(-1.21, 0.68, -0.34, 0.49, 0.36, 0.51, scarf)
  plume.box(-1.35, 0.95, -0.34, 0.39, 0.32, 0.45, 0xfff5df)
  plume.bake(tail)
  const shadow = new T.Mesh(
    new T.PlaneGeometry(1.42, 1.04),
    new T.MeshBasicMaterial({ color: 0x30153b, transparent: true, opacity: 0.32, depthWrite: false }),
  )
  shadow.rotation.x = -PI / 2
  scene.add(shadow)
  return {
    root,
    shadow,
    pose(x, y, z, turn, time, beat, mode, scale = 1, floor = 0) {
      const dance = mode === 'dance',
        run = mode === 'run',
        a = beat * PI,
        hop = dance ? 0.45 * Math.abs(sin(a)) : run ? 0.129 * Math.abs(sin(a)) : 0
      root.position.set(x, y + hop, z)
      root.rotation.y = turn
      root.scale.setScalar(scale)
      shadow.position.set(x, floor + 0.033, z)
      shadow.scale.setScalar(scale * (1 - hop * 0.44))
      body.rotation.z = dance ? 0.19 * sin(a) : 0.043 * sin(a)
      body.position.y = 0.64 + 0.032 * (1 + sin(a * 2))
      face.rotation.y = (run ? 0.055 : 0.22) * sin(time * 2.4)
      face.rotation.z = (dance ? 0.17 : 0.079) * sin(a * 0.5 + 0.7)
      face.rotation.x = -0.08 + 0.084 * cos(a)
      tail.rotation.y = 0.16 + 0.34 * sin(a * 0.53)
      tail.rotation.z = -0.08 + 0.23 * cos(a * 0.97)
      gaze.scale.y = time % 3.4 > 3.229 ? 0.13 : 1
      ears.forEach((ear, i) => (ear.rotation.z = (i ? 1 : -1) * (-0.086 + 0.09 * sin(a + i))))
      legs.forEach((leg, i) => {
        const dir = i === 1 || i === 2 ? 1 : -1
        leg.rotation.x = dir * sin(a) * (run ? 0.78 : dance ? 0.63 : 0)
        leg.rotation.z = dance ? 0.4 * cos(a) * dir : 0
      })
    },
  }
}
function railway(scene) {
  const path = group(scene),
    cart = group(path)
  const rails = new Blocks(),
    car = new Blocks(),
    wheels = []
  for (let j of [-1, 1]) {
    rails.box(0, 0.125, 4 + j * 0.54, 27, 0.105, 0.11, 0x939eac)
    car.box(0, 0.55, j * 0.727, 2.06, 0.65, 0.116, 0x52627a, 'stone')
    car.box(0, 0.855, j * 0.727, 2.21, 0.145, 0.155, 0xaabbca)
    car.box(0, 0.31, j * 0.727, 2.18, 0.116, 0.15, ink)
    car.box(j * 1.01, 0.58, 0, 0.118, 0.65, 1.45, 0x636b7d)
    car.box(j * 1.01, 0.855, 0, 0.158, 0.145, 1.45, 0xaabbca)
    for (let k of [-1, 1]) {
      const axis = group(cart, k * 0.68, 0.32, j * 0.62),
        wheel = new Blocks()
      wheel.box(0, 0, 0, 0.43, 0.43, 0.23, ink)
      wheel.box(0, 0, j * 0.13, 0.205, 0.205, 0.07, 0xbac7ce)
      wheel.bake(axis)
      wheels.push(axis)
      car.box(k * 0.87, 0.56, j * 0.797, 0.086, 0.086, 0.06, gold)
    }
  }
  for (let i = -13; i <= 13; i++) rails.box(i, 0.041, 4, 0.26, 0.14, 1.47, wood, 'wood')
  car.box(0, 0.29, 0, 1.97, 0.1, 1.43, 0x30313e)
  for (let [h, width, c] of [
    [0.56, 0.44, 0x33ded2],
    [0.67, 0.28, 0x8bfff9],
    [0.45, 0.28, 0x0ba6bc],
    [0.36, 0.11, 0x0e6b80],
  ])
    car.box(0, h, 0.814, width, 0.109, 0.04, c)
  rails.bake(path, false, false)
  car.bake(cart, false, false)
  return (on, x) => {
    path.visible = on
    cart.position.set(x, 0, 4)
    wheels.forEach((wheel) => (wheel.rotation.z = -x / 0.22))
  }
}
function skyAndLake(scene) {
  const params = { night: { value: 0 }, dusk: { value: 0 }, time: { value: 0 } }
  const dome = new T.Mesh(
    new T.SphereGeometry(154, 32, 20),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms: params,
      vertexShader: `varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec3 dir; uniform float night,dusk;
 void main(){
 vec3 d=normalize(dir);
 float k=smoothstep(-.12,.58,d.y);
 vec3 day=mix(vec3(1.,.95,.67),vec3(.055,.55,.97),pow(k,.58));
 vec3 evening=mix(vec3(1.,.57,.18),vec3(.51,.28,.73),k);
 vec3 sky=mix(mix(day,evening,dusk),mix(vec3(.26,.18,.48),vec3(.035,.035,.16),k),night);
 vec2 star=floor(d.xy*240.);
 float p=fract(sin(dot(star,vec2(14.12,71.86)))*43758.54);
 sky+=night*step(.996,p)*smoothstep(.02,.18,d.y)*.68;
 vec2 offset=abs(d.xy-vec2(-.397,.317));
 float sun=max(offset.x,offset.y);
 if(d.z<0.){
 sky+=vec3(.28,.21,.065)*exp(-7.*sun);
 if(sun<.058)sky=mix(vec3(1.,1.,.79),vec3(.95,.91,1.),night);
 }
 gl_FragColor=vec4(sky,1.);
 }`,
    }),
  )
  scene.add(dome)
  const lake = new T.Mesh(
    new T.PlaneGeometry(160, 155),
    new T.ShaderMaterial({
      uniforms: params,
      vertexShader: `varying vec3 pos;void main(){vec4 world=modelMatrix*vec4(position,1.);pos=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}`,
      fragmentShader: `uniform float time,night,dusk;varying vec3 pos;
 void main(){
 vec2 p=floor(pos.xz*vec2(5.,16.));
 float n=sin(p.y*6.78+p.x*.74+time*1.86)+sin(p.y*8.31-p.x*.5+time*.8);
 vec3 water=mix(vec3(.08,.73,.81),vec3(.18,.36,.63),dusk);
 water=mix(water,vec3(.054,.125,.313),night);
 water+=step(1.86,n)*vec3(.41,.27,.14)+n*.045;
 if(abs(pos.x)<2.16+.15*n)water*=.69;
 if(abs(pos.x+4.+pos.z*.17)<1.23+.53*n)water+=step(.74,n)*vec3(.44,.29,.09);
 gl_FragColor=vec4(water,1.);
 }`,
    }),
  )
  lake.rotation.x = -PI / 2
  lake.position.y = -0.77
  scene.add(lake)
  return (camera, time, night, dusk) => {
    dome.position.copy(camera.position)
    params.time.value = time
    params.night.value = night
    params.dusk.value = dusk
  }
}
// A small, beat-timed pixel score that rises around the chorus.
function musicNotes(scene) {
  const notes = Array.from({ length: 10 }, (_, i) => {
    const m = new Blocks(),
      color = [0xffd23b, 0x45ffec, 0xff78bb, 0xfffff6, 0x77ee94][i % 5]
    m.box(0, 0, 0, 0.21, 0.16, 0.07, color)
    m.box(0.081, 0.17, 0, 0.062, 0.39, 0.07, color)
    m.box(0.17, 0.327, 0, 0.17, 0.086, 0.07, color)
    m.box(0.25, 0.261, 0, 0.07, 0.116, 0.07, color)
    return m.bake(scene, true)
  })
  return (on, beat, z, high) => {
    notes.forEach((note, i) => {
      note.visible = on
      if (!on) return
      const k = (beat * 0.25 + i * 0.173) % 1
      const side = i % 2 ? 1 : -1
      note.position.set(
        side * (1.42 + i * 0.236 + sin(k * 6.28) * 0.26),
        (high ? 64 : 0) + 1.68 + k * 2.9,
        z - 1.46,
      )
      note.rotation.z = side * 0.33 * cos(k * 6.28)
      note.scale.setScalar(sin(k * PI) * 1.19)
    })
  }
}
function particles(scene) {
  const seeds = Array.from({ length: 1150 }, () => [rand(), rand(), rand(), rand()])
  const tmp = new T.Object3D()
  function cubes(n, colors) {
    let mesh = new T.InstancedMesh(new T.BoxGeometry(), new T.MeshBasicMaterial(), n)
    mesh.frustumCulled = false
    for (let i = 0; i < n; i++) mesh.setColorAt(i, new T.Color(pick(colors)))
    scene.add(mesh)
    return mesh
  }
  const petal = cubes(415, pink),
    spark = cubes(1100, [0xffee85, 0xff8c57, 0xffffff, 0xff83cc, 0x81ffef])
  const lamps = cubes(88, [0xffb940, 0xff9643, 0xffe779])
  return (t, beat, night, festival, aloft) => {
    spark.visible = festival
    lamps.visible = night > 0.2 || aloft
    for (let i = 0; i < 415; i++) {
      const [a, b, c, d] = seeds[i]
      tmp.position.set(
        34 * ((a + t * 0.035) % 1) - 17 + sin(t + 12 * b),
        (aloft ? 64 : 0) + 11 * ((b + 100 - t * (0.045 + 0.07 * c)) % 1),
        8 - 44 * d,
      )
      tmp.rotation.set(t * 0.88 + c * 7, t * 1.71 + b * 13, t * 2.1 + a)
      tmp.scale.set(0.045 + 0.083 * a, 0.022, 0.048 + 0.051 * b)
      tmp.updateMatrix()
      petal.setMatrixAt(i, tmp.matrix)
    }
    petal.instanceMatrix.needsUpdate = true
    tmp.rotation.set(0, 0, 0)
    if (lamps.visible)
      for (let i = 0; i < 88; i++) {
        const [a, b, c, d] = seeds[i]
        tmp.position.set(a * 48 - 24, (aloft ? 64 : 0) + 17 * ((b + 0.041 * t) % 1) + 1, -7 - 24 * c)
        tmp.scale.set(0.36, 0.53, 0.36).multiplyScalar((0.65 + d) * Math.min(1, night * 1.7 + 0.1))
        tmp.updateMatrix()
        lamps.setMatrixAt(i, tmp.matrix)
      }
    lamps.instanceMatrix.needsUpdate = true
    if (!festival) return
    for (let i = 0; i < 1100; i++) {
      let k = i % 5,
        a = i * 2.4,
        f = ((beat + k * 1.6) % 8) / 8
      let r = (1 - (1 - f) ** 4) * (2.55 + seeds[i][0] * 3.4)
      tmp.position.set(
        -19 + 9.5 * k + r * cos(a),
        64 + 8 + (k % 2) * 4 + r * sin(a) - 5 * f * f,
        -23 + seeds[i][1] * 3,
      )
      tmp.scale.setScalar(0.17 * (1 - f) ** 0.85)
      tmp.updateMatrix()
      spark.setMatrixAt(i, tmp.matrix)
    }
    spark.instanceMatrix.needsUpdate = true
  }
}

export function stage(canvas) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true })
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(52, 1, 0.06, 180)
  scene.fog = new T.FogExp2(0xbdeafa, 0.015)
  const ambient = new T.HemisphereLight(0xfff9fe, 0xffcfb7, 1.97)
  const sun = new T.DirectionalLight(0xffecd7, 1.97)
  sun.position.set(-16, 28, 2)
  sun.target.position.set(0, 0, -12)
  scene.add(sun, sun.target, ambient)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap
  sun.castShadow = true
  Object.assign(sun.shadow.camera, { left: -27, right: 27, top: 25, bottom: -25, near: 1, far: 75 })
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.normalBias = 0.045
  sun.shadow.bias = -0.0003
  const atmosphere = skyAndLake(scene)
  const clouds = build(scene)
  const friends = [
    fox(scene, 0xfffaf1, 0xed3329),
    fox(scene, 0xff9e40, 0x189d92),
    fox(scene, 0xffda97, 0x9a57c2),
  ]
  // Dynamic actors use contact shadows. Only the scenery is baked into the depth map.
  friends.forEach(({ root }) =>
    root.traverse((m) => {
      m.castShadow = false
    }),
  )
  renderer.shadowMap.autoUpdate = false
  renderer.shadowMap.needsUpdate = true
  const effects = particles(scene),
    ride = railway(scene),
    notes = musicNotes(scene)
  function resize() {
    camera.aspect = innerWidth / innerHeight
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(1.6, devicePixelRatio, 1920 / innerWidth))
    renderer.setSize(innerWidth, innerHeight, false)
  }
  resize()
  window.addEventListener('resize', resize)
  const fogDay = new T.Color(0xbdeaff),
    fogDusk = new T.Color(0xffaf87),
    fogNight = new T.Color(0x363464)
  const isle = new Blocks(),
    litIsle = new Blocks()
  const island = (x, y, z, r) => {
    for (let i = -r; i <= r; i++)
      for (let j = -r; j <= r; j++) {
        if (i * i + j * j > (r + 0.4) ** 2) continue
        const h = 0.77 + rand() * 1.85 + Math.max(0, r - Math.hypot(i, j)) * 0.51
        isle.box(x + i, y - 0.14, z + j, 1, 0.28, 1, pick(grass), 'grass')
        isle.box(x + i, y - 0.28 - h / 2, z + j, 1, h, 1, 0x99603e, 'dirt')
        isle.box(x + i, y - 0.42 - h, z + j, 0.98, 0.4, 0.98, pick(stone), 'stone')
        if (rand() < 0.2 && (r < 5 || Math.abs(i) > 3.52)) {
          isle.box(x + i, y + 0.23, z + j, 0.084, 0.46, 0.098, 0x689d31)
          isle.box(x + i, y + 0.52, z + j, 0.31, 0.24, 0.25, pick(pink))
        }
      }
  }
  island(0, 64, 0, 6)
  for (let i of [-1, 1]) {
    for (let j = 0; j < 3; j++) {
      island(i * (8 + j * 5), 64.6 + 3 * j, -9 - j * 9, 2 + j)
      const x = i * (8 + j * 5),
        y = 64.6 + 3 * j,
        z = -9 - j * 9
      isle.box(x, y + 1.28, z, 0.57, 2.56, 0.6, wood, 'bark')
      for (let a = -1; a <= 1; a++)
        for (let k = -1; k <= 1; k++) {
          isle.box(x + a, y + 2.85 + rand(), z + k, 1.18, 1.69, 1.14, pick(pink), 'bloom')
        }
    }
    for (let j = 0; j < 3; j++) {
      let x = i * (4.24 + 0.34 * j),
        z = -3 + j * 2.16
      isle.box(x, 64.68, z, 0.22, 1.36, 0.22, wood, 'wood')
      litIsle.box(x, 65.34, z, 0.47, 0.72, 0.47, 0xffb32d)
      litIsle.box(x, 65.34, z, 0.48, 0.5, 0.48, 0xffee88)
      for (let k of [-1, 1]) isle.box(x, 65.34 + k * 0.41, z, 0.62, 0.12, 0.62, roof)
    }
  }
  const floating = group(scene)
  isle.bake(floating, false, false)
  litIsle.bake(floating, true)
  const blue = new T.Color(0x95b7ff),
    warm = new T.Color(0xffdaa4)
  return ({ clock: t, beat, u, kind, idx, night, dusk, pulse }) => {
    const wide = Math.min(1, camera.aspect / 1.35)
    const festival = kind === 'festival' || kind === 'finale',
      aloft = festival || kind === 'drift'
    floating.visible = aloft
    const dancing = festival || kind === 'dance'
    const moving = ['bridge', 'run', 'steps'].includes(kind)
    const side = idx % 2 ? -1 : 1
    let x = 0,
      y = 0,
      z = 0.21,
      turn = 0.19
    let eye = [0, 1.72, 7.52],
      target = [0, 2.61, 0]
    if (kind === 'bridge' || kind === 'run') {
      z = -2 - 15 * u
      turn = PI
      if (kind === 'bridge') {
        eye = [sin(u * 5) * 1.16, 2.34 + 1.33 * u, z + 5.2]
        target = [x, 1.31, z - 1.6]
      } else {
        turn = 0.06
        z = -16.6 + 14 * u
        eye = [side * 0.77 * sin(u * PI), 1.27 + 1.2 * u, z + 5.1]
        target = [x, 1.2, z]
      }
    } else if (kind === 'steps') {
      const p = Math.min(6.9999, 7 * u),
        j = Math.floor(p),
        f = p - j
      const k = Math.min(1, f * 1.27)
      x = -6 + 1.1 * (sin(j * 1.54) * (1 - k) + sin((j + 1) * 1.54) * k)
      y = 0.86 * 4 * k * (1 - k)
      z = -3.2 - (j + k) * 1.92
      turn = PI - Math.atan2(1.1 * (sin((j + 1) * 1.54) - sin(j * 1.54)), 1.92)
      eye = [-10.26, 2.26, Math.max(-14.6, z - 2.3)]
      target = [x, 1.44, z - 0.4]
    } else if (kind === 'chase') {
      x = side * (u - 0.5) * 14
      z = 4
      turn = side * (0.63 + 0.19 * cos(2 * PI * u))
      y = 0.34
      eye = [x + side * (2.1 - 3 * u), 1.61 + 1.13 * u, z + 5.48]
      target = [x, 1.46, z]
    } else if (kind === 'panorama') {
      z = -20
      const a = side * (u - 0.5) * 1.61,
        r = 18 - 9 * u
      eye = [sin(a) * r, 8 + 6 * (1 - u), z + cos(a) * r + 3]
      target = [0, 2, -19]
    } else if (kind === 'portrait') {
      z = idx < 12 ? 0.28 : -22.75
      turn = 0.27 * side
      eye = [2.2 * side * cos(PI * u), 1.54 + 0.75 * u, z + 3.53]
      target = [0, 1.25, z]
    } else if (kind === 'drift') {
      x = 0
      z = 0
      turn = PI + 0.24 * sin(u * PI * 2)
      eye = [-3.6 + 7.2 * u, 1.23 + u * 1.62, 5.6]
      target = [0, 1.42 + 0.42 * sin(u * PI), 0]
    } else if (dancing) {
      z = festival ? 0 : -24.1
      const end = kind === 'finale'
      let a = side * (u - 0.5) * (end ? 1.42 : festival ? 0.46 : 0.29),
        r = (end ? 6.1 + u * 3 : festival ? 7.3 : 6.12) + (1 - wide) * 1.75
      eye = [
        r * sin(a),
        (end ? 1.2 + u * 2.9 : festival ? 1.28 : 1.87) + 0.32 * cos(PI * 2 * u),
        z + r * cos(a),
      ]
      target = [0, festival ? 2.25 : 1.49, z]
      turn = a + 0.18 * sin(beat * PI) + (end ? PI * 2 * Math.min(1, Math.max(0, (u - 0.38) * 4)) : 0)
    }
    ride(kind === 'chase', x)
    notes(dancing, beat, z, festival)
    if (aloft) {
      eye[1] += 64
      target[1] += 64
      y += 64
    }
    camera.position.set(...eye)
    camera.fov = 52 + (1 - wide) * 18 - (kind === 'title' ? 1.38 * u : pulse * 1.2)
    camera.updateProjectionMatrix()
    camera.lookAt(...target)
    friends.forEach((actor, i) => {
      actor.root.visible = actor.shadow.visible = i === 0 || dancing
      if (!actor.root.visible) return
      const offset = i === 0 ? 0 : (i === 1 ? -1 : 1) * (1.24 + wide * 1.24)
      actor.pose(
        x + offset,
        y,
        z - (i ? 1.73 - wide * 1.2 : 0),
        turn - offset * 0.11,
        t + i * 0.21,
        beat + i * 0.35,
        dancing ? 'dance' : moving ? 'run' : 'idle',
        i ? 0.76 : 1,
        aloft ? 64 : 0,
      )
      if (kind === 'steps') actor.shadow.visible = y < 0.085
      if (kind === 'chase') actor.shadow.visible = false
    })
    scene.fog.color.copy(fogDay).lerp(fogDusk, dusk).lerp(fogNight, night)
    ambient.color
      .set(0xfff9fe)
      .lerp(warm, dusk * 0.55)
      .lerp(blue, night)
    ambient.intensity = 2.19 - night * 0.63
    sun.intensity = 2.05 - night * 1.19 + pulse * 0.13
    sun.color
      .set(0xfff2df)
      .lerp(warm, dusk)
      .lerp(blue, night * 0.68)
    clouds.position.x = sin(t * 0.083) * 9
    atmosphere(camera, t, night, dusk)
    effects(t, beat, night, festival, aloft)
    renderer.render(scene, camera)
  }
}
