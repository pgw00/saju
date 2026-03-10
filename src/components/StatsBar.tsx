import type { Stats } from '../hooks/useStats'

interface Props {
  stats: Stats
}

export default function StatsBar({ stats }: Props) {
  return (
    <div style={{
      display: 'flex', gap: 24, justifyContent: 'center',
      marginBottom: 32, flexWrap: 'wrap',
    }}>
      {[
        { label: '총 방문자', value: stats.totalVisitors.toLocaleString(), icon: '👥' },
        { label: '오늘 방문자', value: stats.todayVisitors.toLocaleString(), icon: '📅' },
        { label: '총 사주 분석', value: stats.totalReadings.toLocaleString(), icon: '☯' },
      ].map(s => (
        <div key={s.label} style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid var(--border)',
          borderRadius: 10, padding: '10px 20px',
          textAlign: 'center', minWidth: 100,
        }}>
          <div style={{ fontSize: '1.2rem', marginBottom: 4 }}>{s.icon}</div>
          <div style={{ fontFamily: "'Noto Serif KR', serif", fontSize: '1.1rem', color: 'var(--gold-light)' }}>
            {s.value}
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--muted)', letterSpacing: '0.1em' }}>
            {s.label}
          </div>
        </div>
      ))}
    </div>
  )
}
