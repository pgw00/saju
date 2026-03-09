export type Step = 'apikey' | 'input' | 'loading' | 'result'

export interface UserData {
  name: string
  year: string
  month: string
  day: string
  hour: string
  gender: string
}

export interface FortuneItem {
  점수: number
  설명: string
}

export interface SajuResult {
  사주기둥: string
  총운: FortuneItem
  재산운: FortuneItem
  연애운: FortuneItem
  사업운: FortuneItem
  건강운: FortuneItem
  직업운: FortuneItem
  이달의조언: string
}

export interface FortuneMeta {
  key: keyof Omit<SajuResult, '사주기둥' | '이달의조언'>
  icon: string
  color: string
  border: string
  label: string
}
