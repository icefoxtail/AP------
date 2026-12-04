# SVG_PENDING — 팔마중 중3 2026 2학기 기말

> **후속 정정(2026-12-01):** 기존 입력 대기 3문항(3,19,20번)을 모두 공식 PLAN_ONLY JSON으로 작성했다. **해설 계획 13개, 입력 근거 대기 0개.** 이 문서의 이전 미완 계획 목록은 해결 상태로 갱신했다. 최신 수학 작도/14점 근사 좌표·검산·한계는 [복원 근거](q03-q19-q20-source-reconstruction.md)를 따른다. 실물 SVG/학생 UI는 NOT_RUN.

## PLAN_ONLY 상태

- 시험지: `26_팔마중_2학기_기말_중3_기출`
- 대상 24문항의 문제/해설 48축: 문제 PNG 유지 15축, 문제 TEXT 9축, 해설 **계획 완료 13축**, 해설 **좌표/작도 근거 대기 0축**, 해설 **비대상 11축**.
- 문제 SVG 신규 제작: **없음**. 기존 14개 PNG(15번 연결, 19/20 공통) 유지.
- 신규 해설 SVG 결과물: **없음** (`SVG_TO_CREATE / RENDER_NOT_RUN`). JS `solutionImage` 연결: **없음**.
- 엔진 `plan-lint --shallow`: **NOT_RUN** (현 로컬 작업공간에 엔진 전체 종속 파일 부재).
- 엔진 `plan-lint` full/deep: **NOT_RUN** (동일 사유).
- SVG 렌더 및 독립 관측기: **NOT_RUN** (사용자 6단계 금지).
- 원본 대비 시각 QA: **NOT_RUN**.
- 학생 UI: **NOT_RUN**.
- 운영 배포/병합: **NOT_RUN**.

## 제작 예정 (후속 정정 기준 13개 official plan 파일 있음)

| 해설 id | 입력 plan | Codex의 첫 검증 | 예상 출력 |
|---:|---|---|---|
| 1 | `q01-solution.plan.json` | 두 패널 x=42°, y=110°와 원주각 표식 | `q01-solution.svg` |
| 2 | `q02-solution.plan.json` | 3cm/12cm가 현이 아니라 호의 길이임을 검사 | `q02-solution.svg` |
| 4 | `q04-solution.plan.json` | 내접오각형의 호 BC=50°와 x+y=205° | `q04-solution.svg` |
| 5 | `q05-solution.plan.json` | 엔진 접선 교점 P와 두 직각, 106° →32° | `q05-solution.svg` |
| 6 | `q06-solution.plan.json` | 호 BC=CD, 일직선 E–B–C, 외각81° | `q06-solution.svg` |
| 7 | `q07-solution.plan.json` | BD 접기 C↔O, 두 정삼각형, 원주각60° | `q07-solution.svg` |
| 8 | `q08-solution.plan.json` | 반지름18·외각25°·호 7π/12π와 비례 | `q08-solution.svg` |
| 15 | `q15-solution.plan.json` | 도수 [0,4,3,2,1], 총합10, 평균3, 분산1 | `q15-solution.svg` |
| 21 | `q21-solution.plan.json` | AT 접선, 호 AB=BP, 각67° | `q21-solution.svg` |
| 24 | `q24-solution.plan.json` | 30점, 공동 최빈값3·5(각5), x≥6 총11·교집합8 | `q24-solution.svg` |
| 3 | `q03-solution.plan.json` | 두 원 교점 P/Q·A-P-D/B-Q-C 일직선, 85·80·95·100도 정확 작도 | `q03-solution.svg` |
| 19 | `q19-solution.plan.json` | 인쇄 14점 근사 복원, y<24 3점, q20과 동일 점목록 | `q19-solution.svg` |
| 20 | `q20-solution.plan.json` | 같은 14점, y≥26 7점 중 x≥7 4점 | `q20-solution.svg` |

## 이전 미완 계획 기록 (2026-12-01 정정 후 모두 해소)

- `q03-solution.plan.json`: **PLAN_READY / RENDER_NOT_RUN**. 공식 원·반사·교점·가지 선택으로 조건을 정확히 충족한다. 수학 검산 PASS, 엔진 lint는 아직 NOT_RUN.
- `q19-solution.plan.json`, `q20-solution.plan.json`: **PLAN_READY / RENDER_NOT_RUN**. 원본 14개 점을 축눈금으로 근사 복원하고 정확히 같은 좌표를 두 계획에 기록. y<24=3, y≥26=7, x≥7·y≥26=4. 정확한 개별 원자료 좌표인 척하지 않으며 렌더 후 1:1 원본 시각 QA 필수.

## 비대상

- `9,10,11,12,13,14,16,17,18,22,23` 해설: 텍스트·표·현행 PNG와 계산으로 완결, 별도 그림 제작 시 중복/혼란. 11·13 표는 JS 파이프 표 유지.
- 18번: 현행 ㄷ은 사용자 승인 교정 `C는 B보다 100m 달리기를 잘한다.`, 정답 ②. PNG 축은 멀리뛰기(cm), 100m(초). 해설은 축의 좋고 나쁨 방향을 말로 설명하여 SVG 면제.

실물 렌더와 student UI가 완료되기 전까지 **SVG_COMPLETE**, **STUDENT_QA_PASS**, **PUBLICATION_READY** 금지. 후속 작업 중 기존 JS·Stage5 메타·PNG가 변경되면 SHA 불변 증거와 비교하여 별도 사용자 승인을 요구한다.
