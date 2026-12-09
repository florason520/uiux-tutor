import { expect, test } from 'claude-code/testing'

const V2 = {
  version: 2,
  current: 0,
  projects: [
    {
      kind: 'clone',
      scale: 'small',
      domain: 'marketplace',
      stage: '3 구현',
      step: 'impl-auth',
      flows: [{ built: true }, { built: false }],
      dod: { done: 6, total: 17 },
      reference: { map: [{ status: '완성' }, { status: '덜 됨' }, { status: '안 함' }] },
    },
  ],
}

const V1 = {
  units: [{ missions: [{ status: 'done' }, { status: 'todo' }, { status: 'todo', optional: true }] }],
  site: { map: [{ status: '완성' }, { status: '덜 됨' }], flows: [{ status: '안 함' }] },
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

test('v2: 프로젝트·도메인·단계·step·완료 기준·흐름·구역과 사용량을 한 줄로 띄운다', async ($, on) => {
  expect(await run($, on, V2)).toBe(
    '📚 작은 프로젝트(클론 · 마켓플레이스) · 3 구현 · impl-auth · 완료 기준 6/17 · 흐름 구현 1/2 · 구역 완성 1/3 · 대화 42% · 5시간 23% · 주간 61%',
  )
})

test('v2: 프로젝트가 아직 없으면 시작 인터뷰 중', async ($, on) => {
  expect(await run($, on, { version: 2, projects: [] }, null)).toBe('📚 시작 인터뷰 중')
})

test('진도 파일이 없는 폴더에서는 아무것도 띄우지 않는다', async ($, on) => {
  expect(await run($, on, undefined)).toBe(undefined)
})

test('사용량을 못 읽어도 진행 줄은 보인다', async ($, on) => {
  expect(await run($, on, V2, null)).toBe(
    '📚 작은 프로젝트(클론 · 마켓플레이스) · 3 구현 · impl-auth · 완료 기준 6/17 · 흐름 구현 1/2 · 구역 완성 1/3',
  )
})

test('1.x 파일(옮기기 전)도 읽는다: 1부 진행률·구역·흐름', async ($, on) => {
  expect(await run($, on, V1, null)).toBe('📚 진행률 50% (1/2) · 구역 완성 1/2 · 흐름 완성 0/1')
})

test('1.x 파일(옮기기 전)도 읽는다: 2부 프로젝트', async ($, on) => {
  const part2 = {
    ...V1,
    part: 2,
    product: { kind: 'clone', scale: 'small', step: 'impl-auth', flows: [{ built: true }, { built: false }], dod: { done: 6, total: 17 } },
  }
  expect(await run($, on, part2, null)).toBe('📚 2부 작은 프로젝트(클론) · impl-auth · 완료 기준 6/17 · 흐름 구현 1/2')
})
