# SVG batch 45 plan repair receipt

- Batch source: `docs/operations/svg-recovery-20261201/batch-045.md` (preserved)
- Render baseline: `646badd54759dedc4c5317fd68ca63d0f8485b3b`
- Latest main for JS, plans, AUTHOR_GUIDE and official lint: `a0249d65a0a390b62ea928879ef2e2dd6d8da569`
- Handoff branch base: `cd545f2f5ac2c5a955c33f0cc3a0980969157fb1`
- AUTHOR_GUIDE SHA-256: `1d23daf14d7333dc43c5a48b0d405d4f320499eb21c5fa3ddcef52307b794a57`
- Official plan-lint SHA-256: `bd0d82ee2fba9d5b9a528cfc4344a5dadf01a71a4252a52b521237bf48d585d7`
- Triage: all 5 plan paths matched the render-baseline versions on latest main; the 5 exam/question objects have no content, answer, or solution changes. The plans were absent from the handoff branch and copied from latest main before repair.

## Official plan-lint

- Script from latest main: `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`.
- Shallow: 5 plans; OK 5, FAIL 0, SKIP 0 (exit 0).
- Full: 5 plans; OK 5, FAIL 0, SKIP 0 (exit 0).
- Chromium/render, screenshot, student-browser review, JS linkage, engine edits, and main merge: NOT_RUN; visual confirmation remains with the render owner.
- The original batch MD is preserved.

## Repairs

| 문항 키 | plan 경로 | 수정 요약 | shallow / full | 남은 사유 |
| --- | --- | --- | --- | --- |
| `21_연향중_2학기_기말_중2_유사-q11-solution` | `archive/tools/geometry-equation/production/plans/21_연향중_2학기_기말_중2_유사/q11-solution.plan.json` | 평행 표식 ID를 line node parallel과 겹치지 않도록 parMark로 바꿨다. | OK / OK | 렌더 재검 NOT_RUN; 렌더 담당이 학생 화면 배치를 확인해야 한다. |
| `21_연향중_2학기_기말_중2_유사-q19-solution` | `archive/tools/geometry-equation/production/plans/21_연향중_2학기_기말_중2_유사/q19-solution.plan.json` | MN과 GG′ 치수를 INLINE으로 표시해 치수 라벨을 해당 선분 안에 두도록 했다. | OK / OK | INLINE 치수 설정은 lint 통과; 실제 compose에서 dMN·dGG′ 라벨이 읽히는지 확인 필요. |
| `21_연향중_2학기_기말_중2_유사-q12-solution` | `archive/tools/geometry-equation/production/plans/21_연향중_2학기_기말_중2_유사/q12-solution.plan.json` | AG=10 치수의 side를 ABOVE로 옮겨 밑변 AB=18 라벨과 구분했다. | OK / OK | 렌더 재검 NOT_RUN; 렌더 담당이 학생 화면 배치를 확인해야 한다. |
| `21_연향중_2학기_기말_중2_유사-q17-solution` | `archive/tools/geometry-equation/production/plans/21_연향중_2학기_기말_중2_유사/q17-solution.plan.json` | 캡션과 대체 설명에 P에서 경로 수를 다시 1부터 세는 구간 규칙을 분명히 적었다. | OK / OK | 구간 재시작 설명을 명시했으며 P의 두 count 표시가 실제 화면과 맞는지 렌더 확인 필요. |
| `21_연향중_2학기_기말_중2_유사-q20-solution` | `archive/tools/geometry-equation/production/plans/21_연향중_2학기_기말_중2_유사/q20-solution.plan.json` | AH=12 치수의 side를 ABOVE로 옮겨 밑변 AB=15 라벨과 구분했다. | OK / OK | 렌더 재검 NOT_RUN; 렌더 담당이 학생 화면 배치를 확인해야 한다. |


## 최신 round 2 판정 (2026-12-03)

- 기준 문서: `round2-handoff-20261203.md`. 인계된 22개 입력 plan SHA-256은 이 브랜치 HEAD에서 **22/22 일치**했다. 이 절의 판정이 같은 문항·역할의 과거 행보다 최신이다.
- 최신 원문 기준: `origin/main` `3cdb6c2d4663bc6763b27f8ee71c51eee338efa8`; 발문·보기·정답·해설을 이 tree에서 다시 확인했다. 공식 plan-lint는 이 main의 엔진/스크립트로 실행했다.
- 범위: 이 배치 1건 중 플랜 수정 1건, 보류 0건. #4247/#4248 병합 대기 28건 및 해결/유지 판정은 제외했다. 수정 플랜은 얕은/전체 lint 모두 PASS라 **재렌더 대기**다. 보류 플랜은 변경하지 않아 lint NOT_RUN이다.
- 공식 검사: `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow <수정 플랜>` → 1/1 OK, FAIL 0, SKIP 0, exit 0; `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs <수정 플랜>` → 1/1 OK, FAIL 0, SKIP 0, exit 0. Full은 잠금 NotoSansKR SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252` 및 잠금 Node/Python 의존성을 사용했다.
- SVG 재렌더·PNG/학생 화면 확인·JS 연결·엔진/문항 본문 변경·main 병합: NOT_RUN (요청 범위 밖).

| 문항·역할 | 원래 최신 실패/보류 사유 | 수정 내용 또는 보류에 필요한 변경 | shallow / full | 수정 플랜 경로 | 최종 plan SHA-256 | 상태 |
| --- | --- | --- | --- | --- | --- | --- |
| `21_연향중_2학기_기말_중2_유사-q12-solution` | 렌더 실패: compose / LAYOUT_INVENTORY_INCOMPLETE / dAG-label | 유도된 AG=10 치수선을 AUTO offset 64px로 옮겨 dAG-label 자리를 확보함. | PASS / PASS | `archive/tools/geometry-equation/production/plans/21_연향중_2학기_기말_중2_유사/q12-solution.plan.json` | `6b7de7480d54afb23064e6be15fcf9f71af41f9365b4b728a48a1c1e736d8e0a` | 재렌더 대기 |

## 후속 재렌더 보정 후보 (2026-12-03)

- 연향중 q12 해설: dAG 라벨 미배치에 중선 A-G-D를 별도 선분으로 끌어내 AG=10, GD=5를 유지했다. 원본 SHA-256 `70b291727b2c39fac0ac66ebf3c8ebe08329ab93f78abec2e3e4f5ed35225dfb`; 5b9d259f 공식 shallow/full 각 3/3 OK. 재렌더·화면 확인 NOT_RUN.

## 운영 반영 확인 (2026-12-03)

- 연향중 2기말 q12 해설은 PR #4289 merge `7f6d583d15bae5e43261e73ff52c5db359885207`에 반영. 채택된 plan SHA-256 `70b291727b2c39fac0ac66ebf3c8ebe08329ab93f78abec2e3e4f5ed35225dfb`은 후속 수정본과 일치하며 공식 렌더 및 독립 실물 검수 통과. 재게시 대상이 아니다. 배포·CI 결과는 별도 확인.
