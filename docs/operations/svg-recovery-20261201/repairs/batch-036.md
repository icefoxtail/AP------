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
