#!/usr/bin/env bash
# 사용: bash D:/AP-par/tools/release.sh <내이름> <경로>...  — 내 PR이 병합된 뒤 선점을 푼다.
A="$1"; shift
for p in "$@"; do h=$(printf %s "$p" | md5sum | cut -c1-20); d=D:/AP-par/claims/$h
  [ -f "$d/owner" ] && [ "$(cut -f1 "$d/owner")" = "$A" ] && rm -f "$d/owner" && rmdir "$d" && echo "RELEASED $p"; done
