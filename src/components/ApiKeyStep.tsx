import { useState } from 'react'

interface Props {
  onNext: (key: string) => void
}

export default function ApiKeyStep({ onNext }: Props) {
  const [key, setKey] = useState('')
  const [error, setError] = useState('')

  function handleSubmit() {
    if (!key.trim()) {
      setError('API 키를 입력해주세요.')
      return
    }
    setError('')
    onNext(key.trim())
  }

  return (
    <div
      className="animate-fade-up"
      style={{
        background: 'var(--card-bg)',
        border: '1px solid var(--border)',
        borderRadius: 16,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        boxShadow: '0 0 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(201,168,76,0.1)',
        padding: '36px 40px',
        width: '100%',
        maxWidth: 520,
      }}
    >
      {/* 카드 타이틀 */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28 }}>
        <span style={{ fontFamily: "'Noto Serif KR', serif", fontSize: '1.15rem', color: 'var(--gold)', letterSpacing: '0.12em' }}>
          🔑 API 키 입력
        </span>
        <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, var(--border), transparent)' }} />
      </div>

      {/* 입력 필드 */}
      <div style={{ marginBottom: 20 }}>
        <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--muted)', letterSpacing: '0.15em', marginBottom: 8 }}>
          GEMINI API KEY
        </label>
        <input
          type="password"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          placeholder="AIza...로 시작하는 키를 입력하세요"
          style={{
            width: '100%',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(201,168,76,0.2)',
            borderRadius: 8,
            color: 'var(--text)',
            fontFamily: "'Noto Sans KR', sans-serif",
            fontSize: '0.9rem',
            padding: '12px 16px',
            outline: 'none',
          }}
          onFocus={(e) => {
            e.target.style.borderColor = 'var(--gold)'
            e.target.style.boxShadow = '0 0 0 3px var(--gold-glow)'
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'rgba(201,168,76,0.2)'
            e.target.style.boxShadow = 'none'
          }}
        />
      </div>

      <p style={{ fontSize: '0.72rem', color: 'var(--muted)', textAlign: 'center', letterSpacing: '0.08em' }}>
        키는 이 앱에만 사용되며 어디에도 저장되지 않습니다
      </p>

      {error && (
        <div style={{
          background: 'rgba(140,42,42,0.15)',
          border: '1px solid rgba(200,60,60,0.3)',
          borderRadius: 10,
          padding: '12px 16px',
          fontSize: '0.85rem',
          color: '#e08080',
          marginTop: 14,
        }}>
          {error}
        </div>
      )}

      <button
        onClick={handleSubmit}
        className="btn-shimmer"
        style={{
          width: '100%',
          marginTop: 28,
          padding: 15,
          border: 'none',
          borderRadius: 10,
          color: '#06060f',
          fontFamily: "'Noto Serif KR', serif",
          fontSize: '1rem',
          fontWeight: 700,
          letterSpacing: '0.2em',
          cursor: 'pointer',
          boxShadow: '0 4px 20px rgba(201,168,76,0.25)',
        }}
      >
        다음 →
      </button>

      <p style={{ fontSize: '0.72rem', color: 'var(--muted)', textAlign: 'center', marginTop: 16, letterSpacing: '0.08em' }}>
        키 발급:{' '}
        <a
          href="https://aistudio.google.com/app/apikey"
          target="_blank"
          rel="noreferrer"
          style={{ color: 'var(--gold)', textDecoration: 'none' }}
        >
          Google AI Studio
        </a>
      </p>
    </div>
  )
}
