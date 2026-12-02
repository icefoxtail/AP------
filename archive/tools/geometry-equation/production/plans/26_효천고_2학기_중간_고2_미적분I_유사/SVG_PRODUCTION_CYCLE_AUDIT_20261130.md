# 2026 효천고 2학기 중간 고2 미적분Ⅰ 유사 — production 재감사

## 대상·선정 근거

- 정본: `archive/exams/similar/high/h2/2mid/26_효천고_2학기_중간_고2_미적분I_유사.js`, 23문항·46축(문제 23, 해설 23).
- `main` `968c68acd0ca3e5bdc26f1ee2e13867fcb9cdcf5`에서 착수; PR #3837·#3841 재작업 없음. 열린 PR 148건 중 147건 파일 3,739경로를 직접 조회하고 #956은 base/head 133경로 Git 비교; 이 시험지 JS·공식 폴더 충돌 0.
- 기존 `VISUAL_AUDIT.md`의 각 문항별 P/S 판정·기출 및 유사 그림 대조·공식 10개 plan은 보존했다. 문제 `REQUIRED 2 / EXEMPT 21`; 해설 `BENEFICIAL 8 / EXEMPT 15` → REQUIRED 2, BENEFICIAL 8, EXEMPT 36 = 46축. 공식 렌더 가능한 plan **10개**(P 2/S 8), 신규 도형 사양 0.

## 문항별 문제·해설 독립 감사·수학 검산

| 번호 | P(문제) | S(해설) | 계산과 실제 그려야 하는 근거 |
| --- | --- | --- | --- |
| 01 | EXEMPT | EXEMPT | f′(1)=8; 계산 그림 중복 |
| 02 | EXEMPT | BENEFICIAL q02-solution | x=−2에서 좌·우극한 −7, a=−5; 서로 다른 두 조각 직선의 연결점 |
| 03 | EXEMPT | EXEMPT | 분자 유리화 → √3/6 |
| 04 | EXEMPT | EXEMPT | 연속조건 (a+1)(a+6)=0, 곱 6 |
| 05 | EXEMPT | EXEMPT | f(2)=0, f′(2)=4 → a=3,b=4, 합 7 |
| 06 | EXEMPT | BENEFICIAL q06-solution | f=2x(x+1)(x+2), Rolle 구간 k=1,2(합 3)·각 내부 극점 |
| 07 | EXEMPT | BENEFICIAL q07-solution | y=5/(2x−1)+3은 y=3에 닿지 않아 f(3)=0, a=−9 |
| 08 | EXEMPT | EXEMPT | 극한 존재 조건 ma=1, 3m=15 → f(2a)=4 |
| 09 | EXEMPT | BENEFICIAL q09-solution | [-1,4]에서 f=−(x−2)²+4; 꼭짓점 4·좌끝 −5의 곱 −20 |
| 10 | EXEMPT | EXEMPT | x→∞ 조건의 이차항 2, x=−2의 이중인수 → f(1)=18 |
| 11 | REQUIRED q11-problem | BENEFICIAL q11-solution | A(−3,0), P(t,t/3+1), Q(0,10t/3+1), AP⊥PQ; AP²/AQ²→1/10 |
| 12 | EXEMPT | BENEFICIAL q12-solution | 포물선 P(−3,−2)에서 y=−x−8로 내린 최단 수선의 발 Q(−9/2,−7/2), 거리 3/√2 |
| 13 | EXEMPT | EXEMPT | a=0, 나머지 R(x)=28(x−2), R(1)=−28 |
| 14 | EXEMPT | EXEMPT | x=1·9 조건으로 a=−8,b=−9; 연속 연장 f(9)=60 |
| 15 | EXEMPT | EXEMPT | x=0 접합 c=−2,b=1; x=2 첨점에서 g(2)=0 → a=−2, 합 −3 |
| 16 | EXEMPT | EXEMPT | f(x)/x→5, f(x)/(x−2)→3, 2x²+x−10=(x−2)(2x+5) → 5/3 |
| 17 | REQUIRED q17-problem | BENEFICIAL q17-solution | 네 조각의 열린/닫힌 점·점선이 보기 판단의 출처; 역함수 1⁺ 극한 2, a=−1/4에서 좌우합 1/2 |
| 18 | EXEMPT | EXEMPT | −3a=−12 → a=4, 극한 합 5 |
| 19 | EXEMPT | EXEMPT | −2x⁴+5x²+12의 도함수 −8x³+10x |
| 20 | EXEMPT | EXEMPT | 평균값정리 f(6)≥17, f=3x−1로 등호 실현 |
| 21 | EXEMPT | BENEFICIAL q21-solution | |x|<2의 −1/(2+|x|)와 바깥 상수 −1/4는 ±2에서 연결; a=0,b=−1/4, 결과 −2 |
| 22 | EXEMPT | EXEMPT | g=(x−1)(x−3)(x+1) → f(4)=39 |
| 23 | EXEMPT | EXEMPT | n=1,2,3,≥4 경우 f(1)=4,4,10,6 → 최대 10 |

## 원본 그림·공식 plan 필드 확인

- 기출 PNG: `archive/assets/images/26_효천고_2학기_중간_고2_미적분I/q11.png`, `q17.png` 2개. 기출 해설 SVG의 q2/q6/q7-v2/q9/q11/q12/q17/q20을 현행 숫자와 분리했다. 유사 JS 직접 연결 SVG: `_유사/q11-problem.svg`, `q17-problem.svg` 두 개.
- q11 기출 PNG는 y=x/2+1이지만 유사 JS는 **y=x/3+1**; 공식 plan의 직선 계수 1/3, 수직 기울기 −3, P 직각표식을 기준으로 확인했다. q17은 네 조각의 닫힘/열림 상태와 점선 가이드를 원본·유사 SVG에 대조.
- q02 x=−2 연결점, q06 세 근·두 Rolle 구간, q07 점근선, q09 도메인·극점, q11 세 점·직각, q12 수선, q17 네 선분·역함수, q21 두 경계의 `graphPlan` 경로와 구체적 `newVisualInformation`을 확인했다. 설명/캡션만으로 필수 도형 패리티를 채우지 않는다.
- 기존 공식 plan 10개의 `sourceConditions[].mappedTo`는 모두 실재 경로이며 `newVisualInformation`은 각 3개 이상. 이번에 각각 JS 발문에서 실제 연속된 12~40자의 `sourceQuote`만 추가했다. **`capability`, `graphPlan`, `pointNames` 내용 변화 0**.
- 정적 필드 대응은 실제 렌더 시 SVG 획·이미지 픽셀과의 비교를 대신하지 않는다. 빈 plan·수제 SVG·엔진 밖 조립 그림을 추가하지 않았다.

## 이번 실행 결과

- `sourceQuote` 12~40자·현행 JS 원문 일치, `sourceConditions[].mappedTo` 모든 실재 도형 필드, `newVisualInformation` 실질 항목, 나머지 원필드/도형 사양 불변: **10/10 PASS** (두 시험지 총 21/21). JS 직접 참조 SVG 2/2 존재. `git diff --check` PASS.
- 공식 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow <21개 plan>` 및 full 검사: **효천고 각 10/10 PASS**, 전체 각 21/21 PASS. 초기 런타임 의존성 누락 후 정상 폰트/모듈 복원으로 최종 SKIP 0·FAIL 0.
- 실제 `GEOMETRY_BROWSER_EXECUTABLE=/tmp/chromium node .../production/render-plan.mjs --item ...hyochun-q11.json --plan .../q11-problem.plan.json --out .../hyochun-q11` 실행(Chromium `158.0.8127.0`). Archive 화면 측정에서 `ACTUAL_ARCHIVE_DISPLAY_ENVELOPE_PREFLIGHT_FAIL` / `ARCHIVE_PAGE_RENDER_ERROR:MATH_TYPESET_INCOMPLETE`; **FAILED 1/10** (q11 문제, measure 사전검사), **NOT_RUN 9/10**. 렌더 결과 SVG·PNG는 없음.
- 신규 SVG/PNG 수치·화소 검수, PC·390px·A4 화면·출력은 **NOT_RUN**, 픽셀 패리티 미판정. 후속 렌더 환경 Archive MathJax/화면 준비 검사를 수리한 뒤 공식 엔진으로만 재시도할 것. 본 PR은 JS·SVG·자산·레거시 및 타 작업 변경 0.
