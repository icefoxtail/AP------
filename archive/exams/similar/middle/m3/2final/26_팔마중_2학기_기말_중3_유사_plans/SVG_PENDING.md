# SVG 후속 작업

- 1-problem: q01-problem.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 1-solution: q01-solution.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 2-problem: q02-problem.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 2-solution: q02-solution.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 3-problem: q03-problem.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 3-solution: q03-solution.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 4-problem: q04-problem.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 4-solution: q04-solution.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 5-problem: q05-problem.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 5-solution: q05-solution.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 6-problem: q06-problem.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 6-solution: q06-solution.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 7-problem: q07-problem.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 7-solution: q07-solution.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 8-problem: q08-problem.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 8-solution: q08-solution.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 10-solution: q10-solution.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 11-solution: q11-solution.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 12-solution: q12-solution.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 15-solution: q15-solution.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 18-problem: q18-problem.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 18-solution: q18-solution.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 19-problem: q19-problem.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 19-solution: q19-solution.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 20-problem: q20-problem.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 20-solution: q20-solution.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 21-problem: q21-problem.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 21-solution: q21-solution.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 22-solution: q22-solution.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 24-problem: q24-problem.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED
- 24-solution: q24-solution.plan.json — LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED

q03 교차원 SELECT_POINT 분기, q08 할선 교점, q15 점도표, q18~24 산점도 계약 및 시각 검수 우선. 문제용 SVG에 해답/파생 각도 노출 금지. 실제 SVG 생성과 main 병합은 이 브랜치 제작 작업에서 금지.

후속 수정: q03-S/q04-S/q06-P/q08-S/q11-S/q22-S 수정. Chromium 실행 파일은 로컬에 존재하나 저장소 체크아웃 및 공식 엔진/글꼴 의존성 미확보(DNS 미해결). LINT_NOT_RUN / RENDER_NOT_RUN / ASSET_NOT_CONNECTED 유지. 다음 작업자는 plan-lint.cjs 공식 CLI와 render-plan.mjs로 실검증.
