import { useEffect, useState } from 'react'

const keys = [
  { id: 'clear', label: 'C', action: 'clear' },
  { id: 'back', label: '⌫', action: 'back', aria: 'Backspace' },
  { id: 'divide', label: '÷', action: 'op', value: '/', aria: 'Divide' },
  { id: 'multiply', label: '×', action: 'op', value: '*', aria: 'Multiply' },
  { id: '7', label: '7', action: 'digit', value: '7' },
  { id: '8', label: '8', action: 'digit', value: '8' },
  { id: '9', label: '9', action: 'digit', value: '9' },
  { id: 'subtract', label: '−', action: 'op', value: '-', aria: 'Subtract' },
  { id: '4', label: '4', action: 'digit', value: '4' },
  { id: '5', label: '5', action: 'digit', value: '5' },
  { id: '6', label: '6', action: 'digit', value: '6' },
  { id: 'add', label: '+', action: 'op', value: '+', aria: 'Add' },
  { id: '1', label: '1', action: 'digit', value: '1' },
  { id: '2', label: '2', action: 'digit', value: '2' },
  { id: '3', label: '3', action: 'digit', value: '3' },
  { id: 'equals', label: '=', action: 'equals', aria: 'Equals' },
  { id: '0', label: '0', action: 'digit', value: '0', wide: true },
  { id: 'dot', label: '.', action: 'dot', aria: 'Decimal' },
]

function operate(left, op, right) {
  const a = Number(left)
  const b = Number(right)
  if (!Number.isFinite(a) || !Number.isFinite(b)) return 'Error'

  let result
  switch (op) {
    case '+':
      result = a + b
      break
    case '-':
      result = a - b
      break
    case '*':
      result = a * b
      break
    case '/':
      if (b === 0) return 'Error'
      result = a / b
      break
    default:
      return right
  }

  if (!Number.isFinite(result)) return 'Error'
  return String(Number.parseFloat(result.toPrecision(12)))
}

const start = {
  current: '0',
  stored: null,
  op: null,
  overwrite: false,
}

export default function Calculator() {
  const [state, setState] = useState(start)

  function apply(action, value) {
    setState((prev) => {
      const { current, stored, op, overwrite } = prev

      if (action === 'clear') return start

      if (current === 'Error' && action !== 'digit' && action !== 'dot') {
        return start
      }

      if (action === 'digit') {
        if (overwrite || current === 'Error') {
          return { ...prev, current: value, overwrite: false }
        }
        if (current === '0') return { ...prev, current: value }
        if (current.replace('.', '').length >= 12) return prev
        return { ...prev, current: current + value }
      }

      if (action === 'dot') {
        if (overwrite || current === 'Error') {
          return { ...prev, current: '0.', overwrite: false }
        }
        if (current.includes('.')) return prev
        return { ...prev, current: `${current}.` }
      }

      if (action === 'back') {
        if (overwrite || current === 'Error') return start
        const next = current.slice(0, -1)
        return { ...prev, current: next === '' || next === '-' ? '0' : next }
      }

      if (action === 'op') {
        if (stored !== null && op && !overwrite) {
          const result = operate(stored, op, current)
          return {
            current: result,
            stored: result === 'Error' ? null : result,
            op: result === 'Error' ? null : value,
            overwrite: true,
          }
        }
        return {
          ...prev,
          stored: current,
          op: value,
          overwrite: true,
        }
      }

      if (action === 'equals') {
        if (stored === null || !op) return prev
        const result = operate(stored, op, current)
        return {
          current: result,
          stored: null,
          op: null,
          overwrite: true,
        }
      }

      return prev
    })
  }

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    function onKey(event) {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const key = event.key

      if (key >= '0' && key <= '9') {
        event.preventDefault()
        apply('digit', key)
        return
      }
      if (key === '.') {
        event.preventDefault()
        apply('dot')
        return
      }
      if (key === '+' || key === '-' || key === '*' || key === '/') {
        event.preventDefault()
        apply('op', key)
        return
      }
      if (key === 'Enter' || key === '=') {
        event.preventDefault()
        apply('equals')
        return
      }
      if (key === 'Escape') {
        event.preventDefault()
        apply('clear')
        return
      }
      if (key === 'Backspace') {
        event.preventDefault()
        apply('back')
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <section className="section calculator-page">
      <p className="section-label">Project</p>
      <h1>Calculator</h1>
      <p className="section-lead">
        Basic arithmetic in the browser — add, subtract, multiply, and divide.
      </p>
      <div className="calculator" role="application" aria-label="Calculator">
        <output className="calculator-display" aria-live="polite">
          {state.current}
        </output>
        <div className="calculator-keys">
          {keys.map((key) => (
            <button
              key={key.id}
              type="button"
              className={[
                'calculator-key',
                key.action === 'equals' ? 'is-equals' : '',
                key.action === 'op' ? 'is-op' : '',
                key.action === 'clear' ? 'is-clear' : '',
                key.wide ? 'is-wide' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              aria-label={key.aria || key.label}
              onClick={() => apply(key.action, key.value)}
            >
              {key.label}
            </button>
          ))}
        </div>
      </div>
      <div className="project-links">
        <a href="/#projects">Back to projects</a>
      </div>
    </section>
  )
}
