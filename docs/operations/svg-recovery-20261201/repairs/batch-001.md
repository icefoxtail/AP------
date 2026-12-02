# SVG batch 001 plan repairs

- Final lint baseline: `origin/main` `466136e37de43069e90a34a373fe3669bd07daa6`.
- Handoff branch before this batch: `9365fc873ad4a0be5e5893ea1d8a391cf8cb3edc`.
- Official linter: `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs` from that main baseline.
- The initial 20-plan sweep at main `a57eca656f695685487d5106abdd1879a36a5b77` was shallow 20/20 OK and full 20/20 OK. Main then advanced to `466136e37de43069e90a34a373fe3669bd07daa6`; that commit did not change batch 001 JS/plans, `AUTHOR_GUIDE.md`, or plan-lint. The final 11 modified plans were rerun at `466136e37de43069e90a34a373fe3669bd07daa6`: shallow 11/11 OK and full 11/11 OK; both commands exited 0.
- Chromium/render, student SVG language check, and JS image connection: `NOT_RUN` (owned by the renderer). Plan-lint success does not confirm final layout.

## Modified plans

| 문항 키 | Plan 경로 | 수정 요약 | plan-lint | 남은 일 |
| --- | --- | --- | --- | --- |
| `26_광양제철고_1학기_기말_고1_유사2-q12-solution` | `archive/tools/geometry-equation/production/plans/26_광양제철고_1학기_기말_고1_유사2/q12-solution.plan.json` | 현행 풀이가 말하는 제1·3사분면 채움은 유지하고 자리 부족을 일으킨 중복 사분면 글자 라벨을 뺐다. | shallow OK; full OK | 렌더 화면에서 채움과 곡선 가독성 확인 필요. |
| `26_복성고_1학기_중간_고1_유사-q1-solution` | `archive/tools/geometry-equation/production/plans/26_복성고_1학기_중간_고1_유사/q01-solution.plan.json` | 너무 긴 최상위 합성 캡션을 줄였다. 각 패널의 (가)~(다) 교점 결과와 선·포물선 값은 그대로다. | shallow OK; full OK | 렌더 화면 확인 필요. |
| `26_순천고_1학기_기말_고2_대수_유사-q18-solution` | `archive/tools/geometry-equation/production/plans/26_순천고_1학기_기말_고2_대수_유사/q18-solution.plan.json` | main에만 있던 현행 plan을 가져와 길이 라벨 4개를 정리하고 캔버스를 720×600으로 넓혔다. 현행 조건·값 AB=8, BC=15, ∠B=60°, AC=13, 최소 QR=90/13을 캡션과 매핑에 보존했다. | shallow OK; full OK | 점 이름 Q와 나머지 라벨 배치의 실제 화면 확인 필요. |
| `26_팔마고_1학기_중간_고3_미적분2_유사-q17-solution` | `archive/tools/geometry-equation/production/plans/26_팔마고_1학기_중간_고3_미적분2_유사/q17-solution.plan.json` | y=x/2 자유 라벨을 선과 다른 점 이름에서 떨어진 좌표로 옮겼다. | shallow OK; full OK | 렌더 화면 확인 필요. |
| `26_신흥중_2학기_중간_중1_유사-q2-solution` | `archive/tools/geometry-equation/production/plans/26_신흥중_2학기_중간_중1_유사/q02-solution.plan.json` | 아래 평행선 m 라벨을 교점·끝점에서 떨어진 좌표로 옮겼다. x, y 각 65°, 55° 값은 유지했다. | shallow OK; full OK | 렌더 화면 확인 필요. |
| `26_신흥중_2학기_중간_중1_유사-q20-solution` | `archive/tools/geometry-equation/production/plans/26_신흥중_2학기_중간_중1_유사/q20-solution.plan.json` | 줄 라벨을 반지름 6m 경계와 겹치지 않는 바깥쪽으로 옮기고 `줄 6m`로 줄였다. | shallow OK; full OK | 렌더 화면 확인 필요. |
| `26_팔마고_1학기_기말_고1_기출-q15-problem` | `archive/tools/geometry-equation/production/plans/26_팔마고_1학기_기말_고1_기출/q15-problem.plan.json` | main에만 있던 현행 좌석 plan을 가져왔다. 윗줄·아랫줄 표지를 좌석 왼쪽 가장자리에서 위·아래 여백으로 옮기고 캔버스 높이를 늘렸다. 학생 배치는 넣지 않았다. | shallow OK; full OK | 문제 그림 렌더 후 정답 정보가 노출되지 않는지 확인 필요. |
| `26_광양제철고_1학기_기말_고1_유사-q8-solution` | `archive/tools/geometry-equation/production/plans/26_광양제철고_1학기_기말_고1_유사/q08-solution.plan.json` | 두 무리수 끝점을 공통분모 분수로 적어 라벨 높이를 줄였다. 닫힌 구간과 −7부터 −2까지 정수 6개는 유지했다. | shallow OK; full OK | 수직선 라벨 최종 화면 확인 필요. |
| `26_매산고_1학기_기말_고1_유사-q9-solution` | `archive/tools/geometry-equation/production/plans/26_매산고_1학기_기말_고1_유사/q09-solution.plan.json` | 충돌한 오른쪽 끝점 R의 텍스트·점 표시는 숨기고 캡션에 g(−3)=16, g(2)=11을 함께 적었다. | shallow OK; full OK | 렌더 화면에서 양 끝값 비교가 충분히 보이는지 확인 필요. |
| `26_매산고_1학기_기말_고1_유사-q14-solution` | `archive/tools/geometry-equation/production/plans/26_매산고_1학기_기말_고1_유사/q14-solution.plan.json` | 자리 부족을 일으킨 임의 점 이름·좌표 패널을 제거했다. 축 눈금 −2, 3, 6과 캡션의 교점 −2, 13/2 및 정수해 9개를 남겼다. | shallow OK; full OK | 그래프 교점과 정수 범위가 학생 화면에서 읽히는지 확인 필요. |
| `26_매산고_1학기_기말_고1_유사-q18-solution-lower` | `archive/tools/geometry-equation/production/plans/26_매산고_1학기_기말_고1_유사/q18-solution-lower.plan.json` | 첫 칸 아랫행이 짝수라는 현재 캡션·풀이에 맞게 2×4 좌석의 짝/홀 표지를 반전했다. | shallow OK; full OK | 렌더 화면 확인 필요. |

## Skipped or held

| 문항 키 | 상태와 근거 | Plan 경로 | 다음 확인 |
| --- | --- | --- | --- |
| `26_제일고_2학기_중간_고2_미적분I_유사-q12-solution` | `SKIP`: 현재 main의 plan SHA는 handoff 스냅샷과 다르다. 배치 오류는 `ACTUAL_ARCHIVE_DISPLAY_ENVELOPE_PREFLIGHT_FAIL` / `SNAPSHOT_COMMON_HARD_GATE:S07`이라 plan 값 문제가 아니다. 현재 main plan shallow/full lint도 OK. | `archive/tools/geometry-equation/production/plans/26_제일고_2학기_중간_고2_미적분I_유사/q12-solution.plan.json` | 별도 plan 수정 없음. |
| `26_광양제철고_1학기_기말_고1_유사-q12-solution` | `HOLD`: `ACTUAL_ARCHIVE_DISPLAY_ENVELOPE_PREFLIGHT_FAIL` 중 스크린샷·폰트 대기 30초 초과. plan 문제로 판정하지 않음. 현재 plan shallow/full lint OK. | `archive/tools/geometry-equation/production/plans/26_광양제철고_1학기_기말_고1_유사/q12-solution.plan.json` | 렌더 담당의 Archive 캡처 재시도. |
| `26_신흥중_2학기_중간_중1_유사-q13-solution` | `HOLD`: `STUDENT_LANGUAGE_FAILED`. 현행 plan의 학생용 캡션은 한글·수식으로 보이며 plan-lint shallow/full도 OK다. 실패 SVG의 구체적인 텍스트·요소 진단 없이는 plan-only 수정 근거가 부족하다. | `archive/tools/geometry-equation/production/plans/26_신흥중_2학기_중간_중1_유사/q13-solution.plan.json` | 렌더 담당이 언어 계약의 실패 텍스트/요소를 전달해야 수정 판단 가능. |
| `26_광양제철고_1학기_기말_고1_기출-q13-problem` | `SKIP`: 발문에 격자 HTML이 있고 기존 해설 SVG 자산이 있다. 다중 시각 자료 연결 보류는 plan 수정으로 해결되지 않는다. | `archive/tools/geometry-equation/production/plans/26_광양제철고_1학기_기말_고1_기출/q13-problem.plan.json` | 기존 연결 유지. |
| `26_복성고_1학기_기말_고1_기출-q18-problem` | `SKIP`: 현재 JS의 문제 PNG와 해설 SVG 자산이 존재한다. 기존 시각 자료 연결 건이므로 plan 수정 대상이 아니다. | `archive/tools/geometry-equation/production/plans/26_복성고_1학기_기말_고1_기출/q18-problem.plan.json` | 기존 연결 유지. |
| `26_효천고_1학기_기말_고1_기출-q10-problem` | `SKIP`: 현재 JS의 문제 PNG와 해설 SVG 자산이 존재한다. 기존 시각 자료 연결 건이므로 plan 수정 대상이 아니다. | `archive/tools/geometry-equation/production/plans/26_효천고_1학기_기말_고1_기출/q10-problem.plan.json` | 기존 연결 유지. |
| `26_광양제철고_1학기_기말_고1_유사-q13-problem` | `SKIP`: 발문에 격자 HTML이 있고 기존 해설 SVG 자산이 존재한다. | `archive/tools/geometry-equation/production/plans/26_광양제철고_1학기_기말_고1_유사/q13-problem.plan.json` | 기존 다중 시각 자료 연결 유지. |
| `26_광양제철고_1학기_기말_고1_유사2-q13-problem` | `SKIP`: 발문에 격자 HTML이 있고 기존 해설 SVG 자산이 존재한다. | `archive/tools/geometry-equation/production/plans/26_광양제철고_1학기_기말_고1_유사2/q13-problem.plan.json` | 기존 다중 시각 자료 연결 유지. |
| `26_매산고_1학기_기말_고1_유사-q18-solution-upper` | `HOLD`: 기존 multi-image mapping으로 분류됨. 현재 JS는 `q18-problem.svg`를 가리키며, 이 행이 위쪽 예시 plan과 어떻게 짝지어지는지 plan만으로 확정할 수 없다. | `archive/tools/geometry-equation/production/plans/26_매산고_1학기_기말_고1_유사/q18-solution-upper.plan.json` | 렌더 담당이 기존 이미지/상·하 예시 연결을 확인. |

## Scope

The batch contains 20 candidates: 11 repaired plans and 9 reasoned skips/holds. All plan edits were linted against final main `466136e37de43069e90a34a373fe3669bd07daa6`. Student rendering and JS publication were not performed here.
