import type { UserData, SajuResult } from '../types'

export async function callGemini(apiKey: string, user: UserData): Promise<SajuResult> {
  const currentYear = new Date().getFullYear()

  const prompt = `당신은 30년 이상 경력의 한국 사주팔자(四柱八字) 전문가입니다.
다음 사람의 사주를 깊이 있게 분석하고, 반드시 아래 JSON 형식으로만 응답하세요.
JSON 외의 텍스트, 설명, 마크다운 코드블록 등은 절대 포함하지 마세요.

※ 현재 연도는 ${currentYear}년입니다. 운세 분석은 반드시 ${currentYear}년을 기준으로 작성하세요.

[입력 정보]
- 이름: ${user.name}
- 생년: ${user.year}
- 생월: ${user.month}
- 생일: ${user.day}
- 생시: ${user.hour}
- 성별: ${user.gender}
- 분석 기준 연도: ${currentYear}년

[응답 JSON 형식]
{
  "사주기둥": "이 사람의 연주·월주·일주·시주 천간지지를 계산하고, 오행 분포와 용신을 포함하여 3~4문장으로 설명해주세요.",
  "총운": {
    "점수": 1~5 사이 정수,
    "설명": "올해 전반적인 운세를 220자 이상으로 구체적이고 상세하게 서술하세요. 주요 기회와 주의할 시기를 포함하세요."
  },
  "재산운": {
    "점수": 1~5 사이 정수,
    "설명": "재물운, 투자, 부동산, 저축, 금전 흐름에 대해 220자 이상 상세히 서술하세요. 유리한 투자 분야나 주의할 금전 패턴을 포함하세요."
  },
  "연애운": {
    "점수": 1~5 사이 정수,
    "설명": "연애, 결혼, 이성 인연, 부부관계에 대해 220자 이상 상세히 서술하세요. 인연을 만날 시기나 관계의 특성을 포함하세요."
  },
  "사업운": {
    "점수": 1~5 사이 정수,
    "설명": "사업, 창업, 직장에서의 대인관계, 파트너십에 대해 220자 이상 상세히 서술하세요. 유리한 업종이나 협업 방향도 포함하세요."
  },
  "건강운": {
    "점수": 1~5 사이 정수,
    "설명": "신체 건강, 정신 건강, 주의해야 할 질환 부위에 대해 220자 이상 상세히 서술하세요. 계절별 건강 주의사항도 포함하세요."
  },
  "직업운": {
    "점수": 1~5 사이 정수,
    "설명": "직업, 커리어, 학업, 시험운, 승진에 대해 220자 이상 상세히 서술하세요. 잘 맞는 직종이나 발전 방향을 포함하세요."
  },
  "이달의조언": "이 사람에게 가장 중요한 조언 3가지를 각각 한 문장으로 작성하세요. 각 조언은 줄바꿈으로 구분하고, 번호(1. 2. 3.)를 앞에 붙이세요."
}`

  const body = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: { temperature: 0.85, maxOutputTokens: 2048 },
  }

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }
  )

  if (!res.ok) {
    const errData = await res.json().catch(() => ({})) as { error?: { message?: string } }
    throw new Error(errData?.error?.message || `HTTP ${res.status} 오류`)
  }

  const data = await res.json() as {
    candidates?: Array<{ content: { parts: Array<{ text: string }> } }>
  }
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || ''
  const cleaned = text.replace(/```json|```/g, '').trim()

  try {
    return JSON.parse(cleaned) as SajuResult
  } catch {
    throw new Error('응답 파싱에 실패했습니다. 다시 시도해주세요.')
  }
}
