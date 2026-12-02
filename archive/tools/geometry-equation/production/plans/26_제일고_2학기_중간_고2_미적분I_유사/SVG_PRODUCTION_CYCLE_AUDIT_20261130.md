# 2026 제일고 2학기 중간 고2 미적분Ⅰ 유사 — production 재감사

## 대상·근거

- 정본: `archive/exams/similar/high/h2/2mid/26_제일고_2학기_중간_고2_미적분I_유사.js`, 22문항, 문제 22축·해설 22축.
- 현행 원격 `main`: `968c68acd0ca3e5bdc26f1ee2e13867fcb9cdcf5`에서 착수. 이전 완료 PR #3837·#3841 제외.
- 열린 PR 148건 중 147건 변경파일 3,739경로 직접 대조. #956 파일 목록 API 실패는 base `053329c4`와 head `2464f200` 비교 133경로로 대체; 대상 JS·공식 plan 두 폴더 직접 충돌 0.
- 기존 `DRAWN_FEATURE_PARITY_AUDIT.md`의 전축 세부 판정과 기출 PNG·기존 해설 SVG·직접 연결된 유사 SVG 및 공식 JSON 11개를 다시 대조. 이전 감사서는 변경하지 않았다.
- 판정: 문제 `REQUIRED 3 / EXEMPT 19`; 해설 `BENEFICIAL 8 / EXEMPT 14`. 합계 44축, 실행형 공식 plan **11개**(문제 3, 해설 8). `EXEMPT`는 미실행의 대체가 아니다.

## 전 문항 P/S 독립 감사·수학 확인

| 번호 | P(문제) | S(해설) | 독립 대조: 주어진 식, 풀이·도형 근거 |
| --- | --- | --- | --- |
| 01 | REQUIRED q01-problem | BENEFICIAL q01-solution | 점프·열린/닫힌 점에서 좌극한 −1, 우극한 1, f(1)=3 → 합 3. 단일 선분 대체 금지 |
| 02 | EXEMPT | EXEMPT | f′(3)=6·3−4=14; 계산 반복 그림 불필요 |
| 03 | EXEMPT | BENEFICIAL q03-solution | A(1,4), B(4,−11)의 할선 기울기 −5 |
| 04 | EXEMPT | EXEMPT | x+2>0에서 두 경계가 모두 6으로 수렴 |
| 05 | EXEMPT | EXEMPT | f(x)/x²→0이므로 비의 극한 15/5=3 |
| 06 | EXEMPT | EXEMPT | 연속성으로 (x−3)(x+5), a=2,b=−15, 합 −13 |
| 07 | EXEMPT | EXEMPT | ③의 x→−∞ 극한 −2로 제시값 1/2와 다름 |
| 08 | EXEMPT | EXEMPT | f(3)=1>0, f(4)=√12−9<0 → 실근 (3,4) |
| 09 | REQUIRED q09-problem | BENEFICIAL q09-solution | 주어진 아래로 볼록 곡선과 y=x, 0<a<b, f(a)<a·f(b)=b를 점선과 교점으로 대조; f(b)−f(a)>b−a |
| 10 | EXEMPT | BENEFICIAL q10-solution | 꼭짓점 (2,9), f(−1)=0; 최대 a=5 |
| 11 | EXEMPT | BENEFICIAL q11-solution | x=±1에서 접선 y=2x, y=2x+4; 거리 4/√5 |
| 12 | EXEMPT | BENEFICIAL q12-solution | `|x|`과 `2|x|+x`만 x=0에서 좌우 기울기 불일치 |
| 13 | EXEMPT | EXEMPT | g²=4x⁴의 ± 부호를 모두 확인; 곱 16 |
| 14 | EXEMPT | EXEMPT | f′(x)=3−2x, 3−4a=−13 → a=4 |
| 15 | EXEMPT | EXEMPT | P′(1)=2에서 a=−1, P(1)=7에서 b=7 → 5 |
| 16 | EXEMPT | BENEFICIAL q16-solution | x=−2 경계점 (−2,8), x=−3 꼭짓점 (−3,7); g의 불연속 m=−2,−1 → h(2)=12 |
| 17 | EXEMPT | EXEMPT | 조건의 판별식으로 −6≤a≤2 → f(2)의 최대 20 |
| 18 | EXEMPT | EXEMPT | 미분가능성에서 a=−1,b=5(정수해), 2a+3b=13 |
| 19 | REQUIRED q19-problem | BENEFICIAL q19-solution | y=x²−3와 y=tx(t>0), P₁/P₂와 수선·직각·두 넓이; 차의 극한 √3 |
| 20 | EXEMPT | EXEMPT | 도함수 정의 전개로 2x+4; 독립 도형 불필요 |
| 21 | EXEMPT | EXEMPT | 분모 g의 판별식 a²−64<0, 가능한 최대 정수 7 |
| 22 | EXEMPT | EXEMPT | f(1)=2, f′(1)=3 → a=1,b=−2; 2f′(2)−f(2)=18 |

## 원본·도형·메타데이터 불변성

- 기출 PNG: `archive/assets/images/26_제일고_2학기_중간_고2_미적분I/q01.png`, `q09.png`, `q19.png`. JS 직접 연결 유사 SVG는 `_유사/q01-problem.svg`, `q09-problem.svg`, `q19-problem.svg` 3개. 기출 해설 SVG와 `-v2` 변형은 이름·구조·수치 차이를 구별했다.
- 원본 q19는 y=x²−2인 반면 현행 유사는 y=x²−3. 공식 plan은 **현행 유사**의 x²−3과 t=1/2 표본 교점 (2,1), (−3/2,−3/4), Q₁=(0,5), Q₂=(0,−15/4)를 따른다. `overlays.segments`, `rightAngles`, `polygons`에 필수 수선·직각·두 면이 실제 있다. 채움은 넓이 구분에 한정한다.
- q01의 열린/닫힌 점, q09의 y=x·a/b·점선, q19의 P₁/P₂/Q₁/Q₂·수선·직각/면 채움을 `graphPlan`의 실제 그려지는 필드와 비교. 캡션만으로 패리티를 주장하지 않는다.
- **21개 전체 중 제일고 11개**의 `sourceQuote`는 실제 JS 발문/해설에 있는 연속 12~40자이고, `sourceConditions[].mappedTo`는 실재 JSON 경로로 변경했다. q19 문제·해설에는 구체적인 두 조건의 경로·`newVisualInformation`을 보강했다. 변경 전후 `capability`, `graphPlan`, `pointNames`의 구조·값은 모두 동일한지 비교했다.
- `DRAWN_FEATURE_PARITY=STATIC_INVENTORY_PASS`는 렌더 픽셀의 수학 패리티 판정과 별개. 엔진의 흰 배경을 plan에서 투명화할 수 없는 공통 `TRANSPARENT_BACKGROUND_OPTOUT` 공백은 기존 감사에서 유지하며, 엔진 소스를 이 범위에서 바꾸지 않는다.

## 이번 실행 결과

- `sourceQuote` 12~40자·원문 문자열 일치, `sourceConditions[].mappedTo` 실재 필드, `newVisualInformation` 존재, 기존 도형/기타 원필드 불변: **11/11 PASS** (두 시험지 합산 21/21). 원본 JS 직접 연결 SVG 3/3 존재. `git diff --check` PASS.
- 공식 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow <21개 plan>`: **제일고 11/11 PASS**. 같은 도구 full(플래그 없음): **제일고 11/11 PASS**. 초기에 Python/폰트/Node 의존성이 누락되어 SKIP가 나왔으나, NotoSansKR.ttf·opentype.js 및 공식 런타임 모듈을 정상 경로에 제공한 뒤 **SKIP 0·FAIL 0**으로 재검증.
- 실제 `GEOMETRY_BROWSER_EXECUTABLE=/tmp/chromium node .../production/render-plan.mjs --item ...jeil-q19.json --plan .../q19-problem.plan.json --out .../jeil-q19` 실행. Chromium `158.0.8127.0`에서 초기 `archive/engine.html` 누락 → 파일 복원 후 `ACTUAL_ARCHIVE_DISPLAY_ENVELOPE_PREFLIGHT_FAIL`·`ARCHIVE_PAGE_RENDER_ERROR:MATH_TYPESET_INCOMPLETE`. 최종 **FAILED 1/11** (q19 문제, measure/Archive preflight), 나머지 **NOT_RUN 10/11**. 이는 plan-lint 실패가 아니며 q19 SVG를 렌더 성공으로 계산하지 않는다.
- 실물 신규 SVG·PNG의 수학/화소 패리티, 학생 PC/390px·A4 출력은 **NOT_RUN**. 수리 대상은 실행 환경의 Archive MathJax/화면 준비 사전검사이며, 엔진·JS/그림을 이 PR에서 수정하지 않는다.
- 기존 JS·원본 SVG/PNG·레거시 JSON·타 폴더 변경 0. 도형 plan 설계 불변.
