import { useState, useEffect, useRef } from 'react'
import { supabase } from '../lib/supabase'

export interface Stats {
  totalVisitors: number
  todayVisitors: number
  totalReadings: number
}

export function useStats(userId: string | undefined) {
  const [stats, setStats] = useState<Stats>({ totalVisitors: 0, todayVisitors: 0, totalReadings: 0 })
  const recorded = useRef(false)  // ← 중복 방지

  async function fetchStats() {
    const today = new Date().toISOString().split('T')[0]
    const [total, todayData, readings] = await Promise.all([
      supabase.from('visitor_stats').select('id', { count: 'exact', head: true }),
      supabase.from('visitor_stats').select('id', { count: 'exact', head: true }).gte('visited_at', today),
      supabase.from('saju_history').select('id', { count: 'exact', head: true }),
    ])
    setStats({
      totalVisitors: total.count ?? 0,
      todayVisitors: todayData.count ?? 0,
      totalReadings: readings.count ?? 0,
    })
  }

  useEffect(() => {
    if (recorded.current) return  // ← 이미 기록했으면 스킵
    recorded.current = true

    async function recordVisit() {
      const { error } = await supabase
        .from('visitor_stats')
        .insert({ user_id: userId ?? null })
      if (error) console.error('방문자 기록 실패:', error)
      else fetchStats()
    }

    recordVisit()
  }, [])  // ← 빈 배열로 최초 1회만 실행

  useEffect(() => { fetchStats() }, [])

  return { stats, fetchStats }
}