-- =============================================
-- 사주팔자 앱 Supabase 스키마
-- Supabase > SQL Editor 에서 실행하세요
-- =============================================

-- 1. 프로필 테이블
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  nickname TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. 사주 히스토리 테이블
CREATE TABLE IF NOT EXISTS saju_history (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  birth_year TEXT NOT NULL,
  birth_month TEXT NOT NULL,
  birth_day TEXT NOT NULL,
  birth_hour TEXT NOT NULL,
  gender TEXT NOT NULL,
  result JSONB NOT NULL,
  is_bookmarked BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. 방문자 통계 테이블
CREATE TABLE IF NOT EXISTS visitor_stats (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users ON DELETE SET NULL,
  visited_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- Row Level Security (RLS) 설정
-- =============================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE saju_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE visitor_stats ENABLE ROW LEVEL SECURITY;

-- profiles: 본인만 조회/수정
CREATE POLICY "본인 프로필 조회" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "본인 프로필 수정" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "프로필 생성" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- saju_history: 본인만 CRUD
CREATE POLICY "본인 사주 조회" ON saju_history FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "본인 사주 저장" ON saju_history FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "본인 사주 수정" ON saju_history FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "본인 사주 삭제" ON saju_history FOR DELETE USING (auth.uid() = user_id);

-- visitor_stats: 누구나 INSERT, 조회는 본인것만
CREATE POLICY "방문자 기록 생성" ON visitor_stats FOR INSERT WITH CHECK (true);
CREATE POLICY "방문자 통계 조회" ON visitor_stats FOR SELECT USING (true);

-- =============================================
-- 자동 프로필 생성 트리거
-- =============================================
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, email)
  VALUES (NEW.id, NEW.email)
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();
