# 2025 매산고 1학기 중간 고2 확률과통계 유사 — P/S 전수 감사

- 정본: `archive/exams/similar/high/h2/1mid/25_매산고_1학기_중간_고2_확률과통계_유사.js`; `window.questionBank` 20개.
- 변경 범위: 이 공식 production folder 안 신규 JSON 4개와 이 감사 문서만; 기존 JS·원본 SVG·레거시 `_plans`는 불변.
- 20문항 × P/S = **40축**. REQUIRED 2, BENEFICIAL 2, EXEMPT 36 (P: R2/E18; S: B2/E18).
- 독립 수학 검산 20/20. 직접 열거 확인 q12=78, q17=60 (6×4 최단 210경로 전체), q18=101, q19=750, q20=495. q14의 5-주기 회전은 5가 소수이고 인접면 동색 금지이므로 비자명한 주기 색칠이 없어 5로 나눠도 정확함.
- 기존 JS 연결 자산은 q14 `q14-problem.svg`(정오각뿔), q17 `q17-problem.svg`(6×4 격자). q14의 정확한 5개 옆면, q17의 A·B 및 6×4는 SVG 구조로 대조. **q17 SVG의 `<desc>`는 테두리를 굵게 설명하지만 실제 도로선 `stroke-width=1.6`은 테두리와 내부가 동일했다**. 기존 자산은 사용자 금지에 따라 바꾸지 않음.
- 현행 `lattice-path-figure-v1`는 외곽의 모든 도로를 '큰 길'로 별도 굵게 하는 필드가 없고, '큰 길 정확히 3구간' 조건의 경로 수를 계산하지 않는다. q17 P/S는 실제 격자와 해설 한 경로만 표현하므로 `DRAWN_FEATURE_PARITY=PARTIAL`, `ENGINE_CAPABILITY_PENDING=OUTER_ROAD_STROKE_AND_EXACT_BORDER_COUNT`. 이를 정적 FULL로 바꾸지 않음.
- SVG로 의미 없이 해설 산술식을 복제할 항목은 EXEMPT. 확통 분포표가 필요한 문항은 없으며 단순 조합 계산을 가짜 SVG로 옮기지 않았다. q20은 집합 두 사건의 포함배제 관계가 그림으로 추가 정보를 제공해 S만 BENEFICIAL.
- `sourceQuote`는 허용된 q14/q17 P/S의 3개에 현행 JS 정확 문자열로 기입했다. `set-diagram-figure-v1`의 공식 `PLAIN_KEYS`는 `sourceQuote`를 허용하지 않아 q20-S에는 임의 필드를 넣지 않고 `sourceConditions`로 원문 값을 결속했다. 모든 `mappedTo`는 실존 plan 필드만 지정한다.

| qid | P 독립 판정·근거 | S 독립 판정·근거 | 독립 검산 |
| --- | --- | --- | --- |
| 01 | EXEMPT — 중복순열·중복조합 식만 주어짐 | EXEMPT — 3⁴+7C3 대수계산 | 116 |
| 02 | EXEMPT — 동일 책 4권의 분배 상황은 식으로 완결 | EXEMPT — x1+⋯+x5=4의 비음수 해 | 8C4=70 |
| 03 | EXEMPT — 서로 배반이고 합집합 S라는 관계 완전 제시 | EXEMPT — P(B)=1−3/5 | 2/5 |
| 04 | EXEMPT — 80 이하 두 배수의 합집합 | EXEMPT — 26+16−5=37 | 37/80 |
| 05 | EXEMPT — 색별 공 4·3·2개와 두 개 추출 | EXEMPT — 전체36−같은색(6+3+1)=26 | 13/18 |
| 06 | EXEMPT — 한 자리에 5가 정확히 한번인 수열 조건 | EXEMPT — 마지막 5:64, 마지막 2·3:96 | 160 |
| 07 | EXEMPT — 이항 계수의 합 | EXEMPT — 8×(1+4+10+20) | 280 |
| 08 | EXEMPT — 정렬된 주사위 5개 조합 | EXEMPT — 6H5=10C5 | 252 |
| 09 | EXEMPT — 곱의 합차공식 | EXEMPT — (x²−x⁻²)⁵의 r=2 항 | 10 |
| 10 | EXEMPT — 절댓값 비내림차순 조건 | EXEMPT — 5H3×2³=35×8 | 280 |
| 11 | EXEMPT — 공책 받는 사람 k=1,2,3의 분배 | EXEMPT — 각 경우 24+72+12 | 108 |
| 12 | EXEMPT — 네 자리 숫자 {0,4,8} 필수인 조합 | EXEMPT — 자리수 전체 6⁴ 독립 열거에서 78 확인 | 78 |
| 13 | EXEMPT — 네 변수의 4 나머지 역할 지정 | EXEMPT — 4!/2!×8C3=12×56 | 672 |
| 14 | REQUIRED — 밑면·다섯 옆면의 순환 인접관계가 그림 조건 · `q14-problem.plan.json` | EXEMPT — 고정 밑면 뒤 4색으로 C5 유효색칠 240/5 | 5×48=240 |
| 15 | EXEMPT — a+3b+c+d²+e<13의 자연수 부등식 | EXEMPT — (b,d)=(1,1),(1,2),(2,1)별 56+10+10 | 76 |
| 16 | EXEMPT — 불량률 두 비율의 나눗셈 | EXEMPT — (2/4000)/(3/1500) | 1/4 |
| 17 | REQUIRED — 6×4 도로망과 테두리 큰 길의 위치가 필수 · `q17-problem.plan.json` | BENEFICIAL — 큰 길 3구간을 지나는 한 최단 경로 예를 강조 · `q17-solution.plan.json` | 210경로 완전열거 중 큰 길 정확히 3구간=60 |
| 18 | EXEMPT — 순증가 함수와 f(5)=2f(2)라는 식 조건 | EXEMPT — f(2)=6,7,8에 대해 20+45+36; 전체 열거 | 101 |
| 19 | EXEMPT — 세 함수값의 합 절댓값 제약 | EXEMPT — a+b+c=±2 각각15, 나머지 2값 25배 | 750 |
| 20 | EXEMPT — 곱이 18의 배수인 순서쌍 조건 | BENEFICIAL — A=홀수, B=9로 나누어지지 않음의 포함배제 시각 · `q20-solution.plan.json` | 1296−(81+768−48)=495 |

## 검사·전달 상태

- JSON parse 4/4 PASS, 공식 `plan-lint.cjs --shallow` **4/4 PASS**, full lint **4/4 PASS** (공식 `setup-spikes.mjs` 의존 복원 완료 후).
- sourceQuote 3/3 지원 capability에서 현행 JS 정확 인용; `sourceConditions[].mappedTo` 4/4 실존 경로. 독립 정적 패리티 **FULL 2 / PARTIAL 2**: q14-P 정오각뿔의 5개 옆면, q20-S 사건 분할(33+48+720+495=1296)은 정합. q17 P/S는 6×4 격자·3개 외곽 구간이 들어 있는 해설 예시 경로는 정합이나 모든 큰 길의 굵기 및 60개 경로의 공식 엔진 계산이 빠졌다.
- 공식 `renderPlan` 4/4 실제 시도, 전부 `ARCHIVE_PREFLIGHT_FAIL` at measure: Chromium chrome 배포판 부재. Playwright Chromium 공식 CDN HTTP 403. 따라서 **RENDER_NOT_RUN 4/4**, 결과 SVG/PNG·학생 390px·A4 검수는 전부 **NOT_RUN**.
- 다음 조치: q17-P/S에 `OUTER_ROAD_STROKE_AND_EXACT_BORDER_COUNT` 공식 capability 추가·검사 후 재렌더. 기존 학생 SVG의 테두리 굵기 결함은 이 plan-only 범위를 벗어나므로 학생 게시 완료로 선언하지 않는다. Chromium 이용 가능한 환경에서 4개 실물을 재검증한다.
