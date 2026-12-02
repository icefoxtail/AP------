# SVG 배치 10 플랜 수리 기록

- 수리 기준 main: `a1a710059a08e73180179847b8c63023657e8cb3`
- 수리 시작 전 handoff 원격: `d62714c66fc679e4c43a178704c0dc1164c73d79`
- 공식 검사: `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`
- 최종 shallow: **15/15 OK, FAIL 0, SKIP 0, 종료 코드 0**
- 최종 full: **15/15 OK, FAIL 0, SKIP 0, 종료 코드 0**
- 한국어 글꼴: `NotoSansKR.ttf`, SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`
- 렌더·PNG·시험지 JS 연결: `NOT_RUN` (렌더 담당 범위)
- lint 이력: 첫 shallow에서 q07 두 플랜이 `UNMARKED_POINT_NAMES_WITH_STYLE_NONE`으로 실패. 전체 hidden 스타일과 충돌하지 않도록 helper X만 `unmarkedPointNames`로 지정한 뒤 최종 shallow/full을 다시 실행해 모두 통과.

## 플랜 수정 15건

| 문항 키 | Plan 경로 | 수정 요약 | shallow | full |
| --- | --- | --- | --- | --- |
| `25_연향중_2학기_기말_중3_유사-q7-problem` | `archive/tools/geometry-equation/production/plans/25_연향중_2학기_기말_중3_유사/q07-problem.plan.json` | 원 구성용 보조점 X를 파생점으로 분류하고 점 이름과 점표식을 숨김. 접근성 설명에 두 현의 교점 P, 주어진 35°와 같은 두 호, 구하는 각 x를 명시. | OK | OK |
| `25_연향중_2학기_기말_중3_유사-q7-solution` | `archive/tools/geometry-equation/production/plans/25_연향중_2학기_기말_중3_유사/q07-solution.plan.json` | 문제 플랜과 같이 보조점 X의 점 이름·표식을 숨김. 해설 캡션·접근성 설명에 두 호가 각각 70°이고 ∠APC=70°임을 설명. | OK | OK |
| `25_연향중_2학기_기말_중3_유사-q9-solution` | `archive/tools/geometry-equation/production/plans/25_연향중_2학기_기말_중3_유사/q09-solution.plan.json` | 혼잡한 ∠ABC=40°와 ∠ADC=140° 라벨을 각각 자기 각에서 나온 지시선으로 배치. 설명에 두 이등변삼각형 관계와 마주 보는 각을 명시. | OK | OK |
| `25_연향중_2학기_기말_중3_유사-q6-problem` | `archive/tools/geometry-equation/production/plans/25_연향중_2학기_기말_중3_유사/q06-problem.plan.json` | 접선 끝점 U의 학생 표시 이름을 T′로 바꿈. 캡션·접근성 설명에 C에서의 접선 TT′, 같은 호와 주어진 각을 적음. | OK | OK |
| `25_연향중_2학기_기말_중3_유사-q9-problem` | `archive/tools/geometry-equation/production/plans/25_연향중_2학기_기말_중3_유사/q09-problem.plan.json` | ∠BAO=70° 라벨을 A의 각에서 나온 지시선으로 배치해 소속을 분명히 함. 설명에는 내접 사각형과 주어진 두 각만 적고 구하는 각은 x로 표시. | OK | OK |
| `25_연향중_2학기_기말_중3_유사-q11-problem` | `archive/tools/geometry-equation/production/plans/25_연향중_2학기_기말_중3_유사/q11-problem.plan.json` | 접근성 설명에 원 밖 P, 두 접선 PA·PB, ∠APB=40°, 작은 호 AB 위의 C와 현 AC·BC 관계를 명시. | OK | OK |
| `25_연향중_2학기_기말_중3_유사-q21-problem` | `archive/tools/geometry-equation/production/plans/25_연향중_2학기_기말_중3_유사/q21-problem.plan.json` | 접근성 설명에 현 AB의 중점 M, CM⊥AB, C–M–O의 일직선 관계와 주어진 길이를 명시. | OK | OK |
| `25_신흥중_2학기_중간_중3_유사-q4-problem` | `archive/tools/geometry-equation/production/plans/25_신흥중_2학기_중간_중3_유사/q04-problem.plan.json` | 반지름 1 라벨을 AD의 끝 D에 배치해 중간점 B와 분리. 캡션·접근성 설명은 전체 AD=1과 DE=1.3764를 구분하고 정답 계산으로 얻은 x,y 값은 쓰지 않음. | OK | OK |
| `25_신흥중_2학기_중간_중3_유사-q6-problem` | `archive/tools/geometry-equation/production/plans/25_신흥중_2학기_중간_중3_유사/q06-problem.plan.json` | AB=12 cm 라벨을 선분 AB의 끝 B 쪽에 배치해 D가 나누는 부분선분과 분리. 설명에 D∈AB, E∈BC 및 두 수직 관계를 명시. | OK | OK |
| `25_신흥중_2학기_중간_중3_유사-q15-problem` | `archive/tools/geometry-equation/production/plans/25_신흥중_2학기_중간_중3_유사/q15-problem.plan.json` | CM=4 cm 라벨을 M에서 먼 C 쪽에 배치해 MB와 혼동하지 않게 함. 설명에 현 AB, 반지름 OC, 교점 M과 길이 관계를 명시. | OK | OK |
| `25_신흥중_2학기_중간_중3_유사-q17-problem` | `archive/tools/geometry-equation/production/plans/25_신흥중_2학기_중간_중3_유사/q17-problem.plan.json` | 접근성 설명에 원 밖 점 P, 접선 PA·PB, 접점 A·B와 주어진 44°를 명시. 묻는 각 68°는 쓰지 않음. | OK | OK |
| `25_연향중_2학기_중간_중3_유사-q12-problem` | `archive/tools/geometry-equation/production/plans/25_연향중_2학기_중간_중3_유사/q12-problem.plan.json` | 접근성 설명에 원 O, 반지름 OA=6 cm, 원 위 A·B·C와 호의 비 3:4:2를 명시. | OK | OK |
| `25_연향중_2학기_중간_중3_유사-q22-problem` | `archive/tools/geometry-equation/production/plans/25_연향중_2학기_중간_중3_유사/q22-problem.plan.json` | 접근성 설명에 좌표평면의 A(4,5), B(−2,1), C(2,−2), 세 변과 ∠B의 탄젠트 문항을 명시. | OK | OK |
| `25_금당중_2학기_중간_중3_유사-q9-solution` | `archive/tools/geometry-equation/production/plans/25_금당중_2학기_중간_중3_유사/q09-solution.plan.json` | 내부 제작 문구를 자연스러운 풀이 그림 설명으로 바꿈. BC와 AH의 길이 라벨에 cm 단위를 붙이고, C 바깥쪽 45°와 H의 위치를 설명. | OK | OK |
| `25_연향중_2학기_중간_중3_유사-q19-solution` | `archive/tools/geometry-equation/production/plans/25_연향중_2학기_중간_중3_유사/q19-solution.plan.json` | 아래 접점 helper T2를 학생 이름 T′로 드러냄. AT=12 라벨을 A 쪽으로 옮겨 B/AB와 분리. 캡션·접근성 설명에 접점 T,T′, 세 번째 접점 E와 길이 관계를 명시. | OK | OK |
