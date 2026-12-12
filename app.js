import { logo } from './blocks.js'
import { stage } from './world.js'

const $ = (id) => document.getElementById(id)
const audio = $('track'),
  seek = $('seek'),
  volume = $('volume'),
  words = $('words'),
  japanese = $('japanese'),
  chinese = $('chinese')
const clamp = (n) => Math.max(0, Math.min(1, n))
const ease = (n) => clamp(n) ** 2 * (3 - 2 * clamp(n))
const stamp = (t) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0')
const level = (input, v) => input.style.setProperty('--pos', v * 100 + '%')
const notice = (msg) => {
  $('error').hidden = false
  $('error').textContent = msg
}
let timer,
  lyrics = true
function wake() {
  $('pv').classList.remove('away')
  clearTimeout(timer)
  if (!audio.paused) timer = setTimeout(() => $('pv').classList.add('away'), 2600)
}
function play() {
  audio.play().catch((err) => {
    if (err.name !== 'AbortError') notice('无法播放，请检查 assets/kami.mp3。')
  })
}
function toggle() {
  if (audio.paused) play()
  else audio.pause()
}
function updatePlay() {
  const paused = audio.paused
  $('play')
    .querySelector('path')
    .setAttribute(
      'd',
      paused
        ? 'M6.5 4.4Q6.5 3 8 3.9L21 11.3Q22 12 21 12.7L8 20.1Q6.5 21 6.5 19.6Z'
        : 'M5 4H10V20H5ZM14 4H19V20H14Z',
    )
  $('play').title = paused ? '播放 (空格)' : '暂停 (空格)'
  $('play').setAttribute('aria-label', paused ? '播放' : '暂停')
  wake()
}
function refreshVolume() {
  const silent = audio.muted || audio.volume === 0
  $('waves').setAttribute('d', silent ? 'M16 9L22 15M22 9L16 15' : 'M16 9Q19 12 16 15M19 6Q25 12 19 18')
  $('sound').title = silent ? '取消静音 (M)' : '静音 (M)'
  $('sound').setAttribute('aria-label', $('sound').title)
  volume.value = silent ? 0 : audio.volume
  level(volume, +volume.value)
}
$('play').onclick = $('picture').onclick = toggle
$('again').onclick = () => {
  audio.currentTime = 0
  play()
}
$('sound').onclick = () => {
  if (!audio.volume) {
    audio.volume = 0.8
    audio.muted = false
  } else audio.muted = !audio.muted
}
$('full').onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen()
    else await $('pv').requestFullscreen()
  } catch {
    notice('当前浏览器不支持网页全屏，可使用 F11。')
  }
}
$('lyrics').onclick = () => {
  lyrics = !lyrics
  words.style.visibility = lyrics ? 'visible' : 'hidden'
  words.setAttribute('aria-hidden', String(!lyrics))
  $('lyrics').setAttribute('aria-pressed', String(lyrics))
}
document.addEventListener('fullscreenchange', () => {
  const full = !!document.fullscreenElement
  $('full').title = full ? '退出全屏 (F)' : '全屏 (F)'
  $('full').setAttribute('aria-label', $('full').title)
  $('full')
    .querySelector('path')
    .setAttribute(
      'd',
      full ? 'M9 4V9H3M21 9H15V4M3 15H9V20M15 20V15H21' : 'M3 9V4H9M15 4H21V9M3 15V20H9M15 20H21V15',
    )
})
audio.onplay = audio.onpause = audio.onended = updatePlay
audio.onvolumechange = refreshVolume
audio.volume = 0.8
refreshVolume()
audio.onerror = () => notice('音频读取失败，请通过 Start.cmd 启动。')
seek.oninput = () => (audio.currentTime = +seek.value)
volume.oninput = () => {
  audio.volume = +volume.value
  audio.muted = false
}
for (let type of ['pointermove', 'pointerdown', 'focusin', 'keydown']) document.addEventListener(type, wake)
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return
  const key = e.key.toLowerCase()
  if (key === ' ' || key === 'k') toggle()
  else if (key === 'arrowleft' || key === 'arrowright')
    audio.currentTime = Math.max(
      0,
      Math.min(audio.duration, audio.currentTime + (key === 'arrowleft' ? -5 : 5)),
    )
  else if (key === 'arrowup' || key === 'arrowdown') {
    audio.muted = false
    audio.volume = clamp(audio.volume + (key === 'arrowup' ? 0.05 : -0.05))
  } else if (['f', 'm', 'c', 'r'].includes(key))
    $({ f: 'full', m: 'sound', c: 'lyrics', r: 'again' }[key]).click()
  else return
  e.preventDefault()
})

// Each cut uses absolute media time, including during scrubbing and after backgrounding.
const shots = [
  [0, 'title'],
  [8.9, 'bridge'],
  [16, 'panorama'],
  [23.1, 'portrait'],
  [37.3, 'steps'],
  [51.5, 'chase'],
  [62.2, 'drift'],
  [69.8, 'dance'],
  [76.9, 'run'],
  [84, 'bridge'],
  [91.2, 'dance'],
  [98.4, 'panorama'],
  [112.6, 'steps'],
  [127, 'portrait'],
  [141.3, 'chase'],
  [146.3, 'festival'],
  [153.4, 'drift'],
  [160.5, 'run'],
  [167.6, 'finale'],
  [174.7, 'drift'],
  [183.6, 'portrait'],
  [192.55, 'bridge'],
  [199.55, 'run'],
  [206.8, 'dance'],
  [213.9, 'festival'],
  [221, 'chase'],
  [228.1, 'panorama'],
  [235.2, 'festival'],
  [242.3, 'finale'],
  [249.55, 'title'],
  [256.5, 'end'],
]
const sin = Math.sin
function nightAt(t) {
  return (
    0.64 * (ease((t - 41) / 18) - ease((t - 62) / 8)) +
    0.94 * (ease((t - 99) / 28) - ease((t - 187) / 10)) +
    0.86 * (ease((t - 209) / 11) - ease((t - 247) / 3))
  )
}
async function run() {
  const [lines, bass] = await Promise.all(
    ['lines', 'pulse'].map((name) => fetch('assets/' + name + '.json').then((r) => r.json())),
  )
  await logo($('logo'))
  // Measure actual glyph advances after both offline fonts are available.
  await Promise.all([document.fonts.load('24px Hanami', '神'), document.fonts.load('24px LyricsSC', '神')])
  const draw = stage($('stage'))
  let last = -1,
    prevTime = -1,
    prevWidth,
    prevHeight,
    prevClock = 0
  function frame(now) {
    requestAnimationFrame(frame)
    const t = audio.currentTime,
      still = audio.paused && t === 0
    if (
      audio.paused &&
      t === prevTime &&
      prevWidth === innerWidth &&
      prevHeight === innerHeight &&
      (!still || now - prevClock < 42)
    )
      return
    if (prevWidth !== innerWidth || prevHeight !== innerHeight) {
      const gap = innerHeight - $('play').getBoundingClientRect().top + Math.max(9, innerHeight * 0.018)
      words.style.setProperty('--control-gap', gap + 'px')
      last = -1
    }
    prevTime = t
    prevWidth = innerWidth
    prevHeight = innerHeight
    prevClock = now
    const clock = still ? now * 0.00042 : t
    const duration = audio.duration || 256.386
    seek.max = duration
    seek.value = t
    level(seek, t / duration)
    $('time').textContent = stamp(t)
    $('duration').textContent = stamp(duration)
    const idx = Math.max(0, shots.findIndex(([start]) => start > t) - 1)
    const [start, kind] = shots[idx],
      local = t - start,
      len = shots[idx + 1][0] - start,
      u = clamp(local / len)
    const intro = kind === 'title'
    const night = nightAt(t)
    const dusk = 4 * night * (1 - night)
    const beat = (clock * 135) / 60
    const chorus = ['dance', 'festival', 'finale'].includes(kind)
    const pulse = ((bass[Math.floor(t * 40)] || 0) / 255) * 0.68 + 0.32 * (1 - (beat % 1)) ** 4
    $('title').style.opacity = intro ? (start ? ease(local / 0.88) : 1 - ease((u - 0.82) / 0.17)) : 0
    $('title').style.transform =
      'translate(-50%,-50%) scale(' + (1 + (intro && !start ? 0.036 * u : 0) + 0.007 * pulse) + ')'
    $('flash').style.opacity = start ? 0.4 * (1 - ease(local / 0.3)) : 0
    draw({ t, clock, beat, kind, idx, night, dusk, pulse, u })
    let current = lines.length - 1
    while (current >= 0 && lines[current][0] > t) current--
    if (current !== last) {
      last = current
      const [, text, translation] = lines[current] ?? [0, '', '']
      chinese.textContent = translation
      japanese.replaceChildren(
        ...Array.from(text, (ch) => {
          let span = document.createElement('span')
          span.textContent = ch
          return span
        }),
      )
      // A long Japanese phrase should not shrink its shorter translation.
      japanese.style.removeProperty('font-size')
      chinese.style.removeProperty('font-size')
      const available = innerWidth * 0.92
      for (const line of [japanese, chinese]) {
        const width = line.offsetWidth
        if (width > available) {
          const size = parseFloat(getComputedStyle(line).fontSize)
          line.style.fontSize = (size * available) / width + 'px'
        }
      }
    }
    if (current >= 0) {
      const age = t - lines[current][0],
        duration = (lines[current + 1]?.[0] ?? 256.4) - lines[current][0]
      const n = japanese.childElementCount
      words.style.opacity = clamp((duration - age) / 0.115)
      chinese.style.opacity = ease(age / 0.12)
      for (let i = 0; i < n; i++) {
        const span = japanese.children[i],
          show = ease((age - (i / n) * Math.min(0.43, duration * 0.21)) / 0.19)
        span.style.opacity = show
        span.style.transform =
          'translateY(' + ((1 - show) * 0.36 - (chorus ? 0.045 : 0) * sin(beat * Math.PI - i * 0.51)) + 'em)'
      }
    }
  }
  requestAnimationFrame(frame)
}
run().catch((e) => {
  console.error(e)
  notice('画面加载失败，请使用支持 WebGL 2 的浏览器并通过 Start.cmd 启动。')
})
