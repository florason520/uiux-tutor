// uiux-tutor 상태 줄 (mod 방식)
// 설정 파일을 고치지 않고, 플러그인이 직접 화면 아래(입력창 밑)에 한 줄을 띄운다.
// 학습 폴더의 .tutor/progress.json 과 Claude Code가 알려 주는 사용량으로 만든다.
// 진도 파일 모양은 skills/tutor/progress-schema.md (v3). 예전(v2 이하) 파일은 튜터가 처음 읽을 때 옮긴다.
import type { EngineInterface, Register, SessionRateLimit } from 'claude-code'

type Chapter = { name?: string; status?: string }
type Progress = {
  version?: number
  title?: string
  chapters?: Chapter[]
  current?: number
  features?: { done?: number; total?: number }
  learned?: string[]
}

const PROGRESS = '.tutor/progress.json'

// 이름 · 장 · 기능 · 배운 것. 예전 파일은 튜터가 옮기기 전이라 이름만 띄운다.
export function progressLine(g: Progress): string {
  if (g.version !== 3) return '📚 uiux-tutor'
  const parts = [`📚 ${g.title ?? '시작하는 중'}`]
  const ch = g.chapters ?? []
  if (ch.length > 0) {
    if (ch.every(c => c.status === 'done' || c.status === 'skipped')) {
      parts.push(`${ch.length}/${ch.length}장 끝`)
    } else {
      const i = Math.min(Math.max(g.current ?? 0, 0), ch.length - 1)
      parts.push(`${i + 1}/${ch.length}장 ${ch[i]?.name ?? ''}`.trim())
    }
    const total = g.features?.total ?? 0
    if (total > 0) parts.push(`기능 ${g.features?.done ?? 0}/${total}`)
  }
  parts.push(`배운 것 ${(g.learned ?? []).length}개`)
  return parts.join(' · ')
}

async function progressPart($: EngineInterface): Promise<string | undefined> {
  try {
    return progressLine(JSON.parse(await $.fs.read(PROGRESS)) as Progress)
  } catch {
    return undefined
  }
}

function limit(list: SessionRateLimit[], kind: string): number | undefined {
  return list.find(r => r.kind === kind)?.percentUsed
}

async function refresh($: EngineInterface): Promise<void> {
  const head = await progressPart($)
  // 진도 파일이 없는 폴더(튜터를 안 쓰는 곳)에서는 아무것도 띄우지 않는다.
  if (head === undefined) {
    $.ui.status(undefined)
    return
  }
  const parts = [head]
  try {
    const { context, rateLimits } = await $.session.usage()
    if (context.percent !== undefined) parts.push(`대화 ${Math.round(context.percent)}%`)
    const five = limit(rateLimits, 'five_hour')
    if (five !== undefined) parts.push(`5시간 ${Math.round(five)}%`)
    const week = limit(rateLimits, 'seven_day')
    if (week !== undefined) parts.push(`주간 ${Math.round(week)}%`)
  } catch {
    // 사용량을 못 읽어도 진행 줄은 보여 준다.
  }
  $.ui.status(parts.join(' · '))
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const result = await next(e)
    await refresh($)
    return result
  })

  // 한 번의 답이 끝날 때(튜터가 진도 파일을 고쳤을 수 있음)
  on('turn.complete', async ($, e, next) => {
    const result = await next(e)
    await refresh($)
    return result
  })

  // 사용량이 바뀔 때
  on('session.measure', async ($, e, next) => {
    const result = await next(e)
    await refresh($)
    return result
  })
}
