#!/usr/bin/env bash
# 사용: bash D:/AP-par/tools/commit-own.sh <agent> <branch> <메시지파일> <pathlist파일>
# 체크아웃 없이(공유 폴더 HEAD는 건드리지 않음) 최신 origin/main 위에 내 파일만 얹은 커밋을 만들어 <branch>로 push한다.
# 같은 브랜치에 두 번째로 올리면: 이전 브랜치 끝을 부모로 잇고(main이 앞서 있으면 main도 둘째 부모로 넣는 병합 커밋) 트리는 "최신 main + 내 파일".
#   → 강제 push 없이 이어진다. PR의 바뀐 내용은 언제나 내 파일뿐.
# 내 기준 이후 main에서 같은 파일이 바뀌었으면 DRIFT로 멈춘다(exit 3) → refresh-own.sh로 다시 받아 수정을 다시 적용.
set -e; A="$1"; BR="$2"; M="$3"; L="$4"; W=D:/AP-par/data-wt; cd $W
for i in 1 2 3 4 5; do git fetch -q origin main && break; sleep $((RANDOM%5+2)); done
N=$(git rev-parse origin/main); B=$(cat D:/AP-par/idx/$A.base 2>/dev/null || echo "$N")
mapfile -t P < <(grep -v '^$' "$L")
D=$(git diff --name-only "$B" "$N" -- "${P[@]}" || true)
if [ -n "$D" ]; then echo "DRIFT (main에서 바뀜):"; echo "$D"; exit 3; fi
export GIT_INDEX_FILE=D:/AP-par/idx/$A.index; rm -f "$GIT_INDEX_FILE"
git read-tree "$N"
for p in "${P[@]}"; do if [ -e "$p" ]; then git update-index --add -- "$p"; else git update-index --force-remove -- "$p" 2>/dev/null || true; fi; done
T=$(git write-tree); unset GIT_INDEX_FILE
OLD=$(git ls-remote origin "refs/heads/$BR" | cut -f1)
if [ -n "$OLD" ]; then git fetch -q origin "$OLD" 2>/dev/null || git fetch -q origin "refs/heads/$BR"
  if git merge-base --is-ancestor "$N" "$OLD"; then PAR=(-p "$OLD"); else PAR=(-p "$OLD" -p "$N"); fi
else PAR=(-p "$N"); fi
C=$(git commit-tree "$T" "${PAR[@]}" -F "$M")
git diff --stat "$N" "$C" | tail -3
for i in 1 2 3; do git push -q origin "$C:refs/heads/$BR" && break; sleep 3; done
echo "COMMIT $C BRANCH $BR"
