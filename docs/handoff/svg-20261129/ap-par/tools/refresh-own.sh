#!/usr/bin/env bash
# 사용: bash D:/AP-par/tools/refresh-own.sh <agent> <pathlist파일>
# 공유 작업 폴더 D:/AP-par/data-wt에서 내 파일들을 최신 origin/main 판으로 덮고, 그 sha를 내 기준(base)으로 기록한다.
set -e; A="$1"; L="$2"; W=D:/AP-par/data-wt; cd $W
for i in 1 2 3 4 5; do git fetch -q origin main && break; sleep $((RANDOM%5+2)); done
B=$(git rev-parse origin/main); echo "$B" > D:/AP-par/idx/$A.base
while IFS= read -r p; do [ -n "$p" ] || continue; mkdir -p "$(dirname "$p")"; if git cat-file -e "$B:$p" 2>/dev/null; then git show "$B:$p" > "$p"; fi; done < "$L"
echo "BASE $B"
