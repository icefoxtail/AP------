# SVG 배치 9 플랜 수리 기록

- 수리 기준 main: `e4d45b323903ad14c94d2c92cb66b1570074a125`
- 수리 시작 전 handoff 원격: `183a69b1cdab6ec11f416c9ffd148c932a4935df`
- 공식 검사: `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`
- 최종 shallow: **13/13 OK, FAIL 0, SKIP 0, 종료 코드 0**
- 최종 full: **13/13 OK, FAIL 0, SKIP 0, 종료 코드 0**
- 한국어 글꼴: `NotoSansKR.ttf`, SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`
- 렌더·PNG·시험지 JS 연결: `NOT_RUN` (렌더 담당 범위)

## 플랜 수정 13건

| 문항 키 | Plan 경로 | 수정 요약 | shallow | full |
| --- | --- | --- | --- | --- |
| `25_매산여고_2학기_기말_고2_수학II_유사-q22-solution` | `archive/tools/geometry-equation/production/plans/25_매산여고_2학기_기말_고2_수학II_유사/q22-solution.plan.json` | 수평선 y=4가 이미 식 라벨을 가지므로 중복되는 y=4 축 눈금을 없애고 극댓값 y=8 눈금만 남김. | OK | OK |
| `25_제일고_2학기_기말_고2_확률과통계_유사-q14-solution` | `archive/tools/geometry-equation/production/plans/25_제일고_2학기_기말_고2_확률과통계_유사/q14-solution.plan.json` | 최신 main의 두 패널 계획을 기준으로 Y 패널의 x=25 z라벨을 숨김. x값·확률 영역은 유지해 z=−1과 z=0이 읽히게 함. | OK | OK |
| `25_제일고_2학기_기말_고2_확률과통계_유사-q19-solution` | `archive/tools/geometry-equation/production/plans/25_제일고_2학기_기말_고2_확률과통계_유사/q19-solution.plan.json` | 최신 main의 두 패널 계획을 기준으로 표본평균 패널에서 평균 x=60의 z=0 라벨을 숨김. 경계 x=59.5와 z=−0.5는 유지. | OK | OK |
| `25_제일고_2학기_중간_고2_확률과통계_유사-q19-solution` | `archive/tools/geometry-equation/production/plans/25_제일고_2학기_중간_고2_확률과통계_유사/q19-solution.plan.json` | 평균 x=1의 z=0 라벨만 숨기고 x=1 눈금은 유지해 z=−0.5와 겹치지 않게 함. | OK | OK |
| `25_연향중_1학기_기말_중3_유사-q17-solution` | `archive/tools/geometry-equation/production/plans/25_연향중_1학기_기말_중3_유사/q17-solution.plan.json` | 필수 꼭짓점의 자동 이름·좌표 표기를 끄고, 겹친 보조점을 무명 점 하나로 정리. 캡션과 접근성 설명에 (−6,−7)과 직선 관계를 보존. | OK | OK |
| `25_왕운중_1학기_기말_중3_유사-q18-solution` | `archive/tools/geometry-equation/production/plans/25_왕운중_1학기_기말_중3_유사/q18-solution.plan.json` | 필수점 이름·좌표를 끄고 같은 위치의 V/P 좌표 표기를 무명 점 하나로 정리. 접근성 설명에 공통 꼭짓점 (5/4,−125/48)을 보존. | OK | OK |
| `25_왕운중_1학기_기말_중3_유사-q20-solution` | `archive/tools/geometry-equation/production/plans/25_왕운중_1학기_기말_중3_유사/q20-solution.plan.json` | 중복 꼭짓점 마커를 없애고 C의 좌표 라벨만 숨김. 해설 접근성 설명에는 C=(2,−9)와 A,B,D,E 좌표 및 공통 밑변 관계를 보존. | OK | OK |
| `25_풍덕중_1학기_기말_중3_유사-q19-solution` | `archive/tools/geometry-equation/production/plans/25_풍덕중_1학기_기말_중3_유사/q19-solution.plan.json` | 원점 필수점의 이름·표식을 숨겨 `required-point-1-name` 배치 실패를 피함. 원점은 좌표축과 곡선으로 유지되고 A~D의 좌표는 남음. | OK | OK |
| `25_왕운중_1학기_기말_중3_유사-q10-problem` | `archive/tools/geometry-equation/production/plans/25_왕운중_1학기_기말_중3_유사/q10-problem.plan.json` | 접근성 설명에 두 정사각형과 큰 변 x cm, 작은 변 x−12 cm, 넓이 합 410 cm²의 주어진 관계를 명시. | OK | OK |
| `25_왕운중_1학기_기말_중3_유사-q20-problem` | `archive/tools/geometry-equation/production/plans/25_왕운중_1학기_기말_중3_유사/q20-problem.plan.json` | 꼭짓점의 자동 좌표·중복 마커를 끄고 C 점은 좌표 없이 유지. 문제 그림의 접근성 설명은 꼭짓점·절편·두 삼각형의 관계만 설명. | OK | OK |
| `25_왕운중_1학기_기말_중3_유사-q22-problem` | `archive/tools/geometry-equation/production/plans/25_왕운중_1학기_기말_중3_유사/q22-problem.plan.json` | 발문에 없는 cm 단위를 두 길이 라벨에서 삭제. 접근성 설명에 A–M–B 순서와 AM=2, MB=x를 명시. | OK | OK |
| `25_풍덕중_1학기_기말_중3_유사-q25-problem` | `archive/tools/geometry-equation/production/plans/25_풍덕중_1학기_기말_중3_유사/q25-problem.plan.json` | 정답 위치 A=(4,5), 삼각형 OA/AB와 계산 꼭짓점 표식을 제거. 주어진 포물선, O, B, OB만 표시해 넓이 조건으로 구할 A의 위치를 고정하지 않음. | OK | OK |
| `25_매산여고_2학기_기말_고2_수학II_유사-q21-solution` | `archive/tools/geometry-equation/production/plans/25_매산여고_2학기_기말_고2_수학II_유사/q21-solution.plan.json` | y 표시 범위를 [−7,6]에서 [−5,2]로 좁혀 (3,−4) 극소점과 x축의 간격을 키움. x=1 접점과 x=4 영점은 모두 표시 범위 안에 둠. | OK | OK |

## 미수정·보류 9건

| 문항 키 | Plan 경로 | 상태와 남은 사유 | plan-lint |
| --- | --- | --- | --- |
| `25_매산여고_2학기_기말_고2_수학II_유사-q23-solution` | `archive/tools/geometry-equation/production/plans/25_매산여고_2학기_기말_고2_수학II_유사/q23-solution.plan.json` | `WORKER_TIMEOUT`. 최신 main은 정확한 근 `2√6` 눈금을 추가했으나 timeout을 플랜 오류로 특정할 증거가 없어 재시도 대기. | NOT_RUN |
| `25_제일고_2학기_기말_고2_확률과통계_유사-q15-solution` | `archive/tools/geometry-equation/production/plans/25_제일고_2학기_기말_고2_확률과통계_유사/q15-solution.plan.json` | `POLICY_PROVENANCE_MISMATCH` (측정 548×772, SVG 548×760). main의 영역 그림은 갱신됐지만 plan에는 intrinsic height/측정 출처를 고치는 필드가 없음. 렌더·정책 재측정 대기. | NOT_RUN |
| `25_매산고_2학기_중간_고2_수학II_유사-q4-solution` | `archive/tools/geometry-equation/production/plans/25_매산고_2학기_중간_고2_수학II_유사/q04-solution.plan.json` | handoff에 별도 플랜 변형이 이미 있어 보존하고 건너뜀. 현재 handoff 플랜의 좌표 owner 오류는 렌더 담당이 재확인해야 함. | NOT_RUN |
| `25_매산고_2학기_중간_고2_수학II_유사-q12-solution` | `archive/tools/geometry-equation/production/plans/25_매산고_2학기_중간_고2_수학II_유사/q12-solution.plan.json` | handoff에 별도 플랜 변형이 이미 있어 보존하고 건너뜀. 최신 main 수정은 세 교점 좌표를 추가했으므로 렌더 담당이 레이아웃 오류 재확인 필요. | NOT_RUN |
| `25_삼산중_2학기_기말_중2_유사-q21-solution` | `archive/tools/geometry-equation/production/plans/25_삼산중_2학기_기말_중2_유사/q21-solution.plan.json` | `ACTUAL_ARCHIVE_DISPLAY_ENVELOPE_PREFLIGHT_FAIL` 내부의 `ARCHIVE_PAGE_RENDER_ERROR:MATH_TYPESET_INCOMPLETE`. 문제 페이지 수식 조판 실패라 plan 수정 대상이 아님. | NOT_RUN |
| `25_매산고_2학기_중간_고2_수학II_유사-q9-problem` | `archive/tools/geometry-equation/production/plans/25_매산고_2학기_중간_고2_수학II_유사/q09-problem.plan.json` | handoff에 별도 플랜 변형이 이미 있어 보존하고 건너뜀. | NOT_RUN |
| `25_매산고_2학기_중간_고2_수학II_유사-q13-problem` | `archive/tools/geometry-equation/production/plans/25_매산고_2학기_중간_고2_수학II_유사/q13-problem.plan.json` | handoff에 별도 플랜 변형이 이미 있어 보존하고 건너뜀. | NOT_RUN |
| `25_매산여고_2학기_중간_고2_수학II_유사-q13-problem` | `archive/tools/geometry-equation/production/plans/25_매산여고_2학기_중간_고2_수학II_유사/q13-problem.plan.json` | `multi-curve-figure-v1`은 수평선의 수치 계수만 그려 `y=t`를 대표값 `y=4`로 표시한다. 엔진에는 매개변수 수평선과 t에 종속된 교점·수선발을 표현하는 기능이 필요하다. plan-lint로 해결 불가, 엔진 담당 인계. | NOT_RUN |
| `25_순천고_2학기_기말_고2_확률과통계_유사-q18-solution` | `archive/tools/geometry-equation/production/plans/25_순천고_2학기_기말_고2_확률과통계_유사/q18-solution.plan.json` | main이 변수 표기를 X에서 실제 상자 무게 S로, 접근성 설명을 두 구간 1205~1250g·1250~1280g으로 갱신해 기존 언어 오류를 plan상 수정함. 기존 실패 SVG 원문이 없어 렌더 재확인은 미확정. | NOT_RUN |
