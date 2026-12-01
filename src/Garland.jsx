// src/Garland.jsx
import { useMemo } from 'react'
import './Garland.css'

// Цвета лампочек — фирменные + акценты «Версты»
const COLORS = ['#ffd93d', '#ff6b6b', '#4ade80', '#60a5fa', '#f472b6', '#e6a65d']

export default function Garland({ count = 24 }) {
  // Массив лампочек с индивидуальными параметрами анимации
  const bulbs = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      // X: равномерно от 0% до 100%
      const x = (i / (count - 1)) * 100

      // Y: провисание провода по синусоиде (имитация дуги)
      // Верхняя точка по краям, ниже — в середине
    // Внутри useMemo в Garland.jsx
const t = i / (count - 1)
const sag = Math.sin(t * Math.PI)
// Было: const y = 6 + sag * 34
const y = 4 + sag * 16   // Теперь провисает максимум на 16px, а не на 34px
      return {
        id: i,
        x,
        y,
        color: COLORS[i % COLORS.length],
        // Задержка создаёт «бегущую волну» свечения
        delay: (i * 0.12) % 2.4,
        // Длительность слегка разная — живее выглядит
        duration: 1.6 + (i % 4) * 0.35,
      }
    })
  }, [count])

  return (
    <div className="garland" aria-hidden="true">
      {/* Провод-дуга (SVG на всю ширину шапки) */}
      <svg
        className="garland-wire"
        viewBox="0 0 1000 60"
        preserveAspectRatio="none"
      >
        <path
          d="M0,10 Q500,70 1000,10"
          fill="none"
          stroke="#2a3a30"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Лампочки */}
      {bulbs.map((b) => (
        <span
          key={b.id}
          className="garland-bulb"
          style={{
            left: `${b.x}%`,
            top: `${b.y}px`,
            '--bulb-color': b.color,
            animationDelay: `${b.delay}s`,
            animationDuration: `${b.duration}s`,
          }}
        />
      ))}
    </div>
  )
}