// uiux-tutor 상태 줄 (mod 방식)
// 설정 파일을 고치지 않고, 플러그인이 직접 화면 아래(입력창 밑)에 한 줄을 띄운다.
// 학습 폴더의 .tutor/progress.json 과 Claude Code가 알려 주는 사용량으로 만든다.
// 플러그인을 업데이트하면 이 파일도 같이 바뀐다(따로 복사해 둘 것이 없다).
// 진도 파일 모양은 skills/tutor/progress-schema.md (v2). 1.x 파일은 튜터가 처음 읽을 때 v2로 옮기지만,
// 옮기기 전에 띄울 수도 있어서 1.x 모양도 그대로 읽는다.
import type { EngineInterface, Register, SessionRateLimit } from 'claude-code'

type Area = { status?: string }
type Project = {
  kind?: string
  scale?: string
  domain?: string
  stage?: string
  step?: string
  flows?: { built?: boolean }[]
  dod?: { done?: number; total?: number }
  reference?: { map?: Area[] }
  done_at?: string | null
}
type ProgressV2 = { version: 2; current?: number; projects?: Project[] }

type Mission = { status?: string; optional?: boolean }
type ProductV1 = {
  kind?: string
  scale?: string
  step?: string
  flows?: { built?: boolean }[]
  dod?: { done?: number; total?: number }
}
type ProgressV1 = {
  version?: number
  part?: number
  units?: { missions?: Mission[] }[]
  site?: { map?: Area[]; flows?: Area[] }
  product?: ProductV1
}

const PROGRESS = '.tutor/progress.json'

const DOMAIN: Record<string, string> = {
  commerce: '이커머스',
  marketplace: '마켓플레이스',
  booking: '예약',
  content: '콘텐츠',
  'b2b-saas': 'B2B SaaS',
  fintech: '핀테크',
  'realtime-ops': '실시간 관제',
}

function count<T>(list: T[] | undefined, ok: (x: T) => boolean, label: string): string[] {
  const all = list ?? []
  return all.length > 0 ? [`${label} ${all.filter(ok).length}/${all.length}`] : []
}

// v2: 규모(종류 · 도메인) · 단계 · step · 완료 기준 · 흐름 구현 · (클론) 구역 완성
function projectParts(p: Project): string[] {
  const scale = p.scale === 'large' ? '큰' : '작은'
  const tags = [p.kind === 'clone' ? '클론' : p.kind === 'own' ? '내 주제' : '', p.domain ? (DOMAIN[p.domain] ?? p.domain) : '']
    .filter(Boolean)
    .join(' · ')
  const parts = [`📚 ${scale} 프로젝트${tags ? `(${tags})` : ''}`]
  if (p.stage) parts.push(p.stage)
  if (p.step) parts.push(p.step)
  if (typeof p.dod?.total === 'number' && p.dod.total > 0) parts.push(`완료 기준 ${p.dod.done ?? 0}/${p.dod.total}`)
  parts.push(...count(p.flows, f => f.built === true, '흐름 구현'))
  parts.push(...count(p.reference?.map, a => a.status === '완성', '구역 완성'))
  return parts
}

function v2Parts(g: ProgressV2): string[] {
  const list = g.projects ?? []
  const p = list[g.current ?? list.length - 1]
  return p ? projectParts(p) : ['📚 시작 인터뷰 중']
}

// 1.x 모양(옮기기 전): 2부면 프로젝트 줄, 아니면 진행률·구역·흐름
function v1Parts(g: ProgressV1): string[] {
  if (g.part === 2 && g.product) {
    const p = g.product
    const scale = p.scale === 'large' ? '큰' : '작은'
    const kind = p.kind === 'clone' ? '클론' : p.kind === 'own' ? '내 주제' : ''
    const parts = [`📚 2부 ${scale} 프로젝트${kind ? `(${kind})` : ''}`]
    if (p.step) parts.push(p.step)
    if (typeof p.dod?.total === 'number' && p.dod.total > 0) parts.push(`완료 기준 ${p.dod.done ?? 0}/${p.dod.total}`)
    parts.push(...count(p.flows, f => f.built === true, '흐름 구현'))
    return parts
  }
  const parts: string[] = []
  const all = (g.units ?? []).flatMap(u => u.missions ?? []).filter(m => m.optional !== true)
  if (all.length > 0) {
    const done = all.filter(m => m.status === 'done').length
    parts.push(`📚 진행률 ${Math.round((done * 100) / all.length)}% (${done}/${all.length})`)
  }
  parts.push(...count(g.site?.map, a => a.status === '완성', '구역 완성'))
  parts.push(...count(g.site?.flows, f => f.status === '완성', '흐름 완성'))
  return parts
}

// 진도 파일에서 앞부분을 만든다. 없거나 깨졌으면 빈 목록.
async function progressParts($: EngineInterface): Promise<string[]> {
  let g: ProgressV2 | ProgressV1
  try {
    g = JSON.parse(await $.fs.read(PROGRESS)) as ProgressV2 | ProgressV1
  } catch {
    return []
  }
  return g.version === 2 ? v2Parts(g as ProgressV2) : v1Parts(g as ProgressV1)
}

function limit(list: SessionRateLimit[], kind: string): number | undefined {
  return list.find(r => r.kind === kind)?.percentUsed
}

async function refresh($: EngineInterface): Promise<void> {
  const parts = await progressParts($)
  // 진도 파일이 없는 폴더(튜터를 안 쓰는 곳)에서는 아무것도 띄우지 않는다.
  if (parts.length === 0) {
    $.ui.status(undefined)
    return
  }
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

  // 사용량이 바뀔 때(답이 끝난 뒤, 사용 한도가 1% 움직일 때)
  on('session.measure', async ($, e, next) => {
    const result = await next(e)
    await refresh($)
    return result
  })
}
