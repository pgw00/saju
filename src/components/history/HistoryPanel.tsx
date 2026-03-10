import type { HistoryItem } from '../../hooks/useHistory'

interface Props {
  history: HistoryItem[]
  bookmarked: HistoryItem[]
  onToggleBookmark: (id: string, current: boolean) => void
  onDelete: (id: string) => void
  onView: (item: HistoryItem) => void
  onClose: () => void
  tab: 'all' | 'bookmarked'
  onTabChange: (tab: 'all' | 'bookmarked') => void
}

export default function HistoryPanel({
  history, bookmarked, onToggleBookmark, onDelete, onView, onClose, tab, onTabChange
}: Props) {
  const items = tab === 'all' ? history : bookmarked

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(0,0,0,0.75)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      backdropFilter: 'blur(8px)',
    }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div style={{
        background: '#0d0d1f',
        border: '1px solid var(--border)',
        borderRadius: 16,
        width: '100%', maxWidth: 560,
        maxHeight: '80vh',
        display: 'flex', flexDirection: 'column',
        boxShadow: '0 0 60px rgba(0,0,0,0.8)',
        animation: 'fadeUp 0.3s ease both',
      }}>
        {/* 헤더 */}
        <div style={{ padding: '24px 28px 0', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <span style={{ fontFamily: "'Noto Serif KR', serif", fontSize: '1.1rem', color: 'var(--gold-light)', letterSpacing: '0.1em' }}>
              📜 사주 기록
            </span>
            <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--muted)', fontSize: '1.2rem', cursor: 'pointer' }}>✕</button>
          </div>
          {/* 탭 */}
          <div style={{ display: 'flex', gap: 0 }}>
            {(['all', 'bookmarked'] as const).map(t => (
              <button key={t} onClick={() => onTabChange(t)}
                style={{
                  padding: '8px 20px', background: 'transparent', border: 'none',
                  borderBottom: tab === t ? '2px solid var(--gold)' : '2px solid transparent',
                  color: tab === t ? 'var(--gold-light)' : 'var(--muted)',
                  fontSize: '0.85rem', letterSpacing: '0.1em', cursor: 'pointer',
                }}>
                {t === 'all' ? `전체 (${history.length})` : `⭐ 즐겨찾기 (${bookmarked.length})`}
              </button>
            ))}
          </div>
        </div>

        {/* 목록 */}
        <div style={{ overflowY: 'auto', flex: 1, padding: '16px 20px' }}>
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--muted)', padding: '40px 0', fontSize: '0.9rem' }}>
              {tab === 'all' ? '아직 사주 기록이 없어요' : '즐겨찾기한 사주가 없어요'}
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid var(--border)',
                borderRadius: 10,
                padding: '16px 18px',
                marginBottom: 10,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 12,
              }}>
                <div style={{ flex: 1, cursor: 'pointer' }} onClick={() => onView(item)}>
                  <div style={{ fontFamily: "'Noto Serif KR', serif", fontSize: '0.95rem', color: 'var(--gold-light)', marginBottom: 4 }}>
                    {item.name} · {item.gender}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                    {item.birth_year} {item.birth_month} {item.birth_day} · {item.birth_hour}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'rgba(201,168,76,0.4)', marginTop: 4 }}>
                    {new Date(item.created_at).toLocaleDateString('ko-KR')}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                  <button onClick={() => onToggleBookmark(item.id, item.is_bookmarked)}
                    title={item.is_bookmarked ? '즐겨찾기 해제' : '즐겨찾기'}
                    style={{
                      background: 'transparent', border: '1px solid var(--border)',
                      borderRadius: 6, padding: '6px 10px', cursor: 'pointer',
                      fontSize: '1rem', color: item.is_bookmarked ? 'var(--gold)' : 'var(--muted)',
                    }}>
                    {item.is_bookmarked ? '⭐' : '☆'}
                  </button>
                  <button onClick={() => onDelete(item.id)}
                    title="삭제"
                    style={{
                      background: 'transparent', border: '1px solid rgba(200,60,60,0.3)',
                      borderRadius: 6, padding: '6px 10px', cursor: 'pointer',
                      fontSize: '0.85rem', color: '#e08080',
                    }}>
                    🗑
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
