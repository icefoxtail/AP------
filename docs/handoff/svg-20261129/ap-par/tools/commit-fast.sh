#!/usr/bin/env bash
# commit-own.sh와 같되 update-index를 --stdin 한 번으로(파일이 많을 때). 사용법 동일.
set -e; A="$1"; BR="$2"; M="$3"; L="$4"; W=D:/AP-par/data-wt; cd $W
for i in 1 2 3; do git fetch -q origin main && break; sleep 3; done
N=$(git rev-parse origin/main)
export GIT_INDEX_FILE=D:/AP-par/idx/$A.fast.index; rm -f "$GIT_INDEX_FILE"
git read-tree "$N"
grep -v '^$' "$L" | while IFS= read -r p; do [ -e "$p" ] && printf '%s\n' "$p"; done | git update-index --add --stdin
T=$(git write-tree); unset GIT_INDEX_FILE
OLD=$(git ls-remote origin "refs/heads/$BR" | cut -f1)
if [ -n "$OLD" ]; then git fetch -q origin "refs/heads/$BR"; if git merge-base --is-ancestor "$N" "$OLD"; then PAR=(-p "$OLD"); else PAR=(-p "$OLD" -p "$N"); fi; else PAR=(-p "$N"); fi
C=$(git commit-tree "$T" "${PAR[@]}" -F "$M")
git push -q origin "$C:refs/heads/$BR" && echo "COMMIT $C BRANCH $BR"
