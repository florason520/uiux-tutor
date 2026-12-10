// 상태 줄이 $.state 에 두는 값: 상태 줄 조각들(진도 파일이 없으면 null)
export type StatusParts = string[]

declare module 'claude-code' {
  interface PluginState {
    'uiux-tutor': { line: StatusParts | null }
  }
}
