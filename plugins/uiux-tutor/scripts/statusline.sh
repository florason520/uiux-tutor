#!/bin/sh
# uiux-tutor 상태 줄 — 예전 방식(macOS·Linux, jq 필요). 보통은 플러그인이 직접 띄운다(hooks/status.ts).
input=$(cat)
dir=$(printf '%s' "$input" | jq -r '.workspace.current_dir // .cwd // empty')
out=""
p="$dir/.tutor/progress.json"
if [ -n "$dir" ] && [ -f "$p" ]; then
  out=$(jq -r '
    def cnt(l; ok; label): (l // []) as $a | if ($a|length)>0 then ["\(label) \([$a[]|select(ok)]|length)/\($a|length)"] else [] end;
    if .version == 2 then
      ((.projects // []) as $ps | $ps[(.current // (($ps|length)-1))]) as $p
      | if $p == null then "📚 시작 인터뷰 중" else
        ({"commerce":"이커머스","marketplace":"마켓플레이스","booking":"예약","content":"콘텐츠","b2b-saas":"B2B SaaS","fintech":"핀테크","realtime-ops":"실시간 관제"}) as $dn
        | ([(if $p.kind=="clone" then "클론" elif $p.kind=="own" then "내 주제" else empty end), ($p.domain // empty | ($dn[.] // .))] | join(" · ")) as $tags
        | (["📚 \(if $p.scale=="large" then "큰" else "작은" end) 프로젝트\(if $tags=="" then "" else "(\($tags))" end)"]
          + [$p.stage // empty] + [$p.step // empty]
          + (if ($p.dod.total // 0) > 0 then ["완료 기준 \($p.dod.done // 0)/\($p.dod.total)"] else [] end)
          + cnt($p.flows; .built == true; "흐름 구현")
          + cnt($p.reference.map; .status == "완성"; "구역 완성")) | join(" · ")
      end
    else
      ([.units[]?.missions[]? | select(.optional != true)] as $m | ($m|length) as $t | ([$m[]|select(.status=="done")]|length) as $d
       | (if $t>0 then ["📚 진행률 \(($d*100/$t)|round)% (\($d)/\($t))"] else [] end)
         + cnt(.site.map; .status=="완성"; "구역 완성") + cnt(.site.flows; .status=="완성"; "흐름 완성")) | join(" · ")
    end' "$p")
fi
add() { [ -n "$1" ] && { [ -n "$out" ] && out="$out · $1" || out="$1"; }; }
add "$(printf '%s' "$input" | jq -r '.context_window.used_percentage // empty | "대화 \(round)%"')"
add "$(printf '%s' "$input" | jq -r '.rate_limits.five_hour.used_percentage // empty | "5시간 \(round)%"')"
add "$(printf '%s' "$input" | jq -r '.rate_limits.seven_day.used_percentage // empty | "주간 \(round)%"')"
printf '%s\n' "$out"
