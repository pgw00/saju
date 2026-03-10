# 사주팔자 — 천명을 읽다 ☯

Gemini AI + Supabase를 활용한 한국식 사주팔자 운세 풀이 웹앱입니다.

## 기능
- 🔑 Gemini API 키로 사주 분석
- 🔐 회원가입 / 로그인 (Supabase Auth)
- 📜 사주 결과 자동 저장 (히스토리)
- ⭐ 즐겨찾기 / 북마크
- 📊 방문자 통계

## 시작하기

### 1. Supabase 설정
1. [supabase.com](https://supabase.com) 에서 프로젝트 생성 (무료)
2. `supabase-schema.sql` 파일을 **SQL Editor**에서 실행
3. Project Settings > API 에서 URL과 anon key 복사

### 2. 환경변수 설정
```bash
cp .env.example .env
```
`.env` 파일에 Supabase 정보 입력:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### 3. 실행
```bash
npm install
npm run dev
```

## 기술 스택
- React 18 + TypeScript
- Vite + Tailwind CSS
- Supabase (Auth + PostgreSQL)
- Google Gemini API
