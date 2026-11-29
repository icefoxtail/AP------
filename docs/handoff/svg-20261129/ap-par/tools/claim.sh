#!/usr/bin/env bash
# 사용: bash D:/AP-par/tools/claim.sh <내이름> <경로>...   — 고치기 전에 파일을 선점한다(원자적 mkdir).
# CLAIMED/MINE이면 내가 고쳐도 됨. TAKEN_BY <다른이름>이면 그 파일은 고치지 말고, 필요한 수정을 D:/AP-par/out/handoff-<그이름>.tsv에 한 줄로 남긴다. exit 4.
A="$1"; shift; rc=0
for p in "$@"; do h=$(printf %s "$p" | md5sum | cut -c1-20); d=D:/AP-par/claims/$h
  if mkdir "$d" 2>/dev/null; then printf '%s\t%s\n' "$A" "$p" > "$d/owner"; echo "CLAIMED $p"
  else o=$(cut -f1 "$d/owner" 2>/dev/null); if [ "$o" = "$A" ]; then echo "MINE $p"; else echo "TAKEN_BY $o $p"; rc=4; fi; fi
done; exit $rc
