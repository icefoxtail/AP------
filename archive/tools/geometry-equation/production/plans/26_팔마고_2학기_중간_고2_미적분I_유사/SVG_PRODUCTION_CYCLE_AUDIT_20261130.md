# 2026 팔마고 고2 2학기 중간 미적분Ⅰ 유사 — SVG production 재감사

- 기준: `main` `104bf0ce3699281aaedcfb1baab522fefc106b08`; 현행 시험지 `archive/exams/similar/high/h2/2mid/26_팔마고_2학기_중간_고2_미적분I_유사.js`.
- 범위: **21문항·P21/S21 = 42축**. 기존 `VISUAL_AUDIT.md` 및 공식 실행형 JSON 8개(문제 1·해설 7)를 보존한다. 이번에는 기존 계획 8개에 12~40자의 현행 발문 `sourceQuote`만 추가했다.
- 최신 열린 PR 147건 중 변경 파일 목록 API 성공 146건, 3,735경로에 대상 직접 충돌 0. PR #956의 파일 목록 API 422는 base/head 비교로 별도 대상 경로 불변을 확인했다. PR #3837에서 완료된 다른 두 시험지는 재작업하지 않는다.
- 기존 plan의 그래프·점·선·구간·라벨·색·범위와 `caption`, `sourceConditions`, `newVisualInformation`은 변경하지 않았다. 신규 SVG를 만들거나 기존 자산을 갈아 끼우지 않는다.

## 전 문항 P/S 독립 판정 및 수학 재검산

| q | 문제(P) | 해설(S) | 독립 수학 확인 |
|---|---|---|---|
| 01 | EXEMPT — 접점·함수식이 수치로 충분 | EXEMPT — 도함수 대입 계산 | y′(1)=−2+10=**8** |
| 02 | EXEMPT — 극한 세 식은 텍스트로 완결 | EXEMPT — 각 극한 성질·유리화 | ㄱ 불존재, ㄴ 4, ㄷ 1/6 |
| 03 | EXEMPT — 분자 인수분해 | EXEMPT — 약분 후 직접 대입 | (x+4)(x−3)/(x−3)→**7** |
| 04 | EXEMPT — 조각식 경계의 수식 | EXEMPT — 연속·미분 조건의 연립 | a=0,b=−1, a−b=**1** |
| 05 | EXEMPT — 이차식의 세 조건 | EXEMPT — 계수 결정뿐 | f(1)=0, f′(1)=3, f(0)=4 → f(3)=**34** |
| 06 | EXEMPT — 절댓값의 국소 꺾임 조건 | EXEMPT — x=2 부근의 부호 판단 | ㄱ만 미분 불가; ㄴ·ㄷ은 미분 가능 |
| 07 | EXEMPT — 보기의 진위는 식으로 판정 | PLAN `q07-solution` — 삼차곡선·할선/접선 | a=12에서 할선 −3, MVT c=**1**(3 아님), 감소 참 |
| 08 | EXEMPT — 도함수 판별식 | EXEMPT — 정수 범위 계산 | a²−6a≤0 → 정수 0~6, **7개** |
| 09 | EXEMPT — 상하 부등식이 발문에 명시 | PLAN `q09-solution` — 두 경계 포물선과 접선 | x→0⁺에서 f(x)/x→4, 전체 극한 **8**. f의 미지 곡선은 그리지 않음 |
| 10 | EXEMPT — x축 접촉 및 대칭은 식 조건 | EXEMPT — 이차식 일차항 제거 | p=−4, g(0)=**−32** |
| 11 | EXEMPT — 나머지정리 | EXEMPT — R(1),R′(1) 대입 | R(x)=12x−11, R(2)=**13** |
| 12 | EXEMPT — 곱함수 연속 조건 | EXEMPT — 이중근 판정 | f(x)=2(x+3)², f(0)=**18** |
| 13 | EXEMPT — 함수방정식 | EXEMPT — 차분을 이용한 도함수 | f′(x)=7−3x, 5f′(1)=**20** |
| 14 | EXEMPT — 정수 격자점 수의 조건이 정확 | EXEMPT — 제곱합을 열거하면 완결 | n=1,2,4,5,8,9,10,13 → **8회** 불연속 |
| 15 | EXEMPT — 주기·짝함수 조건이 문자로 완결 | PLAN `q15-solution` — 가능한 대표 부호 배치 | 9개 정수점 사이 인접 8구간에 부호 변화, **적어도 8근** |
| 16 | EXEMPT — 두 미분계수의 관계 | EXEMPT — 차분식의 극한 계산 | f′(5)−g′(3)=6, f′(5)=4g′(3) → 곱 **16** |
| 17 | EXEMPT — 조각 함수·수평선 교점 조건이 명시 | PLAN `q17-solution` — 꼭짓점 높이·경계값 | 오른쪽 꼭짓점 (3,1), 왼쪽 높이 6 → a=b=**5**, 합 **10** |
| 18 | EXEMPT — 분기점 미분가능 조건이 식에 있음 | PLAN `q18-solution` — x=2 접합·극솟값 | a=0,b=12,c=2, 합 **14** |
| 19 | EXEMPT — 절댓값의 대칭 정의 | PLAN `q19-solution` — x=5의 V자 대칭 | g(5+h)=g(5−h)=|h|, 극한 **0**, 연속 |
| 20 | PLAN `q20-problem` — 원·포물선·이동 직선의 동시 배치가 필수 | PLAN `q20-solution` — OP/OQ 및 PQ 변화 | OP=2√5, OQ=t√(1+t²), H′(2)=**9√5/5** |
| 21 | EXEMPT — 삼차함수의 두 극한 조건 | EXEMPT — 도함수·중근 대수식 | f′(2)=0, f′(0)=0 → A=−3,B=0, f′(3)=**9** |

집계: 문제축 **REQUIRED 1**(q20), 해설축 **BENEFICIAL 7**(q07·09·15·17·18·19·20), 나머지 **EXEMPT 34**. 합계 42/42. 문제 필수 그림은 현행 JS에 q20 SVG가 연결되어 있고, 미연결 해설용 plan을 이미 게시되었다고 주장하지 않는다.

## 원본 PNG/SVG와 도형 대응

- 원본 기출 `archive/assets/images/26_팔마고_2학기_중간_고2_미적분I/`의 q20 PNG(좌표축·원·포물선·직선)를 직접 확인했다. 기출은 원 `x²+y²=2`, 유사 발문은 `x²+y²=20`이므로 스케일을 복제하면 틀린 그림이다. 현재 plan은 유사 원의 정확한 반지름 **2√5**와 현행 P/Q 교점을 기준으로 한다.
- 원본 기출 q15·q17·q18·q19·q20 해설 SVG 및 `-v2`/`-v3` 변형은 기존 `VISUAL_AUDIT.md`의 목록과 재대조했다. 기출의 q17 a=b=3, q19의 |x−3|, q20의 반지름 √2·t=1/2 배치를 현행 유사 plan에 전사하지 않는다.
- 현행 유사 JS의 직접 연결 SVG는 `q20-problem.svg` **1개**이며 존재를 재확인했다. 나머지 공식 plan 7개는 별도 미래 렌더/연결 대상이다. `q09-solution`은 원문 상하 경계곡선만 그리고 형태가 정해지지 않은 f를 임의로 그리지 않는다.
- 기존 도형 파일 전부에서 `sourceQuote`만 추가했고 `graphPlan`·`mathPlan`·`panels`·도형의 수치/점/축/선/색/라벨/범위/판정 필드는 main과 1:1 동일하다.

## 검증·제작 상태

- 인용문 12~40자·문항 원문 부분 문자열 **8/8 PASS**. `sourceConditions[].mappedTo` 실제 plan 필드 **8/8 PASS**. `newVisualInformation` **8/8 PASS**. 핵심 도형 사양(main 대비 인용문 외 구조) **8/8 불변**.
- `STATIC_FIELD_PARITY` 및 `DRAWN_FEATURE_PARITY`는 기존 `VISUAL_AUDIT.md`와 현재 JSON 필드·기출 SVG 요소 대조에 근거한 **8/8 정적 확인**. 실제 공식 SVG/PNG 픽셀 비교는 이 범주에 포함되지 않는다.
- 공식 `plan-lint.cjs --shallow`: **8/8 PASS**(두 폴더 총 38/38, FAIL/SKIP 0). 공식 full lint: **8/8 PASS**(합계 38/38, FAIL/SKIP 0).
- 실제 Chromium(158.0.8127.0) + `render-plan.mjs` 실행: q20 문제축 **FAILED / compose / `LAYOUT_INVENTORY_INCOMPLETE`**. 미배치 라벨은 `Q-name`·`overlay-callout-circleEq`. q09 해설축 **FAILED / capture / `TARGET_SVG_LOAD_FAIL`**, `ACTUAL_LOADED_ASSET_SHA_MISMATCH` 포함. 두 실패는 Chromium 미설치나 린트 PASS가 아닌 **실제 렌더 실패**로 기록한다.
- 잔여 6개 공식 plan은 **RENDER_NOT_RUN**. 이 사이클의 팔마고 실제 `ARCHIVE_BOUND` 0/2, `FAILED` 2/2. 생성된 임시 후보·실패 증거는 Git에 넣지 않았다. 기존 도형 사양 보존 요구상 q20 라벨·캔버스를 임의 변경하지 않았다. 다음 엔진/렌더 라인은 q20 라벨 위치 재배치와 q09 캡처 결속 원인을 별도로 재현·해결해야 한다.
- 학생 화면·390px·A4 및 완성 SVG/PNG 화소 검수는 `NOT_RUN`(실제 성공 파일이 없고 게시도 하지 않음). 정적 PASS를 화면 PASS로 바꾸지 않는다.
- 기존 JS·SVG/PNG·레거시 plan·엔진과 다른 작업은 변경하지 않았다. 수작업 SVG·Windows 큐 사용 없음.
