# gpt-backlog-a 인계 (2026-11-29 22:00 KST 중단)

## 결과 위치
- 결과표: D:/AP-par/out/gpt-backlog-a/result.tsv (장부 463행 전부: key, plan, result, code, pr, note, runDir)
- 렌더 산출물: r1/(160키, 8묶음) r2/(문자열 id·examData 14키) r3/(원본 png 교체 8키) — 각 <묶음>/out/run-summary.json, <키>-result.json, 실패분 -besteffort.svg
- 실패 코드 집계: fail-codes.txt (eng-label 라인이 읽는다)
- 항목표: items.tsv (id, 장부상태, kind, 번호, stem, 시험지 JS, 문항찾음, plan, 현재 연결, plan 경로, 실제 qid)

## 한 것
- PR #3596(병합): GPT 엔진수리 SVG 10개 연결. b035·b040은 #2947.
- PR #3654(대기열): 현재 엔진 재렌더 통과 10장 게시. 병합 뒤 `bash D:/AP-par/tools/release.sh gpt-backlog-a $(cat pl2.txt)`.
- source-errors.tsv: b038·b043(qfix). engine-gaps.tsv: d044.
- handoff-revert.tsv: 21 이수중 중2 q11·12·14·15·18·20·21, 25 왕운중 중2 q24 — 원본 png(DAMAGED/CONVERT) → r3 SVG 교체(파일이 revert 라인 선점).

## 남은 것
1. RENDER_FAILED 158: 대부분 LAYOUT_INVENTORY_INCOMPLETE·*_NO_ROOM(엔진 라벨 배치, eng-label 공통 수리 대기). 엔진 수리 병합 뒤 다시 렌더:
   `node tools/mk-batches.cjs <ids파일> D:/AP-par/out/gpt-backlog-a/r4 20` → `bash tools/run-batches.sh D:/AP-par/out/gpt-backlog-a/r4` (1슬롯, STOP 파일로 멈춤)
   ids: `awk -F'\t' '$3=="RENDER_FAILED"{print $1}' result.tsv`
2. 통과분 게시: `node tools/collect.cjs r4 > rows.tsv` → PNG 확인(tools/svgs2png.mjs, tools/sheet.py) → claim·refresh-own → `node tools/pub.cjs rows.tsv --apply` → commit-own.sh → PR → 대기열.
   pub.cjs는 칸이 차 있거나 발문에 <img가 있으면 건너뛴다. 원본 png 교체는 7번째 열 REPLACE(판정 DAMAGED/CONVERT만).
3. KEEP_EXISTING 125: 기존 SVG 유지(교체 후보 없음). 원본 png 중 NO_VERDICT 5(c105·c106·c126·c143·c156)는 판정 후 결정, OK 5는 유지.
4. SKIP_ALREADY_LINKED 144: 칸에 이미 그림 있음, 건드리지 않음.
5. 구형 mathPlan(UNSUPPORTED_GRAPH_SCHEMA): b041(연향 q5)은 이관안이 GPT 커밋 aeabcea825에 있으나 C-name 배치 미해결 — 그대로 실패.
6. 왕운중 Q23 원문 조건: 내 목록 23 왕운중 행 없음(확인 못 함, NOT_RUN).
