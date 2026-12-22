// Teach with one short gesture in the scene. Nothing overlays a player who
// is already interacting. The cue never takes focus or changes game state.
const demos = [
  ['.street-passenger', '.street-vehicle[data-seated=false]', .5],
  ['.bakery-food', '.room-resident[data-selected=true] .resident-art', .55],
  ['.shelf-item[aria-label="Brush"]', '.room-resident[data-selected=true] .resident-art', .26],
]
const seen = new Set()
let timer
let cue

function clearCue() {
  clearTimeout(timer)
  cue?.remove()
  cue = null
}
function guide() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || document.querySelector('dialog[open]')) return
  for (const [from, to, height] of demos) {
    if (seen.has(from)) continue
    const start = document.querySelector(from)?.getBoundingClientRect()
    const end = document.querySelector(to)?.getBoundingClientRect()
    if (!start?.width || !end?.width) continue
    const x = start.left + start.width * .5
    const y = start.top + start.height * .5
    const dx = end.left + end.width * .5 - x
    const dy = end.top + end.height * height - y
    if ([x, x + dx].some(p => p < 15 || p > innerWidth - 15)
      || [y, y + dy].some(p => p < 15 || p > innerHeight - 15)) continue
    seen.add(from)
    cue = document.createElement('span')
    cue.setAttribute('aria-hidden', 'true')
    Object.assign(cue.style, {
      position: 'fixed', pointerEvents: 'none', zIndex: '30',
      left: x - 15 + 'px', top: y - 15 + 'px', width: '60px', height: '60px',
      background: 'url("./pictures.svg#hand") center / contain no-repeat',
      filter: 'drop-shadow(0 3px 3px #522f315c)',
    })
    document.body.append(cue)
    const drag = 'translate(' + dx + 'px,' + dy + 'px)'
    const animation = cue.animate([
      { opacity: 0, transform: 'scale(1.15)' },
      { opacity: 1, transform: 'scale(.92)', offset: .19 },
      { opacity: 1, transform: drag, offset: .75 },
      { opacity: 0, transform: drag + ' scale(1.1)' }
    ], { duration: 1550, easing: 'ease-in-out', iterations: 2 })
    animation.onfinish = clearCue
    break
  }
}
function watchGame() {
  const game = document.querySelector('.world-game')
  if (!game) return
  mounted.disconnect()
  const views = new MutationObserver(() => {
    clearCue()
    if (['street', 'interior', 'bakery'].includes(game.dataset.view)) timer = setTimeout(guide, 2800)
  })
  views.observe(game, { attributeFilter: ['data-view'] })
  for (const type of ['pointerdown', 'keydown', 'resize', 'blur']) window.addEventListener(type, clearCue, true)
}
const mounted = new MutationObserver(watchGame)
mounted.observe(document.querySelector('#root'), { childList: true })
watchGame()
