import { expect, test } from 'claude-code/testing'

const V3 = {
  version: 3,
  title: '대한민국 구석구석 클론',
  chapters: [
    { name: '준비', status: 'done' },
    { name: '기획', status: 'done' },
    { name: '디자인 시스템', status: 'done' },
    { name: '머리글·푸터', status: 'doing' },
    { name: '배포', status: 'todo' },
  ],
  current: 3,
  features: { done: 1, total: 18 },
  learned: ['터미널', 'npm', 'JSX', '컴포넌트', 'flex'],
}

const USAGE = {
  startedAt: 0,
  context: { window: 200000, percent: 42 },
  rateLimits: [
    { kind: 'five_hour', percentUsed: 23 },
    { kind: 'seven_day', percentUsed: 61.4 },
  ],
}

async function run($: any, on: any, file: unknown, usage: unknown = USAGE): Promise<string | undefined> {
  const seen: (string | undefined)[] = []
  on('fs.read', () => {
    if (file === undefined) throw new Error('ENOENT')
    return { value: JSON.stringify(file) }
  })
  on('session.usage', () => {
    if (usage === null) throw new Error('no usage')
    return { value: usage }
  })
  on('ui.status', (_: unknown, e: { text?: string }) => {
    seen.push(e.text)
    return { value: undefined }
  })
  on('session.start', (_: unknown, e: { cwd: string }) => ({ cwd: e.cwd }))
  await $.session.start({ cwd: 'C:/study', surface: 'terminal', isInteractive: true })
  return seen.at(-1)
}

test('이름·지금 장·기능·배운 것과 사용량을 한 줄로 띄운다', async ($, on) => {
  expect(await run($, on, V3)).toBe('📚 대한민국 구석구석 클론 · 4/5장 머리글·푸터 · 기능 1/18 · 배운 것 5개 · 대화 42% · 5시간 23% · 주간 61%')
})

test('사용량을 못 읽어도 진행 줄은 보인다', async ($, on) => {
  expect(await run($, on, V3, null)).toBe('📚 대한민국 구석구석 클론 · 4/5장 머리글·푸터 · 기능 1/18 · 배운 것 5개')
})

test('모든 장을 끝내거나 건너뛰면 끝이라고 보인다', async ($, on) => {
  const done = { ...V3, chapters: V3.chapters.map((c, i) => ({ ...c, status: i === 4 ? 'skipped' : 'done' })) }
  expect(await run($, on, done, null)).toBe('📚 대한민국 구석구석 클론 · 5/5장 끝 · 기능 1/18 · 배운 것 5개')
})

test('목차를 정하기 전에는 이름과 배운 것만', async ($, on) => {
  expect(await run($, on, { version: 3, title: '당근 클론' }, null)).toBe('📚 당근 클론 · 배운 것 0개')
})

test('예전(v2 이하) 파일은 튜터가 옮기기 전까지 이름만 보인다', async ($, on) => {
  expect(await run($, on, { version: 2, projects: [] }, null)).toBe('📚 uiux-tutor')
})

test('진도 파일이 없는 폴더에서는 아무것도 띄우지 않는다', async ($, on) => {
  expect(await run($, on, undefined)).toBe(undefined)
})
