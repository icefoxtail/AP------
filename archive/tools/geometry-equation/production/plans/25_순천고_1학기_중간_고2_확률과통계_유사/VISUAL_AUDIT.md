# 2025 순천고 1학기 중간 고2 확률과통계 유사 — P/S 전수 감사

- 원본: `archive/exams/similar/high/h2/1mid/25_순천고_1학기_중간_고2_확률과통계_유사.js` (`window.questionBank` 24문항).
- 범위: **24문항 × P/S = 48축**; REQUIRED 3(P 3), BENEFICIAL 1(S 1), EXEMPT 44(P 21/S 23).
- 공식 신규 production plan **2개**: `q22-problem.plan.json`(좌표평면·단위 이동), `q23-solution.plan.json`(경우의 수 빈자리 모형). 파스칼 삼각형 q03-P는 **REQUIRED/ENGINE_CAPABILITY_PENDING**이며 적합하지 않은 엔진 차트로 위장하지 않음.
- 기존 엔진 SVG `archive/assets/images/25_순천고_1학기_중간_고2_확률과통계_유사/q12-problem.svg`를 실제 이미지로 열어 가로 5·세로 4, A(0,0)·P(2,2)·B(5,4) 배치 대조. 연결/원본 파일을 보존.
- 수학: 24/24 조합·순열·함수·경로 및 조건부 개수에 대해 독립 식 재계산. q03 파스칼 색칠 범위는 JS 해설에 명시됐으나 발문이 전제하는 **시각 자료 자체가 연결되어 있지 않음**.

| 문항 | P 독립 판정·근거 | S 독립 판정·근거 | 독립 검산 |
| --- | --- | --- | --- |
| 01 | EXEMPT — 남녀 교대 원순열 조건 완결 | EXEMPT — 남자 고정·여자 빈자리 배치 | 4!·5!=2880 |
| 02 | EXEMPT — 조합·중복순열·중복조합 표기 | EXEMPT — 세 항 직접 계산 | 15+64+20=99 |
| 03 | **REQUIRED / ENGINE_CAPABILITY_PENDING** — 발문의 ‘그림과 같은 색칠된 파스칼 삼각형’ 누락. 현재 표준 차트에서 행 2..10의 C(r,1), C(r,2) 음영·수 배열 표현 불가 | EXEMPT — 합은 조합 항등식으로 계산 | 54+165=219 |
| 04 | EXEMPT — 두 반에 적어도 한 명 조건 | EXEMPT — 전체 2⁸에서 편중 둘 제외 | 256−2=254 |
| 05 | EXEMPT — C(n,k) 합의 범위 표기 | EXEMPT — (1+1)^n 사용 | n=7 |
| 06 | EXEMPT — 교대 부호 이항합 | EXEMPT — (1−1)^18 전개 | 2 |
| 07 | EXEMPT — 합의 각 항과 x³ 계수 | EXEMPT — 합동계수 누적 | 8(1+4+10+20)=280 |
| 08 | EXEMPT — 주사위 눈 비감소 수열 | EXEMPT — 중복조합 6H3 | C(8,3)=56 |
| 09 | EXEMPT — 두 이항식의 곱 수식 | EXEMPT — (x²−x⁻²)^5에서 k=2 | C(5,2)=10 |
| 10 | EXEMPT — 세 정수의 절댓값 순서 | EXEMPT — 5H3와 부호의 독립 선택 | C(7,3)·8=280 |
| 11 | EXEMPT — 원탁과 양옆 사람 조건 충분 | EXEMPT — 반장 고정, 양옆 2! | 2!·4!=48 |
| 12 | REQUIRED — 기존 엔진 SVG가 5×4 격자·A/P/B 배치 표현, 유지 | EXEMPT — P를 지나는 경로를 여집합 | C(9,4)−C(4,2)C(5,2)=66 |
| 13 | EXEMPT — 0 연속 금지 네 자리 수 | EXEMPT — 00 두 위치의 포함배제 | 500−20−20+4=464 |
| 14 | EXEMPT — 음이 아닌 정수해 개수 | EXEMPT — 별과 막대에서 역산 | C(n+2,2)=105, n=13 |
| 15 | EXEMPT — 로랑 다항식의 계수 | EXEMPT — 일반항 x^(12−3k) 비교 | 15−6=9 |
| 16 | EXEMPT — 비감소 함수와 곱 조건 | EXEMPT — f(1)=2,f(3)=5; 나머지 선택 | 4·3=12 |
| 17 | EXEMPT — 카드 상대순서 조건 | EXEMPT — 독립 두 순서 제약 | 7!/(3!·2!)=420 |
| 18 | EXEMPT — 3바구니 합계 상한 | EXEMPT — 합 ≥26이면 나머지 ≤4인 사건 배제 | 3⁵−3·3=234 |
| 19 | EXEMPT — 홀짝 조건이 글로 완결 | EXEMPT — f(2),f(4) 및 나머지 독립 | 12(5³−3³)=1176 |
| 20 | EXEMPT — 함수값 총합 하한 | EXEMPT — 합 ≤6인 작은 경우를 여집합 | 4⁴−(1+4+10)=241 |
| 21 | EXEMPT — 음이 아닌 수와 부등식 | EXEMPT — a∈{1,2,5,10}, d'=d−2c | 120+27+6+3=156 |
| 22 | REQUIRED — 발문 ‘그림과 같이’ 요구의 원점 O·도착점 A(2,1)·상하좌우 단위 기반을 공식 좌표 도식으로 보완 · `q22-problem.plan.json` | EXEMPT — (L,D)=(0,2),(1,1),(2,0) 열거로 충분 | 210+420+105=735 |
| 23 | EXEMPT — 세 학교 2·3·2명 및 이웃/비이웃 조건 텍스트 | BENEFICIAL — 두 학생 묶음과 네 빈자리 시각 모형 · `q23-solution.plan.json` | 3!·2!·4P3=288 |
| 24 | EXEMPT — 비감소 함수와 멱등 조건 수식 | EXEMPT — f(1)=1,f(2)=2,f(3)=3,f(6)=6 고정 | 4H2=C(5,2)=10 |

## 원본 시각 결손과 공식 엔진 경계

- **q03-P ENGINE_CAPABILITY_PENDING**: 발문은 파스칼 삼각형의 색칠 부분을 직접 가리키지만 `questionBank`의 해당 문항에 연결된 image/도형이 없다. 계산은 219로 확정 가능하나, 원문의 색칠 대상 `r=2,…,10`에서 각각 `C(r,1)`, `C(r,2)`를 실제 삼각 배열에 배치/음영하는 레이아웃은 현 `stat-chart-figure-v1`의 HISTOGRAM/FREQUENCY_POLYGON/STEM_LEAF/BOX_PLOT/SCATTER/DICE_TABLE/TREE/SLOTS/DOT_PLOT/NORMAL_CURVE로 표현할 수 없다. 비슷한 통계 차트·손그림 SVG를 제출하는 것은 금지. 엔진 확장과 원문 도판 복원 후 별도 사이클에서 제작할 것.
- q22-P는 본문의 O→A 7회 이동으로 특정한 *경로 한 개*를 그리는 그림이 아니다. 원점·도착점·양 축의 1단위 기준만 표시하며, 불필요한 경로가 문제의 정답을 암시하지 않게 한다.
- q23-S는 전체 공연 순서 288가지를 하나의 실선 배열로 주장하지 않고 묶음 1개+제일고 2개의 세 단위, 네 빈자리, 팔마고 3개가 배치되는 조합 단계만 모델링한다.

## 필드·검사

- `sourceQuote`: q22-P는 원본 JS의 연속 부분 문자열과 일치. `stat-chart-figure-v1` q23-S는 최상위 `sourceQuote` 비허용이라 생략; 대응 원문은 `순천여고 학생끼리는 서로 이웃하여` 및 ‘팔마고 학생끼리는 서로 이웃하지 않아야 한다’는 조건과 해설의 `4`개 빈자리.
- `sourceConditions[].mappedTo`: 각 도형에 실제 존재하는 JSON 경로로 연결; 원문값/정적 좌표·수량 재대조.
- `DRAWN_FEATURE_PARITY`: q22-P **FULL**(좌표·단위 참조 도식), q23-S **FULL**(묶음·빈자리 수) — 정적 의미 일치. 렌더 실제 출력·A4/390px 시인성은 `NOT_RUN`과 혼동하지 않는다.
- 기존 파일·원본 문제/해설·엔진 코드 변경 및 수작업 SVG·Windows 큐 작업 없음.

## 최종 실행 결과 (2026-11-30)

- 공식 `ops/claude-batch/plan-lint.cjs --shallow` **2/2 PASS**, 같은 CLI full lint **2/2 PASS** (두 시험지 합계 각 **10/10 PASS**). JSON 파싱 및 `mappedTo`/`sourceQuote` 근거 대조 **2/2 PASS**.
- 공식 `production/render-plan.mjs`의 `renderPlan`으로 **2/2 실제 실행 시도**; 모두 `FAILED` / `measure` / `ARCHIVE_PREFLIGHT_FAIL` (`/opt/google/chrome/chrome` 부재). 공식 SVG·PNG가 생성되지 않았으므로 **RENDER_NOT_RUN 2/2**, 390px·A4·겹침·화면 관찰 **NOT_RUN**. 기존 q12 이미지 열람은 계획 렌더 PASS를 뜻하지 않는다.
- **q03-P REQUIRED / ENGINE_CAPABILITY_PENDING 1축**은 실물 plan이 없으며 렌더 통계의 분모 2에 포함하지 않았다. 원본 색칠 파스칼 도식·공식 엔진 기능을 우선 복구해야 한다.
