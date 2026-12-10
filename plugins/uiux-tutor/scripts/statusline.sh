#!/bin/sh
# uiux-tutor 상태 줄 — 예전 방식(macOS·Linux, jq 필요). 보통은 플러그인이 직접 띄운다(hooks/status.tsx).
input=$(cat)
dir=$(printf '%s' "$input" | jq -r '.workspace.current_dir // .cwd // empty')
out=""
p="$dir/.tutor/progress.json"
if [ -n "$dir" ] && [ -f "$p" ]; then
  out=$(jq -r '
    if .version != 3 then "📚 uiux-tutor" else
      (.chapters // []) as $c
      | (["📚 \(.title // "시작하는 중")"]
        + (if ($c|length) == 0 then []
           elif ([$c[] | select(.status != "done" and .status != "skipped")] | length) == 0 then ["\($c|length)/\($c|length)장 끝"]
           else ([[(.current // 0), 0] | max, ($c|length) - 1] | min) as $i | ["\($i + 1)/\($c|length)장 \($c[$i].name // "")"] end)
        + (if ($c|length) > 0 and (.features.total // 0) > 0 then ["기능 \(.features.done // 0)/\(.features.total)"] else [] end)
        + ["배운 것 \((.learned // []) | length)개"]) | join(" · ")
    end' "$p")
fi
add() { [ -n "$1" ] && { [ -n "$out" ] && out="$out · $1" || out="$1"; }; }
add "$(printf '%s' "$input" | jq -r '.context_window.used_percentage // empty | "대화 \(round)%"')"
add "$(printf '%s' "$input" | jq -r '.rate_limits.five_hour.used_percentage // empty | "5시간 \(round)%"')"
add "$(printf '%s' "$input" | jq -r '.rate_limits.seven_day.used_percentage // empty | "주간 \(round)%"')"
printf '%s\n' "$out"
