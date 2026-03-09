import { useState } from 'react'
import type { UserData } from '../types'

const HOURS = [
  '모름',
  '자시(子時, 23~01시)', '축시(丑時, 01~03시)', '인시(寅時, 03~05시)',
  '묘시(卯時, 05~07시)', '진시(辰時, 07~09시)', '사시(巳時, 09~11시)',
  '오시(午時, 11~13시)', '미시(未時, 13~15시)', '신시(申時, 15~17시)',
  '유시(酉時, 17~19시)', '술시(戌時, 19~21시)', '해시(亥時, 21~23시)',
]

const currentYear = new Date().getFullYear()
const YEARS = Array.from({ length: currentYear - 1899 }, (_, i) => currentYear - i)
const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1)
const DAYS = Array.from({ length: 31 }, (_, i) => i + 1)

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
}

interface Props {
  onSubmit: (data: UserData) => void
  onBack: () => void
  loading: boolean
  externalError?: string
}

export default function InputStep({ onSubmit, onBack, loading, externalError }: Props) {
  const [name, setName] = useState('')
  const [year, setYear] = useState(String(currentYear - 30))
  const [month, setMonth] = useState('1')
  const [day, setDay] = useState('1')
  const [hour, setHour] = useState('모름')
  const [gender, setGender] = useState('남성')
  const [error, setError] = useState('')

  function handleSubmit() {
    if (!year || !month || !day) {
      setError('생년월일을 올바르게 입력해주세요.')
      return
    }
    setError('')
    onSubmit({
      name: name.trim() || '내담자',
      year: `${year}년`,
      month: `${month}월`,
      day: `${day}일`,
      hour,
      gender,
    })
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
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28 }}>
        <span style={{ fontFamily: "'Noto Serif KR', serif", fontSize: '1.15rem', color: 'var(--gold)', letterSpacing: '0.12em' }}>
          📅 사주 정보 입력
        </span>
        <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, var(--border), transparent)' }} />
      </div>

      {/* 이름 */}
      <Field label="이름 (선택)">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="홍길동"
          style={inputStyle}
        />
      </Field>

      {/* 생년월일 */}
      <Field label="생년월일">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
          <select value={year} onChange={(e) => setYear(e.target.value)} style={inputStyle}>
            {YEARS.map((y) => <option key={y} value={y}>{y}년</option>)}
          </select>
          <select value={month} onChange={(e) => setMonth(e.target.value)} style={inputStyle}>
            {MONTHS.map((m) => <option key={m} value={m}>{m}월</option>)}
          </select>
          <select value={day} onChange={(e) => setDay(e.target.value)} style={inputStyle}>
            {DAYS.map((d) => <option key={d} value={d}>{d}일</option>)}
          </select>
        </div>
      </Field>

      {/* 태어난 시간 */}
      <Field label="태어난 시간">
        <select value={hour} onChange={(e) => setHour(e.target.value)} style={inputStyle}>
          {HOURS.map((h) => <option key={h} value={h}>{h}</option>)}
        </select>
      </Field>

      {/* 성별 */}
      <Field label="성별">
        <div style={{ display: 'flex', gap: 16 }}>
          {['남성', '여성'].map((g) => (
            <label
              key={g}
              className="radio-card"
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                padding: 11,
                border: `1px solid ${gender === g ? 'var(--gold)' : 'var(--border)'}`,
                borderRadius: 8,
                cursor: 'pointer',
                fontSize: '0.88rem',
                background: gender === g ? 'rgba(201,168,76,0.1)' : 'rgba(255,255,255,0.03)',
                color: gender === g ? 'var(--gold-light)' : 'var(--text)',
                transition: 'all 0.25s',
              }}
            >
              <input
                type="radio"
                name="gender"
                value={g}
                checked={gender === g}
                onChange={() => setGender(g)}
                style={{ display: 'none' }}
              />
              {g} {g === '남성' ? '♂' : '♀'}
            </label>
          ))}
        </div>
      </Field>

      {(error || externalError) && (
        <div style={{
          background: 'rgba(140,42,42,0.15)',
          border: '1px solid rgba(200,60,60,0.3)',
          borderRadius: 10,
          padding: '12px 16px',
          fontSize: '0.85rem',
          color: '#e08080',
          marginTop: 14,
        }}>
          {error || externalError}
        </div>
      )}

      <button
        onClick={handleSubmit}
        disabled={loading}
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
          cursor: loading ? 'not-allowed' : 'pointer',
          opacity: loading ? 0.5 : 1,
          boxShadow: '0 4px 20px rgba(201,168,76,0.25)',
        }}
      >
        ☯ 사주 풀이 시작
      </button>

      <div style={{ textAlign: 'center', marginTop: 16 }}>
        <button
          onClick={onBack}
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
          }}
        >
          ← 키 변경
        </button>
      </div>
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--muted)', letterSpacing: '0.15em', marginBottom: 8 }}>
        {label}
      </label>
      {children}
    </div>
  )
}
