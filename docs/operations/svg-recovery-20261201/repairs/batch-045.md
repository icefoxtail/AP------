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
