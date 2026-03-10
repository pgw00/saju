import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import type { SajuResult, UserData } from '../types'

export interface HistoryItem {
  id: string
  name: string
  birth_year: string
  birth_month: string
  birth_day: string
  birth_hour: string
  gender: string
  result: SajuResult
  is_bookmarked: boolean
  created_at: string
}

export function useHistory(userId: string | undefined) {
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [loading, setLoading] = useState(false)

  const fetchHistory = useCallback(async () => {
    if (!userId) return
    setLoading(true)
    const { data, error } = await supabase
      .from('saju_history')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    if (!error && data) setHistory(data as HistoryItem[])
    setLoading(false)
  }, [userId])

  useEffect(() => { fetchHistory() }, [fetchHistory])

  async function saveResult(userData: UserData, result: SajuResult) {
    if (!userId) return
    const { error } = await supabase.from('saju_history').insert({
      user_id: userId,
      name: userData.name,
      birth_year: userData.year,
      birth_month: userData.month,
      birth_day: userData.day,
      birth_hour: userData.hour,
      gender: userData.gender,
      result: result as unknown as Record<string, unknown>,
      is_bookmarked: false,
    })
    if (!error) fetchHistory()
  }

  async function toggleBookmark(id: string, current: boolean) {
    await supabase
      .from('saju_history')
      .update({ is_bookmarked: !current })
      .eq('id', id)
    setHistory(prev =>
      prev.map(h => h.id === id ? { ...h, is_bookmarked: !current } : h)
    )
  }

  async function deleteHistory(id: string) {
    await supabase.from('saju_history').delete().eq('id', id)
    setHistory(prev => prev.filter(h => h.id !== id))
  }

  const bookmarked = history.filter(h => h.is_bookmarked)

  return { history, bookmarked, loading, saveResult, toggleBookmark, deleteHistory, refetch: fetchHistory }
}
