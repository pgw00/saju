import { useEffect, useRef } from 'react'
import type { FortuneMeta, FortuneItem } from '../types'

interface Props {
  meta: FortuneMeta
  item: FortuneItem
  delay: number
}

export default function FortuneCard({ meta, item, delay }: Props) {
  const score = Math.min(5, Math.max(1, Math.round(item.점수) || 3))
  const gaugeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (gaugeRef.current) {
        gaugeRef.current.style.width = `${(score / 5) * 100}%`
      }
    }, 400)
    return () => clearTimeout(timer)
  }, [score])

  return (
    <div
      className="fortune-card animate-fade-up"
      style={{
        background: 'var(--card-bg)',
        border: `1px solid ${meta.border}`,
        borderRadius: 14,
        padding: 24,
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        animationDelay: `${delay}s`,
      }}
    >
      {/* 헤더 */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.2rem', flexShrink: 0,
            background: meta.color,
            border: `1px solid ${meta.border}`,
          }}>
            {meta.icon}
          </div>
          <span style={{
            fontFamily: "'Noto Serif KR', serif",
            fontSize: '0.95rem',
            color: 'var(--gold-light)',
            letterSpacing: '0.1em',
          }}>
            {meta.label}
          </span>
        </div>

        {/* 별점 */}
        <div style={{ display: 'flex', gap: 3 }}>
          {[1, 2, 3, 4, 5].map((n) => (
            <span
              key={n}
              style={{
                fontSize: '0.85rem',
                color: n <= score ? 'var(--gold)' : 'rgba(201,168,76,0.2)',
                textShadow: n <= score ? '0 0 8px var(--gold-glow)' : 'none',
              }}
            >
              ★
            </span>
          ))}
        </div>
      </div>

      {/* 게이지 바 */}
      <div style={{
        height: 3,
        background: 'rgba(201,168,76,0.1)',
        borderRadius: 2,
        margin: '10px 0 14px',
        overflow: 'hidden',
      }}>
        <div
          ref={gaugeRef}
          className="gauge-fill"
          style={{
            width: 0,
            background: `linear-gradient(90deg, ${meta.border}, var(--gold))`,
          }}
        />
      </div>

      {/* 설명 */}
      <p style={{ fontSize: '0.84rem', lineHeight: 1.85, color: 'rgba(232,224,208,0.8)' }}>
        {item.설명}
      </p>
    </div>
  )
}
