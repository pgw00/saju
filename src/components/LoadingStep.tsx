export default function LoadingStep() {
  return (
    <div className="animate-fade-up" style={{ textAlign: 'center', padding: '60px 20px' }}>
      {/* 스피너 */}
      <div style={{ position: 'relative', width: 120, height: 120, margin: '0 auto 36px' }}>
        {/* 외부 링 */}
        <div style={{
          position: 'absolute', inset: 0, borderRadius: '50%',
          border: '2px solid transparent', borderTopColor: 'var(--gold)',
          animation: 'spin 1.2s linear infinite',
        }} />
        {/* 중간 링 */}
        <div style={{
          position: 'absolute', inset: 12, borderRadius: '50%',
          border: '2px solid transparent', borderRightColor: 'rgba(201,168,76,0.5)',
          animation: 'spin 1.8s linear infinite reverse',
        }} />
        {/* 내부 링 */}
        <div style={{
          position: 'absolute', inset: 24, borderRadius: '50%',
          border: '2px solid transparent', borderTopColor: 'rgba(201,168,76,0.3)',
          animation: 'spin 2.4s linear infinite',
        }} />
        {/* 중심 */}
        <div style={{
          position: 'absolute', inset: 36,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '2rem',
          animation: 'pulse-scale 2s ease-in-out infinite',
        }}>
          ☯
        </div>
      </div>

      <p style={{
        fontFamily: "'Noto Serif KR', serif",
        fontSize: '1.1rem',
        color: 'var(--gold-light)',
        letterSpacing: '0.15em',
        marginBottom: 16,
      }}>
        천명을 분석하는 중
      </p>

      {/* 점 애니메이션 */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 6 }}>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            style={{
              display: 'inline-block',
              width: 6, height: 6,
              background: 'var(--gold)',
              borderRadius: '50%',
              animation: `bounce-dot 1.4s ease-in-out infinite`,
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>

      <p style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: 20, letterSpacing: '0.1em' }}>
        사주 전문가 AI가 팔자를 해석하고 있습니다
      </p>
    </div>
  )
}
