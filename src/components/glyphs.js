const KING = [
  '.......#.......',
  '......###......',
  '.......#.......',
  '......###......',
  '.....#####.....',
  '......###......',
  '.......#.......',
  '......###......',
  '.....#####.....',
  '....#######....',
  '...#########...',
  '...#########...',
  '...#########...',
  '....#######....',
  '.....#####.....',
  '......###......',
  '....#######....',
  '...#########...',
  '..###########..',
  '.#############.',
  '.#############.',
]

export function drawKing(ctx, cx, baseY, h, color, t = 0, reduce = true) {
  const rows = KING.length
  const cols = KING[0].length
  const cell = h / rows
  const size = Math.max(2, cell * 0.78)
  const left = cx - (cols * cell) / 2
  const top = baseY - rows * cell
  const cycle = reduce ? 0 : (t % 3400) / 3400
  const glitch = !reduce && cycle > 0.58 && cycle < 0.84
  const cut = glitch ? 6 + Math.floor(((cycle - 0.58) / 0.26) * (rows - 8)) : -1

  ctx.fillStyle = color
  for (let r = 0; r < rows; r += 1) {
    const dx = r === cut ? cell * 1.6 : 0
    for (let c = 0; c < cols; c += 1) {
      if (KING[r][c] !== '#') continue
      ctx.fillRect(Math.round(left + c * cell + dx), Math.round(top + r * cell), size, size)
    }
  }

  if (!glitch) return
  const y = Math.round(top + cut * cell)
  ctx.fillRect(Math.round(left + cols * cell + cell), y, size, size)
  ctx.fillRect(Math.round(left - cell * 1.4), y + cell, size, size)
}

const INVADER = [
  [
    '...#...#...',
    '..#######..',
    '.#########.',
    '##.#.#.#.##',
    '###########',
    '.#.#####.#.',
    '..#.....#..',
    '.#.......#.',
  ],
  [
    '...#...#...',
    '..#######..',
    '.#########.',
    '##.#.#.#.##',
    '###########',
    '#.#.###.#.#',
    '.#.#...#.#.',
    '#...#.#...#',
  ],
]

export function drawInvader(ctx, cx, baseY, h, color, frame = 0) {
  const rows = INVADER[frame % 2]
  const cols = rows[0].length
  const cell = h / rows.length
  const size = Math.max(2, cell * 0.82)
  const left = cx - (cols * cell) / 2
  const top = baseY - rows.length * cell
  ctx.fillStyle = color
  for (let r = 0; r < rows.length; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      if (rows[r][c] !== '#') continue
      ctx.fillRect(Math.round(left + c * cell), Math.round(top + r * cell), size, size)
    }
  }
}

function acePose(t, reduce) {
  if (reduce) return { squash: 1, back: false }
  const cycle = (t % 2600) / 2600
  if (cycle < 0.42) return { squash: 1, back: false }
  if (cycle < 0.58) {
    const p = (cycle - 0.42) / 0.16
    return { squash: Math.max(0.06, Math.abs(Math.cos(p * Math.PI))), back: p > 0.5 }
  }
  if (cycle < 0.84) return { squash: 1, back: true }
  const p = (cycle - 0.84) / 0.16
  return { squash: Math.max(0.06, Math.abs(Math.cos(p * Math.PI))), back: p < 0.5 }
}

export function drawAce(ctx, cx, baseY, scale, t = 0, reduce = true) {
  const w = 46 * scale
  const h = 64 * scale
  const x = cx - w / 2
  const y = baseY - h
  const pose = acePose(t, reduce)

  ctx.fillStyle = '#111'
  ctx.fillRect(x + 12, y - 10, w, h)
  ctx.strokeStyle = '#fff'
  ctx.lineWidth = 2
  ctx.strokeRect(x + 16, y - 6, w - 8, h - 8)

  ctx.save()
  ctx.translate(x + w / 2, y + h / 2)
  ctx.scale(pose.squash, 1)
  if (pose.back) {
    ctx.fillStyle = '#111'
    ctx.fillRect(-w / 2, -h / 2, w, h)
    ctx.strokeStyle = '#fff'
    ctx.lineWidth = 2
    ctx.strokeRect(-w / 2 + 4, -h / 2 + 4, w - 8, h - 8)
  } else {
    ctx.fillStyle = '#fff'
    ctx.strokeStyle = '#111'
    ctx.lineWidth = 1.5
    ctx.fillRect(-w / 2, -h / 2, w, h)
    ctx.strokeRect(-w / 2 + 0.75, -h / 2 + 0.75, w - 1.5, h - 1.5)
    if (pose.squash > 0.4) {
      ctx.fillStyle = '#111'
      ctx.font = `600 ${Math.round(w * 0.34)}px "IBM Plex Mono", ui-monospace, monospace`
      ctx.textAlign = 'left'
      ctx.textBaseline = 'top'
      ctx.fillText('A', -w / 2 + 5, -h / 2 + 4)
      ctx.font = `${Math.round(w * 0.62)}px "IBM Plex Mono", ui-monospace, monospace`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('♠', 0, h * 0.1)
    }
  }
  ctx.restore()
}

function chipColors(dark, onDark) {
  if (dark) {
    return { fill: '#111', stroke: onDark ? '#fff' : '#111', mark: '#fff' }
  }
  return { fill: '#fff', stroke: '#111', mark: '#111' }
}

function drawChip(ctx, cx, cy, rx, ry, thick, dark, onDark, showFace) {
  const { fill, stroke, mark } = chipColors(dark, onDark)
  const faceRy = Math.max(0.8, ry)
  ctx.lineWidth = 1.15
  ctx.lineJoin = 'round'
  ctx.lineCap = 'butt'

  const lip = Math.max(0.6, faceRy * 0.42)
  ctx.beginPath()
  ctx.moveTo(cx - rx, cy)
  ctx.lineTo(cx - rx, cy + thick)
  ctx.ellipse(cx, cy + thick, rx, lip, 0, Math.PI, 0, false)
  ctx.lineTo(cx + rx, cy)
  ctx.closePath()
  ctx.fillStyle = fill
  ctx.strokeStyle = stroke
  ctx.fill()
  ctx.stroke()

  const markW = Math.max(2, rx * 0.09)
  const markH = Math.max(1.5, thick * 0.42)
  ;[-0.36, 0.36].forEach((spot) => {
    ctx.fillStyle = mark
    ctx.fillRect(cx + spot * rx - markW / 2, cy + (thick - markH) / 2, markW, markH)
  })

  ctx.beginPath()
  ctx.ellipse(cx, cy, rx, showFace ? faceRy : lip, 0, 0, Math.PI * 2)
  ctx.fillStyle = fill
  ctx.fill()
  ctx.strokeStyle = stroke
  ctx.stroke()

  if (!showFace || faceRy < rx * 0.34) return

  ctx.beginPath()
  ctx.ellipse(cx, cy, rx * 0.55, faceRy * 0.55, 0, 0, Math.PI * 2)
  ctx.strokeStyle = mark
  ctx.lineWidth = 1
  ctx.stroke()

  for (let i = 0; i < 4; i += 1) {
    const angle = (i / 4) * Math.PI * 2 + Math.PI / 4
    ctx.save()
    ctx.translate(cx + Math.cos(angle) * rx * 0.78, cy + Math.sin(angle) * faceRy * 0.78)
    ctx.rotate(angle)
    ctx.fillStyle = mark
    ctx.fillRect(-rx * 0.055, -faceRy * 0.14, rx * 0.11, faceRy * 0.28)
    ctx.restore()
  }
}

function flipPose(t, order) {
  const dur = 560
  const gap = 280
  const cycle = 4 * (dur + gap) + 700
  const start = order * (dur + gap)
  const u = ((t % cycle) - start + cycle) % cycle
  if (u >= dur) return { squash: 1, lift: 0 }
  const p = u / dur
  return {
    squash: Math.max(0.06, Math.abs(Math.cos(p * Math.PI))),
    lift: Math.sin(p * Math.PI),
  }
}

export function drawChipStack(ctx, cx, baseY, scale, onDark, t = 0, reduce = true) {
  const count = 4
  const rx = 32 * scale
  const ry = 10 * scale
  const thick = 5.5 * scale
  const step = thick + 2.8 * scale
  for (let i = 0; i < count; i += 1) {
    const fromTop = count - 1 - i
    const pose = reduce ? { squash: 1, lift: 0 } : flipPose(t, fromTop)
    const faceRy = Math.max(0.8, ry * pose.squash)
    const cy = baseY - ry - thick - i * step - pose.lift * 18 * scale
    const showFace = i === count - 1 || pose.lift > 0.15
    drawChip(ctx, cx, cy, rx, faceRy, thick, i % 2 === 1, onDark, showFace)
  }
}
