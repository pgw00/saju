import { useState } from 'react'
import type { Step, UserData, SajuResult } from './types'
import { callGemini } from './utils/gemini'
import { useAuth } from './hooks/useAuth'
import { useHistory } from './hooks/useHistory'
import { useStats } from './hooks/useStats'
import StarsBackground from './components/StarsBackground'
import ApiKeyStep from './components/ApiKeyStep'
import InputStep from './components/InputStep'
import LoadingStep from './components/LoadingStep'
import ResultStep from './components/ResultStep'
import AuthModal from './components/auth/AuthModal'
import HistoryPanel from './components/history/HistoryPanel'
import StatsBar from './components/StatsBar'
import type { HistoryItem } from './hooks/useHistory'

export default function App() {
  const { user, loading: authLoading, signOut } = useAuth()
  const { history, bookmarked, saveResult, toggleBookmark, deleteHistory } = useHistory(user?.id)
  const { stats } = useStats(user?.id)

  const [step, setStep] = useState<Step>('apikey')
  const [apiKey, setApiKey] = useState('')
  const [userData, setUserData] = useState<UserData | null>(null)
  const [result, setResult] = useState<SajuResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [inputError, setInputError] = useState('')

  const [showAuth, setShowAuth] = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const [historyTab, setHistoryTab] = useState<'all' | 'bookmarked'>('all')

  async function handleSubmit(data: UserData) {
    setUserData(data)
    setInputError('')
    setLoading(true)
    setStep('loading')
    try {
      const res = await callGemini(apiKey, data)
      setResult(res)
      setStep('result')
      // 로그인 상태면 자동 저장
      if (user) await saveResult(data, res)
    } catch (e) {
      setStep('input')
      setInputError((e as Error).message || 'API 오류가 발생했습니다.')
    } finally {
      setLoading(false)
    }
  }

  function handleViewHistory(item: HistoryItem) {
    setUserData({
      name: item.name,
      year: item.birth_year,
      month: item.birth_month,
      day: item.birth_day,
      hour: item.birth_hour,
      gender: item.gender,
    })
    setResult(item.result as SajuResult)
    setStep('result')
    setShowHistory(false)
  }

  if (authLoading) return null

  return (
    <>
      <StarsBackground />
      <div className="animate-slow-rotate" style={{
        position: 'fixed', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        fontSize: '60vmin', opacity: 0.018,
        pointerEvents: 'none', zIndex: 0, userSelect: 'none',
      }}>☯</div>

      <div style={{
        position: 'relative', zIndex: 1,
        minHeight: '100vh',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        padding: '40px 20px 80px',
      }}>
        {/* 상단 네비게이션 */}
        <div style={{
          width: '100%', maxWidth: 720,
          display: 'flex', justifyContent: 'flex-end',
          gap: 10, marginBottom: 20,
        }}>
          {user ? (
            <>
              <span style={{ fontSize: '0.8rem', color: 'var(--muted)', alignSelf: 'center' }}>
                {user.email}
              </span>
              <NavBtn onClick={() => { setShowHistory(true); setHistoryTab('all') }}>
                📜 기록 ({history.length})
              </NavBtn>
              <NavBtn onClick={() => { setShowHistory(true); setHistoryTab('bookmarked') }}>
                ⭐ 즐겨찾기
              </NavBtn>
              <NavBtn onClick={signOut}>로그아웃</NavBtn>
            </>
          ) : (
            <NavBtn onClick={() => setShowAuth(true)}>🔐 로그인 / 회원가입</NavBtn>
          )}
        </div>

        {/* 헤더 */}
        <header className="animate-fade-down" style={{ textAlign: 'center', marginBottom: 32 }}>
          <span className="animate-pulse-gold" style={{ fontSize: '2.8rem', display: 'block', marginBottom: 10 }}>☯</span>
          <h1 style={{
            fontFamily: "'Noto Serif KR', serif",
            fontSize: 'clamp(1.6rem, 4vw, 2.4rem)',
            fontWeight: 700, color: 'var(--gold-light)',
            letterSpacing: '0.15em', lineHeight: 1.3,
          }}>사주팔자</h1>
          <p style={{ marginTop: 10, fontSize: '0.8rem', color: 'var(--muted)', letterSpacing: '0.2em' }}>
            天 命 을  읽 다
          </p>
        </header>

        {/* 방문자 통계 */}
        <StatsBar stats={stats} />

        {/* Step 렌더링 */}
        {step === 'apikey' && (
          <ApiKeyStep onNext={(key) => { setApiKey(key); setStep('input') }} />
        )}
        {step === 'input' && (
          <InputStep
            onSubmit={handleSubmit}
            onBack={() => setStep('apikey')}
            loading={loading}
            externalError={inputError}
          />
        )}
        {step === 'loading' && <LoadingStep />}
        {step === 'result' && result && userData && (
          <>
            {!user && (
              <div style={{
                background: 'rgba(201,168,76,0.08)',
                border: '1px solid rgba(201,168,76,0.3)',
                borderRadius: 10, padding: '12px 20px',
                marginBottom: 20, fontSize: '0.85rem',
                color: 'var(--gold-light)', textAlign: 'center',
                cursor: 'pointer', maxWidth: 720, width: '100%',
              }} onClick={() => setShowAuth(true)}>
                💡 로그인하면 결과가 자동 저장됩니다 → 로그인하기
              </div>
            )}
            <ResultStep
              result={result}
              user={userData}
              onRestart={() => { setResult(null); setStep('input') }}
            />
          </>
        )}
      </div>

      {/* 모달들 */}
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
      {showHistory && (
        <HistoryPanel
          history={history}
          bookmarked={bookmarked}
          onToggleBookmark={toggleBookmark}
          onDelete={deleteHistory}
          onView={handleViewHistory}
          onClose={() => setShowHistory(false)}
          tab={historyTab}
          onTabChange={setHistoryTab}
        />
      )}
    </>
  )
}

function NavBtn({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} style={{
      padding: '7px 14px',
      background: 'transparent',
      border: '1px solid var(--border)',
      borderRadius: 8,
      color: 'var(--gold)',
      fontSize: '0.8rem',
      letterSpacing: '0.05em',
      cursor: 'pointer',
      transition: 'all 0.2s',
      whiteSpace: 'nowrap',
    }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--gold)'; e.currentTarget.style.background = 'rgba(201,168,76,0.08)' }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'transparent' }}
    >
      {children}
    </button>
  )
}
