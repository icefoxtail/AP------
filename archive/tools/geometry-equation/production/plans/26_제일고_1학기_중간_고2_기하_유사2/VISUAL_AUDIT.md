# 2026 제일고 고2 1학기 중간 기하 발전형 유사2 — P/S 독립 감사

- 원본: `archive/exams/similar/high/h2/1mid/26_제일고_1학기_중간_고2_기하_유사2.js`
- 기준 `origin/main`: `e71e0e07880e5caf9e87156996e1fa8033335fd4`; JS Git blob `7cc69a1089fedfddfcbf4afb592ac0229a774a7f`.
- `window.questionBank` 23문항, 독립 감사 46축. 문제(P)는 새 정답·풀이 정보 노출 금지, 해설(S)은 결정적 관계를 우선한다.
- 실제 JS의 기존 SVG 31개(P 11 / S 20) 및 동일 이름의 레거시 `<stem>_plans`는 **공식** `production/plans/<stem>`에 신규 plan이 있음을 뜻하지 않는다. 이 시점의 공식 plan은 0개다.

| qid | 문제(P) — 독립 판정·근거 | 해설(S) — 독립 판정·근거 | 수학 독립 대조·기존 그림 정보 |
|---|---|---|---|
| 01 | EXEMPT — 꼭짓점·초점으로 식 유일 | EXISTING — 아래로 열린 포물선과 F | p=−3 → x²=−12y; 기존 PARABOLA/V,F |
| 02 | EXISTING — F를 지나는 AB, 준선 위 M,N | EXISTING — AF=AM, BF=BN | 3:2 및 AB=20 → AM=12; 기존 P/S에 F,A,B,M,N |
| 03 | EXEMPT — 장축 끝·초점 좌표 완비 | EXISTING — 장단축·두 초점 | a²=25,c²=9,b²=16; ELLIPSE |
| 04 | EXEMPT — 접점·타원 식 완비 | EXISTING — 접선과 y축 교점 Q | 3x+5y=25 → Q의 y=5; ELLIPSE/P,Q |
| 05 | EXEMPT — 쌍곡선 식과 선지 완비 | EXISTING — 중심·초점·두 가지 | a=3,b=4,c=5, 점근선 기울기 ±4/3; HYPERBOLA |
| 06 | EXEMPT — 평면 유일 결정 조건의 언어적 선지 | EXEMPT — 비공선 세 점의 정의가 완결 | 비공선 세 점만 평면 유일 결정, 정답 ③; 현행 자산 없음 |
| 07 | EXEMPT — 초점·주축 길이로 결정 | EXISTING — 초점·점근선의 방향 | a=4,c=5,b=3 → 양의 기울기 3/4; HYPERBOLA |
| 08 | EXEMPT — 초점·수직선·거리 모두 문자로 정의 | EXISTING — 수직 현과 양 끝점 | a=5,b=4, 현 길이 24/5 → t=4; ELLIPSE/P,Q |
| 09 | EXEMPT — 두 곡선 식과 중심 명시 | EXISTING — 접선·타원 중심 C·P | 타원 중심 (−2,0), a=2,b=4 → b−a=2; PARABOLA+ELLIPSE |
| 10 | EXISTING — 입체 꼭짓점 배치가 필요 | EXEMPT — 좌표 벡터 내적만으로 결론 완성 | AB·CD 내적 0, EF·GH의 cos=1/2 → 3/2; 기존 P는 정사면체·정팔면체 제목/설명 |
| 11 | EXEMPT — 거리 제곱·거리차의 대수적 완성 문제 | EXEMPT — −4cx, c²−a², a² 순으로 계산 | 쌍곡선 표준형 분모 대조, 정답 ③; 현행 자산 없음 |
| 12 | EXISTING — 지름 FF′의 원과 쌍곡선 교점 P | EXISTING — 3:4:5 직각삼각형 길이 | FF′=20, PF=12, PF′=16 → 주축 4; CIRCLE+HYPERBOLA |
| 13 | EXEMPT — 두 식과 공통 초점만으로 계산 | EXISTING — 동일 초점 F,F′의 두 곡선 | 쌍곡선 c²=25, 타원 36−k=25 → 11; ELLIPSE+HYPERBOLA |
| 14 | EXEMPT — 타원·직선의 수식 충분 | EXISTING — 접선·최근접점 T·직선 D | max(x+2y)=5, (k−5)/√5=1/√5 → k=6; ELLIPSE |
| 15 | EXISTING — P,H,Q의 상대 위치와 쌍곡선 | EXISTING — 수선 길이와 교점 Q | H=(60/17,−15/17), Q=(−4,1), OH·OQ=15; HYPERBOLA |
| 16 | EXEMPT — 포물선·x=9p·AH 수치 기재 | EXISTING — A,H,준선 위치 | y_A=6p=12 → p=2, 준선 x=−2; PARABOLA |
| 17 | EXISTING — 외점 R과 두 접선의 접점 P,Q | EXISTING — 수직 현 PQ, 초점 F | x_P=x_Q=4, PQ=24/5, d(F,PQ)=1 → 넓이 12/5; ELLIPSE |
| 18 | EXISTING — F,F′,P,Q 내분 배치 | EXISTING — 삼각형·내분점 구조 | P=(±3√3,−2), Q=(±√3,0), a²=3,b²=4 → 7; 기존 P는 ELLIPSE, S는 구조 점·선분 |
| 19 | EXISTING — 수직 AF, 타원, 초점 배치 | EXISTING — 밑변 15와 높이 8 | 8c=60 → c=15/2, 2a=17, 둘레 32; ELLIPSE |
| 20 | EXISTING — 포물선, F,F′와 이동점 P | EXISTING — 직선경로·최소거리 10 | PF+PF′≥10, x_P=4에서 달성, 2a=2,b²=15; PARABOLA |
| 21 | EXISTING — PQ 수직 현, A, 주어진 각과 길이 | EXISTING — APQ의 수직·수평 분해 | PQ=4√(ap)=8√3 → ap=12, tan30°=2a/(2√(ap)) → a=2,p=6; PARABOLA |
| 22 | EXISTING — 접선 Q와 법선 R의 위치 | EXISTING — OQ·OR의 선분 관계 | Q_x=25/x₁, R_x=x₁(25−b²)/25, 곱 16 → b=3; ELLIPSE |
| 23 | EXISTING — 초점 공유 타원·쌍곡선의 교점 P | EXISTING — PF=4, PF′=10, OP | 두 거리의 제곱 차로 x=21/5, y²=384/25, OP²=33; ELLIPSE+HYPERBOLA |

## 기존 그림과 제작 범위

- 현행 JS가 참조하는 SVG 31/31의 실제 파일·SVG 루트·형태 메타(`data-conic`·점·곡선·선분·표시 수식)를 읽어 비교했다. 위 표의 곡선 종류·표시 점을 확인했고 P에는 해답 수치를 별도로 생성하지 않는다. 원본 SVG 및 `<stem>_plans`를 수정하지 않는다.
- 31개 중 30개는 `<title>`·`<desc>` 태그가 없으며, 입체 P q10 1개에만 둘 다 있다. 기존 이미지의 접근성 메타 개선은 별도 자산 작업의 이슈로 기록한다. **접근성 PASS 31/31로 보고하지 않는다.** `<title>` 누락만으로 유용한 기존 그림을 재제작하지 않는다.
- 기존 자산의 좌표·곡선 메타를 수학식과 대조했으나 **픽셀 가독성·시각 배치의 실제 렌더 검수는 NOT_RUN**이다. 기존 SVG 보존/생략 축 외에 현재 새 공식 엔진 도형 제작의 교육적 필요를 확인하지 못했으므로 **신규 plan 0**. EXEMPT는 막힘을 숨기는 판정이 아니다.

## 검증 상태

- 전 문항 P 23/23 + S 23/23, JS 답·계산·분모·길이·경계 조건을 독립 점검했다. 기존 그림의 점·곡선·관계는 정적 메타 수준에서 대조했으며 최종 시각 품질은 별도 상태다.
- 공식 신규 plan **0개**이므로 sourceQuote·mappedTo·shallow/full lint·신규 plan 정적 패리티의 분모는 **0 / NOT_APPLICABLE**. 기존 31 SVG의 공식 엔진 재렌더, PNG·PC·390px·A4 및 JS 게시 변경 **NOT_RUN / UNCHANGED**.
- 이 문서 외 이 시험지 관련 소스·레거시 plan·SVG·자산은 불변. Windows 큐 사용 없음. 열린 PR 146건의 변경 경로 총 3,715개와 직접 충돌 0.
