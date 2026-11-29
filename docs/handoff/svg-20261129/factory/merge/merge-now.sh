#!/usr/bin/env bash
# 11-24: #2839(계산 뒤 다시 계산 없이 기록) 병합 이후 — 대기열의 PR은 등록 진행과 상관없이 바로 병합한다.
# 큐 파일 줄: "<pr> <head sha>". 병합 전 새 SVG를 origin/main 언어 계약(접근성 포함)으로 검사하고, 막히면 건너뛰고 기록.
S=D:/AP-svg-factory/factory/merge
Q=$S/merge-queue.tsv; LOG=$S/merge-queue.log; DONE=$S/merge-done.txt
touch $DONE
cd C:/Users/USER/Desktop/AP------ || exit 1
end=$(( $(date +%s) + 14*3600 ))
while [ "$(date +%s)" -lt "$end" ]; do
  while read -r pr sha; do
    [ -n "$pr" ] || continue
    grep -qx "$pr" $DONE && continue
    st=$(gh pr view $pr --json state,headRefOid -q '"\(.state) \(.headRefOid)"' 2>/dev/null) || continue
    set -- $st
    if [ "$1" != OPEN ]; then echo "$pr" >> $DONE; echo "$(date -u +%FT%TZ) #$pr $1 skip" >> $LOG; continue; fi
    case "$2" in $sha*) ;; *) echo "$pr" >> $DONE; echo "$(date -u +%FT%TZ) #$pr head changed, skip" >> $LOG; continue;; esac
    chk=$(git fetch -q origin main 2>/dev/null; node $S/prlc.cjs $pr 2>&1 | tail -4)
    if ! echo "$chk" | grep -q "blocking=0"; then echo "$pr" >> $DONE; echo "$(date -u +%FT%TZ) #$pr BLOCKED precheck: $(echo $chk | tr '\n' ' ' | cut -c1-200)" >> $LOG; continue; fi
    if gh pr merge $pr --merge --match-head-commit "$2" >/dev/null 2>&1; then echo "$pr" >> $DONE; echo "$(date -u +%FT%TZ) #$pr merged" >> $LOG
    else echo "$(date -u +%FT%TZ) #$pr merge failed (retry later)" >> $LOG; fi
  done < $Q
  sleep 120
done
