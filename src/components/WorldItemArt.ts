import { itemScale } from '../game/shopLayout'
import type { WorldItemArt } from '../game/worldItems'

const SVG_NS = 'http://www.w3.org/2000/svg'
const SVG_BEHAVIOR = /^(?:on|tabindex|aria-|data-)/i
const LOCAL_REFS = /(?:url\(["']?#([^)'"\s]+)["']?\)|^#([^\s]+)$)/g

export function captureWorldItem(source: Element, stage: HTMLElement): WorldItemArt | null {
  const graphics = source instanceof SVGGraphicsElement ? source : source.querySelector('svg')
  if (!graphics) return null
  const bounds = graphics.getBoundingClientRect()
  const stageWidth = stage.getBoundingClientRect().width * itemScale(stage)
  if (!bounds.width || !bounds.height || !stageWidth) return null
  const box = graphics instanceof SVGSVGElement && graphics.viewBox.baseVal.width
    ? graphics.viewBox.baseVal : graphics.getBBox()
  if (!box.width || !box.height) return null

  const copy = graphics.cloneNode(true) as SVGGraphicsElement
  copy.removeAttribute('transform')
  copy.removeAttribute('style')
  copy.removeAttribute('visibility')
  for (const removed of copy.querySelectorAll('[data-world-away]')) removed.remove()
  const style = getComputedStyle(graphics)
  for (const attribute of ['fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'color']) {
    if (!copy.hasAttribute(attribute)) copy.setAttribute(attribute, style.getPropertyValue(attribute))
  }
  const icon = copy instanceof SVGSVGElement ? copy : document.createElementNS(SVG_NS, 'svg')
  icon.setAttribute('viewBox', [box.x, box.y, box.width, box.height].join(' '))
  const defs = document.createElementNS(SVG_NS, 'defs')
  if (icon === copy) {
    copy.removeAttribute('width')
    copy.removeAttribute('height')
    copy.removeAttribute('x')
    copy.removeAttribute('y')
    icon.prepend(defs)
  } else icon.append(defs, copy)

  const seen = new Set([icon.id, ...Array.from(icon.querySelectorAll('[id]'), element => element.id)])
  const inspect = (root: Element) => {
    for (const element of [root, ...root.querySelectorAll('*')]) {
      if (['script', 'foreignObject', 'animate', 'animateTransform', 'set'].includes(element.localName)) {
        element.remove()
        continue
      }
      for (const attr of Array.from(element.attributes)) {
        if (SVG_BEHAVIOR.test(attr.name)) {
          element.removeAttributeNode(attr)
          continue
        }
        const value = attr.value
        if ((attr.localName === 'href' || attr.name === 'src') && !value.startsWith('#') && !value.startsWith('data:image/')) {
          element.removeAttributeNode(attr)
          continue
        }
        for (const reference of value.matchAll(LOCAL_REFS)) {
          const id = reference[1] ?? reference[2]
          if (seen.has(id)) continue
          seen.add(id)
          const definition = document.getElementById(id)
          if (!definition || !(definition instanceof SVGElement)) continue
          const duplicate = definition.cloneNode(true) as SVGElement
          defs.append(duplicate)
          inspect(duplicate)
        }
      }
    }
  }
  inspect(copy)
  const xml = new XMLSerializer().serializeToString(icon)
  return {
    image: `data:image/svg+xml,${encodeURIComponent(xml)}`,
    width: bounds.width / stageWidth,
    ratio: box.width / box.height,
  }
}
