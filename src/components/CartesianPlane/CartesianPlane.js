import { useEffect, useRef, useState } from 'react'
import styles from './CartesianPlane.module.css'

function CartesianPlane({ position, setPosition, range = 10 }) {
  const cssToCartesian = (value, axis) => {
    const percentage = parseFloat(value)
    if (axis === 'x') {
      return (percentage / 100) * 2 * range - range
    }
    return range - (percentage / 100) * 2 * range
  }

  const x = cssToCartesian(position.left, 'x')
  const y = cssToCartesian(position.top, 'y')

  const [pt, setPt] = useState({ x, y })

  const sim = useRef({
    x,
    y,
    tx: x,
    ty: y,
    vx: 0,
    vy: 0,
    drag: false
  })

  const ref = useRef(null)

  const updatePosition = (x, y) => {
    sim.current.tx = x
    sim.current.ty = y
  }

  const getCoordinates = event => {
    const { left, top, width, height } =
      ref.current.getBoundingClientRect()

    const clamp = value =>
      Math.max(-range, Math.min(range, value))

    const x = clamp(
      ((event.clientX - left) / width) * 2 * range - range
    )

    const y = clamp(
      range - ((event.clientY - top) / height) * 2 * range
    )

    return { x, y }
  }

  const onPointerDown = event => {
    if (event.target !== event.currentTarget) {
      return
    }

    const { x, y } = getCoordinates(event)

    updatePosition(x, y)
  }

  const onPointerMove = event => {
    if (!sim.current.drag) {
      return
    }

    const { x, y } = getCoordinates(event)

    updatePosition(x, y)
  }

  useEffect(() => {
    let id

    const tick = () => {
      const s = sim.current

      s.vx = (s.vx + (s.tx - s.x) * 0.14) * 0.76
      s.vy = (s.vy + (s.ty - s.y) * 0.14) * 0.76

      s.x += s.vx
      s.y += s.vy

      if (
        Math.abs(s.vx) > 1e-4 ||
        Math.abs(s.vy) > 1e-4 ||
        Math.abs(s.tx - s.x) > 1e-4
      ) {
        const x = +s.x.toFixed(1)
        const y = +s.y.toFixed(1)

        setPt({ x, y })

        const left = ((s.x + range) / (range * 2)) * 100
        const top = ((range - s.y) / (range * 2)) * 100

        setPosition(prev => ({
          ...prev,
          left: `${left}%`,
          top: `${top}%`
        }))
      }

      id = requestAnimationFrame(tick)
    }

    id = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(id)
    }
  }, [range, setPosition])

  return (
    <div
      ref={ref}
      className={styles.plane}
      style={{ '--r': range }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={() => (sim.current.drag = false)}
      onPointerLeave={() => (sim.current.drag = false)}>
      <div className={styles.axisX} />
      <div className={styles.axisY} />
      <div
        className={styles.point}
        style={{ '--x': pt.x, '--y': pt.y }}
        onPointerDown={event => {
          event.currentTarget.setPointerCapture(event.pointerId)
          sim.current.drag = true
        }}>
        <span className={styles.label}>
          ({pt.x}, {pt.y})
        </span>
      </div>
    </div>
  )
}

export default CartesianPlane
