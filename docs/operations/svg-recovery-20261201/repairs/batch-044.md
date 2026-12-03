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


## 최신 round 2 판정 (2026-12-03)

- 기준 문서: `round2-handoff-20261203.md`. 인계된 22개 입력 plan SHA-256은 이 브랜치 HEAD에서 **22/22 일치**했다. 이 절의 판정이 같은 문항·역할의 과거 행보다 최신이다.
- 최신 원문 기준: `origin/main` `3cdb6c2d4663bc6763b27f8ee71c51eee338efa8`; 발문·보기·정답·해설을 이 tree에서 다시 확인했다. 공식 plan-lint는 이 main의 엔진/스크립트로 실행했다.
- 범위: 이 배치 21건 중 플랜 수정 20건, 보류 1건. #4247/#4248 병합 대기 28건 및 해결/유지 판정은 제외했다. 수정 플랜은 얕은/전체 lint 모두 PASS라 **재렌더 대기**다. 보류 플랜은 변경하지 않아 lint NOT_RUN이다.
- 공식 검사: `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow <수정 플랜>` → 20/20 OK, FAIL 0, SKIP 0, exit 0; `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs <수정 플랜>` → 20/20 OK, FAIL 0, SKIP 0, exit 0. Full은 잠금 NotoSansKR SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252` 및 잠금 Node/Python 의존성을 사용했다.
- SVG 재렌더·PNG/학생 화면 확인·JS 연결·엔진/문항 본문 변경·main 병합: NOT_RUN (요청 범위 밖).

| 문항·역할 | 원래 최신 실패/보류 사유 | 수정 내용 또는 보류에 필요한 변경 | shallow / full | 수정 플랜 경로 | 최종 plan SHA-256 | 상태 |
| --- | --- | --- | --- | --- | --- | --- |
| `23_강남여고_1학기_중간_고2_수학I_유사-q19-solution` | 렌더 실패: compose / LAYOUT_INVENTORY_INCOMPLETE / tick-x-10-label | x=10 눈금은 보존하고 라벨을 위쪽으로 유도해 tick-x-10-label 자리 충돌을 피함. | PASS / PASS | `archive/tools/geometry-equation/production/plans/23_강남여고_1학기_중간_고2_수학I_유사/q19-solution.plan.json` | `e454c93aa2e59dc52c9ae9d0f720aca6c4bb9b43d98e9db4d072cf62d0f9e8c8` | 재렌더 대기 |
| `21_신흥중_2학기_기말_중2_유사-q7-solution` | 렌더 실패: compose / DIMENSION_CROSSES_STROKE / DIMENSION_CROSSES_STROKE:dAC:rC, DIMENSION_CROSSES_STROKE:dCE:rC | AC·CE 길이 치수선을 BAR로 바꾸고 보조선을 끄며 바깥쪽으로 배치해 C의 직각 표시와 교차하지 않게 함. | PASS / PASS | `archive/tools/geometry-equation/production/plans/21_신흥중_2학기_기말_중2_유사/q07-solution.plan.json` | `cc8ca8d622aefd078a0677156604a2a794b5e382921e2194bdca6dbf841dedc3` | 재렌더 대기 |
| `24_향림중_2학기_중간_중2_유사-q17-solution` | 렌더 실패: compose / REGION_LEADER_NO_INNER_SPOT / rIBE-label | 작은 △IBE 넓이 라벨에 강제 LEADER를 제거해 영역 안쪽 자동 배치를 허용함. | PASS / PASS | `archive/tools/geometry-equation/production/plans/24_향림중_2학기_중간_중2_유사/q17-solution.plan.json` | `514347285a88f5fae8ec2944772cd416107efad7d6b5f1405738b0964c795370` | 재렌더 대기 |
| `24_향림중_2학기_중간_중2_유사-q23-solution` | 렌더 실패: compose / LAYOUT_INVENTORY_INCOMPLETE / aACD-label | ∠ACD 라벨의 강제 지시선을 풀어 자동 배치로 바꾸고 캔버스를 720×600으로 넓힘. | PASS / PASS | `archive/tools/geometry-equation/production/plans/24_향림중_2학기_중간_중2_유사/q23-solution.plan.json` | `c9aab53aa087e79caaacad0ca00788e20d96dd05939edb7b4abf864fdd1631d1` | 재렌더 대기 |
| `23_강남여고_1학기_중간_고2_수학I_유사-q20-solution` | 렌더 실패: compose / LAYOUT_INVENTORY_INCOMPLETE / overlay-line-lone-equation | y=−2 보조선 식 라벨을 END에 두고 x 뷰포트 오른쪽 여백을 늘림. | PASS / PASS | `archive/tools/geometry-equation/production/plans/23_강남여고_1학기_중간_고2_수학I_유사/q20-solution.plan.json` | `1f48d8616ae7bfe151fded47c25c39d71f29e1012a90383f228601358dc71940` | 재렌더 대기 |
| `23_금당고_1학기_중간_고2_수학I_유사-q16-solution` | 렌더 실패: compose / LAYOUT_INVENTORY_INCOMPLETE / overlay-callout-cZ | 오른쪽 아래에 여유가 있는 cZ callout을 SE 방향으로 배치함. | PASS / PASS | `archive/tools/geometry-equation/production/plans/23_금당고_1학기_중간_고2_수학I_유사/q16-solution.plan.json` | `3e6f5dc2e2ab71ffb6c5f89ddce20a8f09234c322cb3c5dd3ecf8293749b2ac4` | 재렌더 대기 |
| `23_매산중_1학기_기말_중2_유사-q24-solution` | 렌더 실패: compose / LABEL_NEAREST_CURVE_MISMATCH / LABEL_NEAREST_CURVE_MISMATCH:curve-g-equation | 잘못 인접 곡선으로 판정된 g의 방정식 라벨만 숨겨 curve-g-equation 오독을 없앰; 곡선 자체와 보조선은 보존. | PASS / PASS | `archive/tools/geometry-equation/production/plans/23_매산중_1학기_기말_중2_유사/q24-solution.plan.json` | `e6ff08497feab46812ebbbe05af09dec6f214c150d78044e83e09ebf5f77f7df` | 재렌더 대기 |
| `23_이수중_2학기_중간_중2_유사-q23-solution` | 렌더 실패: compose / LAYOUT_INVENTORY_INCOMPLETE / dAB-label, dBH-label | 공통점 B 부근 dAB·dBH 치수선을 AUTO offset 64px로 바깥에 분리함. | PASS / PASS | `archive/tools/geometry-equation/production/plans/23_이수중_2학기_중간_중2_유사/q23-solution.plan.json` | `9de9cf46d25ab65c59333e31c9cd00030db20bfad9c4b0eb83435aa764e3534e` | 재렌더 대기 |
| `23_향림중_2학기_중간_중2_유사-q24-solution` | 렌더 실패: compose / LAYOUT_INVENTORY_INCOMPLETE / E-name | 가까운 E/F 이름을 위·아래로 나누고 캔버스를 720×600으로 확장함. | PASS / PASS | `archive/tools/geometry-equation/production/plans/23_향림중_2학기_중간_중2_유사/q24-solution.plan.json` | `f735012d59d14b72c8ba87f0d5750aa37ba1b130f5ab0094a753663c478bfe9e` | 재렌더 대기 |
| `21_신흥중_2학기_기말_중2_유사-q9-solution` | 렌더 실패: compose / LAYOUT_INVENTORY_INCOMPLETE / dAB-label, dBC-label, dDE-label, dIH-label, I-name | dAB·dBC·dDE·dIH 치수선을 AUTO offset으로 분리하고 I 이름을 오른쪽 빈 공간으로 유도함. | PASS / PASS | `archive/tools/geometry-equation/production/plans/21_신흥중_2학기_기말_중2_유사/q09-solution.plan.json` | `4be91387748b961bf4fce283fc2a44cea29f968d9aadd6297d536e277316cfe6` | 재렌더 대기 |
| `21_연향중_2학기_기말_중2_유사-q10-solution` | 렌더 실패: compose / REGION_LEADER_NO_INNER_SPOT / target-label | 작은 △GG′C 영역 값 라벨의 강제 LEADER를 제거해 자동 내부 배치를 허용함. | PASS / PASS | `archive/tools/geometry-equation/production/plans/21_연향중_2학기_기말_중2_유사/q10-solution.plan.json` | `ce55b60d2fc76eb07099a79d12351d7a52a5853caefbc67ab1f619cf5c2072b4` | 재렌더 대기 |
| `23_매산중_1학기_기말_중2_유사-q22-solution` | 렌더 실패: compose / LAYOUT_INVENTORY_INCOMPLETE / count3 | 세 육각형 오른쪽 위 빈 공간으로 세 번째 개수 라벨을 옮김. | PASS / PASS | `archive/tools/geometry-equation/production/plans/23_매산중_1학기_기말_중2_유사/q22-solution.plan.json` | `a1d5199327c4cdc6f132994e4097b192aff8d75c98ff4a2f45a93cd8190754af` | 재렌더 대기 |
| `23_강남여고_1학기_중간_고2_수학I_유사-q11-solution` | 게시 보류: 주기 4가 중요한데 두 폭 그래프에 x 눈금이나 한 주기의 시작·끝 표시가 없어 그림에서 주기를 확인하기 어렵다. | 한 주기 구간을 x=−1부터 3까지로 눈금화하고 표시 창을 −2부터 4까지 넓혀 주기 4를 읽게 함. | PASS / PASS | `archive/tools/geometry-equation/production/plans/23_강남여고_1학기_중간_고2_수학I_유사/q11-solution.plan.json` | `298cfb1102933a6452c9429a2f4608a147726286f6334a4a57fe9275a2dfeef3` | 재렌더 대기 |
| `23_신흥중_2학기_중간_중2_유사-q7-problem` | 게시 보류: alt는 B와 D의 직각을 표시한다고 하나 실제 두 화면 그림에서 두 수직점 모두 직각 표시가 확인되지 않는다. | 주어진 두 직각(B,D)을 기존 직각 사각형 표식과 90° 라벨로 함께 표시해 두 폭에서 식별되도록 함. | PASS / PASS | `archive/tools/geometry-equation/production/plans/23_신흥중_2학기_중간_중2_유사/q07-problem.plan.json` | `73069f794a45a9f11f34b83cb2c2690f07d04cab56c4e83daa4063172254e4b5` | 재렌더 대기 |
| `23_연향중_2학기_중간_중2_유사-q11-problem` | 게시 보류: AC 전체 길이 8cm가 대각선 중심 E의 오른쪽 EC 구간에 붙어 EC=8cm로 오인할 수 있다. | AC 전체 길이 치수를 INLINE에서 BAR로 바꾸어 EC 조각에 붙어 보이지 않게 함. | PASS / PASS | `archive/tools/geometry-equation/production/plans/23_연향중_2학기_중간_중2_유사/q11-problem.plan.json` | `48149b7d1a7213843ee00799133930bdd4190d5594648116ee4d7877b63779d7` | 재렌더 대기 |
| `24_향림중_2학기_중간_중2_유사-q18-solution` | 게시 보류: 일반 평행사변형의 임의 배치임에도 실물에서 직사각형과 45°를 제시하고 예시임을 밝히지 않아 주어진 조건으로 오해할 수 있다. | 직사각형 배치를 길이 AD=7·CD=11인 비직각 평행사변형으로 교체하고 45°를 제거, 실제 같은 두 각(약 58.52°) 표식과 주어진 치수를 반영함. | PASS / PASS | `archive/tools/geometry-equation/production/plans/24_향림중_2학기_중간_중2_유사/q18-solution.plan.json` | `586bf4714bf71d1c417a5102a243488071b29533aeab2ddf9b45d5082c4c98cd` | 재렌더 대기 |
| `23_강남여고_1학기_중간_고2_수학I_유사-q18-solution` | 게시 보류: 풀이의 교점 A·B가 실제 그래프에 좌표만 있고 이름이 없어 내분 관계와 풀이 문장을 연결하기 어렵다. | 내분 관계의 두 교점 A,B에 점 이름과 좌표를 함께 표시함. | PASS / PASS | `archive/tools/geometry-equation/production/plans/23_강남여고_1학기_중간_고2_수학I_유사/q18-solution.plan.json` | `eb11a4f9ba3f90ffe4feb110530f6e79ea2ec65a3b0c12ce30fc0b63e3705614` | 재렌더 대기 |
| `23_강남여고_1학기_중간_고2_수학I_유사-q20-problem` | 게시 보류: y=m 선이 x축과 겹쳐 m=0인 것처럼 보이고 오른쪽 로그곡선이 y=m에 이르지 않아 발문에서 지정한 교점 D가 그림에 성립하지 않는다. | 보류: 정확한 로그곡선·점근선·y=m과 네 점·같은 세 간격을 함께 나타내면 유일한 k,m이 그림에 인코딩됨. 풀이 단서 없는 개략도를 지원하는 엔진 기능 또는 문항 본문 재설계가 필요함. | NOT_RUN (보류) / NOT_RUN (보류) | `archive/tools/geometry-equation/production/plans/23_강남여고_1학기_중간_고2_수학I_유사/q20-problem.plan.json` | `e0700a0e4f7a5cae903078c7a4dc45b26ae1156948df14b90fecbf52a558e763` | 보류 |
| `23_매산중_1학기_기말_중2_유사-q20-solution` | 게시 보류: 동생의 결승점 (180,1200)과 달리 형의 결승점 C(150,1200)은 점만 있어 두 사람의 결승 시각을 그림에서 비교하기 어렵다. | 형·동생 결승점 C(150,1200), B(180,1200)에서 시간축까지 각각 점선을 내려 두 결승 시각을 모두 비교하게 함. | PASS / PASS | `archive/tools/geometry-equation/production/plans/23_매산중_1학기_기말_중2_유사/q20-solution.plan.json` | `5ea9a65bed3efa819ff3e3668220288f5a19f735f6d00ed943cdcd3e2098b642` | 재렌더 대기 |
| `23_연향중_2학기_중간_중2_유사-q2-solution` | 게시 보류: LANG_OR_ALT_FAIL | LANG_OR_ALT_FAIL에 맞춰 대체 설명을 한 줄의 쉬운 한국어로 다듬음. | PASS / PASS | `archive/tools/geometry-equation/production/plans/23_연향중_2학기_중간_중2_유사/q02-solution.plan.json` | `76ff693b79807f54cf4485964d588a2610ef3ca13ffd14ee0e92cc14a6cc8da8` | 재렌더 대기 |
| `23_강남여고_1학기_중간_고2_수학I_유사-q6-solution` | 게시 보류: 대체 텍스트는 수평 점선이 x=2/3에서 끝나고 y축까지 이어지지 않는다고 하나 실물 점선은 x=2/3을 지나 왼쪽으로 이어진다. 표시와 설명을 일치시켜야 한다. | 실제 수평 점선이 P에서 y축까지 이어지는 것에 맞춰 대체 설명을 수정함. | PASS / PASS | `archive/tools/geometry-equation/production/plans/23_강남여고_1학기_중간_고2_수학I_유사/q06-solution.plan.json` | `66929fa502b7f3bab64975302641293f6d4f6e180f2dd1266a8d462a64729159` | 재렌더 대기 |

## 후속 재렌더 보정 후보 (2026-12-03)

- `23_강남여고_1학기_중간_고2_수학I_유사-q19-solution`: 직전 plan SHA-256 `e454c93aa2e59dc52c9ae9d0f720aca6c4bb9b43d98e9db4d072cf62d0f9e8c8`의 공식 재렌더가 `LAYOUT_INVENTORY_INCOMPLETE:tick-x-10-label`로 실패했다. x 표시 창을 `[-0.5,12.5]`로 좁히고 효과가 없던 라벨 힌트를 제거했다. 눈금 6·8·10·12와 세 점·두 곡선은 보존했다. 변경 plan 원본 SHA-256 `a4c238067690c9658c619fdfa265c3d2ebd45c97f2118612b62c0b927bd128e9`.
- 현행 엔진 `5b9d259f3dbb54182b1e1dfefa7480b23b7add49`의 공식 plan-lint shallow / full 각각 1/1 OK, FAIL 0, SKIP 0. 재렌더·실물·학생 화면 검수는 **NOT_RUN**, 이 후보는 통과나 게시 판정이 아니다.
- q19 후보 `a4c238067690c9658c619fdfa265c3d2ebd45c97f2118612b62c0b927bd128e9` 재렌더에서 눈금 배치는 통과했으나 `OVERLAY_LABEL_TEXT_MISMATCH:h`가 발생했다. 수평선의 식을 발문 그대로 `y=-b/2`로 표기해 실제 값 `b=3√3`과 동일한 선을 보존했다. 새 원본 SHA-256 `a9cf88406bf14c82ce35d178ea155e652ee97495fd16ad8b82f4c355d59b99c9`; 공식 shallow/full 각 1/1 OK. 재렌더·화면 확인 NOT_RUN.
- q06 해설: 실제 렌더의 수평 점선은 보이는 y축이 아니라 왼쪽 테두리에서 끝난다. 대체 설명과 계획 설명의 y축 언급을 고쳤다. 원본 SHA-256 `8af4d27a8316e24dbdbad9d98128d23240820b1b10dc53de899079b1c0d3952d`; 5b9d259f 엔진 shallow/full 각 1/1 OK. 재렌더 및 화면 가독성 재검 NOT_RUN.
- 강남여고 q20 해설: `overlay-line-lone-equation` 실패에 점근선 x=1/216 라벨의 시작점 배치를 지정했다. SHA-256 `bc0d52c2a58416a8b23a6da8a593c9b3c6fafba302194d36a815c705e6dc0796`.
- 금당고 q16 해설: `overlay-callout-cZ` 실패에 교육용 예시를 a=36/25, k=2로 다시 계산하고 창과 callout을 조정했다. 네 지수값과 비교는 유지한다. SHA-256 `e742598d6fa6a2420fd9151477ec82a06d5e47f90b0353c85d688b1b1fde6525`.
- 매산중 q20 해설: `LABEL_NEAREST_CURVE_MISMATCH:curve-f-equation` 실패에 곡선 표시를 f,g로 단축하고 f(x)=5x+300, g(x)=8x와 각 사람의 대응을 캡션·대체 설명에 유지했다. SHA-256 `63943353fcfb5914f228fcc599ea43e5a272cf81283ddca6b45384b2ae5d0810`.
- 위 3건 5b9d259f 공식 lint shallow/full 각 3/3 OK, FAIL/SKIP 0. 실제 재렌더·학생 화면 검수 NOT_RUN.
- 신흥중 q7 해설: 교차·클리핑 실패에 AC·CE 13cm 치수를 각각 별도 선분 callout으로 옮기고 캔버스를 확장했다. 원래 선분·합동·직각 표식은 유지한다. 원본 SHA-256 `9cc6b2bd4af8f31a4cbc9507fd6635dac733ee0b680d3009b9fb27af81a9d24d`.
- 연향중 q10 해설: 영역 값 target-label 배치 실패에 720×600 캔버스로 넓혔다. 영역과 값은 보존한다. 원본 SHA-256 `91da813b3fc1eb1cf3e7f49fd31592e4cf812e10c185523b63e202597c1bdc70`.
- 위 2건 5b9d259f 공식 lint shallow/full 각 2/2 OK, FAIL/SKIP 0. 재렌더·학생 화면 확인 NOT_RUN.
- 향림중 q23 해설: aACD 각 라벨 배치 실패에 C에서 50°·100°를 같은 반직선 관계의 별도 각 callout으로 옮겼다. SHA-256 `83d858d665a158087c022c7b2a1a8018b3def0dded57137a1245e65b621bdd7f`.
- 신흥중 q9 해설: 네 치수 라벨 미배치에 BC=12, DE=8, IH=3을 해당 점을 보존한 선분 callout으로 옮기고 AB·AC는 원 그림에 유지했다. SHA-256 `9e6b49a2774652c407ae48c92c5f7e4d7f0de3fddf8e3f19187b3e4e7f700af4`.
- 위 2건과 batch45 q12는 5b9d259f 공식 lint shallow/full 각 3/3 OK, FAIL/SKIP 0. 재렌더·화면 확인 NOT_RUN.
- 추가 초안 4건을 현행 발문·풀이와 대조하고 공식 lint shallow/full 각 4/4 OK로 확인했다. 실행 렌더·학생 화면은 NOT_RUN이며 문제 q11의 렌더 identity surface 표기는 문제 역할로 확인 필요.
  - 연향중 q11 문제: AC=8을 A-E-C 별도 선분에 유지, 답과 풀이 단서는 노출하지 않음. SHA-256 `fd05a91789cdfb236c2411f8c9dfc47832927de830046b19ff1cfbf32f3fa411`.
  - 이수중 q23 해설: AB=8과 BH=7을 각각 별도 선분으로 표시. SHA-256 `d570f38d745b74b3b20b65dd95e22a539afcddacce7e871fc6a44a27fae81249`.
  - 향림중 2023 q24 해설: B-E-F-C 별도 선분에 BF=7, CE=7, EF=3을 보존. SHA-256 `b8b0766d95b883b85daea5665d1e17bde60c6e8905b6feef3f51d1be779b91b3`.
  - 향림중 2024 q17 해설: 좁은 영역의 값 6을 유지하고 캔버스 확대. SHA-256 `f56917b4f4ad69859897fb8b6e35de74d60d348e54f2999bd439de3267c3abfb`.
- 강남여고 q20 해설 후보 `bc0d52c2...`는 공식 재렌더에서 `overlay-line-lone-equation` 미배치가 재발했다. 두 점근선은 l1·l2로 짧게 표시하고 정확한 x=1/216, x=1/24 식을 캡션과 대체 설명에 남겼다. 원본 SHA-256 `8ee854d124ff1e82859b181e4fa3b4ef331dd8a2bff2bf4191777af6f93fb57a`; 5b9d259f 공식 shallow/full 각 1/1 OK. 재렌더·화면 확인 NOT_RUN.
- 향림중 2024 q23 해설: 수정본 `83d858d...`의 재렌더에서 aCBE(10°) 배치가 실패했다. B의 10°·20°를 같은 반직선으로 별도 각 callout에 보존했다. SHA-256 `11eb3f3740d4b90af87e498cb80905a6441f8e646ee8576ad237d1e13de598e8`, shallow/full 각 1/1 OK.
- 신흥중 q9 해설: 수정본 `9e6b49a...`에서 dAB·dAC가 미배치되어 치수선 두 개를 삼각형 외부 쪽으로 옮겼다. SHA-256 `1f5e00fd690dc5ec29241282ceb109f1556e391e4504cece2a735e0c3b8108a8`.
- 이수중 q23 해설: 수정본 `d570f38...`에서 F 이름 미배치되어 NE 방향을 우선하도록 했다. 재시도 중 평행 표식 감사 실패가 있었으므로 실제 렌더에서 함께 재확인한다. SHA-256 `e13ece9b662e108b085f2db4eff8442872b515253859dd0294d3a8fc54b6f895`.
- 뒤 두 건의 공식 shallow/full 각 2/2 OK. 세 건의 재렌더·학생 화면 확인 NOT_RUN.
- 향림중 2023 q24 해설 수정본 `b8b0766...` 재렌더에서 분리된 BF·CE 치수선 상호 교차와 EF 라벨 소유 모호성이 발견됐다. 7·7·3 치수를 유지하고 직선형 BAR 치수선을 양쪽에 배치했다. SHA-256 `4349ba48da310e15152d596493ae8757976623657463f81a0f151a45d7ad5c0b`, 공식 shallow/full 각 1/1 OK. 재렌더·화면 검수 NOT_RUN.
- q06 해설 `8af4d27...`은 공식 렌더·시각 판정 후 휴대폰 observer에서 x=4/3 눈금 지시선 끝·축 정렬 오류가 확인됐다. 동일 교점 P의 좌표 `(4/3,2)` 표기는 유지하고 중복 x축 눈금만 제거했다. 원본 SHA-256 `de84cb17738ba71740bd515493118d524dc3697f0429fa5011b6bbc3146fe008`; 5b9d259f shallow/full 각 1/1 OK. 새로운 판본의 좌표 가독성·휴대폰 observer 및 재렌더 NOT_RUN.

## 운영 반영 확인 (후속 검수 2026-12-03)

- PR #4286, merge `3cce256519085c2722ab1688a90f9e1631086174`: 강남여고 수학I 유사 q11·q18 해설, 매산중 1기말 q22 해설 반영.
- PR #4289, merge `7f6d583d15bae5e43261e73ff52c5db359885207`: 매산중 q24·q20, 연향중 2중간 q2, 향림중 2중간 q18, 금당고 수학I q16, 신흥중 2기말 q7, 연향중 2기말 q10 해설 반영. 각 행의 공식 렌더·독립 실물 판정은 출고 영수증 참조.
- 현재 후속 수정본과 #4289의 입력 SHA가 일치한 행: 금당 q16 `e742598d6fa6a2420fd9151477ec82a06d5e47f90b0353c85d688b1b1fde6525`; 매산 q20 `63943353fcfb5914f228fcc599ea43e5a272cf81283ddca6b45384b2ae5d0810`; 신흥 q7 `9cc6b2bd4af8f31a4cbc9507fd6635dac733ee0b680d3009b9fb27af81a9d24d`; 연향 q10 `91da813b3fc1eb1cf3e7f49fd31592e4cf812e10c185523b63e202597c1bdc70`. 이 행들은 재게시 대상에서 제외한다.
- q6은 새 plan `de84cb17738ba71740bd515493118d524dc3697f0429fa5011b6bbc3146fe008`의 공식 재렌더·phone observer 및 좌표 가독성 확인 전 HOLD. 배포·CI 결과는 여기서 확인하지 않았다.

### 재시도 후 추가 보정 후보 (2026-12-03)

- `23_강남여고_1학기_중간_고2_수학I_유사-q20-solution`: 점근선 이름을 그림에서 제거하되 좌우 및 두 식을 캡션에 명시. plan SHA-256 `dd3e72d7a7dbeff3e0c6d84c506b1e949dfb8d180790145cd55ec182cad603bc`.
- `23_이수중_2학기_중간_중2_유사-q23-solution`: BC=12 전체 치수 분리 및 F 이름 방향 조정. plan SHA-256 `f0ea50060791783cc6af0252a2948ef061a2e567deb4924783ac5405818658b2`.
- `24_향림중_2학기_중간_중2_유사-q23-solution`: B 10°·20°를 각각, C의 각을 별도 각 그림으로 분리. plan SHA-256 `236ae5f4eded404c4c1cb62ba8d2668c97e3757a907495dac0f7d00a2b4303f0`.
- 현행 5b9d259f 공식 lint shallow/full 각 18/18 OK. 위 후보의 실제 재렌더·학생 화면·문제 슬롯 또는 기존 시각 HOLD 해소 확인은 NOT_RUN.

### #4294 운영 반영 확인 (2026-12-03)

- PR #4294 merge `5f873d98075811186659e4eadc966267008a6afe`. 아래는 출고 영수증의 승인 행·plan 및 SVG SHA-256이다. 공식 렌더·독립 학생 화면 검수 및 출고 판정은 해당 영수증 기준이며 CI·배포는 별도 확인.
- `23_강남여고_1학기_중간_고2_수학I_유사-q19-solution`: plan `a9cf88406bf14c82ce35d178ea155e652ee97495fd16ad8b82f4c355d59b99c9`; SVG `cc12f2c3e29ba08e47fdc69f5a0841712da53757b51611981b35e0705ffad7b9`.
- `23_강남여고_1학기_중간_고2_수학I_유사-q6-solution`: plan `de84cb17738ba71740bd515493118d524dc3697f0429fa5011b6bbc3146fe008`; SVG `09a0184b43e0089c656f7b0cd46bc9278f0e716c17e84ce4bc72c2a357486dd3`.
- `23_향림중_2학기_중간_중2_유사-q24-solution`: plan `4349ba48da310e15152d596493ae8757976623657463f81a0f151a45d7ad5c0b`; SVG `55940e54e83f10179199e709968a86fca3d8efc769597a5ab7ce98154edc6ed7`.
- q6은 이전 phone 눈금 관측 오류 뒤 새 plan `de84cb17738ba71740bd515493118d524dc3697f0429fa5011b6bbc3146fe008`이 출고된 최신 판정으로 위 과거 HOLD를 대체한다.

### #4296 운영 반영 확인 (2026-12-03)

- PR #4296 merge `71f9589cabb2e5918a8aed9f33841f115ea63fae`; 출고 영수증의 승인 plan·SVG SHA-256을 기록한다. CI·배포는 별도 확인.
- `21_신흥중_2학기_기말_중2_유사-q9-solution`: plan `1f5e00fd690dc5ec29241282ceb109f1556e391e4504cece2a735e0c3b8108a8`; SVG `b2f6fc3e173bb376741a4d05bb2ce794dfdc9c7171ef8af9983e8aad9d588465`.

## 운영 병합 #4299

독립 화면 검수 APPROVE, merge `babf027ba121b78058c220246ac879027630424a`. 배포 결과 별도 확인.

- `23_신흥중_2학기_중간_중2_유사-q7-problem`: plan SHA-256 `73069f794a45a9f11f34b83cb2c2690f07d04cab56c4e83daa4063172254e4b5`; SVG SHA-256 `9839fdc0ba591da30aafee373e4334e03390bf932da3cf30cf5fa6475c4b056d`.
- `23_연향중_2학기_중간_중2_유사-q11-problem`: plan SHA-256 `fd05a91789cdfb236c2411f8c9dfc47832927de830046b19ff1cfbf32f3fa411`; SVG SHA-256 `79405999020867771712b0afd6e7b0701e10c414306cfb43ec2d953abe335fea`.
