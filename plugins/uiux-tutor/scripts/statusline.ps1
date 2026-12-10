# uiux-tutor 상태 줄 — 예전 방식(Windows PowerShell). 보통은 플러그인이 직접 띄운다(hooks/status.tsx).
# Claude Code가 stdin으로 넘기는 JSON + 현재 폴더의 .tutor/progress.json 으로 한 줄을 만든다.
$ErrorActionPreference = 'SilentlyContinue'
[Console]::OutputEncoding = [Text.Encoding]::UTF8
# Claude Code는 UTF-8로 넘겨준다. 한국어 Windows의 기본(CP949)으로 읽으면 한글 폴더 이름이 깨지면서
# JSON 따옴표까지 먹혀 읽기가 통째로 실패한다(상태 줄이 빈 줄이 됨). 그래서 UTF-8로 읽는다.
[Console]::InputEncoding = [Text.Encoding]::UTF8
$d = [Console]::In.ReadToEnd() | ConvertFrom-Json
if (-not $d) { Write-Output '📚 uiux-tutor'; exit 0 }
$dir = $d.workspace.current_dir
if (-not $dir) { $dir = $d.cwd }
$parts = @()
$p = Join-Path $dir '.tutor\progress.json'
if ($dir -and (Test-Path $p)) {
  $g = Get-Content $p -Raw -Encoding UTF8 | ConvertFrom-Json
  if ($g.version -ne 3) { $parts += '📚 uiux-tutor' }
  else {
    $name = if ($g.title) { $g.title } else { '시작하는 중' }
    $parts += "📚 $name"
    $ch = @($g.chapters | Where-Object { $null -ne $_ })
    if ($ch.Count -gt 0) {
      if (@($ch | Where-Object { $_.status -ne 'done' -and $_.status -ne 'skipped' }).Count -eq 0) { $parts += ('{0}/{0}장 끝' -f $ch.Count) }
      else {
        $i = if ($null -ne $g.current) { [int]$g.current } else { 0 }
        $i = [math]::Min([math]::Max($i, 0), $ch.Count - 1)
        $parts += ('{0}/{1}장 {2}' -f ($i + 1), $ch.Count, $ch[$i].name).Trim()
      }
      if ($g.features.total -gt 0) { $parts += ('기능 {0}/{1}' -f [int]$g.features.done, $g.features.total) }
    }
    $parts += ('배운 것 {0}개' -f @($g.learned | Where-Object { $null -ne $_ }).Count)
  }
}
$c = $d.context_window.used_percentage
if ($null -ne $c) { $parts += ('대화 {0}%' -f [math]::Round([double]$c)) }
$f = $d.rate_limits.five_hour.used_percentage
if ($null -ne $f) { $parts += ('5시간 {0}%' -f [math]::Round([double]$f)) }
$w = $d.rate_limits.seven_day.used_percentage
if ($null -ne $w) { $parts += ('주간 {0}%' -f [math]::Round([double]$w)) }
Write-Output ($parts -join ' · ')
