import type { SajuResult, UserData, FortuneMeta } from '../types'
import FortuneCard from './FortuneCard'

const FORTUNE_META: FortuneMeta[] = [
  { key: '총운',   label: '총운',   icon: '🌟', color: 'rgba(201,168,76,0.15)',  border: 'rgba(201,168,76,0.4)' },
  { key: '재산운', label: '재산운', icon: '💰', color: 'rgba(74,140,111,0.15)', border: 'rgba(74,140,111,0.4)' },
  { key: '연애운', label: '연애운', icon: '💕', color: 'rgba(180,80,120,0.15)', border: 'rgba(180,80,120,0.4)' },
  { key: '사업운', label: '사업운', icon: '📈', color: 'rgba(80,120,200,0.15)', border: 'rgba(80,120,200,0.4)' },
  { key: '건강운', label: '건강운', icon: '🌿', color: 'rgba(100,180,100,0.15)',border: 'rgba(100,180,100,0.4)' },
  { key: '직업운', label: '직업운', icon: '📚', color: 'rgba(150,100,200,0.15)',border: 'rgba(150,100,200,0.4)' },
]

interface Props {
  result: SajuResult
  user: UserData
  onRestart: () => void
}

export default function ResultStep({ result, user, onRestart }: Props) {
  const displayName = user.name === '내담자' ? '당신의 사주' : `${user.name} 님의 사주`
  const birthInfo = `${user.year} ${user.month} ${user.day} · ${user.hour} · ${user.gender}`

  return (
    <div style={{ width: '100%', maxWidth: 720 }}>
      {/* 헤더 */}
      <div className="animate-fade-down" style={{ textAlign: 'center', marginBottom: 40 }}>
        <div style={{
          display: 'inline-block',
          fontFamily: "'Noto Serif KR', serif",
          fontSize: '1.6rem',
          color: 'var(--gold-light)',
          letterSpacing: '0.15em',
          marginBottom: 8,
        }}>
          {displayName}
        </div>
        <div style={{ fontSize: '0.8rem', color: 'var(--muted)', letterSpacing: '0.12em' }}>
          {birthInfo}
        </div>
      </div>

      {/* 사주기둥 */}
      <div
        className="animate-fade-up"
        style={{
          background: 'linear-gradient(135deg, rgba(201,168,76,0.06), rgba(74,140,111,0.04))',
          border: '1px solid rgba(201,168,76,0.25)',
          borderRadius: 12,
          padding: '24px 28px',
          marginBottom: 32,
          position: 'relative',
          overflow: 'hidden',
          animationDelay: '0.1s',
        }}
      >
        <div style={{ position: 'absolute', right: 20, top: '50%', transform: 'translateY(-50%)', fontSize: '4rem', opacity: 0.06 }}>
          ☯
        </div>
        <div style={{ fontSize: '0.7rem', color: 'var(--gold)', letterSpacing: '0.2em', marginBottom: 10 }}>
          ☯ 사 주 기 둥 해 석
        </div>
        <p style={{ fontSize: '0.9rem', lineHeight: 1.8, color: 'var(--text)' }}>
          {result['사주기둥']}
        </p>
      </div>

      {/* 운세 그리드 */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: 20,
        marginBottom: 28,
      }}>
        {FORTUNE_META.map((meta, i) => {
          const item = result[meta.key]
          if (!item) return null
          return (
            <FortuneCard
              key={meta.key}
              meta={meta}
              item={item}
              delay={0.15 + i * 0.12}
            />
          )
        })}
      </div>

      {/* 이달의 조언 */}
      <div
        className="animate-fade-up"
        style={{
          background: 'linear-gradient(135deg, rgba(201,168,76,0.07), rgba(140,42,42,0.05))',
          border: '1px solid rgba(201,168,76,0.3)',
          borderRadius: 14,
          padding: '28px 32px',
          marginBottom: 32,
          animationDelay: '0.8s',
        }}
      >
        <div style={{
          fontFamily: "'Noto Serif KR', serif",
          fontSize: '1rem',
          color: 'var(--gold-light)',
          marginBottom: 16,
          letterSpacing: '0.1em',
        }}>
          ✨ 이달의 핵심 조언
        </div>
        <p style={{ fontSize: '0.88rem', lineHeight: 1.9, color: 'var(--text)', whiteSpace: 'pre-line' }}>
          {result['이달의조언']}
        </p>
      </div>

      {/* 액션 바 */}
      <div className="animate-fade-up" style={{ display: 'flex', justifyContent: 'center', animationDelay: '1s' }}>
        <button
          onClick={onRestart}
          style={{
            padding: '10px 28px',
            background: 'transparent',
            border: '1px solid var(--border)',
            borderRadius: 8,
            color: 'var(--gold)',
            fontFamily: "'Noto Sans KR', sans-serif",
            fontSize: '0.85rem',
            letterSpacing: '0.1em',
            cursor: 'pointer',
            transition: 'all 0.25s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--gold)'
            e.currentTarget.style.background = 'rgba(201,168,76,0.08)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'var(--border)'
            e.currentTarget.style.background = 'transparent'
          }}
        >
          ↺ 다시 보기
        </button>
      </div>
    </div>
  )
}
