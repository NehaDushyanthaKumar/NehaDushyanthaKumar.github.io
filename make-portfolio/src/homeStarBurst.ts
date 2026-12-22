export function easeRange(start: number, end: number, value: number) {
  const t = Math.min(1, Math.max(0, (value - start) / (end - start)))
  return t * t * (3 - 2 * t)
}

function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let value = Math.imul(seed ^ (seed >>> 15), seed | 1)
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61)
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296
  }
}

// Sample once so each property is independent and each scroll position is repeatable.
const random = mulberry32(0x8a7e31d5)
const narrowCount = 140
const stars = Array.from({ length: 260 }, () => {
  const angle = random() * 2 * Math.PI
  const start = .08 + random() * .19
  const end = .72 + random() * .23
  const depth = .34 + random() * 1.2
  return {
    x: Math.cos(angle),
    y: Math.sin(angle),
    start,
    end,
    inverseDuration: 1 / (end - start),
    depth,
    trailScale: 7 + depth * 20,
    size: .48 + random() ** 2 * 1.12,
    seedRadius: 4 + random() * 37,
    brightness: .24 + random() ** 3 * .76,
  }
})

export function drawStarBurst(ctx: CanvasRenderingContext2D, width: number, height: number, progress: number) {
  const reach = Math.hypot(width / 2, height / 2)
  const settle = 1 - easeRange(.64, .95, progress)
  const trailScale = Math.min(1.4, reach / 390)
  const count = width < 640 ? narrowCount : stars.length
  ctx.fillStyle = ctx.strokeStyle = '#fff'
  ctx.lineCap = 'round'

  for (let i = 0; i < count; i++) {
    const star = stars[i]
    if (progress <= star.start || progress >= star.end) continue
    const t = (progress - star.start) * star.inverseDuration
    const travel = t ** 3 * (10 + t * (-15 + 6 * t))
    const speed = 16 * t ** 2 * (1 - t) ** 2
    const radius = star.seedRadius + reach * star.depth * travel
    const x = width / 2 + star.x * radius
    const y = height / 2 + star.y * radius
    const trail = speed * star.trailScale * trailScale
    if (x < -trail || x > width + trail || y < -trail || y > height + trail) continue

    const alpha = easeRange(0, .25, t) * (1 - easeRange(.76, 1, t)) * settle * star.brightness
    const trailAlpha = alpha * speed * .42 - .09
    if (trailAlpha > 0) {
      ctx.globalAlpha = trailAlpha
      ctx.lineWidth = star.size * (.6 + .5 * speed)
      ctx.beginPath()
      ctx.moveTo(x - star.x * trail, y - star.y * trail)
      ctx.lineTo(x, y)
      ctx.stroke()
    }

    ctx.globalAlpha = alpha * (.44 + speed * .46)
    ctx.beginPath()
    ctx.arc(x, y, star.size * (.62 + .38 * speed), 0, 2 * Math.PI)
    ctx.fill()
  }
  ctx.globalAlpha = 1
}
