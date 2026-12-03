# SVG 36배치 플랜 수리 기록

## 기준 및 검사

- 기준 main SHA: 57bc84dacaa1e7b9ce818dcae65de203f83e0255.
- 수리 준비 중 확인한 원격 codex/svg-recovery-handoff: d02f250777994b0264984ee398032ad914662de1.
- 렌더 기준: 652a0279256cff2a2283e2f76a7a12413f704e06. 현재 main에서 36배치 대상 41개 문항의 content, choices, answer, solution은 렌더 기준과 같았다. 6개 시험지 JS 파일은 다른 문항의 이미지·연결 내용이 바뀌어 있었으며 대상 qid 내용은 그대로였다.
- 공식 플랜 가이드: archive/tools/geometry-equation/production/AUTHOR_GUIDE.md. 공식 검사기: archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs.
- main 확인 19건은 건너뛰었다. 이번 실패 17건·보류 24건 중 플랜으로 수리 가능한 39개 플랜을 최신 main 엔진에 입력해 검사했다.
- 최종 수정 플랜 lint: shallow 39/39 OK, full 39/39 OK. 별도로 수정하지 않은 원본 신흥중 q17 및 동원중 q20 플랜도 진단 lint해 shallow/full 각 2/2 OK였다.
- LAYOUT_INVENTORY_INCOMPLETE 및 GEOMETRY_VIEWPORT_CLIPPING은 lint가 실제 Chrome 캡처·학생 화면을 검사하지 않는 오류다. 본 기록의 lint 통과는 렌더·화면 PASS를 뜻하지 않는다.
- Chromium/PNG/학생 화면 검수, 시험지 JS 연결, main 병합: NOT_RUN (렌더 담당 범위).

## 대상별 처리

| 문항 키 | plan 경로 | 수정 요약 또는 보류 사유 | shallow/full | 남은 사유 |
| --- | --- | --- | --- | --- |
| 16_경기은계중_1학기_기말_중3_유사-q7-solution | archive/tools/geometry-equation/production/plans/16_경기은계중_1학기_기말_중3_유사/q07-solution.plan.json | 긴 곡선 식 라벨을 f(x), g(x)로 줄이고 식·평행이동량을 해설 캡션에 명시. | OK / OK | Chromium 렌더 및 실제 라벨 확인 대기. |
| 16_경기은계중_1학기_기말_중3_유사-q15-solution | archive/tools/geometry-equation/production/plans/16_경기은계중_1학기_기말_중3_유사/q15-solution.plan.json | S(t) 라벨과 시간·넓이 축 제목으로 긴 식 라벨 충돌을 줄임. | OK / OK | Chromium 렌더 확인 대기. |
| 16_경기은계중_1학기_기말_중3_유사-q17-solution | archive/tools/geometry-equation/production/plans/16_경기은계중_1학기_기말_중3_유사/q17-solution.plan.json | 점 좌표 라벨을 끄고 풀이에 필요한 좌표와 선분 비를 캡션·대체 설명에 유지. | OK / OK | 화면에서 점 이름 A, B, C와 두 선분을 렌더 확인해야 함. |
| 16_동원중_1학기_기말_중3_유사-q22-solution | archive/tools/geometry-equation/production/plans/16_동원중_1학기_기말_중3_유사/q22-solution.plan.json | 충돌하는 x=−3, y=18 눈금을 제거하고 점 좌표를 기준으로 읽게 함. | OK / OK | Chromium 렌더 확인 대기. |
| 16_동원중_1학기_기말_중3_유사-q24-solution | archive/tools/geometry-equation/production/plans/16_동원중_1학기_기말_중3_유사/q24-solution.plan.json | 꼭짓점과 겹치던 y=−2 눈금을 제거. | OK / OK | Chromium 렌더 확인 대기. |
| 16_은계중_1학기_기말_중3_유사-q10-solution | archive/tools/geometry-equation/production/plans/16_은계중_1학기_기말_중3_유사/q10-solution.plan.json | 후보 곡선 라벨을 f(x)로 줄이고 정답 함수식을 캡션에 표시. | OK / OK | Chromium 렌더 확인 대기. |
| 16_은계중_1학기_기말_중3_유사-q21-solution | archive/tools/geometry-equation/production/plans/16_은계중_1학기_기말_중3_유사/q21-solution.plan.json | 수평선과 겹치는 y=12 눈금을 제거. | OK / OK | Chromium 렌더 확인 대기. |
| 16_창포중_1학기_기말_중3_유사-q12-solution | archive/tools/geometry-equation/production/plans/16_창포중_1학기_기말_중3_유사/q12-solution.plan.json | 겹치는 분수 눈금과 좁은 선분 길이 라벨을 없애고 A, B, C 및 길이비를 캡션으로 정리. | OK / OK | 실제 두 포물선과 점 이름 가독성 렌더 확인 대기. |
| 16_창포중_1학기_기말_중3_유사-q13-solution | archive/tools/geometry-equation/production/plans/16_창포중_1학기_기말_중3_유사/q13-solution.plan.json | 꼭짓점·절편과 겹치는 축 눈금을 제거하고 좌표 라벨을 유지. | OK / OK | Chromium 렌더 확인 대기. |
| 16_환호여중_1학기_기말_중3_유사-q20-problem | archive/tools/geometry-equation/production/plans/16_환호여중_1학기_기말_중3_유사/q20-problem.plan.json | 주어진 두 x절편 좌표는 남기고 충돌하는 눈금 라벨을 제거. | OK / OK | 문제 그림의 주어진 절편만 수치로 남았는지 렌더 확인 대기. |
| 16_환호여중_1학기_기말_중3_유사-q16-solution | archive/tools/geometry-equation/production/plans/16_환호여중_1학기_기말_중3_유사/q16-solution.plan.json | 두 긴 식 라벨을 f(x), g(x)로 바꾸고 식과 이동량은 학생용 캡션에 명시. | OK / OK | Chromium 렌더 확인 대기. |
| 16_환호여중_1학기_기말_중3_유사-q18-solution | archive/tools/geometry-equation/production/plans/16_환호여중_1학기_기말_중3_유사/q18-solution.plan.json | 긴 함수식 라벨을 f(x)로 바꾸고 꼭짓점·두 근을 캡션에 정리. | OK / OK | Chromium 렌더 확인 대기. |
| 16_신흥중_2학기_기말_중3_유사-q7-solution | archive/tools/geometry-equation/production/plans/16_신흥중_2학기_기말_중3_유사/q07-solution.plan.json | 중복된 sin·tan 도출 라벨을 빼고 각 AOB 표기, 주어진 길이와 합을 캡션·대체 설명에 정리. | OK / OK | 각도·길이 라벨 실제 배치 확인 대기. |
| 16_신흥중_2학기_기말_중3_유사-q16-solution | archive/tools/geometry-equation/production/plans/16_신흥중_2학기_기말_중3_유사/q16-solution.plan.json | 좁은 선분 위의 AQ 길이 라벨을 제거하고 AQ=8√2를 학생용 캡션으로 전달. | OK / OK | 도형의 핵심 관계와 캡션 표시 확인 대기. |
| 16_신흥중_2학기_기말_중3_유사-q20-solution | archive/tools/geometry-equation/production/plans/16_신흥중_2학기_기말_중3_유사/q20-solution.plan.json | 모호했던 OB 길이 표현을 양 끝이 표시되는 치수선으로 바꾸고 반지름·넓이를 캡션에 명시. | OK / OK | 치수선이 OB에 소유되는지 렌더 확인 대기. |
| 16_신흥중_2학기_기말_중3_유사-q22-solution | archive/tools/geometry-equation/production/plans/16_신흥중_2학기_기말_중3_유사/q22-solution.plan.json | 겹친 15·25 길이표기를 AD=15cm, BC=25cm 치수선으로 교체하고 풀이 조건을 캡션에 유지. | OK / OK | 치수선 간격과 꼭짓점 라벨 확인 대기. |
| 15_신흥중_2학기_기말_중3_수학-q17-problem | archive/tools/geometry-equation/production/plans/15_신흥중_2학기_기말_중3_수학/q17-problem.plan.json | 플랜 수정 없음. 현행 원본 JS는 AOB=32°, COD=78°이고 현행 플랜도 그 값과 OA, OB, OC, OD 반지름을 이미 포함한다. 보류 메모의 38°, 86°는 별도 유사문항 값. | DIAGNOSTIC OK / OK | 캡처 오류는 sol-desktop overflowCount=1로 기록되어 플랜 수정 대상이 아님. 렌더 담당이 자산·화면 경로를 재현해야 함. |
| 16_은계중_1학기_기말_중3_유사-q12-problem | archive/tools/geometry-equation/production/plans/16_은계중_1학기_기말_중3_유사/q12-problem.plan.json | 정답과 동치인 자동 식 라벨을 중립 f(x)로 바꾸고 주어진 꼭짓점·절편만 유지. | OK / OK | 문제 화면에서 함수식 비노출 확인 대기. |
| 16_은계중_1학기_기말_중3_유사-q21-problem | archive/tools/geometry-equation/production/plans/16_은계중_1학기_기말_중3_유사/q21-problem.plan.json | 유도된 y=(x−3)² 라벨을 중립 f(x)로 바꾸고 주어진 꼭짓점·절편만 유지. | OK / OK | 문제 화면에서 y=12 교점·함수식 비노출 확인 대기. |
| 16_창포중_1학기_기말_중3_유사-q24-problem | archive/tools/geometry-equation/production/plans/16_창포중_1학기_기말_중3_유사/q24-problem.plan.json | 실제 해답 좌표 대신 비례를 나타내지 않는 p=2 도식으로 바꾸고 식·좌표 라벨을 숨김. 꼭짓점에서 오른쪽 가지 일부만 보이며 OHA 관계와 넓이 12는 발문 조건으로 설명. | OK / OK | 이 의도적인 부분 가지 도식이 문제 화면에서 답을 암시하지 않는지 렌더 담당 확인 필요. |
| 16_왕의중_2학기_기말_중3_유사-q5-problem | archive/tools/geometry-equation/production/plans/16_왕의중_2학기_기말_중3_유사/q05-problem.plan.json | AD의 반지름 표기를 D쪽 끝으로 옮기고 AC=AD=1, 수직선분 및 각 관계를 대체 설명에 구체화. | OK / OK | 두 화면에서 1이 전체 AD에 붙어 보이는지 렌더 확인 대기. |
| 16_왕의중_2학기_기말_중3_유사-q9-problem | archive/tools/geometry-equation/production/plans/16_왕의중_2학기_기말_중3_유사/q09-problem.plan.json | 중심에서 꼭짓점으로 가는 풀이 보조선과 반지름 8 표기를 제거하고 주어진 지름 16cm만 직경선으로 표시. | OK / OK | 문제 그림에 풀이 삼각형 분할이 없는지 렌더 확인 대기. |
| 15_신흥중_2학기_기말_중3_유사-q17-problem | archive/tools/geometry-equation/production/plans/15_신흥중_2학기_기말_중3_유사/q17-problem.plan.json | 현행 JS의 38°, 86°에 맞춰 P를 두 현의 교점으로 구성하고 OA, OB, OC, OD 반지름을 추가. 정답 외각 x=24° 표식을 제거. | OK / OK | 실제 렌더에서 각의 변과 네 반지름이 읽히는지, 외각 값이 노출되지 않는지 확인 대기. |
| 16_환호여중_1학기_기말_중3_유사-q13-solution | archive/tools/geometry-equation/production/plans/16_환호여중_1학기_기말_중3_유사/q13-solution.plan.json | 학생이 읽기 쉬운 문장으로 꼭짓점·통과점·구하는 점의 관계를 다시 씀. | OK / OK | Chromium 렌더 확인 대기. |
| 16_경기은계중_1학기_기말_중3_유사-q13-solution | archive/tools/geometry-equation/production/plans/16_경기은계중_1학기_기말_중3_유사/q13-solution.plan.json | a=−1, b=2가 부호 조건의 한 예임을 캡션·대체 설명에서 명시하고 곡선 이름을 중립화. | OK / OK | 학생 화면에서 대표 예시 표기가 보이는지 렌더 확인 대기. |
| 16_경기은계중_1학기_기말_중3_유사-q14-solution | archive/tools/geometry-equation/production/plans/16_경기은계중_1학기_기말_중3_유사/q14-solution.plan.json | t(초), h(m) 축을 쓰는 구간별 다항 plan으로 바꾸고 시간·높이 대응을 캡션에 명시. | OK / OK | 학생 화면의 축 제목과 단위 확인 대기. |
| 16_환호여중_1학기_기말_중3_유사-q20-solution | archive/tools/geometry-equation/production/plans/16_환호여중_1학기_기말_중3_유사/q20-solution.plan.json | 계수 미정인 대표 곡선의 임의 꼭짓점·함숫값 좌표를 제거하고 두 근과 부호 관계만 남김. | OK / OK | 실제 화면에서 임의 수치가 나타나지 않는지 확인 대기. |
| 16_환호여중_1학기_기말_중3_유사-q21-solution | archive/tools/geometry-equation/production/plans/16_환호여중_1학기_기말_중3_유사/q21-solution.plan.json | 직사각형 꼭짓점 A, B, C, D의 이름은 남기고 좌표 라벨과 불필요한 꼭짓점 V를 제거. | OK / OK | 직사각형 꼭짓점 이름과 변 AB 대응 확인 대기. |
| 16_환호여중_1학기_기말_중3_유사-q26-solution | archive/tools/geometry-equation/production/plans/16_환호여중_1학기_기말_중3_유사/q26-solution.plan.json | 두 곡선을 각 꼭짓점 주위로 확대하도록 표시 범위와 함수 구간을 좁힘. | OK / OK | 두 화면에서 평행이동과 꼭짓점 차이를 렌더 확인 대기. |
| 16_동원중_1학기_기말_중3_유사-q20-solution | archive/tools/geometry-equation/production/plans/16_동원중_1학기_기말_중3_유사/q20-solution.plan.json | 플랜 수정 없음. 현행 plan은 a=−1,p=−2,q=3인 대표 예시임을 캡션에 이미 명시한다. | DIAGNOSTIC OK / OK | 원 선택지 다섯 그림이 현재 제공 자료에 없어 해설에서 정답 ⑤를 대조할 수 없다. 원본 보기 자산 확보·JS 연결은 렌더/자산 담당 필요. |
| 16_동원중_1학기_기말_중3_유사-q25-solution | archive/tools/geometry-equation/production/plans/16_동원중_1학기_기말_중3_유사/q25-solution.plan.json | 꼭짓점 높이 곡선의 축 제목을 a, v(a)로 수정. | OK / OK | 실제 그래프에서 변수축이 학생에게 보이는지 렌더 확인 대기. |
| 16_은계중_1학기_기말_중3_유사-q13-solution | archive/tools/geometry-equation/production/plans/16_은계중_1학기_기말_중3_유사/q13-solution.plan.json | 내부 검수 문구를 제거하고 a=−2,b=−1인 대표 예시임을 캡션·대체 설명에 명시. | OK / OK | 학생 화면에 내부 메모가 없고 예시가 분명한지 렌더 확인 대기. |
| 16_은계중_1학기_기말_중3_유사-q14-solution | archive/tools/geometry-equation/production/plans/16_은계중_1학기_기말_중3_유사/q14-solution.plan.json | 구간별 다항 그래프로 전환하고 t(초), h(m) 축 제목을 적용; 최고점 해설을 캡션으로 정리. | OK / OK | 학생 화면의 시간·높이 표기 확인 대기. |
| 16_장흥중_1학기_기말_중3_유사-q16-solution | archive/tools/geometry-equation/production/plans/16_장흥중_1학기_기말_중3_유사/q16-solution.plan.json | 좌표값 라벨을 제거해 삼각형 꼭짓점 이름 A, B, C가 분명히 남게 함. | OK / OK | 실제 화면에 A, B, C 이름이 보이는지 렌더 확인 대기. |
| 16_장흥중_1학기_기말_중3_유사-q20-solution | archive/tools/geometry-equation/production/plans/16_장흥중_1학기_기말_중3_유사/q20-solution.plan.json | Q의 좌표 표시와 선분 PQ의 길이 라벨 3을 추가. | OK / OK | P, Q 및 길이 3이 선분에 붙는지 렌더 확인 대기. |
| 16_창포중_1학기_기말_중3_유사-q14-solution | archive/tools/geometry-equation/production/plans/16_창포중_1학기_기말_중3_유사/q14-solution.plan.json | S(t) 그래프로 바꾸고 0<t<2의 열린 정의 구간 및 t, S 축 제목을 적용. | OK / OK | 화면에서 그래프가 0<t<2 바깥으로 이어지지 않는지 확인 대기. |
| 16_창포중_1학기_기말_중3_유사-q23-solution | archive/tools/geometry-equation/production/plans/16_창포중_1학기_기말_중3_유사/q23-solution.plan.json | m(k) 그래프로 바꾸고 가로 k, 세로 m으로 제목을 명시. | OK / OK | 실제 화면의 축 제목·최댓값 확인 대기. |
| 16_창포중_1학기_기말_중3_유사-q24-solution | archive/tools/geometry-equation/production/plans/16_창포중_1학기_기말_중3_유사/q24-solution.plan.json | 점 이름 A, H, O를 남기고 좌표 라벨을 없애 이름이 가려지지 않게 함. | OK / OK | 학생 화면에 OHA 이름과 길이 관계가 보이는지 확인 대기. |
| 16_환호여중_1학기_기말_중3_유사-q11-solution | archive/tools/geometry-equation/production/plans/16_환호여중_1학기_기말_중3_유사/q11-solution.plan.json | alt가 말한 좌우 대칭점 L, R 연결을 실제 점선 선분으로 추가하고 설명을 일치시킴. | OK / OK | 점선과 L, R 라벨의 실제 위치 확인 대기. |
| 16_환호여중_1학기_기말_중3_유사-q9-solution | archive/tools/geometry-equation/production/plans/16_환호여중_1학기_기말_중3_유사/q09-solution.plan.json | 일반 기울기 조건을 주장하지 않고 실제 후보 a=2, a=−3의 그래프 비교임을 캡션·대체 설명에 명시. | OK / OK | 현재 JS 해설은 a>0 일반화가 남아 있다. a=0도 제2사분면을 지나지 않으므로 JS 설명 수정이 필요하며 이 계획서 수리 범위 밖이다. |
| 16_환호여중_1학기_기말_중3_유사-q15-solution | archive/tools/geometry-equation/production/plans/16_환호여중_1학기_기말_중3_유사/q15-solution.plan.json | 문제에서 주어지지 않은 꼭짓점 x=−2 표식을 제거하고 부호만 읽는 일반 개형으로 바꿈. | OK / OK | 실제 화면에 대표 좌표가 노출되지 않는지 확인 대기. |

## 배치 마감 상태

- 39개 플랜 수정, shallow/full 39/39 통과.
- 플랜으로 처리하지 않은 2건: 원본 신흥중 q17은 캡처 실패가 sol-desktop overflow로 기록되고 현행 문제 플랜은 현재 JS 조건과 이미 맞음; 동원중 q20은 원래 선택지 그림 자산이 없어 플랜만으로 보완할 수 없음.
- 수정 플랜 렌더 재확인과 시험지 연결은 렌더 담당 인계 사항이다. q9 환호여중의 JS 해설에는 a=0 예외를 놓친 일반화가 남았으므로 JS 담당에 별도 전달해야 한다.
## Latest rerender follow-up (2026-12-03, origin/main def20c5957a003b1f41329a88895b20924a281e7)

The latest peer-final-b036 rerender report leaves 2 render failures and 13 visual holds. I changed 11 plan files, covering both failures and 9 plan-addressable holds. The official main plan-lint at archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs passed shallow 11/11 and full 11/11 on the final revisions. A first full-lint pass exposed overlapping area fills in q24 and a single region that pinched at x=0 in q10; I removed the overlapping fill and split q10 into two exact lobes before the final pass. Rerender and JS asset relinking remain NOT_RUN.

| 문항·역할 | 원래 최신 실패·보류 사유 | 수정 내용 | shallow / full | 판정 | 수정 plan 경로 · SHA-256 |
| --- | --- | --- | --- | --- | --- |
| 16_환호여중 q16 해설 | LAYOUT_INVENTORY_INCOMPLETE: axis-y | 그래프 상단 y 범위를 5에서 7로 넓혀 축 라벨에 여백을 둠; 곡선과 O,V 좌표는 유지 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/16_환호여중_1학기_기말_중3_유사/q16-solution.plan.json · 02f0477eba3f94f20f4e529e1b2f6bbac2ceebebb5ff10b7f4c19819fbe973ac |
| 16_신흥중 q20 해설 | SEGMENT_LABEL_AMBIGUOUS_OWNER: derived_sOB | OB 치수선을 반대쪽으로 옮기고 offset을 2에서 3으로, 캔버스를 520×480으로 넓혀 AB·AC·BH와 분리 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/16_신흥중_2학기_기말_중3_유사/q20-solution.plan.json · 122cb9571285a3bc114de1f918992c1285ce3bc6fc0aa5c8b65c49d112f1486f |
| 16_동원중 q24 해설 | 실물 HOLD: 폭4·높이2 직사각형 및 영역 대응이 표시되지 않음 | 직사각형 윤곽과 y=−2 눈금을 추가하고 구하는 영역 음영을 유지; 겹치는 별도 영역 칠은 제거 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/16_동원중_1학기_기말_중3_유사/q24-solution.plan.json · 4a082fa010fd87e1f21dcab4e28bd27dba484be5ce0709c60b850427435e4eed |
| 16_은계중 q10 해설 | 실물 HOLD: 풀이가 언급하는 빗금 허용 영역이 새 그림에 없음 | y=2x²과 x축 사이의 허용 영역을 x<0, x>0 두 조각으로 음영 표시; 후보 3x²/4 유지 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/16_은계중_1학기_기말_중3_유사/q10-solution.plan.json · e598af0907e0d962412be089c4c64060e02d65111887f21caac73a3ec1980879 |
| 16_창포중 q13 해설 | 실물 HOLD: 좌표만 있고 설명과 보기의 A,B,C 이름이 없음 | pointNames에 A,B,C를 넣어 이름과 기존 좌표를 함께 보이게 함 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/16_창포중_1학기_기말_중3_유사/q13-solution.plan.json · def9940721f9d224c5b425202d37df6bb4405a6538ed108ebd54b080772e98f2 |
| 16_은계중 q12 문제 | 실물 HOLD: 꼭짓점 좌표가 그림에 없어 보기를 구별하기 어려움 | 정답 식은 숨긴 채 꼭짓점 (−3,−13/2)과 y절편 (0,−2) 좌표 점을 표시 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/16_은계중_1학기_기말_중3_유사/q12-problem.plan.json · e0176205a5994e0d791dbcee8133a93ea5e9c9a17478af4bf636fe7d70d8cffd |
| 16_왕의중 q05 문제 | 실물 HOLD: x가 ∠CAB인데 ∠EAD 쪽으로 읽히고 반지름 1 표기가 변을 특정하지 못함 | x를 해당 각 호에서 시작하는 LEADER로 배치하고 AC·AD 길이 1을 서로 다른 끝·측면에 둠 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/16_왕의중_2학기_기말_중3_유사/q05-problem.plan.json · 0f4d7495255f70e2b05d891aa0b5e5e3609975a6c228ae9fe689b2ad73a2e70d |
| 16_창포중 q14 해설 | 실물 HOLD: t는 P의 x좌표인데 축 제목·설명이 t(초)로 오인시킴 | 가로축을 단위 없는 t로 바꾸고 대체 설명에서 t가 P의 x좌표임을 명시 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/16_창포중_1학기_기말_중3_유사/q14-solution.plan.json · 42566c0b213812f5b75034d25da74b192d827360bd457b469b941d497a7a8675 |
| 16_환호여중 q11 해설 | 실물 HOLD: 대칭점 이름 L,R이 없고 설명과 그림 연결이 어려움 | pointNames에 L,R을 부여; 기존 점선 선분 LR은 유지 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/16_환호여중_1학기_기말_중3_유사/q11-solution.plan.json · 6cfbe1ee7139f1df238dfd8c19bed5fb9eea5b7da5a519a1c8b9e08fdbfff54e |
| 16_환호여중 q18 해설 | 실물 HOLD: 위로 열린 그래프를 대체 설명이 아래로 열린다고 잘못 말함 | caption과 대체 설명을 위로 열린 포물선으로 바로잡음; 곡선 계수·점은 유지 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/16_환호여중_1학기_기말_중3_유사/q18-solution.plan.json · e5b002b6edf33cdc8c844e7dde96b9265781dd457479ffa7175ac07ca106181e |
| 16_장흥중 q20 해설 | 실물 HOLD: 대체 설명이 두 도형 사이의 일반 최단거리로 오해될 수 있음; 실제 PQ는 같은 x에서의 수직거리 | 대체 설명과 새 정보 문구에 같은 x좌표·수직 선분 PQ를 명시 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/16_장흥중_1학기_기말_중3_유사/q20-solution.plan.json · c0b00293a2e0e8ba1cf3d188a2aab8fb03138df36bc5d145a3dc4760dd930919 |

### 최신 판정 후 남긴 4건

| 문항·역할 | 최신 HOLD 및 필요한 후속 | shallow / full | plan 경로 |
| --- | --- | --- | --- |
| 16_창포중 q24 문제 | LANG_OR_ALT_FAIL만 보고되어 어떤 텍스트가 실패했는지 근거가 없다. 현 plan은 비례하지 않는 도식·좌표/p 숨김을 설명하므로, 렌더 리포트의 실패 텍스트/화면 또는 JS 필드 확인 후 수리한다. | NOT_RUN / NOT_RUN | archive/tools/geometry-equation/production/plans/16_창포중_1학기_기말_중3_유사/q24-problem.plan.json |
| 15_신흥중 q17 문제 | 대체 텍스트가 두 현 자체가 외부 P에서 만난다고 설명하지만 최신 main 조건은 연장선의 교점이다. 시험지 JS의 imageAlt/캡션 수정이 필요하고 이 작업 범위에서 JS는 변경하지 않는다. | NOT_RUN / NOT_RUN | archive/tools/geometry-equation/production/plans/15_신흥중_2학기_기말_중3_수학/q17-problem.plan.json |
| 16_경기은계중 q14 해설 | LANG_OR_ALT_FAIL, 세부 실패 문자열이 없다. 현재 plan의 t(초), h(m) 표기는 최신 main 발문·해설과 맞으므로 구체적인 실패 필드/화면 근거가 올 때까지 보류한다. | NOT_RUN / NOT_RUN | archive/tools/geometry-equation/production/plans/16_경기은계중_1학기_기말_중3_유사/q14-solution.plan.json |
| 16_은계중 q14 해설 | LANG_OR_ALT_FAIL, 세부 실패 문자열이 없다. 현재 plan의 t(초), h(m) 표기는 최신 main 발문·해설과 맞으므로 구체적인 실패 필드/화면 근거가 올 때까지 보류한다. | NOT_RUN / NOT_RUN | archive/tools/geometry-equation/production/plans/16_은계중_1학기_기말_중3_유사/q14-solution.plan.json |

- 이 후속은 계획·공식 lint만 완료했다. Chromium/PNG/학생 화면 재검, solutionImage 재연결, 게시·병합은 NOT_RUN.

## 추가 플랜 재수리 (2026-12-03)

- `16_환호여중_1학기_기말_중3_유사-q16-solution`: plan SHA-256 `a5aa27916ccd7d9cb4621dadb06b97a61fe4d135315f2bc6b7181cd08a32a82d`; 5b9 shallow/full lint PASS, 렌더 및 학생 화면 확인 대기.

## 운영 병합 #4301

독립 화면 검수 APPROVE, merge `927d8b0f558bebac2319dc4e1f94c49fea8d56b6`. 배포 결과 별도 확인.

- `16_은계중_1학기_기말_중3_유사-q10-solution`: plan SHA-256 `e598af0907e0d962412be089c4c64060e02d65111887f21caac73a3ec1980879`; SVG SHA-256 `7bf7b488de507c26892985db11ed0d752c734f2a3d4a50d45c0373ffd455517f`.
- `16_장흥중_1학기_기말_중3_유사-q20-solution`: plan SHA-256 `c0b00293a2e0e8ba1cf3d188a2aab8fb03138df36bc5d145a3dc4760dd930919`; SVG SHA-256 `d79c0ae530854faffd3db92ded308eb12201a19262081d3197b9934e686e0e84`.
- `16_창포중_1학기_기말_중3_유사-q13-solution`: plan SHA-256 `def9940721f9d224c5b425202d37df6bb4405a6538ed108ebd54b080772e98f2`; SVG SHA-256 `3dbf8a7f7e71abd8162c752188f3e14f5c75ddadd6d07793b33db74f62e1ab6c`.
- `16_창포중_1학기_기말_중3_유사-q14-solution`: plan SHA-256 `42566c0b213812f5b75034d25da74b192d827360bd457b469b941d497a7a8675`; SVG SHA-256 `df3206a988be6def776d644d472f5b8b3275e14dc53e2a3fe971a0309d74217d`.
- `16_환호여중_1학기_기말_중3_유사-q11-solution`: plan SHA-256 `6cfbe1ee7139f1df238dfd8c19bed5fb9eea5b7da5a519a1c8b9e08fdbfff54e`; SVG SHA-256 `cd0bb4a369f7a576abeb13bb28f84d1cef74c2fbe1f76777aa604b2b8f7459b9`.
- `16_환호여중_1학기_기말_중3_유사-q18-solution`: plan SHA-256 `e5b002b6edf33cdc8c844e7dde96b9265781dd457479ffa7175ac07ca106181e`; SVG SHA-256 `e6545a8ec0839a53c2bce7d13f315fe89f8120f32a26a2c81c831436087853c3`.

## 정식 300bc 추가 재수리 (2026-12-04)

300bc 공식 shallow/full 각 PASS, 렌더·독립 학생 화면 미확인.

- `16_환호여중_1학기_기말_중3_유사-q16-solution`: plan SHA-256 `c786bee33cebe610b8b27facb0b92e9bf40eaa8de2856f5ad6d509f235d0f065`.

## 2026-12-04 운영 반영 #4315

- 대상: `archive/exams/similar/middle/m3/2final/16_왕의중_2학기_기말_중3_유사.js`, q5 `problem`
- plan SHA-256: `0f4d7495255f70e2b05d891aa0b5e5e3609975a6c228ae9fe689b2ad73a2e70d`; SVG SHA-256: `3a704edffad1bf89719cbfcba95390bc58d2f041f98dcafd16063488c28408f4`
- PR #4315 merge: `02dd8aae8fe7255f22c0cea4ac2166c4fcc59ea4`; 문제 역할 화면 검수 및 연결 완료. CI·학생 배포 결과는 별도 확인 대상.
