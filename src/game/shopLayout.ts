// Art coordinates. The original 1520-unit span remains the scale for portable items.
export const shopLayout = {
  bakery: { width: 2020, height: 720 },
  'toy-shop': { width: 2020, height: 720 },
  workshop: { width: 2200, height: 800 },
  salon: { width: 1900, height: 520 },
}

export const salonWashOffset = shopLayout.salon.width - 1520

export function itemScale(stage: HTMLElement | null) {
  return 1520 / Number(stage?.dataset.shopWidth ?? 1520)
}
