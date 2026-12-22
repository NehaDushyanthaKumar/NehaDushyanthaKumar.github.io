export function easeRange(start: number, end: number, value: number) {
  const t = Math.min(1, Math.max(0, (value - start) / (end - start)))
  return t * t * (3 - 2 * t)
}

// A fixed seedless distribution: returning to the same scroll position
// always draws the same stars, with no time-based simulation to keep running.
const fraction = (n: number) => n - Math.floor(n)
const stars = Array.from({ length: 84 }, (_, i) => {
  const angle = i * 2.399963
  return {
    x: Math.cos(angle),
    y: Math.sin(angle),
    start: .08 + fraction(i * .41337) * .19,
    end: .72 + fraction(i * .73207) * .23,
    depth: .34 + fraction(i * .52811) * 1.2,
    size: .55 + fraction(i * .28643) * 1.05,
    seedRadius: 4 + fraction(i * .61803) * 37,
  }
})

export function drawStarBurst(ctx: CanvasRenderingContext2D, width: number, height: number, progress: number) {
  const reach = Math.hypot(width / 2, height / 2)
  const settle = 1 - easeRange(.64, .95, progress)
  ctx.fillStyle = ctx.strokeStyle = '#fff'
  ctx.lineCap = 'round'

  for (const star of stars) {
    const t = Math.max(0, Math.min(1, (progress - star.start) / (star.end - star.start)))
    if (t === 0 || t === 1) continue
    const travel = t ** 3 * (10 + t * (-15 + 6 * t))
    const speed = 16 * t ** 2 * (1 - t) ** 2
    const radius = star.seedRadius + reach * star.depth * travel
    const x = width / 2 + star.x * radius
    const y = height / 2 + star.y * radius
    const trail = speed * (7 + star.depth * 20) * Math.min(1.4, reach / 390)
    if (x < -trail || x > width + trail || y < -trail || y > height + trail) continue

    const alpha = easeRange(0, .25, t) * (1 - easeRange(.76, 1, t)) * settle
    ctx.globalAlpha = alpha * speed * .42
    ctx.lineWidth = star.size * (.6 + .5 * speed)
    ctx.beginPath()
    ctx.moveTo(x - star.x * trail, y - star.y * trail)
    ctx.lineTo(x, y)
    ctx.stroke()

    ctx.globalAlpha = alpha * (.44 + speed * .46)
    ctx.beginPath()
    ctx.arc(x, y, star.size * (.62 + .38 * speed), 0, 2 * Math.PI)
    ctx.fill()
  }
  ctx.globalAlpha = 1
}
