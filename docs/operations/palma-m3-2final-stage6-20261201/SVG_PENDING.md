# SVG_PENDING — 팔마중 중3 2026 2학기 기말

## PLAN_ONLY 상태

- 시험지: `26_팔마중_2학기_기말_중3_기출`
- 대상 24문항의 문제/해설 48축: 문제 PNG 유지 15축, 문제 TEXT 9축, 해설 **계획 완료 10축**, 해설 **좌표/작도 근거 대기 3축**, 해설 **비대상 11축**.
- 문제 SVG 신규 제작: **없음**. 기존 14개 PNG(15번 연결, 19/20 공통) 유지.
- 신규 해설 SVG 결과물: **없음** (`SVG_TO_CREATE / RENDER_NOT_RUN`). JS `solutionImage` 연결: **없음**.
- 엔진 `plan-lint --shallow`: **NOT_RUN** (현 로컬 작업공간에 엔진 전체 종속 파일 부재).
- 엔진 `plan-lint` full/deep: **NOT_RUN** (동일 사유).
- SVG 렌더 및 독립 관측기: **NOT_RUN** (사용자 6단계 금지).
- 원본 대비 시각 QA: **NOT_RUN**.
- 학생 UI: **NOT_RUN**.
- 운영 배포/병합: **NOT_RUN**.

## 제작 예정 (10개 official plan 파일 있음)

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

## 미완 계획 (3개, 근거 확보 선행)

- `q03-solution.plan.json`: 두 원의 겹침, P/Q 두 공통교점, A–P–D와 B–Q–C 일직선 및 85°,80° 동시 만족을 정확한 엔진 작도로 확정. 엔진 `INTERSECTION`/`SELECT_POINT`의 가지 선택을 공식 계약에서 검증. 임의로 비슷한 원을 놓는 계획 금지. **SVG_TO_CREATE / INPUT_REQUIRED**.
- `q19-solution.plan.json`, `q20-solution.plan.json`: `q19_20.png`의 14개 인쇄 점 중심·좌표를 독립적으로 읽어 하나의 데이터 근거 파일로 확정한 뒤 동일 14점으로 두 계획 작성. q19 y<24는 3점, q20 y≥26은 7점이고 그중 x≥7은 4점. 비율만 맞추기 위해 다른 좌표를 상상하는 방법 금지. **SVG_TO_CREATE / INPUT_REQUIRED**.

## 비대상

- `9,10,11,12,13,14,16,17,18,22,23` 해설: 텍스트·표·현행 PNG와 계산으로 완결, 별도 그림 제작 시 중복/혼란. 11·13 표는 JS 파이프 표 유지.
- 18번: 현행 ㄷ은 사용자 승인 교정 `C는 B보다 100m 달리기를 잘한다.`, 정답 ②. PNG 축은 멀리뛰기(cm), 100m(초). 해설은 축의 좋고 나쁨 방향을 말로 설명하여 SVG 면제.

실물 렌더와 student UI가 완료되기 전까지 **SVG_COMPLETE**, **STUDENT_QA_PASS**, **PUBLICATION_READY** 금지. 후속 작업 중 기존 JS·Stage5 메타·PNG가 변경되면 SHA 불변 증거와 비교하여 별도 사용자 승인을 요구한다.
