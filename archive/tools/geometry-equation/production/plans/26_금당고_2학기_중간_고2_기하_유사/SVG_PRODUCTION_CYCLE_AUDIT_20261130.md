# 고2 유사 SVG production 재감사 — 26 금당고 기하

- 재감사: 2026-11-30, 최초 기준 `main` `bdff7a466908eb3f1b4ef20ef4dc40a610bbe116`; PR 직전 갱신 `35f08b885db3c81fe177e459cc32be69ad1ecce6`. 두 SHA 사이 본 두 source/plan 폴더 및 AGENTS/지침/가이드 변경 경로 0개.
- source: `archive/exams/similar/high/h2/2mid/26_금당고_2학기_중간_고2_기하_유사.js` (20문항)
- official plans: 현재 디렉터리의 `q*.plan.json` 20개. 기존 `DRAWN_FEATURE_PARITY_AUDIT.md`(2026-11-27), 원본 JS·SVG·PNG·도형 정의 **보존**.
- 열린 PR 146건 전부 본 대상 source/plan 경로와 무충돌: 145건은 파일 API 경로 대조, 파일 API가 422를 반환한 #956은 PR base SHA `053329c`와 head `2464f20`의 Git tree를 직접 비교하여 차이 0개 확인.
- 아래 `STATIC_SPEC_MATCH`는 원문/도형/엔진 입력의 정적 의미 대조이며 렌더된 픽셀 동등성의 뜻이 아니다.

## P/S 전수 독립 판정

문항(P)과 해설(S)을 **각각** 독립 감사. `PLAN`은 기존 실행 가능한 plan 검증, `EXEMPT`는 그림의 풀이 정보 증분이 없는 경우이다.

| q | P 독립 감사 | S 독립 감사 |
|---|---|---|
| 01 | EXEMPT — 타원 장축 길이 | EXEMPT — 공식으로 계산 |
| 02 | EXEMPT — 쌍곡선의 축 길이 | EXEMPT — 표준형 대입 |
| 03 | EXEMPT — 포물선 초점과 준선 | EXEMPT — 좌표 계산 |
| 04 | EXEMPT — 완전제곱 표준형 | EXEMPT — 평행이동된 초점 |
| 05 | EXEMPT — 타원 초점좌표 | EXEMPT — a²−b² 계산 |
| 06 | EXEMPT — 두 점근선과 y=3의 발문 | PLAN `q06-solution` — 점선 점근선·교점·삼각형 넓이 |
| 07 | EXEMPT — 타원 위 접점만 제시 | PLAN `q07-solution` — 접선·축절편 A |
| 08 | EXEMPT — 두 접선 기울기 대입 | EXEMPT — 기울기 곱 계산 |
| 09 | PLAN `q09-problem` — 정육면체 A~H, 숨은 모서리, AF·BD | PLAN `q09-solution` — BD∥FH·정삼각형 AFH |
| 10 | EXEMPT — 외부 점과 포물선 접선 식 | PLAN `q10-solution` — 외부 T의 접선 두 개·접점 P/Q |
| 11 | PLAN `q11-problem` — 실제 포물선과 삼각형 무게중심 | PLAN `q11-solution` — 초점·준선·세 수선·직각 |
| 12 | PLAN `q12-problem` — 실제 정사각뿔·숨은 변·수선 H | PLAN `q12-solution` — 밑면 중심 O·AO/OH·직각 |
| 13 | PLAN `q13-problem` — 타원/포물선, 교점 P | PLAN `q13-solution` — 교점 두 접선·기울기 |
| 14 | PLAN `q14-problem` — 포물선 접선과 수직선 l, Q/R | PLAN `q14-solution` — QR, 수선과 라벨 |
| 15 | EXEMPT — 초점·원과 거리 관계가 식으로 충분 | EXEMPT — 거리 최솟값 |
| 16 | PLAN `q16-problem` — 두 이차곡선 4교점, S·F·Q 공선, **내부 채움 없음** | EXEMPT — 대칭·거리 계산 |
| 17 | EXEMPT — 타원 접선의 축절편 정의 | PLAN `q17-solution` — 접점·최소 넓이 삼각형 |
| 18 | EXEMPT — 포물선과 준선·수평선 식 | PLAN `q18-solution` — 접선·준선·교점·직각 |
| 19 | PLAN `q19-problem` — 실제 해안선 상황과 일반점 P, 최적점 정답 노출 금지 | PLAN `q19-solution` — 준선·PH 수선·B-P-H 공선 |
| 20 | PLAN `q20-problem` — 타원·P/Q 접선·A/R/S·OP/OQ | PLAN `q20-solution` — 마름모 대각선 OA/PQ·중점 H |

축 합계: 40축 = `PLAN` 20 + `EXEMPT` 20. 새 도형 0개, 보류 0개. 이전 감사의 `EXEMPT`를 억지 plan으로 승격하지 않았다.

## 독립 수학 검산 (문항별)

| q | 재계산 핵심 |
|---|---|
| 01 | 타원 장축 길이 **10** |
| 02 | 쌍곡선 주축 길이 **4√2** |
| 03 | 포물선 초점/준선 조건 a=**3** |
| 04 | 완전제곱 초점 이동 a+b=**7** |
| 05 | 초점 (±4,1), p²+q²=**17** |
| 06 | 점근선·y=3의 삼각형 밑변 18, 높이 3, 넓이 **27** |
| 07 | (2,2)의 접선 x/6+y/3=1, x절편 **6** |
| 08 | 접선 기울기 조건 a=**2** |
| 09 | 정육면체 AF와 BD의 각 **60°** |
| 10 | y²=−4x의 두 접선 기울기 곱 **−1** |
| 11 | 초점 (0,3), 세 꼭짓점 y좌표 합 9, 초점거리 합 **18** |
| 12 | 변 2의 정사각뿔, 기울기 cosθ=**1/√3** |
| 13 | P(4,−2√3) 대입으로 a=8, b=4, 곱 **32** |
| 14 | P(3,6)에서 접선 y=x+3, 수직선 y=−x+3, QR=**24** |
| 15 | F′=(−4,0), 원 중심 (11,8), 거리 17; 최소 거리 7−r=4 ⇒ r=**3** |
| 16 | 네 교점에서 S=(15.53256,12.85582), Q=(7.53256,−3.14418), S-F-Q 공선의 기울기 2, SQ=8√5, 높이 16 ⇒ 사각형 넓이 **128**. 타원식 아니라 실제 포물선/쌍곡선 교점 수치 대조 |
| 17 | 최소 넓이 접점 P=(3√2,3√2/2) |
| 18 | p=4, OA=**4√5** |
| 19 | 해안선의 포물선 y²=60x, B=(18,4), 최소거리 조건의 P=(4/15,4); **문항 plan의 P=(3/5,6)은 곡선 위 일반점**이라 답을 누설하지 않음 |
| 20 | 마름모로 k=4, P=(4,2),Q=(−4,2), R=(8,0),S=(−8,0), 넓이 **32** |

q16은 SymPy를 사용해 두 이차곡선의 교점·초점·공선·길이 관계를 별도로 수치 재확인하였다. 특히 `q16-problem`의 `polygons[0].fill="NONE"`인 상태를 보존하고, 잘못된 “내부가 칠해져 있다” 접근성 설명만 “윤곽선만 표시”로 수정하였다.

## 원본 PNG·구조 대조

- 원본: `archive/assets/images/26_금당고_2학기_중간_고2_기하/`의 `q9.png`, `q11.png`, `q12.png`, `q13.png`, `q14.png`, `q16.png`, `q19.png`, `q20.png`를 대조. 숨은 모서리의 점선(q09/q12), 곡선/교점(q11/q13/q14/q16/q20), 해안선·도로·최적화 일반점(q19)을 변형 발문과 일치하도록 검수.
- 원본에 해설 별도 그림이 없는 q06-S/q07-S/q10-S/q17-S/q18-S 등은 해설 결정적 관계만 생산하는 기존 계획을 유지. 점/직선/면/꼭짓점 구성과 도형 사이 관계의 새 정보는 `newVisualInformation`에 기록.
- 모든 20개 plan에 12–40자의 연속된 원문 `sourceQuote`, 실제 존재하는 plan JSON 필드로 향하는 `sourceConditions[].mappedTo` 배열, `newVisualInformation` 확인. 원문에 없는 정답 값·색칠·접점의 선행 노출은 q19 등에서 재검사.
- `ellipse-figure-v1`/`solid-figure-v1` 렌더 엔진이 흰 배경 rect를 강제하는 `TRANSPARENT_BACKGROUND_OPTOUT` 이슈는 여전히 capability pending. 내부 채움 제거와 배경 투명화는 **다른 문제**이며 강제 SVG 편집으로 해결하지 않는다.
- 기존 `DRAWN_FEATURE_PARITY_AUDIT.md`와 20개 그림 구조를 그대로 두었고, 이번 변경은 추적 메타데이터 및 q16 접근성 문장에만 한정.

## 재현 가능한 실행·중지 기준

1. `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow archive/tools/geometry-equation/production/plans/26_금당고_2학기_중간_고2_기하_유사/*.plan.json`
2. 위에서 `--shallow`을 제거하여 full lint. 설치는 `node archive/tools/geometry-equation/production/setup-spikes.mjs`와 pinned dependency lock을 사용.
3. 실제 Chrome 바이너리가 있는 실행기에서 `node archive/tools/geometry-equation/production/render-plan.mjs --item <해당 qNN에 맞는 item JSON> --plan <qNN-surface.plan.json> --out <임시 경로>`, 렌더 이미지로 라벨 겹침·선형·원본 대조.
4. 원문 `sourceQuote` 연속 문자열·12–40자, `mappedTo` 실제 경로·`newVisualInformation` 존재, 도형 필드 1:1 불변, 기존 감사 SHA를 각기 검증.

현재 결과: shallow **20/20 PASS**, full **20/20 PASS**, 원문·필드·정적 **20/20 PASS**. 렌더 **NOT_RUN**: 공식 렌더 실행을 시도했으나 Chrome 경로는 래퍼 `/usr/bin/chromium`만 있고 실제 실행 파일 `/usr/lib/chromium/chromium`이 없으므로 정상 브라우저 구동 불가. 렌더/픽셀 패리티 **미판정**. Windows 큐·수작업 SVG·기존 자산 변경 없음.
