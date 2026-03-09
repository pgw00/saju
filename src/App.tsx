import { useState } from 'react'
import type { Step, UserData, SajuResult } from './types'
import { callGemini } from './utils/gemini'
import StarsBackground from './components/StarsBackground'
import ApiKeyStep from './components/ApiKeyStep'
import InputStep from './components/InputStep'
import LoadingStep from './components/LoadingStep'
import ResultStep from './components/ResultStep'

export default function App() {
  const [step, setStep] = useState<Step>('apikey')
  const [apiKey, setApiKey] = useState('')
  const [userData, setUserData] = useState<UserData | null>(null)
  const [result, setResult] = useState<SajuResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [inputError, setInputError] = useState('')

  async function handleSubmit(data: UserData) {
    setUserData(data)
    setInputError('')
    setLoading(true)
    setStep('loading')
    try {
      const res = await callGemini(apiKey, data)
      setResult(res)
      setStep('result')
    } catch (e) {
      setStep('input')
      setInputError((e as Error).message || 'API 오류가 발생했습니다. 다시 시도해주세요.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <StarsBackground />

      {/* 팔괘 배경 워터마크 */}
      <div
        className="animate-slow-rotate"
        style={{
          position: 'fixed',
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: '60vmin',
          opacity: 0.018,
          pointerEvents: 'none',
          zIndex: 0,
          userSelect: 'none',
        }}
      >
        ☯
      </div>

      {/* 앱 레이아웃 */}
      <div style={{
        position: 'relative',
        zIndex: 1,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '40px 20px 80px',
      }}>
        {/* 헤더 */}
        <header className="animate-fade-down" style={{ textAlign: 'center', marginBottom: 50 }}>
          <span
            className="animate-pulse-gold"
            style={{ fontSize: '2.8rem', display: 'block', marginBottom: 10 }}
          >
            ☯
          </span>
          <h1 style={{
            fontFamily: "'Noto Serif KR', serif",
            fontSize: 'clamp(1.6rem, 4vw, 2.4rem)',
            fontWeight: 700,
            color: 'var(--gold-light)',
            letterSpacing: '0.15em',
            lineHeight: 1.3,
          }}>
            사주팔자
          </h1>
          <p style={{ marginTop: 10, fontSize: '0.8rem', color: 'var(--muted)', letterSpacing: '0.2em' }}>
            天 命 을  읽 다
          </p>
        </header>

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
          <ResultStep
            result={result}
            user={userData}
            onRestart={() => { setResult(null); setStep('input') }}
          />
        )}
      </div>
    </>
  )
}
