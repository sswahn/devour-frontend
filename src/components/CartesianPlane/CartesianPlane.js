import { useEffect, useRef, useState } from 'react'
import styles from './CartesianPlane.module.css'

const DEFAULT_PADDING = {
  top: 16,
  right: 8,
  bottom: 16,
  left: 8
}

const getRatio = (value, start, end) => {
  const match = value.match(/calc\((\d+)px \+ ([\d.]+) \* \(100% - \d+px\)\)/)

  if (match) {
    return parseFloat(match[2])
  }

  if (value === `${start}px`) {
    return 0
  }

  if (value === `calc(100% - ${end}px)`) {
    return 1
  }
  
  return 0
}

function CartesianPlane({ position, setPosition, range = 10, padding = DEFAULT_PADDING }) {
  const xRatio = getRatio(position.left, padding.left, padding.right)
  const yRatio = getRatio(position.top, padding.top, padding.bottom)

  const initialPosition = {
    x: xRatio * (range * 2) - range,
    y: range - yRatio * (range * 2)
  }

  const [pt, setPt] = useState(initialPosition)

  const sim = useRef({
    ...initialPosition,
    tx: initialPosition.x,
    ty: initialPosition.y,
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

      // Spring stiffness (0.14) and damping (0.76)
      // create weighted inertia.
     // s.vx = (s.vx + (s.tx - s.x) * 0.14) * 0.76
    //  s.vy = (s.vy + (s.ty - s.y) * 0.14) * 0.76
      
      s.vx = (s.vx + (s.tx - s.x) * 0.08) * 0.85
      s.vy = (s.vy + (s.ty - s.y) * 0.08) * 0.85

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

        const xRatio = (s.x + range) / (range * 2)
        const yRatio = (range - s.y) / (range * 2)

        const left =
          `calc(${padding.left}px + ` +
          `${xRatio} * (100% - ${padding.left + padding.right}px))`

        const top =
          `calc(${padding.top}px + ` +
          `${yRatio} * (100% - ${padding.top + padding.bottom}px))`

        setPosition(prev => ({
          ...prev,
          left,
          top
        }))
      }

      id = requestAnimationFrame(tick)
    }

    id = requestAnimationFrame(tick)

    return () => cancelAnimationFrame(id)
  }, [range, padding, setPosition])

  return (
    <div
      ref={ref}
      className={styles.plane}
      style={{ '--r': range }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={() => (sim.current.drag = false)}
      onPointerLeave={() => (sim.current.drag = false)}
    >
      <div className={styles.axisX} />
      <div className={styles.axisY} />

      <div
        className={styles.point}
        style={{ '--x': pt.x, '--y': pt.y }}
        onPointerDown={event => {
          event.currentTarget.setPointerCapture(event.pointerId)
          sim.current.drag = true
        }}
      >
        <span className={styles.label}>
          ({pt.x}, {pt.y})
        </span>
      </div>
    </div>
  )
}

export default CartesianPlane
