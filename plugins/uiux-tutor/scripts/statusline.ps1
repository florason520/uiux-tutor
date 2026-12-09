# uiux-tutor 상태 줄 — 예전 방식(Windows PowerShell). 보통은 플러그인이 직접 띄운다(hooks/status.ts).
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
function Add-Count($list, $ok, $label) {
  $all = @($list | Where-Object { $null -ne $_ })
  if ($all.Count -gt 0) { $script:parts += ('{0} {1}/{2}' -f $label, @($all | Where-Object $ok).Count, $all.Count) }
}
$p = Join-Path $dir '.tutor\progress.json'
if ($dir -and (Test-Path $p)) {
  $g = Get-Content $p -Raw -Encoding UTF8 | ConvertFrom-Json
  if ($g.version -eq 2) {
    $ps = @($g.projects | Where-Object { $null -ne $_ })
    $i = if ($null -ne $g.current) { [int]$g.current } else { $ps.Count - 1 }
    if ($ps.Count -eq 0 -or $i -lt 0 -or $i -ge $ps.Count) { $parts += '📚 시작 인터뷰 중' }
    else {
      $pr = $ps[$i]
      $names = @{ 'commerce' = '이커머스'; 'marketplace' = '마켓플레이스'; 'booking' = '예약'; 'content' = '콘텐츠'; 'b2b-saas' = 'B2B SaaS'; 'fintech' = '핀테크'; 'realtime-ops' = '실시간 관제' }
      $tags = @()
      if ($pr.kind -eq 'clone') { $tags += '클론' } elseif ($pr.kind -eq 'own') { $tags += '내 주제' }
      if ($pr.domain) { if ($names.ContainsKey($pr.domain)) { $tags += $names[$pr.domain] } else { $tags += $pr.domain } }
      $scale = if ($pr.scale -eq 'large') { '큰' } else { '작은' }
      $head = "📚 $scale 프로젝트"
      if ($tags.Count -gt 0) { $head += '(' + ($tags -join ' · ') + ')' }
      $parts += $head
      if ($pr.stage) { $parts += $pr.stage }
      if ($pr.step) { $parts += $pr.step }
      if ($pr.dod.total -gt 0) { $parts += ('완료 기준 {0}/{1}' -f [int]$pr.dod.done, $pr.dod.total) }
      Add-Count $pr.flows { $_.built -eq $true } '흐름 구현'
      Add-Count $pr.reference.map { $_.status -eq '완성' } '구역 완성'
    }
  } else {
    $all = @($g.units | ForEach-Object { $_.missions } | Where-Object { $_.optional -ne $true })
    $tot = $all.Count
    $done = @($all | Where-Object { $_.status -eq 'done' }).Count
    if ($tot -gt 0) { $parts += ('📚 진행률 {0}% ({1}/{2})' -f [math]::Round($done * 100 / $tot), $done, $tot) }
    Add-Count $g.site.map { $_.status -eq '완성' } '구역 완성'
    Add-Count $g.site.flows { $_.status -eq '완성' } '흐름 완성'
  }
}
$c = $d.context_window.used_percentage
if ($null -ne $c) { $parts += ('대화 {0}%' -f [math]::Round([double]$c)) }
$f = $d.rate_limits.five_hour.used_percentage
if ($null -ne $f) { $parts += ('5시간 {0}%' -f [math]::Round([double]$f)) }
$w = $d.rate_limits.seven_day.used_percentage
if ($null -ne $w) { $parts += ('주간 {0}%' -f [math]::Round([double]$w)) }
Write-Output ($parts -join ' · ')
