import { useEffect, useRef, useState } from 'react'

const SIZE = 20
const TICK_MS = 130
const HIGH_KEY = 'portfolio-snake-high'
const START_SNAKE = [
  { x: 8, y: 10 },
  { x: 7, y: 10 },
  { x: 6, y: 10 },
]
const START_DIR = { x: 1, y: 0 }

const dirs = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  w: { x: 0, y: -1 },
  a: { x: -1, y: 0 },
  s: { x: 0, y: 1 },
  d: { x: 1, y: 0 },
}

function keyOf(point) {
  return `${point.x},${point.y}`
}

function randomFood(snake) {
  if (snake.length >= SIZE * SIZE) return snake[0]
  const taken = new Set(snake.map(keyOf))
  let spot
  do {
    spot = {
      x: Math.floor(Math.random() * SIZE),
      y: Math.floor(Math.random() * SIZE),
    }
  } while (taken.has(keyOf(spot)))
  return spot
}

function opposite(a, b) {
  return a.x === -b.x && a.y === -b.y
}

function readHigh() {
  const raw = Number(window.localStorage.getItem(HIGH_KEY))
  return Number.isFinite(raw) && raw > 0 ? raw : 0
}

export default function Snake() {
  const gameRef = useRef(null)
  const canvasRef = useRef(null)
  const touchRef = useRef(null)
  const [view, setView] = useState({
    snake: START_SNAKE,
    food: { x: 14, y: 10 },
    score: 0,
    high: 0,
    status: 'ready',
  })

  function resetGame(initialDir = START_DIR) {
    const dir = opposite(initialDir, START_DIR) ? { ...START_DIR } : { ...initialDir }
    const snake = START_SNAKE.map((part) => ({ ...part }))
    gameRef.current = {
      snake,
      dir,
      queued: { ...dir },
      food: randomFood(snake),
      score: 0,
      status: 'playing',
    }
    setView((current) => ({
      snake,
      food: gameRef.current.food,
      score: 0,
      high: current.high,
      status: 'playing',
    }))
  }

  function queueDir(next) {
    const game = gameRef.current
    if (!game || game.status !== 'playing') return
    if (opposite(next, game.dir)) return
    game.queued = next
  }

  function steer(next) {
    if (gameRef.current?.status !== 'playing') {
      resetGame(next)
      return
    }
    queueDir(next)
  }

  useEffect(() => {
    window.scrollTo(0, 0)
    setView((current) => ({ ...current, high: readHigh() }))
  }, [])

  useEffect(() => {
    if (view.status !== 'playing') return undefined

    const id = window.setInterval(() => {
      const game = gameRef.current
      if (!game || game.status !== 'playing') return

      game.dir = game.queued
      const head = game.snake[0]
      const next = { x: head.x + game.dir.x, y: head.y + game.dir.y }
      const hitWall =
        next.x < 0 || next.x >= SIZE || next.y < 0 || next.y >= SIZE
      const willGrow = next.x === game.food.x && next.y === game.food.y
      const body = willGrow ? game.snake : game.snake.slice(0, -1)
      const hitSelf = body.some((part) => part.x === next.x && part.y === next.y)

      if (hitWall || hitSelf) {
        game.status = 'over'
        const high = Math.max(game.score, readHigh())
        window.localStorage.setItem(HIGH_KEY, String(high))
        setView({
          snake: game.snake,
          food: game.food,
          score: game.score,
          high,
          status: 'over',
        })
        return
      }

      const snake = [next, ...game.snake]
      if (willGrow) {
        game.score += 1
        game.food = randomFood(snake)
      } else {
        snake.pop()
      }
      game.snake = snake
      setView((current) => ({
        snake,
        food: game.food,
        score: game.score,
        high: current.high,
        status: 'playing',
      }))
    }, TICK_MS)

    return () => window.clearInterval(id)
  }, [view.status])

  useEffect(() => {
    function onKey(event) {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const dir = dirs[event.key] || dirs[event.key.toLowerCase()]

      if (dir) {
        event.preventDefault()
        steer(dir)
        return
      }

      if (event.key === 'Enter' || event.key === ' ') {
        if (view.status !== 'playing') {
          event.preventDefault()
          resetGame()
        }
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [view.status])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const cell = canvas.width / SIZE
    const styles = getComputedStyle(document.documentElement)
    const bg = styles.getPropertyValue('--bg').trim() || '#0a0b10'
    const accent = styles.getPropertyValue('--accent').trim() || '#e8b86d'
    const head = styles.getPropertyValue('--text-h').trim() || '#f4efe6'
    const gap = 1.5

    ctx.fillStyle = bg
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    ctx.fillStyle = accent
    ctx.beginPath()
    ctx.arc(
      view.food.x * cell + cell / 2,
      view.food.y * cell + cell / 2,
      cell / 2.6,
      0,
      Math.PI * 2,
    )
    ctx.fill()

    view.snake.forEach((part, index) => {
      ctx.fillStyle = index === 0 ? head : accent
      ctx.fillRect(
        part.x * cell + gap,
        part.y * cell + gap,
        cell - gap * 2,
        cell - gap * 2,
      )
    })
  }, [view])

  function onTouchStart(event) {
    const touch = event.changedTouches[0]
    if (!touch) return
    touchRef.current = { x: touch.clientX, y: touch.clientY }
  }

  function onTouchEnd(event) {
    const start = touchRef.current
    const touch = event.changedTouches[0]
    if (!start || !touch) return
    const dx = touch.clientX - start.x
    const dy = touch.clientY - start.y
    if (Math.abs(dx) < 24 && Math.abs(dy) < 24) return
    const dir =
      Math.abs(dx) > Math.abs(dy)
        ? { x: dx > 0 ? 1 : -1, y: 0 }
        : { x: 0, y: dy > 0 ? 1 : -1 }
    if (gameRef.current?.status !== 'playing') steer(dir)
    else queueDir(dir)
  }

  const overlay =
    view.status === 'ready'
      ? 'Press Play or an arrow key'
      : view.status === 'over'
        ? 'Game over'
        : null

  return (
    <section className="section snake-page">
      <p className="section-label">Project</p>
      <h1>Snake</h1>
      <p className="section-lead">
        Eat the gold dots. Arrow keys or WASD on a keyboard; swipe or the pad
        on a phone.
      </p>
      <div className="snake-meta">
        <p>
          Score <strong>{view.score}</strong>
        </p>
        <p>
          Best <strong>{view.high}</strong>
        </p>
      </div>
      <div className="snake-stage">
        <canvas
          ref={canvasRef}
          className="snake-canvas"
          width="480"
          height="480"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        />
        {overlay ? (
          <div className="snake-overlay">
            <p>{overlay}</p>
            <button type="button" onClick={resetGame}>
              {view.status === 'over' ? 'Play again' : 'Play'}
            </button>
          </div>
        ) : null}
      </div>
      <div className="snake-pad" aria-label="Direction pad">
        <button
          className="snake-pad-up"
          type="button"
          aria-label="Up"
          onClick={() => steer({ x: 0, y: -1 })}
        >
          ↑
        </button>
        <button
          className="snake-pad-left"
          type="button"
          aria-label="Left"
          onClick={() => steer({ x: -1, y: 0 })}
        >
          ←
        </button>
        <button
          className="snake-pad-down"
          type="button"
          aria-label="Down"
          onClick={() => steer({ x: 0, y: 1 })}
        >
          ↓
        </button>
        <button
          className="snake-pad-right"
          type="button"
          aria-label="Right"
          onClick={() => steer({ x: 1, y: 0 })}
        >
          →
        </button>
      </div>
      <div className="project-links">
        <a href="/#projects">Back to projects</a>
      </div>
    </section>
  )
}
