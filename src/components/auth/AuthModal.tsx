import { useState } from 'react'
import { useAuth } from '../../hooks/useAuth'

interface Props {
  onClose: () => void
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(201,168,76,0.2)',
  borderRadius: 8,
  color: 'var(--text)',
  fontFamily: "'Noto Sans KR', sans-serif",
  fontSize: '0.9rem',
  padding: '12px 16px',
  outline: 'none',
  marginTop: 8,
}

export default function AuthModal({ onClose }: Props) {
  const { signIn, signUp } = useAuth()
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [nickname, setNickname] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')

  async function handleSubmit() {
    setError('')
    setLoading(true)
    try {
      if (mode === 'login') {
        await signIn(email, password)
        onClose()
      } else {
        await signUp(email, password, nickname)
        setSuccess('가입 완료! 이메일을 확인해주세요 📧')
      }
    } catch (e) {
      setError((e as Error).message || '오류가 발생했습니다.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(0,0,0,0.7)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      backdropFilter: 'blur(8px)',
    }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div style={{
        background: '#0d0d1f',
        border: '1px solid var(--border)',
        borderRadius: 16,
        padding: '36px 40px',
        width: '100%', maxWidth: 420,
        boxShadow: '0 0 60px rgba(0,0,0,0.8)',
        animation: 'fadeUp 0.3s ease both',
      }}>
        {/* 탭 */}
        <div style={{ display: 'flex', gap: 0, marginBottom: 28, borderBottom: '1px solid var(--border)' }}>
          {(['login', 'signup'] as const).map((m) => (
            <button key={m} onClick={() => { setMode(m); setError(''); setSuccess('') }}
              style={{
                flex: 1, padding: '10px 0', background: 'transparent',
                border: 'none', borderBottom: mode === m ? '2px solid var(--gold)' : '2px solid transparent',
                color: mode === m ? 'var(--gold-light)' : 'var(--muted)',
                fontFamily: "'Noto Serif KR', serif",
                fontSize: '0.95rem', letterSpacing: '0.1em', cursor: 'pointer',
                transition: 'all 0.2s',
              }}>
              {m === 'login' ? '로그인' : '회원가입'}
            </button>
          ))}
        </div>

        {mode === 'signup' && (
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: '0.75rem', color: 'var(--muted)', letterSpacing: '0.15em' }}>닉네임</label>
            <input type="text" value={nickname} onChange={e => setNickname(e.target.value)}
              placeholder="홍길동" style={inputStyle} />
          </div>
        )}

        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: '0.75rem', color: 'var(--muted)', letterSpacing: '0.15em' }}>이메일</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)}
            placeholder="example@email.com" style={inputStyle} />
        </div>

        <div style={{ marginBottom: 8 }}>
          <label style={{ fontSize: '0.75rem', color: 'var(--muted)', letterSpacing: '0.15em' }}>비밀번호</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()}
            placeholder="6자 이상" style={inputStyle} />
        </div>

        {error && (
          <div style={{ background: 'rgba(140,42,42,0.2)', border: '1px solid rgba(200,60,60,0.3)', borderRadius: 8, padding: '10px 14px', fontSize: '0.82rem', color: '#e08080', marginTop: 12 }}>
            {error}
          </div>
        )}
        {success && (
          <div style={{ background: 'rgba(74,140,111,0.2)', border: '1px solid rgba(74,140,111,0.4)', borderRadius: 8, padding: '10px 14px', fontSize: '0.82rem', color: '#80d0a0', marginTop: 12 }}>
            {success}
          </div>
        )}

        <button onClick={handleSubmit} disabled={loading}
          className="btn-shimmer"
          style={{
            width: '100%', marginTop: 20, padding: 14, border: 'none', borderRadius: 10,
            color: '#06060f', fontFamily: "'Noto Serif KR', serif", fontSize: '1rem',
            fontWeight: 700, letterSpacing: '0.15em', cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.6 : 1,
          }}>
          {loading ? '처리 중...' : mode === 'login' ? '로그인' : '가입하기'}
        </button>

        <button onClick={onClose} style={{
          width: '100%', marginTop: 12, padding: 10, background: 'transparent',
          border: '1px solid var(--border)', borderRadius: 8, color: 'var(--muted)',
          fontSize: '0.85rem', cursor: 'pointer',
        }}>
          닫기
        </button>
      </div>
    </div>
  )
}
