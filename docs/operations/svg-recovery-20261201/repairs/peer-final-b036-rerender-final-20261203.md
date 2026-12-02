# 배치 036 수리본 재렌더 결과

대상 39건: 렌더 성공 37·실패 2, 성공 중 main 반영 24·HOLD 13. 이전 원장과 별도 후속 시도다.

- PR #4236: https://github.com/icefoxtail/AP------/pull/4236 · head 99ab8470e8c563fa65e97e79adedf35cf22eb2da · merge 04e0e45ba32d927f50f23114456357dc18b61903
- source pin: 654c5a04bbc1aa085308651c709373552ff901df
- repair pin: ac6ef1aff6e00d182b4124d34df2d24c5cd50d15
- main 반영 건은 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL 및 main readback 확인. 기존 legacy·반대 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 24건
- 16_경기은계중_1학기_기말_중3_유사-q7-solution
- 16_경기은계중_1학기_기말_중3_유사-q15-solution
- 16_경기은계중_1학기_기말_중3_유사-q17-solution
- 16_동원중_1학기_기말_중3_유사-q22-solution
- 16_은계중_1학기_기말_중3_유사-q21-solution
- 16_창포중_1학기_기말_중3_유사-q12-solution
- 16_환호여중_1학기_기말_중3_유사-q20-problem
- 16_신흥중_2학기_기말_중3_유사-q7-solution
- 16_신흥중_2학기_기말_중3_유사-q16-solution
- 16_신흥중_2학기_기말_중3_유사-q22-solution
- 16_은계중_1학기_기말_중3_유사-q21-problem
- 16_왕의중_2학기_기말_중3_유사-q9-problem
- 16_환호여중_1학기_기말_중3_유사-q13-solution
- 16_경기은계중_1학기_기말_중3_유사-q13-solution
- 16_환호여중_1학기_기말_중3_유사-q20-solution
- 16_환호여중_1학기_기말_중3_유사-q21-solution
- 16_환호여중_1학기_기말_중3_유사-q26-solution
- 16_동원중_1학기_기말_중3_유사-q25-solution
- 16_은계중_1학기_기말_중3_유사-q13-solution
- 16_장흥중_1학기_기말_중3_유사-q16-solution
- 16_창포중_1학기_기말_중3_유사-q23-solution
- 16_창포중_1학기_기말_중3_유사-q24-solution
- 16_환호여중_1학기_기말_중3_유사-q9-solution
- 16_환호여중_1학기_기말_중3_유사-q15-solution

## 렌더 실패 2건
- 16_환호여중_1학기_기말_중3_유사-q16-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["axis-y"],"suppressed":[]}}
- 16_신흥중_2학기_기말_중3_유사-q20-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["dOB-label"],"suppressed":[]}}

## HOLD 13건
- 16_동원중_1학기_기말_중3_유사-q24-solution — 풀이의 가로 4·세로 2 직사각형과 보완 영역이 그림에 구획되지 않아 면적 대응을 이해하기 어렵다.
- 16_은계중_1학기_기말_중3_유사-q10-solution — 풀이가 후보 그래프가 빗금 친 영역에 놓이는지 판정하나 실제 새 그림에는 빗금 영역이 표시되지 않는다.
- 16_창포중_1학기_기말_중3_유사-q13-solution — 풀이가 삼각형 ABC를 쓰지만 실제 그래프에는 세 점의 좌표만 있고 A·B·C 이름이 없어 설명과 그림을 연결하기 어렵다.
- 16_환호여중_1학기_기말_중3_유사-q18-solution — 실제 그래프는 위로 열리지만 대체 텍스트가 아래로 열린 포물선이라고 잘못 설명한다.
- 16_은계중_1학기_기말_중3_유사-q12-problem — 학생 그림에 꼭짓점 좌표 (−3,−13/2)가 빠졌으나 alt와 caption에는 표시했다고 서술한다. y절편과 개형만으로는 보기 ②와 ③을 구별할 수 없다.
- 16_창포중_1학기_기말_중3_유사-q24-problem — LANG_OR_ALT_FAIL
- 16_왕의중_2학기_기말_중3_유사-q5-problem — x는 발문에서 ∠CAB인데 두 화면에서 x 글자가 AE와 AD 사이에 놓여 ∠EAD로 읽힐 수 있다. 1 표기도 AD 전체보다 BD에 가까워 반지름 표기가 모호하다.
- 15_신흥중_2학기_기말_중3_유사-q17-problem — 학생 화면의 원과 두 할선, 중심각 38°와 86°는 발문에 부합한다. 그러나 alt는 현 AC와 DB가 원 밖 P에서 만난다고 기술하여 연장선의 교점인 관계를 잘못 전달한다.
- 16_경기은계중_1학기_기말_중3_유사-q14-solution — LANG_OR_ALT_FAIL
- 16_은계중_1학기_기말_중3_유사-q14-solution — LANG_OR_ALT_FAIL
- 16_장흥중_1학기_기말_중3_유사-q20-solution — 대체 텍스트는 포물선과 직선 사이의 최소 거리라고 단정하나 구하는 것은 y축에 평행한 선분 PQ의 최소 길이이다. 임의의 두 점 사이 최단거리와 다르므로 세로 길이 조건을 명시해야 한다.
- 16_창포중_1학기_기말_중3_유사-q14-solution — t는 P의 x좌표인데 실제 두 화면의 가로축이 t(초)로 표시되고 대체 텍스트도 시간이라고 하므로 수학적 의미가 잘못되었다.
- 16_환호여중_1학기_기말_중3_유사-q11-solution — 그림의 대칭점은 좌표만 표시되고 L, R 이름이 없는데 대체 텍스트와 학생용 캡션은 L과 R을 지칭하여 점을 식별할 수 없다.
