# SVG batch 44 plan repair receipt

- Batch source: `docs/operations/svg-recovery-20261201/batch-044.md` (preserved)
- Render baseline: `646badd54759dedc4c5317fd68ca63d0f8485b3b`
- Latest main for JS, plans, AUTHOR_GUIDE and official lint: `a0249d65a0a390b62ea928879ef2e2dd6d8da569`
- Handoff branch base after peer-receipt fast-forward: `e89a0acc740f0f796d7b4e83c9f648be16a1de92`
- AUTHOR_GUIDE SHA-256: `1d23daf14d7333dc43c5a48b0d405d4f320499eb21c5fa3ddcef52307b794a57`
- Official plan-lint SHA-256: `bd0d82ee2fba9d5b9a528cfc4344a5dadf01a71a4252a52b521237bf48d585d7`
- Triage: all 45 plan paths matched the render-baseline versions on latest main. Compared 40 distinct exam/question pairs in current JS; q18 and q21 only changed image metadata that points to problem SVGs. Question content, answer, and solution did not change.
- Scope: the 45 plans were absent from the handoff branch, copied from latest main, and repaired here. Exam JS, engine code, and source batch MD were not edited.

## Official plan-lint

- Script from latest main: `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`.
- Shallow: 45 plans; OK 45, FAIL 0, SKIP 0 (exit 0).
- Full: 45 plans; OK 45, FAIL 0, SKIP 0 (exit 0).
- Chromium/render, screenshot, student-browser review, JS linkage, engine edits, and main merge: NOT_RUN; visual confirmation remains with the render owner.
- The original batch MD and peer receipts were preserved.

## Repairs

| 문항 키 | plan 경로 | 수정 요약 | shallow / full | 남은 사유 |
| --- | --- | --- | --- | --- |
| `23_강남여고_1학기_중간_고2_수학I_유사-q2-solution` | `archive/tools/geometry-equation/production/plans/23_강남여고_1학기_중간_고2_수학I_유사/q02-solution.plan.json` | 좌표 작도에 정상화 x축 단위점 X를 추가하고 y축 방향점을 내부 보조점으로 바꿔 삼각함수 값과 사분면을 나타냈다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_강남여고_1학기_중간_고2_수학I_유사-q11-solution` | `archive/tools/geometry-equation/production/plans/23_강남여고_1학기_중간_고2_수학I_유사/q11-solution.plan.json` | 전체 실수 정의역의 한 주기를 보이도록 displayWindowX를 설정하고 지원되지 않는 keyPoints를 제거했다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_강남여고_1학기_중간_고2_수학I_유사-q15-problem` | `archive/tools/geometry-equation/production/plans/23_강남여고_1학기_중간_고2_수학I_유사/q15-problem.plan.json` | 문제 그림에서 정답 방향을 숨기도록 단위 원과 대표 방향을 쓰고 비례하지 않는 개략도라고 명시했다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_강남여고_1학기_중간_고2_수학I_유사-q15-solution` | `archive/tools/geometry-equation/production/plans/23_강남여고_1학기_중간_고2_수학I_유사/q15-solution.plan.json` | 좌표축 단위점 X와 내부 y방향 보조점을 추가해 풀이용 좌표 그림의 기준 프레임을 완성했다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_강남여고_1학기_중간_고2_수학I_유사-q19-problem` | `archive/tools/geometry-equation/production/plans/23_강남여고_1학기_중간_고2_수학I_유사/q19-problem.plan.json` | 정답 a,b와 정삼각형 좌표를 쓰던 문제 그림을 수치 없는 두 곡선·기준선 개략도로 바꿨다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_강남여고_1학기_중간_고2_수학I_유사-q19-solution` | `archive/tools/geometry-equation/production/plans/23_강남여고_1학기_중간_고2_수학I_유사/q19-solution.plan.json` | 잘못된 labelValues를 없애고 풀이용 기준선 라벨을 ASCII 수식으로 직접 지정했다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_금당고_1학기_중간_고2_수학I_유사-q8-problem` | `archive/tools/geometry-equation/production/plans/23_금당고_1학기_중간_고2_수학I_유사/q08-problem.plan.json` | 원 반지름 5는 보존하고 y=-3을 숨긴 하반원 대표점 개략도로 바꿨다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_신흥중_2학기_중간_중2_유사-q3-solution` | `archive/tools/geometry-equation/production/plans/23_신흥중_2학기_중간_중2_유사/q03-solution.plan.json` | axisScale의 y 배율을 공식 정밀 문자열 0.02로 바꿨다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_신흥중_2학기_중간_중2_유사-q7-problem` | `archive/tools/geometry-equation/production/plans/23_신흥중_2학기_중간_중2_유사/q07-problem.plan.json` | 삼각형 변을 화면 선분으로 표현하고 점 작도용 무한 직선은 내부 보조로 분류했다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_신흥중_2학기_중간_중2_유사-q12-problem` | `archive/tools/geometry-equation/production/plans/23_신흥중_2학기_중간_중2_유사/q12-problem.plan.json` | 내심과 교점 작도용 직선들을 내부 보조로 바꿔 보이는 선분만 남겼다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_연향중_2학기_중간_중2_유사-q11-problem` | `archive/tools/geometry-equation/production/plans/23_연향중_2학기_중간_중2_유사/q11-problem.plan.json` | 겹친 정사각형의 실제 변 조각을 유지하고 교점 계산용 선들은 내부 보조로 분류했다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_연향중_2학기_중간_중2_유사-q21-problem` | `archive/tools/geometry-equation/production/plans/23_연향중_2학기_중간_중2_유사/q21-problem.plan.json` | 직선 l을 표시 선분 묶음으로 나타내고 계산용 직선은 내부 보조로 분류했다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_이수중_2학기_중간_중2_유사-q21-solution` | `archive/tools/geometry-equation/production/plans/23_이수중_2학기_중간_중2_유사/q21-solution.plan.json` | 점 이름과 충돌하던 각 표식 ID를 고유하게 바꾸고 안쪽 패널 원점은 파생 보조점으로 바꿨다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_이수중_2학기_중간_중2_유사-q22-solution` | `archive/tools/geometry-equation/production/plans/23_이수중_2학기_중간_중2_유사/q22-solution.plan.json` | 대각선 BD는 화면의 BE·ED 선분으로 표현하고 계산용 직선은 내부 보조로 분류했다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `21_신흥중_2학기_기말_중2_유사-q7-solution` | `archive/tools/geometry-equation/production/plans/21_신흥중_2학기_기말_중2_유사/q07-solution.plan.json` | 영역 값 169/2를 수식 라벨로 바꾸고 cm² 결과는 대체 설명에 기록했다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `24_향림중_2학기_중간_중2_유사-q17-solution` | `archive/tools/geometry-equation/production/plans/24_향림중_2학기_중간_중2_유사/q17-solution.plan.json` | 영역 값을 LEADER 위치로 보내고 그림 캡션을 답 없이 설명하는 문장으로 바꿨다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `24_향림중_2학기_중간_중2_유사-q18-solution` | `archive/tools/geometry-equation/production/plans/24_향림중_2학기_중간_중2_유사/q18-solution.plan.json` | 겹치거나 서로를 가로지르는 BC·BE 치수선을 제거하고 필요한 값은 대체 설명에 보존했다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `24_향림중_2학기_중간_중2_유사-q23-solution` | `archive/tools/geometry-equation/production/plans/24_향림중_2학기_중간_중2_유사/q23-solution.plan.json` | 혼잡한 ∠ACD 라벨을 각 바깥 지시선으로 배치했다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_강남여고_1학기_중간_고2_수학I_유사-q6-problem` | `archive/tools/geometry-equation/production/plans/23_강남여고_1학기_중간_고2_수학I_유사/q06-problem.plan.json` | 첫 로그함수의 점근선과 둘째 로그곡선 교점을 multi-curve plan으로 표현했다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_강남여고_1학기_중간_고2_수학I_유사-q18-solution` | `archive/tools/geometry-equation/production/plans/23_강남여고_1학기_중간_고2_수학I_유사/q18-solution.plan.json` | 혼잡한 x=4, y=4 눈금 라벨을 제거했다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_강남여고_1학기_중간_고2_수학I_유사-q20-problem` | `archive/tools/geometry-equation/production/plans/23_강남여고_1학기_중간_고2_수학I_유사/q20-problem.plan.json` | 풀이에서 얻은 k,m과 A–D 좌표를 문제 그림에서 숨기고 수치 없는 대표 개형으로 바꿨다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_강남여고_1학기_중간_고2_수학I_유사-q20-solution` | `archive/tools/geometry-equation/production/plans/23_강남여고_1학기_중간_고2_수학I_유사/q20-solution.plan.json` | B,C에 남서·남동 방향 지시선을 주고 뷰포트 여백을 늘렸다. | OK / OK | B,C 지시선과 여백 수정은 lint 통과; compose 재실행 전까지 B/C-name·axis-y 해소 여부 미확인. |
| `23_금당고_1학기_중간_고2_수학I_유사-q16-solution` | `archive/tools/geometry-equation/production/plans/23_금당고_1학기_중간_고2_수학I_유사/q16-solution.plan.json` | 겹치던 x=6, y=1 눈금과 혼잡한 W callout을 줄였다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_매산중_1학기_기말_중2_유사-q20-solution` | `archive/tools/geometry-equation/production/plans/23_매산중_1학기_기말_중2_유사/q20-solution.plan.json` | 점 C의 좌표 글자를 빼고 finish·교점 정보는 대체 설명에 정리했다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_매산중_1학기_기말_중2_유사-q24-solution` | `archive/tools/geometry-equation/production/plans/23_매산중_1학기_기말_중2_유사/q24-solution.plan.json` | 두 삼각형의 겹치는 높이 길이 라벨을 제거하고 길이는 대체 설명에 보존했다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_왕운중_2학기_중간_중2_유사-q7-solution` | `archive/tools/geometry-equation/production/plans/23_왕운중_2학기_중간_중2_유사/q07-solution.plan.json` | 배치되지 않던 호 BD 라벨을 제거하고 호 길이는 풀이 대체 설명에 남겼다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_이수중_2학기_중간_중2_유사-q23-solution` | `archive/tools/geometry-equation/production/plans/23_이수중_2학기_중간_중2_유사/q23-solution.plan.json` | 높이 BH 치수의 side를 오른쪽으로 옮겨 AB 치수와 소유 혼동을 줄였다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_향림중_2학기_중간_중2_유사-q13-problem` | `archive/tools/geometry-equation/production/plans/23_향림중_2학기_중간_중2_유사/q13-problem.plan.json` | 캔버스를 720×600으로 넓히고 EC=5 치수를 오른쪽으로 옮겼다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_향림중_2학기_중간_중2_유사-q24-solution` | `archive/tools/geometry-equation/production/plans/23_향림중_2학기_중간_중2_유사/q24-solution.plan.json` | 캔버스를 720×600으로 넓혀 점 E 이름 공간을 확보했다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `21_신흥중_2학기_기말_중2_유사-q9-solution` | `archive/tools/geometry-equation/production/plans/21_신흥중_2학기_기말_중2_유사/q09-solution.plan.json` | 대표 직각삼각형을 90도 회전하고 수선 높이 치수 sides를 재배치했다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `21_연향중_2학기_기말_중2_유사-q10-solution` | `archive/tools/geometry-equation/production/plans/21_연향중_2학기_기말_중2_유사/q10-solution.plan.json` | 영역 값 8을 LEADER 위치로 바꿨다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_연향중_2학기_중간_중2_유사-q2-solution` | `archive/tools/geometry-equation/production/plans/23_연향중_2학기_중간_중2_유사/q02-solution.plan.json` | 각 기호 문장을 다듬어 t, 2t, 3t 관계와 결론을 분명히 했다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `21_신흥중_2학기_기말_중2_유사-q5-solution` | `archive/tools/geometry-equation/production/plans/21_신흥중_2학기_기말_중2_유사/q05-solution.plan.json` | 접근성 설명에서 엔진 용어 CENTROID를 한국어 무게중심 설명으로 바꿨다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `24_향림중_2학기_중간_중2_유사-q16-solution` | `archive/tools/geometry-equation/production/plans/24_향림중_2학기_중간_중2_유사/q16-solution.plan.json` | 대칭 삼각형 대신 밑각 44°·64°인 비대칭 대표 사례를 쓰고 예시임을 밝혔다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_이수중_2학기_중간_중2_유사-q4-solution` | `archive/tools/geometry-equation/production/plans/23_이수중_2학기_중간_중2_유사/q04-solution.plan.json` | 원래 △ABC·△DEF와 붙인 뒤 △ABE를 3패널로 분리해 RHA 대응을 보였다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_향림중_2학기_중간_중2_유사-q13-solution` | `archive/tools/geometry-equation/production/plans/23_향림중_2학기_중간_중2_유사/q13-solution.plan.json` | △BDM, △CEM과 전체 도형을 3패널로 분리했다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_향림중_2학기_중간_중2_유사-q14-solution` | `archive/tools/geometry-equation/production/plans/23_향림중_2학기_중간_중2_유사/q14-solution.plan.json` | ∠OAB=23° 라벨을 해당 각 바깥 지시선으로 배치했다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `21_신흥중_2학기_기말_중2_유사-q20-solution` | `archive/tools/geometry-equation/production/plans/21_신흥중_2학기_기말_중2_유사/q20-solution.plan.json` | 도수표 변수 라벨을 발문과 해설에 맞춰 x,y로 통일했다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `21_신흥중_2학기_기말_중2_유사-q21-solution` | `archive/tools/geometry-equation/production/plans/21_신흥중_2학기_기말_중2_유사/q21-solution.plan.json` | BF=17 치수선을 hypotenuse BF 위쪽으로 옮겼다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `24_향림중_2학기_중간_중2_유사-q20-solution` | `archive/tools/geometry-equation/production/plans/24_향림중_2학기_중간_중2_유사/q20-solution.plan.json` | 대체 설명에만 있던 AB=10, CD=6 밑변 치수를 그림에 추가했다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_강남여고_1학기_중간_고2_수학I_유사-q16-solution` | `archive/tools/geometry-equation/production/plans/23_강남여고_1학기_중간_고2_수학I_유사/q16-solution.plan.json` | 캡션과 대체 설명에서 그림이 로그함수가 아니라 진수 t=x²−6x+18의 포물선임을 명시했다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_강남여고_1학기_중간_고2_수학I_유사-q21-solution` | `archive/tools/geometry-equation/production/plans/23_강남여고_1학기_중간_고2_수학I_유사/q21-solution.plan.json` | AQ의 오독되는 선분 라벨을 제거하고 AQ=√3r/2 관계를 대체 설명에 남겼다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_강남여고_1학기_중간_고2_수학I_유사-q6-solution` | `archive/tools/geometry-equation/production/plans/23_강남여고_1학기_중간_고2_수학I_유사/q06-solution.plan.json` | 접근성 설명을 점선이 y축이 아닌 x=2/3 수직 점근선까지만 이어진다고 정확히 고쳤다. | OK / OK | 플랜 대체 설명은 수정했으며 실제 SVG의 접근성 표시 재확인은 렌더 담당 후속. |
| `23_매산중_1학기_기말_중2_유사-q22-solution` | `archive/tools/geometry-equation/production/plans/23_매산중_1학기_기말_중2_유사/q22-solution.plan.json` | 문제에 없는 성냥개비 길이 a를 제거하고 세 육각형 16개 결과 라벨을 추가했다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
| `23_왕운중_2학기_중간_중2_유사-q14-solution` | `archive/tools/geometry-equation/production/plans/23_왕운중_2학기_중간_중2_유사/q14-solution.plan.json` | 대표 중점 도형과 닮음 삼각형 CEF·CBD를 3패널로 분리했다. | OK / OK | 렌더 재검 NOT_RUN; plan-lint만으로 실제 화면 배치 통과를 확정할 수 없으며 렌더 담당 확인이 남았다. |
